import { SITE } from "@/lib/site";
import { SKILLS, practiceSlugs } from "@/lib/exams";
import { GUIDES } from "@/data/guides";

const PAGES = ["", "/practice", ...SKILLS.map((s) => `/${s}`), "/mock-test", "/vocab", "/grammar", "/guides", "/about", "/contact", "/privacy", "/terms", "/cookies"];

export default function sitemap() {
  const tests = SKILLS.flatMap((s) => practiceSlugs(s).map((slug) => `/${s}/${slug}`));
  return [...PAGES, ...GUIDES.map((g) => g.href), ...tests].map((path) => ({
    url: `${SITE.url}${path}`,
    lastModified: SITE.updated,
  }));
}
