import { useSiteLanguage } from "@/lib/siteLanguage";
import { LMM_SERVICES } from "@/lib/lmmServices";
import { LmmIcon } from "@/components/LmmIcon";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, Stethoscope, TestTube, Users, Syringe, Pill, Scissors, Home, ArrowRight } from "@/components/BrandIcons";

import { useSEO } from "@/hooks/useSEO";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

const SERVICES = LMM_SERVICES;

const ServicesPage = () => {
  const { t } = useSiteLanguage();
  useSEO({ title: "Our Services", description: "Explore the 9 core healthcare services offered at Lynda Michelle Medical Centre, from maternal health and outpatient care to diagnostics, pharmacy, and community outreach." });

  return (
    <>
      <section className="bg-muted/50 py-16 lg:py-24">
        <div className="container mx-auto px-6">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="max-w-2xl">
            <span className="lmm-descriptor">{t("Our Services")}</span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mt-3 mb-6">
              {t("Comprehensive Primary Healthcare")}</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t("At Lynda Michelle Medical Centre, we offer nine services for women, men and children in Wakiso. Whether you need care during pregnancy, treatment for an illness or a routine check-up, we are here for you.")}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-6">
            {SERVICES.map((s, i) => (
              <motion.div key={t(s.title)} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: i * 0.05 }}>
                <Link to={`/services/${s.slug}`} className="group block h-full rounded-xl p-6 md:p-8 border bg-card border-border transition-all hover:border-primary">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center shrink-0 bg-primary/10">
                      <LmmIcon name={s.icon} className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">{t(s.title)}</h2>
                      <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{t(s.desc)}</p>
                      <span className="inline-flex items-center gap-1 text-sm font-medium text-primary mt-3 group-hover:gap-2 transition-all">
                        {t("Learn more")}<ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12"><div className="container"><h2>{t("Our community work")}</h2><p className="text-muted-foreground mt-4">{t("Alongside our nine services, we take part in health camps and offer health education every Tuesday for mothers bringing children for immunisation.")}</p><Link to="/services/community-outreach" className="inline-flex text-primary mt-4">{t("Learn about our community work")}</Link></div></section>

      <section className="lmm-reversed py-16 bg-primary">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-white mb-4">{t("Need Care? We're Here for You.")}</h2>
          <p className="text-white/80 mb-6">{t("Walk-ins welcome. Every day, 8:00 am to 10:00 pm.")}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="bg-white text-forest-dark px-6 py-3 rounded-lg font-semibold hover:bg-white/90 transition-colors">
              {t("Book a Visit")}</Link>
            <a href="https://wa.me/256741008049" target="_blank" rel="noopener noreferrer" className="border border-white/30 text-white px-6 py-3 rounded-lg font-medium hover:bg-white/10 transition-colors">
              {t("Front desk WhatsApp")}</a>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServicesPage;
