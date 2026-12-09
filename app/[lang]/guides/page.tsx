import type { Metadata } from "next";
import { GuidesHub, guidePath } from "@/components/guides/GuidePage";
import { getContent } from "@/content";
import { resolveLocale, type LangParams } from "@/lib/locale-params";
import { pageMetadata } from "@/lib/page-metadata";

// Hub of the guides for musicians. See docs/features/guides.md.

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { hub } = getContent(locale).ui.guides;
  return pageMetadata(locale, guidePath(), {
    title: hub.metaTitle,
    description: hub.metaDescription,
  });
}

export default async function Page({ params }: LangParams) {
  return <GuidesHub locale={await resolveLocale(params)} />;
}
