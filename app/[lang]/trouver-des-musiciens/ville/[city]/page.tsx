import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CityPage } from "@/components/cities/CityPage";
import { cityPath } from "@/components/cities/city-links";
import { getContent } from "@/content";
import { CITY_SLUGS, isCitySlug } from "@/content/fr/cities";
import { resolveLocale } from "@/lib/locale-params";
import { pageMetadata } from "@/lib/page-metadata";

/**
 * "Musicians in <city>" pages (`/trouver-des-musiciens/ville/lyon`…), built at
 * deploy time. Any other slug is a 404. See docs/features/city-pages.md.
 */

type Params = { params: Promise<{ lang: string; city: string }> };

export function generateStaticParams() {
  return CITY_SLUGS.map((city) => ({ city }));
}

export const dynamicParams = false;

async function resolve({ params }: Params) {
  const locale = await resolveLocale(params);
  const { city } = await params;
  if (!isCitySlug(city)) notFound();
  return { locale, slug: city };
}

export async function generateMetadata(props: Params): Promise<Metadata> {
  const { locale, slug } = await resolve(props);
  const { metaTitle, metaDescription } = getContent(locale).cities[slug];
  return pageMetadata(locale, cityPath(slug), {
    title: metaTitle,
    description: metaDescription,
  });
}

export default async function Page(props: Params) {
  return <CityPage {...await resolve(props)} />;
}
