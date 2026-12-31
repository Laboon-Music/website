// City pages (/trouver-des-musiciens/ville/<slug>), in French.
// To add a city, see docs/features/city-pages.md.

import type { CityPageContent } from "../city-page";
import { PARIS } from "./paris";
import { LYON } from "./lyon";
import { MARSEILLE } from "./marseille";
import { TOULOUSE } from "./toulouse";
import { NANTES } from "./nantes";
import { BORDEAUX } from "./bordeaux";
import { LILLE } from "./lille";
import { STRASBOURG } from "./strasbourg";
import { MONTPELLIER } from "./montpellier";
import { RENNES } from "./rennes";

/** The pages, by slug (the same in every language), in display order. */
export const CITIES = {
  paris: PARIS,
  lyon: LYON,
  marseille: MARSEILLE,
  toulouse: TOULOUSE,
  nantes: NANTES,
  bordeaux: BORDEAUX,
  lille: LILLE,
  strasbourg: STRASBOURG,
  montpellier: MONTPELLIER,
  rennes: RENNES,
} satisfies Record<string, CityPageContent>;

export type CitySlug = keyof typeof CITIES;

/** Every city page slug, e.g. for the sitemap. */
export const CITY_SLUGS = Object.keys(CITIES) as CitySlug[];

export function isCitySlug(slug: string): slug is CitySlug {
  return Object.hasOwn(CITIES, slug);
}
