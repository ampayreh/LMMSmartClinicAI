type Message = { role: "user" | "assistant"; content: string };
type Language = "en" | "lg";

const DEFAULT_CHAT_API_URL = "https://jaktt3z2virt7iynn4mic5kh640pyfct.lambda-url.af-south-1.on.aws/";
const SESSION_KEY = "lmm-chat-session-id";
let memorySessionId: string | undefined;

export const UNAVAILABLE_MESSAGES: Record<Language, string> = {
  en: "The assistant is unavailable right now. Please contact our front desk on +256 741 008 049 (call or WhatsApp). For emergencies call +256 772 590 967.",
  lg: "Omuyambi tali ku mukutu kati. Tuukirira abakozi b'eddwaliro ku +256 741 008 049 (kuba oba WhatsApp). Ku bya mangu, kuba ku +256 772 590 967.",
};

export function getSessionId(): string {
  if (memorySessionId) return memorySessionId;
  try {
    const stored = sessionStorage.getItem(SESSION_KEY);
    if (stored) {
      memorySessionId = stored;
      return stored;
    }
  } catch {
    // Storage can be blocked by browser privacy settings.
  }
  memorySessionId = crypto.randomUUID();
  try {
    sessionStorage.setItem(SESSION_KEY, memorySessionId);
  } catch {
    // Keep the same identity in memory when storage is unavailable.
  }
  return memorySessionId;
}

export async function getAIResponse(messages: Message[], language: Language = "en"): Promise<string> {
  const validLanguage = language === "lg" ? "lg" : "en";
  try {
    const response = await fetch(import.meta.env.VITE_CHAT_API_URL || DEFAULT_CHAT_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: messages.slice(-10),
        language: validLanguage,
        sessionId: getSessionId(),
      }),
    });
    if (!response.ok) throw new Error("Chat unavailable");
    const data = await response.json();
    if (data?.error || typeof data?.reply !== "string" || !data.reply.trim()) {
      throw new Error("Invalid chat response");
    }
    return data.reply;
  } catch {
    return UNAVAILABLE_MESSAGES[validLanguage];
  }
}
