import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { LMM_SERVICES } from "@/lib/lmmServices";
import { useSiteLanguage } from "@/lib/siteLanguage";

const SITE_URL = "https://lyndamichellemed.com";
const STATIC_SHARE_ROUTES = [
  "/",
  "/services",
  "/services/outpatient-care",
  "/services/community-outreach",
  "/about",
  "/about/founder-story",
  "/about/leadership",
  "/about/impact",
  "/future",
  "/careers",
  "/faq",
  "/contact",
  "/privacy",
  "/terms",
  "/qr",
];
const PUBLIC_SHARE_ROUTES = new Set([
  ...STATIC_SHARE_ROUTES,
  ...LMM_SERVICES.map((service) => `/services/${service.slug}`),
]);

interface SEOProps {
  title: string;
  description?: string;
  canonical?: string;
}

function setMeta(attr: "name" | "property", key: string, content: string) {
  let meta = document.querySelector(`meta[${attr}="${key}"]`);
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute(attr, key);
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", content);
}

function normalizePathname(pathname: string) {
  return pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";
}

/** The page's own address on the public site, without a trailing slash (except the home page). */
export function pageUrl(pathname: string) {
  return `${SITE_URL}${normalizePathname(pathname)}`;
}

/** A 1200×630 capture of the page itself, with a dedicated fallback for unknown routes. */
export function shareImageUrl(pathname: string) {
  const path = normalizePathname(pathname);
  const imagePath = PUBLIC_SHARE_ROUTES.has(path)
    ? path === "/" ? "/home" : path
    : "/not-found";
  return `${SITE_URL}/share${imagePath}.jpg`;
}

export function useSEO({ title: englishTitle, description: englishDescription, canonical }: SEOProps) {
  const { pathname } = useLocation();
  const { t } = useSiteLanguage();
  const title = t(englishTitle);
  const description = englishDescription ? t(englishDescription) : undefined;

  useEffect(() => {
    const fullTitle = title.includes("Lynda Michelle")
      ? title
      : `${title} | Lynda Michelle Medical Centre`;
    const image = shareImageUrl(pathname);
    document.title = fullTitle;
    setMeta("property", "og:title", fullTitle);
    setMeta("name", "twitter:title", fullTitle);
    setMeta("property", "og:image", image);
    setMeta("property", "og:image:width", "1200");
    setMeta("property", "og:image:height", "630");
    setMeta("property", "og:image:alt", fullTitle);
    setMeta("name", "twitter:image", image);
    setMeta("name", "twitter:image:alt", fullTitle);

    if (description) {
      setMeta("name", "description", description);
      setMeta("property", "og:description", description);
      setMeta("name", "twitter:description", description);
    }

    const url = canonical || pageUrl(pathname);
    let link = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    link.setAttribute("href", url);
    setMeta("property", "og:url", url);
  }, [title, description, canonical, pathname]);
}
