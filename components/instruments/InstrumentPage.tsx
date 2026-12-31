import { cityLinks } from "@/components/cities/city-links";
import { GuideArticle, GuideHub } from "@/components/guides/GuideTemplate";
import { getContent } from "@/content";
import type { InstrumentSlug } from "@/content/fr/instruments";
import type { Locale } from "@/lib/i18n";

// "Find a <musician>" pages, built on the shared guide template.
// Texts in content/<lang>/instruments/. See docs/features/instrument-pages.md.

/** Path of an instrument page, without language prefix (the hub when no slug). */
export function instrumentPath(slug?: InstrumentSlug): string {
  return slug ? `/trouver-des-musiciens/${slug}` : "/trouver-des-musiciens";
}

/** Breadcrumb step of the hub, named like the footer link. */
function hubCrumb(locale: Locale) {
  return { name: getContent(locale).ui.footer.musicians, path: instrumentPath() };
}

function slugs(locale: Locale): InstrumentSlug[] {
  return Object.keys(getContent(locale).instruments) as InstrumentSlug[];
}

/** One instrument page, ending with links to the other instrument pages and the hub. */
export function InstrumentPage({
  locale,
  slug,
}: {
  locale: Locale;
  slug: InstrumentSlug;
}) {
  const { ui, instruments } = getContent(locale);
  const others = slugs(locale).filter((s): boolean => s !== slug);
  return (
    <GuideArticle
      locale={locale}
      breadcrumb={[
        hubCrumb(locale),
        { name: instruments[slug].linkLabel, path: instrumentPath(slug) },
      ]}
      content={instruments[slug]}
      faqTitle={ui.instruments.faqTitle}
      related={[
        {
          id: "autres-musiciens",
          title: ui.instruments.othersTitle,
          links: [
            ...others.map((s) => ({
              href: instrumentPath(s),
              label: instruments[s].linkLabel,
            })),
            { href: instrumentPath(), label: ui.instruments.allLink },
          ],
        },
      ]}
    />
  );
}

/** Hub page `/trouver-des-musiciens`: one card per instrument page. */
export function InstrumentsHub({ locale }: { locale: Locale }) {
  const { ui, instruments } = getContent(locale);
  return (
    <GuideHub
      locale={locale}
      breadcrumb={[hubCrumb(locale)]}
      texts={ui.instruments.hub}
      pages={slugs(locale).map((s) => ({
        href: instrumentPath(s),
        label: instruments[s].linkLabel,
        summary: instruments[s].summary,
      }))}
      related={{
        id: "villes",
        title: ui.cities.hubTitle,
        links: cityLinks(locale),
      }}
    />
  );
}
