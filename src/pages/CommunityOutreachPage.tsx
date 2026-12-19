import { useSiteLanguage } from "@/lib/siteLanguage";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle } from "@/components/BrandIcons";

import { useSEO } from "@/hooks/useSEO";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

const CommunityOutreachPage = () => {
  const { t } = useSiteLanguage();
  useSEO({ title: "Community Work", description: "Health camps and Tuesday health education from Lynda Michelle Medical Centre." });

  return (
    <>
      <section className="bg-muted/50 py-16 lg:py-24">
        <div className="container mx-auto px-6">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="max-w-2xl">
            <Link to="/services" className="text-sm text-primary font-medium hover:underline">← {t("All Services")}</Link>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mt-4 mb-6">{t("Community Work")}</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">{t("We support our neighbours through health camps and community education. Every Tuesday, we offer health education for mothers who bring their children for immunisation. This is our community work, alongside our nine clinic services.")}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="container mx-auto px-6 max-w-4xl space-y-8">
          {[
            { title: "Community Health Education", desc: "Every Tuesday, we offer health education for mothers who bring their children for immunisation. We also take part in health camps and community gatherings.", items: ["Immunisation-day health talks", "Maternal and child health education", "Family planning awareness", "Disease prevention and hygiene", "Youth reproductive health education"] },
            { title: "Immunisation Outreach", desc: "Child and adult vaccinations delivered as part of the national immunisation schedule, both at the clinic and through community outreach activities.", items: ["Routine childhood immunisations", "Adult vaccination support", "Community immunisation days", "Record-keeping and follow-up"] },
          ].map((s, i) => (
            <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-card border border-border rounded-xl p-6 md:p-8">
              <h2 className="text-xl font-heading font-bold text-foreground mb-2">{t(s.title)}</h2>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{t(s.desc)}</p>
              <ul className="space-y-2">
                {s.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-foreground">
                    <CheckCircle className="w-4 h-4 text-primary shrink-0" />{t(item)}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          <div className="text-center mt-8">
            <Link to="/contact" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-forest-light transition-colors">{t("Contact Us")}{" "}<ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default CommunityOutreachPage;
