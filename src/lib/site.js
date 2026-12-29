// Site identity and page metadata in one place.
//
// The URL is fixed in code on purpose: NEXT_PUBLIC_SITE_URL on the host points
// at an older deployment, which would send Google to the wrong site. When you
// buy a domain, set NEXT_PUBLIC_CANONICAL_URL or change this one line.
const URL_FALLBACK = "https://ielts-master-5fzm.onrender.com";

export const SITE = {
  name: "IELTS Master",
  url: (process.env.NEXT_PUBLIC_CANONICAL_URL || URL_FALLBACK).replace(/\/$/, ""),
  tagline: "Free IELTS Practice Tests with Answers",
  description:
    "Free IELTS Academic practice tests for reading, listening, writing and speaking. See your answers and an estimated band straight away. No payment, no card.",
  locale: "en_GB",
  // Who runs the site. Shown on the privacy, terms, about and contact pages.
  owner: "Tirth Darshakbhai Patel",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "tirpatel007@gmail.com",
  updated: "2026-12-29", // shown in the sitemap; change it when content changes
  ogImage: { url: "/og.jpg", width: 1200, height: 630, alt: "IELTS Master: free IELTS practice tests with answers" },
};

/** Title, description, canonical and social tags for one page. */
export function pageMetadata({ title, description = SITE.description, path = "/", noindex = false, type = "website", absolute = false }) {
  const social = absolute ? title : `${title} | ${SITE.name}`;
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    robots: noindex
      ? { index: false, follow: true }
      : { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    openGraph: { title: social, description, url: path, siteName: SITE.name, locale: SITE.locale, type, images: [SITE.ogImage] },
    twitter: { card: "summary_large_image", title: social, description, images: [SITE.ogImage.url] },
  };
}

const ORG = {
  "@type": "Organization",
  "@id": `${SITE.url}/#organization`,
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/icon-512.png`,
};

/** JSON-LD for the home page. */
export const siteJsonLd = () => ({
  "@context": "https://schema.org",
  "@graph": [
    ORG,
    { "@type": "WebSite", "@id": `${SITE.url}/#website`, url: SITE.url, name: SITE.name, description: SITE.description, inLanguage: "en", publisher: { "@id": ORG["@id"] } },
  ],
});

export const breadcrumbJsonLd = (trail) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ label: "Home", href: "" }, ...trail].map((t, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: t.label,
    ...(t.href !== undefined ? { item: `${SITE.url}${t.href}` } : {}),
  })),
});

export const articleJsonLd = ({ title, description, path }) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  description,
  mainEntityOfPage: `${SITE.url}${path}`,
  image: `${SITE.url}${SITE.ogImage.url}`,
  dateModified: SITE.updated,
  author: ORG,
  publisher: ORG,
});
