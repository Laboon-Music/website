// Guides for musicians (/guides/<slug>), in French: practical advice that leads to Laboon.
// To add a guide: write content/fr/guides/<slug>.ts and its English twin
// content/en/guides/<slug>.ts, then add both here and in content/en/guides/index.ts.
// See docs/features/guides.md.

import type { GuidePageContent } from "../guide-page";
import { MUSICIAN_AD } from "./annonce-musicien";
import { START_A_BAND } from "./monter-un-groupe";
import { ORGANISE_A_JAM } from "./organiser-une-jam";
import { FIRST_REHEARSAL } from "./premiere-repetition";
import { REHEARSAL_ROOM } from "./salle-de-repetition";

/** The guides, by slug (the end of the address, the same in every language), in display order. */
export const GUIDES = {
  "monter-un-groupe": START_A_BAND,
  "premiere-repetition": FIRST_REHEARSAL,
  "salle-de-repetition": REHEARSAL_ROOM,
  "organiser-une-jam": ORGANISE_A_JAM,
  "annonce-musicien": MUSICIAN_AD,
} satisfies Record<string, GuidePageContent>;

export type GuideSlug = keyof typeof GUIDES;

/** Every guide slug, e.g. for the sitemap. */
export const GUIDE_SLUGS = Object.keys(GUIDES) as GuideSlug[];

export function isGuideSlug(slug: string): slug is GuideSlug {
  return Object.hasOwn(GUIDES, slug);
}
