import type { Metadata } from "next";
import { InstrumentsHub, instrumentPath } from "@/components/instruments/InstrumentPage";
import { getContent } from "@/content";
import { resolveLocale, type LangParams } from "@/lib/locale-params";
import { pageMetadata } from "@/lib/page-metadata";

// Hub of the "Find a <musician>" pages. See docs/features/instrument-pages.md.

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { hub } = getContent(locale).ui.instruments;
  return pageMetadata(locale, instrumentPath(), {
    title: hub.metaTitle,
    description: hub.metaDescription,
  });
}

export default async function Page({ params }: LangParams) {
  return <InstrumentsHub locale={await resolveLocale(params)} />;
}
