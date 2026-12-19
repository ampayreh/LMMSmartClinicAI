import { useSiteLanguage } from "@/lib/siteLanguage";
import { useSEO } from "@/hooks/useSEO";

const TermsPage = () => {
  const { t } = useSiteLanguage();
  useSEO({ title: "Terms of Use", description: "Terms of use for the Lynda Michelle Medical Centre website." });

  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-6 max-w-3xl">
        <h1 className="text-4xl font-heading font-bold text-foreground mb-8">{t("Terms of Use")}</h1>
        <div className="prose prose-sm max-w-none text-muted-foreground space-y-6">
          <h2 className="text-xl font-heading font-bold text-foreground">{t("1. About This Website")}</h2>
          <p>{t("This website is operated by Lynda Michelle Medical Centre Ltd., located at Plot 1246, Budo-Kimbejja, Nsangi Sub-County, Wakiso District, Uganda. It is intended to provide general information about our healthcare services, team, and community programmes.")}</p>
          <h2 className="text-xl font-heading font-bold text-foreground">{t("2. Not Medical Advice")}</h2>
          <p>{t("The information on this website, including our chat assistant, is for informational purposes only and does not constitute medical advice, diagnosis, or treatment. Always consult a qualified healthcare provider for medical concerns. In an emergency, go to the nearest hospital.")}</p>
          <h2 className="text-xl font-heading font-bold text-foreground">{t("3. Accuracy of Information")}</h2>
          <p>{t("We make reasonable efforts to ensure the accuracy of information on this website. However, services, availability, and operational details may change. Please contact us directly to confirm current information.")}</p>
          <h2 className="text-xl font-heading font-bold text-foreground">{t("4. Intellectual Property")}</h2>
          <p>{t("All content on this website, including text, images, and design, is the property of Lynda Michelle Medical Centre Ltd. unless otherwise stated.")}</p>
          <h2 className="text-xl font-heading font-bold text-foreground">{t("5. Contact")}</h2>
          <p>{t("For questions about these terms, contact us at admin@lyndamichellemed.com or Front desk (call or WhatsApp): +256 741 008 049.")}</p>
        </div>
      </div>
    </section>
  );
};

export default TermsPage;
