import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LocaleProvider } from "@/components/i18n/LocaleProvider";
import { getContent } from "@/content";
import { GUIDE_SLUGS } from "@/content/fr/guides";
import { LOCALES, type Locale } from "@/lib/i18n";
import { frenchSpacing as typo } from "@/lib/typography";
import { axeViolations } from "@/tests/axe";
import { breadcrumbTrail } from "@/tests/structured-data";
import Page, { generateMetadata } from "./page";

vi.mock("next/navigation", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next/navigation")>()),
  usePathname: () => "/guides",
  useRouter: () => ({ push: vi.fn() }),
}));

const props = (lang: string) => ({ params: Promise.resolve({ lang }) });

async function renderHub(locale: Locale) {
  return render(
    <LocaleProvider locale={locale}>{await Page(props(locale))}</LocaleProvider>,
  );
}

describe.each(LOCALES)("guides hub in %s", (locale) => {
  const { ui, guides } = getContent(locale);
  const prefix = locale === "en" ? "/en" : "";

  it("links to every guide, with its summary", async () => {
    await renderHub(locale);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      typo(ui.guides.hub.title),
    );
    for (const slug of GUIDE_SLUGS) {
      const link = screen.getByRole("link", { name: typo(guides[slug].linkLabel) });
      expect(link).toHaveAttribute("href", `${prefix}/guides/${slug}`);
    }
  });

  it("ends with a signup form targeted by the header's button", async () => {
    await renderHub(locale);
    expect(document.getElementById("inscription")).toContainElement(
      screen.getByRole("button", { name: getContent(locale).home.signup.submit }),
    );
    expect(screen.getByRole("link", { name: ui.header.join })).toHaveAttribute(
      "href",
      "#inscription",
    );
  });

  it("has its own title, description and canonical address", async () => {
    const meta = await generateMetadata(props(locale));
    expect(meta.title).toBe(ui.guides.hub.metaTitle);
    expect(meta.description).toBe(ui.guides.hub.metaDescription);
    expect(meta.alternates?.canonical).toBe(`${prefix}/guides`);
    expect(ui.guides.hub.metaDescription.length).toBeLessThanOrEqual(160);
  });

  it("declares its breadcrumb trail to search engines", async () => {
    await renderHub(locale);
    const { site, ui: texts } = getContent(locale);
    const home = `https://www.laboon-app.com${prefix || "/"}`;
    expect(breadcrumbTrail()).toEqual([
      [site.name, home],
      [texts.footer.guides, `https://www.laboon-app.com${prefix}/guides`],
    ]);
  });

  it("has no accessibility violation", async () => {
    await renderHub(locale);
    expect(await axeViolations()).toEqual([]);
  });
});
