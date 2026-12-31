import type { MetadataRoute } from "next";
import { CITY_SLUGS } from "@/content/fr/cities";
import { GUIDE_SLUGS } from "@/content/fr/guides";
import { INSTRUMENT_SLUGS } from "@/content/fr/instruments";
import { LEGAL_SLUGS } from "@/lib/legal-slugs";
import { LOCALES, localePath } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

// sitemap.xml: public pages offered to search engines, one entry per language
// with its hreflang alternates. Add every new public page here.
// See docs/features/seo.md.
const SITEMAP_PAGES: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/contact", priority: 0.5 },
  { path: "/trouver-des-musiciens", priority: 0.8 },
  ...INSTRUMENT_SLUGS.map((slug) => ({
    path: `/trouver-des-musiciens/${slug}`,
    priority: 0.8,
  })),
  ...CITY_SLUGS.map((slug) => ({
    path: `/trouver-des-musiciens/ville/${slug}`,
    priority: 0.8,
  })),
  { path: "/guides", priority: 0.7 },
  ...GUIDE_SLUGS.map((slug) => ({ path: `/guides/${slug}`, priority: 0.7 })),
  ...LEGAL_SLUGS.map((slug) => ({ path: `/${slug}`, priority: 0.2 })),
  { path: "/securite-enfants", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return SITEMAP_PAGES.flatMap(({ path, priority }) => {
    const languages = Object.fromEntries(
      LOCALES.map((locale) => [locale, `${SITE_URL}${localePath(locale, path)}`]),
    );
    return LOCALES.map((locale) => ({
      url: languages[locale],
      priority,
      alternates: { languages },
    }));
  });
}
