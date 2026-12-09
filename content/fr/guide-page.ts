// Shape of the guide-style pages ("Trouver un batteur", "Comment monter un groupe"…).
// See docs/features/instrument-pages.md and docs/features/guides.md.

/** Texts of one guide page: an instrument page or a guide (same shape in every language). */
export type GuidePageContent = {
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
