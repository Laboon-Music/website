import type { Metadata } from "next";
import { getContent } from "@/content";
import { languageAlternates, localePath, type Locale } from "@/lib/i18n";

/** Size of the share image drawn by `app/[lang]/opengraph-image.tsx`. */
export const SHARE_IMAGE_SIZE = { width: 1200, height: 630 };

/**
 * The share image of a language, linked explicitly: Next.js drops the
 * `opengraph-image` file from child pages that set their own `openGraph`.
 * `/opengraph-image` (French) is served without a redirect by `proxy.ts`.
 */
function shareImage(locale: Locale) {
  return {
    url: localePath(locale, "/opengraph-image"),
    type: "image/png",
    ...SHARE_IMAGE_SIZE,
  };
}

/** Open Graph fields every page shares (site name, language). */
export function baseOpenGraph(locale: Locale): NonNullable<Metadata["openGraph"]> {
  return {
    type: "website",
    siteName: getContent(locale).site.name,
    locale: locale === "fr" ? "fr_FR" : "en_GB",
    alternateLocale: locale === "fr" ? ["en_GB"] : ["fr_FR"],
  };
}

type PageTexts = { title?: string; description?: string };

/**
 * Metadata of an indexable page: canonical + hreflang, and its share texts
 * (Open Graph, X) with its own URL. Without texts, the page keeps the site's
 * title and description. E.g. `pageMetadata("en", "/contact", { title })`.
 *
 * Next.js replaces a parent's `openGraph` / `twitter` object as a whole, so
 * this always returns them complete.
 */
export function pageMetadata(
  locale: Locale,
  path: string,
  { title, description }: PageTexts = {},
): Metadata {
  const { site } = getContent(locale);
  const share = {
    title: title ?? site.shareTitle,
    description: description ?? site.description,
  };
  return {
    ...(title && { title }),
    ...(description && { description }),
    alternates: {
      canonical: localePath(locale, path),
      languages: languageAlternates(path),
    },
    openGraph: {
      ...baseOpenGraph(locale),
      ...share,
      url: localePath(locale, path),
      images: [shareImage(locale)],
    },
    twitter: { card: "summary_large_image", ...share, images: [shareImage(locale)] },
  };
}

/** Pages that must not be indexed (embeds, account links, confirmation). */
export const NOINDEX: Metadata["robots"] = { index: false, follow: false };
