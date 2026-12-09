import type { Metadata } from "next";
import { FaqJsonLd } from "@/components/faq/FaqJsonLd";
import { FaqSection } from "@/components/faq/FaqSection";
import { ExploreSection } from "@/components/home/ExploreSection";
import HomeScene from "@/components/home/HomeScene";
import { getContent } from "@/content";
import { jsonLd } from "@/lib/json-ld";
import { resolveLocale, type LangParams } from "@/lib/locale-params";
import { pageMetadata } from "@/lib/page-metadata";
import { homeStructuredData } from "@/lib/structured-data";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return pageMetadata(locale, "/");
}

// Home page. Texts live in content/<lang>/home.ts and content/<lang>/faq.ts
// (editable without touching JSX); the animated scene is components/home.
export default async function Home({ params }: LangParams) {
  const locale = await resolveLocale(params);
  const { home, faq } = getContent(locale);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(homeStructuredData(locale)) }}
      />
      <FaqJsonLd content={faq} />
      <HomeScene
        content={home}
        endSections={
          <>
            <FaqSection content={faq} />
            <ExploreSection locale={locale} />
          </>
        }
      />
    </>
  );
}
