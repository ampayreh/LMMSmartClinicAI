// Stores a website contact enquiry and notifies the project's owner.
import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { notifyOwner } from "npm:@lovable.dev/email-js@^0.12.0";
import { z } from "npm:zod@3";

const ENQUIRY_LABELS: Record<string, string> = {
  visit: "Book a Visit",
  service: "Service Enquiry",
  partner: "Partnership / Donor Enquiry",
  career: "Career Interest",
  other: "Other",
};

const EnquirySchema = z.object({
  name: z.string().trim().min(1).max(100),
  phone: z.string().trim().min(1).max(20),
  email: z.union([z.literal(""), z.string().trim().email().max(255)]).optional(),
  type: z.enum(["visit", "service", "partner", "career", "other"]),
  message: z.string().trim().max(1000).optional(),
  trap: z.string().max(200).optional(),
});

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ ok: false, error: "Method not allowed" }, 405);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: "Invalid request" }, 400);
  }

  const parsed = EnquirySchema.safeParse(body);
  if (!parsed.success) return json({ ok: false, errors: parsed.error.flatten().fieldErrors }, 400);
  const { name, phone, type, trap } = parsed.data;
  const email = parsed.data.email || null;
  const message = parsed.data.message || null;

  const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const id = crypto.randomUUID();
  const { error } = await supabase
    .from("contact_enquiries")
    .insert({ id, name, phone, email, enquiry_type: type, message });
  if (error) {
    console.error("contact enquiry insert failed", error.message);
    return json({ ok: false, error: "Could not save enquiry" }, 500);
  }

  if (trap) return json({ ok: true }); // a bot: stored, not emailed

  const result = await notifyOwner(
    {
      subject: "New website enquiry: Lynda Michelle Medical Centre",
      text: `Enquiry type: ${ENQUIRY_LABELS[type]}\nName: ${name}\nPhone: ${phone}\nEmail: ${email ?? "not given"}\n\n${message ?? "(no message)"}`,
      ...(email ? { replyTo: email } : {}),
    },
    { apiKey: Deno.env.get("LOVABLE_API_KEY"), idempotencyKey: `contact-enquiry-${id}` },
  );
  console.log("owner notification", JSON.stringify(result));

  return json({ ok: true });
});
