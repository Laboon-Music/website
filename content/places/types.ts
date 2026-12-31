// Shape of the places listed on the city pages (content/places/<city>.ts).
// See docs/features/city-pages.md.

/** The categories of places, in display order. */
export const PLACE_KINDS = ["studio", "stage", "shop", "school"] as const;
export type PlaceKind = (typeof PLACE_KINDS)[number];

/** A public place, checked on its own website. Never a person, a phone number or an e-mail. */
export type Place = {
  kind: PlaceKind;
  name: string;
  /** District or neighbouring town, e.g. "Villeurbanne". */
  area: string;
  /** Official website of the place. */
  url: string;
  /** What the place offers, in a few words (no final period). */
  what: { fr: string; en: string };
};
