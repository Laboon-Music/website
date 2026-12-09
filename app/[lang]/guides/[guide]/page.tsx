import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuidePage, guidePath } from "@/components/guides/GuidePage";
import { getContent } from "@/content";
import { GUIDE_SLUGS, isGuideSlug } from "@/content/fr/guides";
import { resolveLocale } from "@/lib/locale-params";
import { pageMetadata } from "@/lib/page-metadata";

/**
 * Guides for musicians (`/guides/monter-un-groupe`…), built at deploy time from
 * content/<lang>/guides/. Any other slug is a 404. See docs/features/guides.md.
 */

type Params = { params: Promise<{ lang: string; guide: string }> };

export function generateStaticParams() {
  return GUIDE_SLUGS.map((guide) => ({ guide }));
}

export const dynamicParams = false;

async function resolve({ params }: Params) {
  const locale = await resolveLocale(params);
  const { guide } = await params;
  if (!isGuideSlug(guide)) notFound();
  return { locale, slug: guide, content: getContent(locale).guides[guide] };
}

export async function generateMetadata(props: Params): Promise<Metadata> {
  const { locale, slug, content } = await resolve(props);
  return pageMetadata(locale, guidePath(slug), {
    title: content.metaTitle,
    description: content.metaDescription,
  });
}

export default async function Page(props: Params) {
  const { locale, slug } = await resolve(props);
  return <GuidePage locale={locale} slug={slug} />;
}
