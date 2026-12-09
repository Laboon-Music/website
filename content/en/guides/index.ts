// Guides for musicians in English. Same slugs as content/fr/guides/index.ts (typed).

import type { GUIDES as FrGuides } from "../../fr/guides";
import { MUSICIAN_AD } from "./annonce-musicien";
import { START_A_BAND } from "./monter-un-groupe";
import { ORGANISE_A_JAM } from "./organiser-une-jam";
import { FIRST_REHEARSAL } from "./premiere-repetition";

export const GUIDES: typeof FrGuides = {
  "monter-un-groupe": START_A_BAND,
  "premiere-repetition": FIRST_REHEARSAL,
  "organiser-une-jam": ORGANISE_A_JAM,
  "annonce-musicien": MUSICIAN_AD,
};
