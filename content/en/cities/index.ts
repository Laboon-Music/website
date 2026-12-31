// City pages in English. Same slugs as content/fr/cities/index.ts (typed).

import type { CITIES as FrCities } from "../../fr/cities";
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

export const CITIES: typeof FrCities = {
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
};
