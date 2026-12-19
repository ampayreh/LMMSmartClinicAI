import { useSiteLanguage } from "@/lib/siteLanguage";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronRight, ArrowRight } from "@/components/BrandIcons";

import { useSEO } from "@/hooks/useSEO";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

const FAQS = [
  { cat: "Visiting Us", items: [
    { q: "Do I need an appointment?", a: "No. Walk-in consultations are welcome. Every day, 8:00 am to 10:00 pm. For planned visits or maternal care, you may contact our Front desk (call or WhatsApp): +256 741 008 049 to reduce wait times." },
    { q: "What should I bring to my first visit?", a: "Bring any previous medical records, a list of current medications, and a valid ID. For antenatal care, bring your ANC card if you have one." },
    { q: "How do I get to the clinic?", a: "We are located at Plot 1246, Budo-Kimbejja, Nsangi Sub-County, Wakiso District. We are accessible from Buddo, Kyengera, and the surrounding Nsangi area. For directions, contact our Front desk (call or WhatsApp): +256 741 008 049 to help you find us." },
    { q: "Do you accept walk-ins on Sundays?", a: "Yes. Walk-ins are welcome. Every day, 8:00 am to 10:00 pm." },
  ]},
  { cat: "Maternal & Family Planning", items: [
    { q: "Is maternal care available for first-time mothers?", a: "Yes. We provide comprehensive antenatal care for first-time and experienced mothers, including health checks, counselling, nutrition guidance, and delivery preparation." },
    { q: "What family planning methods are available?", a: "We offer a range of methods including oral contraceptives, injectables, implants, IUDs, and emergency contraception. All methods include free counselling to help you make an informed choice." },
    { q: "Can I come in for postnatal check-ups?", a: "Absolutely. We provide postnatal follow-up care for both mother and baby, including health assessments, breastfeeding support, and immunisations." },
  ]},
  { cat: "Lab & Services", items: [
    { q: "What lab tests do you offer?", a: "We offer rapid tests for malaria, HIV, syphilis, pregnancy (HCG), H. Pylori, and blood sugar, among others. Results are typically available the same day." },
    { q: "Do you have a pharmacy?", a: "Yes. Our on-site pharmacy stocks essential medicines for common conditions. Your clinician will prescribe what you need and you can collect it on-site." },
    { q: "Do you perform surgeries?", a: "Minor surgery is not one of our nine clinic services. Please contact our front desk for advice about where to seek surgical care." },
  ]},
  { cat: "Payments & Practical", items: [
    { q: "What payment methods do you accept?", a: "We accept cash, MTN Mobile Money and Airtel Money. Please confirm specific payment options at the front desk when you arrive." },
    { q: "Do you offer outreach or home visits?", a: "Our community work includes health camps and health education every Tuesday for mothers bringing children for immunisation. Home-based care is not one of our clinic services." },
    { q: "Can I reach you on WhatsApp?", a: "Yes. Contact our Front desk (call or WhatsApp): +256 741 008 049 for enquiries, directions or help preparing for your visit." },
  ]},
];

const FAQPage = () => {
  const { t } = useSiteLanguage();
  useSEO({ title: "Frequently Asked Questions", description: "Find answers to common questions about visiting Lynda Michelle Medical Centre: appointments, maternal care, lab tests, payments, and more." });

  return (
    <>
      <section className="bg-muted/50 py-16 lg:py-20">
        <div className="container mx-auto px-6">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="max-w-2xl">
            <span className="lmm-descriptor">{t("FAQ")}</span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mt-3 mb-4">{t("Frequently Asked Questions")}</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">{t("Everything you need to know about visiting Lynda Michelle Medical Centre. Can't find your answer?")}{" "}<Link to="/contact" className="text-primary font-medium underline">{t("Contact us")}</Link>.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="container mx-auto px-6 max-w-3xl">
          {FAQS.map((section, si) => (
            <motion.div key={section.cat} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: si * 0.05 }} className="mb-10">
              <h2 className="text-xl font-heading font-bold text-foreground mb-4">{t(section.cat)}</h2>
              <div className="space-y-3">
                {section.items.map((faq, i) => (
                  <details key={i} className="group bg-card border border-border rounded-lg">
                    <summary className="flex items-center justify-between cursor-pointer px-5 py-4 text-foreground font-medium text-sm">
                      {t(faq.q)}
                      <ChevronRight className="w-4 h-4 text-muted-foreground group-open:rotate-90 transition-transform shrink-0 ml-2" />
                    </summary>
                    <div className="px-5 pb-4 text-sm text-muted-foreground leading-relaxed">{t(faq.a)}</div>
                  </details>
                ))}
              </div>
            </motion.div>
          ))}

          <div className="text-center pt-6">
            <p className="text-muted-foreground mb-4">{t("Still have questions?")}</p>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-forest-light transition-colors">{t("Contact us")}{" "}<ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default FAQPage;
