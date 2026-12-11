import { Link, useParams } from "react-router-dom";
import { LMM_SERVICES } from "@/lib/lmmServices";
import { LmmIcon } from "@/components/LmmIcon";
import { OPENING_HOURS } from "@/lib/clinicInfo";
import { useSEO } from "@/hooks/useSEO";
import NotFound from "./NotFound";
export default function ServiceDetailPage() {
  const { serviceSlug } = useParams();
  const service = LMM_SERVICES.find(s => s.slug === serviceSlug);
  useSEO({ title: service?.title || "Service", description: service?.desc || "Our clinic services" });
  if (!service) return <NotFound />;
  return <>
    <section className="py-12 bg-muted/50"><div className="container max-w-4xl">
      <Link to="/services" className="text-primary">All services</Link>
      <div className="flex items-center gap-4 mt-6"><LmmIcon name={service.icon} className="text-primary" /><h1>{service.title}</h1></div>
      <p className="mt-6 text-muted-foreground">At Lynda Michelle Medical Centre, we offer care close to home.</p>
      <p className="mt-4 text-muted-foreground">{service.desc}</p>
    </div></section>
    <section className="py-12"><div className="container max-w-4xl">
      <div className="bg-card border border-border rounded-xl p-6"><h2>What you can expect</h2>
        <ul className="mt-6 space-y-4">{service.details.map(detail => <li key={detail} className="flex gap-3"><LmmIcon name="info" size={20} className="text-primary" /><span>{detail}</span></li>)}</ul>
        <Link className="inline-flex items-center gap-2 text-primary mt-6" to={service.related}>More about this care <LmmIcon name="arrow-right" size={20} /></Link>
      </div>
      <p className="mt-6">Walk-ins welcome. {OPENING_HOURS}.</p>
      <Link to="/contact" className="inline-flex items-center gap-2 bg-primary text-primary-foreground rounded-lg px-6 py-3 mt-6">Plan your visit <LmmIcon name="calendar" size={20} /></Link>
    </div></section>
  </>;
}
