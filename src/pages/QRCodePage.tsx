import { useSiteLanguage } from "@/lib/siteLanguage";
import { QRCodeSVG } from "qrcode.react";
import { useSEO } from "@/hooks/useSEO";

const QRCodePage = () => {
  const { t } = useSiteLanguage();
  useSEO({
    title: "Smart Clinic AI QR Code",
    description: "Scan the Lynda Michelle Medical Centre QR code to open the Smart Clinic AI website.",
  });

  return (
    <div className="lmm-site min-h-screen bg-background flex flex-col items-center justify-center p-8">
      <h1 className="text-2xl font-bold text-foreground mb-1">Lynda Michelle Medical Centre</h1>
      <p className="text-sm text-muted-foreground mb-8">Smart Clinic AI</p>
      <div className="lmm-qr bg-card p-6 rounded-xl shadow-xl border border-border w-full max-w-md">
        <QRCodeSVG
          value="https://lyndamichellemed.lovable.app"
          size={400}
          bgColor="#ffffff"
          fgColor="var(--lmm-teal-700)"
          level="H"
          includeMargin={false}
        />
      </div>
      <p className="mt-6 text-xs text-muted-foreground">lyndamichellemed.lovable.app</p>
      <p className="mt-2 text-xs text-muted-foreground">{t("Right-click the QR code → \"Save image as...\" to download")}</p>
    </div>
  );
};

export default QRCodePage;
