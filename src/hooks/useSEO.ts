import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://lyndamichellemed.com";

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

/** The page's own address on the public site, without a trailing slash (except the home page). */
export function pageUrl(pathname: string) {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";
  return `${SITE_URL}${path}`;
}

export function useSEO({ title, description, canonical }: SEOProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title.includes("Lynda Michelle")
      ? title
      : `${title} | Lynda Michelle Medical Centre`;
    document.title = fullTitle;
    setMeta("property", "og:title", fullTitle);
    setMeta("name", "twitter:title", fullTitle);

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
