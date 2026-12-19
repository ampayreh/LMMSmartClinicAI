import { Link, useParams } from "react-router-dom";
import { LMM_SERVICES } from "@/lib/lmmServices";
import { LmmIcon } from "@/components/LmmIcon";
import { OPENING_HOURS } from "@/lib/clinicInfo";
import { useSEO } from "@/hooks/useSEO";
import { useSiteLanguage } from "@/lib/siteLanguage";
import NotFound from "./NotFound";

const AFTER_THE_BIRTH = ["Checks on your recovery", "Support with breastfeeding", "Checks on your baby", "Family planning advice"];

export default function ServiceDetailPage() {
  const { serviceSlug } = useParams();
  const { t } = useSiteLanguage();
  const service = LMM_SERVICES.find(s => s.slug === serviceSlug);
  useSEO({ title: service?.title || "Service", description: service?.desc || "Our clinic services" });
  if (!service) return <NotFound />;
  return <>
    <section className="py-12 bg-muted/50"><div className="container max-w-4xl">
      <Link to="/services" className="text-primary">{t("All services")}</Link>
      <div className="flex items-center gap-4 mt-6"><LmmIcon name={service.icon} className="text-primary" /><h1>{t(service.title)}</h1></div>
      <p className="mt-6 text-muted-foreground">{t(service.intro)}</p>
    </div></section>
    <section className="py-12"><div className="container max-w-4xl">
      <div className="bg-card border border-border rounded-xl p-6"><h2>{t("What you can expect")}</h2>
        <ul className="mt-6 space-y-4">{service.details.map(detail => <li key={detail} className="flex gap-3"><LmmIcon name="info" size={20} className="text-primary" /><span>{t(detail)}</span></li>)}</ul>
        <Link className="inline-flex items-center gap-2 text-primary mt-6" to={service.related}>{t(service.relatedLabel)} <LmmIcon name="arrow-right" size={20} /></Link>
      </div>
      {service.slug === "antenatal-care" && (
        <div className="bg-card border border-border rounded-xl p-6 mt-6">
          <div className="flex items-center gap-3"><LmmIcon name="heart" className="text-primary" /><h2>{t("After the birth")}</h2></div>
          <p className="mt-4 text-muted-foreground">{t("Postnatal care is care for you and your baby in the weeks after birth.")}</p>
          <ul className="mt-6 space-y-4">{AFTER_THE_BIRTH.map(item => <li key={item} className="flex gap-3"><LmmIcon name="info" size={20} className="text-primary" /><span>{t(item)}</span></li>)}</ul>
        </div>
      )}
      <p className="mt-6">{t(`Walk-ins welcome. ${OPENING_HOURS}.`)}</p>
      <Link to="/contact" className="inline-flex items-center gap-2 bg-primary text-primary-foreground rounded-lg px-6 py-3 mt-6">{t("Plan your visit")} <LmmIcon name="calendar" size={20} /></Link>
    </div></section>
  </>;
}
