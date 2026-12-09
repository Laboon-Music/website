import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InstrumentPage, instrumentPath } from "@/components/instruments/InstrumentPage";
import { getContent } from "@/content";
import { INSTRUMENT_SLUGS, isInstrumentSlug } from "@/content/fr/instruments";
import { resolveLocale } from "@/lib/locale-params";
import { pageMetadata } from "@/lib/page-metadata";

/**
 * "Find a <musician>" pages (`/trouver-des-musiciens/batteur`…), built at
 * deploy time from content/<lang>/instruments/. Any other slug is a 404.
 * See docs/features/instrument-pages.md.
 */

type Params = { params: Promise<{ lang: string; instrument: string }> };

export function generateStaticParams() {
  return INSTRUMENT_SLUGS.map((instrument) => ({ instrument }));
}

export const dynamicParams = false;

async function resolve({ params }: Params) {
  const locale = await resolveLocale(params);
  const { instrument } = await params;
  if (!isInstrumentSlug(instrument)) notFound();
  return {
    locale,
    slug: instrument,
    content: getContent(locale).instruments[instrument],
  };
}

export async function generateMetadata(props: Params): Promise<Metadata> {
  const { locale, slug, content } = await resolve(props);
  return pageMetadata(locale, instrumentPath(slug), {
    title: content.metaTitle,
    description: content.metaDescription,
  });
}

export default async function Page(props: Params) {
  const { locale, slug } = await resolve(props);
  return <InstrumentPage locale={locale} slug={slug} />;
}
