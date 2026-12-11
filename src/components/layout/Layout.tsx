import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { SiteLanguageProvider, useSiteLanguage } from "@/lib/siteLanguage";
import VisitBar from "@/components/VisitBar";
import ChatWidget from "@/components/ChatWidget";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const SiteContent = ({ children }: { children: React.ReactNode }) => {
  const { language } = useSiteLanguage();
  const { pathname } = useLocation();
  const translated = ["/", "/services", "/contact"].includes(pathname);
  return (
  <>
    <ScrollToTop />
    <div className="lmm-site">
    <Header />
    {language === "lg" && <div role="status" className="lmm-draft-notice">{translated ? "Luganda draft: awaiting fluent-speaker review. Choose EN for the original English text." : "This page is in English. Luganda drafts are available on Home, Services and Contact."}</div>}
    <main className="min-h-screen" lang={language === "lg" && translated ? "lg" : "en"}>{children}</main>
    <Footer />
    <VisitBar />
    </div>
    <div className="lmm-chat-scope"><ChatWidget /></div>
  </>
);
};
const Layout = ({ children }: { children: React.ReactNode }) => <SiteLanguageProvider><SiteContent>{children}</SiteContent></SiteLanguageProvider>;
export default Layout;
