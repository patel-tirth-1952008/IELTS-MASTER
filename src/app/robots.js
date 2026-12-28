import { SITE } from "@/lib/site";

// Account pages carry a noindex tag, so crawlers may open them and read it.
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/results"] }],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
