// Places of every city page, by city. See docs/features/city-pages.md.

import type { CitySlug } from "../fr/cities";
import { PARIS_PLACES } from "./paris";
import { LYON_PLACES } from "./lyon";
import { MARSEILLE_PLACES } from "./marseille";
import { TOULOUSE_PLACES } from "./toulouse";
import { NANTES_PLACES } from "./nantes";
import { BORDEAUX_PLACES } from "./bordeaux";
import { LILLE_PLACES } from "./lille";
import { STRASBOURG_PLACES } from "./strasbourg";
import { MONTPELLIER_PLACES } from "./montpellier";
import { RENNES_PLACES } from "./rennes";
import type { Place } from "./types";

export const PLACES: Record<CitySlug, Place[]> = {
  paris: PARIS_PLACES,
  lyon: LYON_PLACES,
  marseille: MARSEILLE_PLACES,
  toulouse: TOULOUSE_PLACES,
  nantes: NANTES_PLACES,
  bordeaux: BORDEAUX_PLACES,
  lille: LILLE_PLACES,
  strasbourg: STRASBOURG_PLACES,
  montpellier: MONTPELLIER_PLACES,
  rennes: RENNES_PLACES,
};
