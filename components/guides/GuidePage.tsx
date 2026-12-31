import { GuideArticle, GuideHub } from "@/components/guides/GuideTemplate";
import { instrumentPath } from "@/components/instruments/InstrumentPage";
import { getContent } from "@/content";
import type { GuideSlug } from "@/content/fr/guides";
import type { Locale } from "@/lib/i18n";

// Guides for musicians ("Comment monter un groupe"…), built on the shared guide
// template. Texts in content/<lang>/guides/. See docs/features/guides.md.

/** Path of a guide, without language prefix (the hub when no slug). */
export function guidePath(slug?: GuideSlug): string {
  return slug ? `/guides/${slug}` : "/guides";
}

/** Breadcrumb step of the hub, named like the footer link. */
function hubCrumb(locale: Locale) {
  return { name: getContent(locale).ui.footer.guides, path: guidePath() };
}

function slugs(locale: Locale): GuideSlug[] {
  return Object.keys(getContent(locale).guides) as GuideSlug[];
}

/** One guide, ending with links to the other guides, the hub and the musicians hub. */
export function GuidePage({ locale, slug }: { locale: Locale; slug: GuideSlug }) {
  const { ui, guides } = getContent(locale);
  const others = slugs(locale).filter((s): boolean => s !== slug);
  return (
    <GuideArticle
      locale={locale}
      breadcrumb={[
        hubCrumb(locale),
        { name: guides[slug].linkLabel, path: guidePath(slug) },
      ]}
      content={guides[slug]}
      faqTitle={ui.guides.faqTitle}
      related={[
        {
          id: "autres-guides",
          title: ui.guides.othersTitle,
          links: [
            ...others.map((s) => ({ href: guidePath(s), label: guides[s].linkLabel })),
            { href: guidePath(), label: ui.guides.allLink },
            { href: instrumentPath(), label: ui.guides.musiciansLink },
          ],
        },
      ]}
    />
  );
}

/** Hub page `/guides`: one card per guide. */
export function GuidesHub({ locale }: { locale: Locale }) {
  const { ui, guides } = getContent(locale);
  return (
    <GuideHub
      locale={locale}
      breadcrumb={[hubCrumb(locale)]}
      texts={ui.guides.hub}
      pages={slugs(locale).map((s) => ({
        href: guidePath(s),
        label: guides[s].linkLabel,
        summary: guides[s].summary,
      }))}
    />
  );
}
