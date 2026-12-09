// Pages "Trouver un <musicien>" (/trouver-des-musiciens/<slug>), in French.
// To add a page: write content/fr/instruments/<slug>.ts and its English twin
// content/en/instruments/<slug>.ts, then add both here and in content/en/instruments/index.ts.
// See docs/features/instrument-pages.md.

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

/** Texts of one instrument page (same shape in every language). */
export type InstrumentPageContent = {
  /** Text of the links to this page (hub, other pages), e.g. "Trouver un batteur". */
  linkLabel: string;
  /** One sentence shown under the link on the hub page. */
  summary: string;
  /** Browser tab and search result title. */
  metaTitle: string;
  /** Search result description (~150 characters). */
  metaDescription: string;
  title: string;
  lede: string;
  /** Each section: a heading, paragraphs, then an optional bulleted list. */
  sections: { title: string; paragraphs: string[]; list?: string[] }[];
  faq: { question: string; answer: string }[];
  /** Panel holding the signup form at the end of the page. */
  signup: { title: string; text: string };
};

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
} satisfies Record<string, InstrumentPageContent>;

export type InstrumentSlug = keyof typeof INSTRUMENTS;

/** Every instrument page slug, e.g. for the sitemap. */
export const INSTRUMENT_SLUGS = Object.keys(INSTRUMENTS) as InstrumentSlug[];

export function isInstrumentSlug(slug: string): slug is InstrumentSlug {
  return Object.hasOwn(INSTRUMENTS, slug);
}
