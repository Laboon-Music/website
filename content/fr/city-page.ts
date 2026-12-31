// Shape of the city pages ("Trouver des musiciens à Lyon"…), without their places,
// which are the same in every language (content/places/). See docs/features/city-pages.md.

import type { PlaceKind } from "../places/types";

type Block = { title: string; paragraphs: string[] };

export type CityPageContent = {
  /** Name of the city, e.g. "Lyon". */
  name: string;
  /** Text of the links to this page, e.g. "Musiciens à Lyon". */
  linkLabel: string;
  metaTitle: string;
  /** Search result description (at most 160 characters). */
  metaDescription: string;
  title: string;
  lede: string;
  /** What is specific to the city for a musician looking for others. */
  scene: Block;
  /** Text above each list of places. A category without any place is not shown. */
  places: Record<PlaceKind, Block>;
  faq: { question: string; answer: string }[];
  signup: { title: string; text: string };
};
