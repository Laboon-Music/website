import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LocaleProvider } from "@/components/i18n/LocaleProvider";
import { getContent } from "@/content";
import { CITY_SLUGS, type CitySlug } from "@/content/fr/cities";
import { INSTRUMENT_SLUGS } from "@/content/fr/instruments";
import { PLACES } from "@/content/places";
import { LOCALES, type Locale } from "@/lib/i18n";
import { frenchSpacing as typo } from "@/lib/typography";
import { axeViolations } from "@/tests/axe";
import { breadcrumbTrail } from "@/tests/structured-data";
import Page, { dynamicParams, generateMetadata, generateStaticParams } from "./page";

vi.mock("next/navigation", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next/navigation")>()),
  usePathname: () => "/trouver-des-musiciens/ville/lyon",
  useRouter: () => ({ push: vi.fn() }),
}));

const NOT_FOUND = "NEXT_HTTP_ERROR_FALLBACK;404";
const props = (lang: string, city: string) => ({
  params: Promise.resolve({ lang, city }),
});

async function renderPage(locale: Locale, slug: CitySlug) {
  return render(
    <LocaleProvider locale={locale}>{await Page(props(locale, slug))}</LocaleProvider>,
  );
}

describe("city pages", () => {
  it("are all built at deploy time, and any other slug is a 404", async () => {
    expect(generateStaticParams()).toEqual(CITY_SLUGS.map((city) => ({ city })));
    expect(dynamicParams).toBe(false);
    await expect(Page(props("fr", "atlantis"))).rejects.toThrow(NOT_FOUND);
    await expect(generateMetadata(props("fr", "toString"))).rejects.toThrow(NOT_FOUND);
  });

  describe.each(LOCALES)("in %s", (locale) => {
    const { ui, cities, site } = getContent(locale);
    const prefix = locale === "en" ? "/en" : "";

    describe.each(CITY_SLUGS)("%s", (slug) => {
      const content = cities[slug];
      const path = `/trouver-des-musiciens/ville/${slug}`;

      it("shows the title, the FAQ, a signup form and every place with its link", async () => {
        await renderPage(locale, slug);
        expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
          typo(content.title),
        );
        for (const place of PLACES[slug]) {
          const { title } = content.places[place.kind];
          const heading = screen.getByRole("heading", { level: 2, name: typo(title) });
          const link = within(heading.parentElement!).getByRole("link", {
            name: typo(place.name),
          });
          expect(link).toHaveAttribute("href", place.url);
          expect(link.closest("li")).toHaveTextContent(place.area);
        }
        for (const item of content.faq) {
          expect(screen.getByText(item.question)).toBeInTheDocument();
        }
        expect(document.getElementById("inscription")).toContainElement(
          screen.getByRole("button", { name: getContent(locale).home.signup.submit }),
        );
      });

      it("only shows the categories that have places", async () => {
        await renderPage(locale, slug);
        for (const [kind, { title }] of Object.entries(content.places)) {
          const shown = screen.queryByRole("heading", { level: 2, name: typo(title) });
          expect(shown !== null, kind).toBe(PLACES[slug].some((p) => p.kind === kind));
        }
      });

      it("credits OpenStreetMap", async () => {
        await renderPage(locale, slug);
        expect(screen.getByRole("link", { name: "OpenStreetMap" })).toHaveAttribute(
          "href",
          "https://www.openstreetmap.org/copyright",
        );
      });

      it("links to the instrument pages, the other cities and the hub", async () => {
        await renderPage(locale, slug);
        const hrefs = (name: string) =>
          within(screen.getByRole("navigation", { name: typo(name) }))
            .getAllByRole("link")
            .map((a) => a.getAttribute("href"));
        const base = `${prefix}/trouver-des-musiciens`;
        expect(hrefs(ui.cities.musiciansTitle)).toEqual(
          INSTRUMENT_SLUGS.map((s) => `${base}/${s}`),
        );
        expect(hrefs(ui.cities.othersTitle)).toEqual([
          ...CITY_SLUGS.filter((s): boolean => s !== slug).map(
            (s) => `${base}/ville/${s}`,
          ),
          base,
        ]);
      });

      it("has its own title, description, canonical address and breadcrumb", async () => {
        const meta = await generateMetadata(props(locale, slug));
        expect(meta.title).toBe(content.metaTitle);
        expect(meta.description).toBe(content.metaDescription);
        expect(content.metaDescription.length).toBeLessThanOrEqual(160);
        expect(meta.alternates?.canonical).toBe(`${prefix}${path}`);
        await renderPage(locale, slug);
        const domain = "https://www.laboon-app.com";
        expect(breadcrumbTrail()).toEqual([
          [site.name, `${domain}${prefix || "/"}`],
          [ui.footer.musicians, `${domain}${prefix}/trouver-des-musiciens`],
          [content.linkLabel, `${domain}${prefix}${path}`],
        ]);
      });

      it("has no accessibility violation", async () => {
        await renderPage(locale, slug);
        expect(await axeViolations()).toEqual([]);
      });
    });
  });
});
