// Pages "Trouver un <musicien>" (/trouver-des-musiciens/<slug>), in French.
// To add a page: write content/fr/instruments/<slug>.ts and its English twin
// content/en/instruments/<slug>.ts, then add both here and in content/en/instruments/index.ts.
// See docs/features/instrument-pages.md.

import type { GuidePageContent } from "../guide-page";
import { DRUMMER } from "./batteur";
import { BASSIST } from "./bassiste";
import { GUITARIST } from "./guitariste";
import { SINGER } from "./chanteur";
import { KEYBOARDIST } from "./clavieriste";
import { SAXOPHONIST } from "./saxophoniste";
import { TRUMPETER } from "./trompettiste";
import { VIOLINIST } from "./violoniste";
import { DOUBLE_BASSIST } from "./contrebassiste";
import { PERCUSSIONIST } from "./percussionniste";
import { DJ } from "./dj";
import { BEATMAKER } from "./beatmaker";
import { RAPPER } from "./rappeur";
import { BAND } from "./groupe";

/** The pages, by slug (the end of the address, the same in every language), in display order. */
export const INSTRUMENTS = {
  batteur: DRUMMER,
  bassiste: BASSIST,
  guitariste: GUITARIST,
  chanteur: SINGER,
  clavieriste: KEYBOARDIST,
  saxophoniste: SAXOPHONIST,
  trompettiste: TRUMPETER,
  violoniste: VIOLINIST,
  contrebassiste: DOUBLE_BASSIST,
  percussionniste: PERCUSSIONIST,
  dj: DJ,
  beatmaker: BEATMAKER,
  rappeur: RAPPER,
  groupe: BAND,
} satisfies Record<string, GuidePageContent>;

export type InstrumentSlug = keyof typeof INSTRUMENTS;

/** Every instrument page slug, e.g. for the sitemap. */
export const INSTRUMENT_SLUGS = Object.keys(INSTRUMENTS) as InstrumentSlug[];

export function isInstrumentSlug(slug: string): slug is InstrumentSlug {
  return Object.hasOwn(INSTRUMENTS, slug);
}
