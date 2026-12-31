// Texts of the website, by language. Server code reads them with
// `getContent(locale)`; client components get the interface texts through
// `useUi()` (components/i18n). See docs/features/i18n.md.

import { CHILD_SAFETY as EN_CHILD_SAFETY } from "./en/child-safety";
import { CITIES as EN_CITIES } from "./en/cities";
import { FAQ_CONTENT as EN_FAQ } from "./en/faq";
import { GUIDES as EN_GUIDES } from "./en/guides";
import { HOME_CONTENT as EN_HOME } from "./en/home";
import { INSTRUMENTS as EN_INSTRUMENTS } from "./en/instruments";
import { SITE_CONTENT as EN_SITE } from "./en/site";
import { CHILD_SAFETY as FR_CHILD_SAFETY } from "./fr/child-safety";
import { CITIES as FR_CITIES } from "./fr/cities";
import { FAQ_CONTENT as FR_FAQ } from "./fr/faq";
import { GUIDES as FR_GUIDES } from "./fr/guides";
import { HOME_CONTENT as FR_HOME } from "./fr/home";
import { INSTRUMENTS as FR_INSTRUMENTS } from "./fr/instruments";
import { SITE_CONTENT as FR_SITE } from "./fr/site";
import { UI as EN_UI } from "./en/ui";
import { UI as FR_UI } from "./fr/ui";
import type { Locale } from "@/lib/i18n";

const CONTENT = {
  fr: {
    home: FR_HOME,
    faq: FR_FAQ,
    site: FR_SITE,
    ui: FR_UI,
    instruments: FR_INSTRUMENTS,
    guides: FR_GUIDES,
    cities: FR_CITIES,
    childSafety: FR_CHILD_SAFETY,
  },
  en: {
    home: EN_HOME,
    faq: EN_FAQ,
    site: EN_SITE,
    ui: EN_UI,
    instruments: EN_INSTRUMENTS,
    guides: EN_GUIDES,
    cities: EN_CITIES,
    childSafety: EN_CHILD_SAFETY,
  },
} satisfies Record<Locale, unknown>;

export type Content = (typeof CONTENT)["fr"];

export function getContent(locale: Locale): Content {
  return CONTENT[locale];
}
