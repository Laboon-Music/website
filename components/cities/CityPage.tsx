import { cityLinks, cityPath } from "@/components/cities/city-links";
import { GuideArticle } from "@/components/guides/GuideTemplate";
import { instrumentPath } from "@/components/instruments/InstrumentPage";
import { getContent } from "@/content";
import type { CitySlug } from "@/content/fr/cities";
import type { GuidePageContent } from "@/content/fr/guide-page";
import { PLACES } from "@/content/places";
import { PLACE_KINDS, type Place } from "@/content/places/types";
import type { Locale } from "@/lib/i18n";

// "Musicians in <city>" pages, built on the shared guide template. Texts in
// content/<lang>/cities/, places in content/places/. See docs/features/city-pages.md.

/** One line of a list of places, in the format read by `RichText`. */
function placeLine(locale: Locale, { name, area, url, what }: Place): string {
  const colon = locale === "fr" ? " :" : ":";
  return `[${name}](${url}) (${area})${colon} ${what[locale]}.`;
}

/** The city's texts and places, in the shape of the shared template. */
function toGuide(locale: Locale, slug: CitySlug): GuidePageContent {
  const { cities, ui } = getContent(locale);
  const { scene, places, faq, ...texts } = cities[slug];
  const inCity = (text: string) => text.replaceAll("{city}", texts.name);
  return {
    ...texts,
    summary: texts.metaDescription,
    sections: [
      scene,
      ...PLACE_KINDS.map((kind) => ({
        ...places[kind],
        list: PLACES[slug]
          .filter((place) => place.kind === kind)
          .map((place) => placeLine(locale, place)),
      })).filter((section) => section.list.length > 0),
      {
        title: inCity(ui.cities.laboonTitle),
        paragraphs: ui.cities.laboonParagraphs.map(inCity),
      },
    ],
    faq,
  };
}

/** One city page, ending with links to the instrument pages and the other cities. */
export function CityPage({ locale, slug }: { locale: Locale; slug: CitySlug }) {
  const { ui, cities, instruments } = getContent(locale);
  return (
    <GuideArticle
      locale={locale}
      breadcrumb={[
        { name: ui.footer.musicians, path: instrumentPath() },
        { name: cities[slug].linkLabel, path: cityPath(slug) },
      ]}
      content={toGuide(locale, slug)}
      note={ui.cities.sources}
      faqTitle={ui.cities.faqTitle}
      related={[
        {
          id: "musiciens",
          title: ui.cities.musiciansTitle,
          links: (Object.keys(instruments) as (keyof typeof instruments)[]).map((s) => ({
            href: instrumentPath(s),
            label: instruments[s].linkLabel,
          })),
        },
        {
          id: "autres-villes",
          title: ui.cities.othersTitle,
          links: [
            ...cityLinks(locale, slug),
            { href: instrumentPath(), label: ui.instruments.allLink },
          ],
        },
      ]}
    />
  );
}
