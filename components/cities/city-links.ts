import { getContent } from "@/content";
import type { CitySlug } from "@/content/fr/cities";
import type { Locale } from "@/lib/i18n";

// Addresses of the city pages. See docs/features/city-pages.md.

/** Path of a city page, without language prefix. */
export function cityPath(slug: CitySlug): string {
  return `/trouver-des-musiciens/ville/${slug}`;
}

function slugs(locale: Locale): CitySlug[] {
  return Object.keys(getContent(locale).cities) as CitySlug[];
}

/** Links to every city page, or to every other one when `except` is given. */
export function cityLinks(locale: Locale, except?: CitySlug) {
  const { cities } = getContent(locale);
  return slugs(locale)
    .filter((slug): boolean => slug !== except)
    .map((slug) => ({ href: cityPath(slug), label: cities[slug].linkLabel }));
}
