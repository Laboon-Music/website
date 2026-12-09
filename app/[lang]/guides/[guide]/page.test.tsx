import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LocaleProvider } from "@/components/i18n/LocaleProvider";
import { getContent } from "@/content";
import { GUIDE_SLUGS } from "@/content/fr/guides";
import { LOCALES, type Locale } from "@/lib/i18n";
import { frenchSpacing as typo } from "@/lib/typography";
import { axeViolations } from "@/tests/axe";
import { breadcrumbTrail } from "@/tests/structured-data";
import Page, { dynamicParams, generateMetadata, generateStaticParams } from "./page";

vi.mock("next/navigation", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next/navigation")>()),
  usePathname: () => "/guides/monter-un-groupe",
  useRouter: () => ({ push: vi.fn() }),
}));

const NOT_FOUND = "NEXT_HTTP_ERROR_FALLBACK;404";
const props = (lang: string, guide: string) => ({
  params: Promise.resolve({ lang, guide }),
});

async function renderPage(locale: Locale, slug: string) {
  return render(
    <LocaleProvider locale={locale}>{await Page(props(locale, slug))}</LocaleProvider>,
  );
}

describe("guides", () => {
  it("are all built at deploy time, and any other slug is a 404", async () => {
    expect(generateStaticParams()).toEqual(GUIDE_SLUGS.map((guide) => ({ guide })));
    expect(dynamicParams).toBe(false);
    await expect(Page(props("fr", "kazoo"))).rejects.toThrow(NOT_FOUND);
    await expect(generateMetadata(props("fr", "toString"))).rejects.toThrow(NOT_FOUND);
  });

  describe.each(LOCALES)("in %s", (locale) => {
    describe.each(GUIDE_SLUGS)("%s", (slug) => {
      const content = getContent(locale).guides[slug];
      const { ui } = getContent(locale);

      it("shows the title, every section, the FAQ and a signup form", async () => {
        await renderPage(locale, slug);
        expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
          typo(content.title),
        );
        for (const section of content.sections) {
          expect(
            screen.getByRole("heading", { level: 2, name: typo(section.title) }),
          ).toBeInTheDocument();
        }
        expect(
          screen.getByRole("heading", { level: 2, name: ui.guides.faqTitle }),
        ).toBeInTheDocument();
        for (const item of content.faq) {
          // getByText collapses the no-break space into a plain space.
          expect(screen.getByText(item.question)).toBeInTheDocument();
        }
        const signup = document.getElementById("inscription")!;
        expect(within(signup).getByRole("heading", { level: 2 })).toHaveTextContent(
          content.signup.title,
        );
        expect(
          within(signup).getByRole("button", {
            name: getContent(locale).home.signup.submit,
          }),
        ).toBeInTheDocument();
      });

      it("sends the header's sign-up button to the form of the page", async () => {
        await renderPage(locale, slug);
        expect(screen.getByRole("link", { name: ui.header.join })).toHaveAttribute(
          "href",
          "#inscription",
        );
      });

      it("has its own title, description, canonical address and hreflang", async () => {
        const meta = await generateMetadata(props(locale, slug));
        const path = `/guides/${slug}`;
        expect(meta.title).toBe(content.metaTitle);
        expect(meta.description).toBe(content.metaDescription);
        expect(meta.alternates?.canonical).toBe(locale === "en" ? `/en${path}` : path);
        expect(meta.alternates?.languages).toMatchObject({ fr: path, en: `/en${path}` });
        expect(meta.openGraph).toMatchObject({ title: content.metaTitle });
      });

      it("keeps its search description short enough for Google (≤ 160 characters)", () => {
        expect(content.metaDescription.length).toBeLessThanOrEqual(160);
      });

      it("links to every other guide, the guides hub and the musicians hub", async () => {
        await renderPage(locale, slug);
        const nav = screen.getByRole("navigation", {
          name: typo(ui.guides.othersTitle),
        });
        const hrefs = within(nav)
          .getAllByRole("link")
          .map((a) => a.getAttribute("href"));
        const prefix = locale === "en" ? "/en" : "";
        expect(hrefs).toEqual([
          ...GUIDE_SLUGS.filter((s) => s !== slug).map((s) => `${prefix}/guides/${s}`),
          `${prefix}/guides`,
          `${prefix}/trouver-des-musiciens`,
        ]);
      });

      it("declares its breadcrumb trail to search engines", async () => {
        await renderPage(locale, slug);
        const { site } = getContent(locale);
        const prefix = locale === "en" ? "/en" : "";
        expect(breadcrumbTrail()).toEqual([
          [site.name, `https://www.laboon-app.com${prefix || "/"}`],
          [ui.footer.guides, `https://www.laboon-app.com${prefix}/guides`],
          [content.linkLabel, `https://www.laboon-app.com${prefix}/guides/${slug}`],
        ]);
      });

      it("has no accessibility violation", async () => {
        await renderPage(locale, slug);
        expect(await axeViolations()).toEqual([]);
      });
    });
  });
});
