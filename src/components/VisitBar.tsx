import { LmmIcon } from "./LmmIcon";
import { CLINIC_CONTACTS } from "@/lib/clinicInfo";
import { useSiteLanguage } from "@/lib/siteLanguage";
export default function VisitBar() {
  const { t } = useSiteLanguage();
  return <nav className="lmm-visit-bar" aria-label={t("Front desk contact")}>
    <a href={CLINIC_CONTACTS.frontDesk.href} aria-label={`${t("Call front desk")}: ${CLINIC_CONTACTS.frontDesk.number}`}><LmmIcon name="phone" size={20} />{t("Call")}</a>
    <a href={CLINIC_CONTACTS.frontDesk.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label={`${t("Front desk WhatsApp")}: ${CLINIC_CONTACTS.frontDesk.number}`}><LmmIcon name="chat" size={20} />{t("WhatsApp")}</a>
  </nav>;
}
