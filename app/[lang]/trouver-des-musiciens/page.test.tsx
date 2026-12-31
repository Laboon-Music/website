import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LocaleProvider } from "@/components/i18n/LocaleProvider";
import { getContent } from "@/content";
import { CITY_SLUGS } from "@/content/fr/cities";
import { INSTRUMENT_SLUGS } from "@/content/fr/instruments";
import { LOCALES, type Locale } from "@/lib/i18n";
import { frenchSpacing as typo } from "@/lib/typography";
import { axeViolations } from "@/tests/axe";
import { breadcrumbTrail } from "@/tests/structured-data";
import Page, { generateMetadata } from "./page";

vi.mock("next/navigation", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next/navigation")>()),
  usePathname: () => "/trouver-des-musiciens",
  useRouter: () => ({ push: vi.fn() }),
}));

const props = (lang: string) => ({ params: Promise.resolve({ lang }) });

async function renderHub(locale: Locale) {
  return render(
    <LocaleProvider locale={locale}>{await Page(props(locale))}</LocaleProvider>,
  );
}

describe.each(LOCALES)("musicians hub in %s", (locale) => {
  const { ui, instruments, cities } = getContent(locale);
  const prefix = locale === "en" ? "/en" : "";

  it("links to every instrument page, with its summary", async () => {
    await renderHub(locale);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      typo(ui.instruments.hub.title),
    );
    for (const slug of INSTRUMENT_SLUGS) {
      const link = screen.getByRole("link", { name: typo(instruments[slug].linkLabel) });
      expect(link).toHaveAttribute("href", `${prefix}/trouver-des-musiciens/${slug}`);
    }
  });

  it("links to every city page", async () => {
    await renderHub(locale);
    for (const slug of CITY_SLUGS) {
      expect(screen.getByRole("link", { name: cities[slug].linkLabel })).toHaveAttribute(
        "href",
        `${prefix}/trouver-des-musiciens/ville/${slug}`,
      );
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
    expect(meta.title).toBe(ui.instruments.hub.metaTitle);
    expect(meta.description).toBe(ui.instruments.hub.metaDescription);
    expect(meta.alternates?.canonical).toBe(`${prefix}/trouver-des-musiciens`);
    expect(ui.instruments.hub.metaDescription.length).toBeLessThanOrEqual(160);
  });

  it("declares its breadcrumb trail to search engines", async () => {
    await renderHub(locale);
    const { site, ui: texts } = getContent(locale);
    const home = `https://www.laboon-app.com${prefix || "/"}`;
    expect(breadcrumbTrail()).toEqual([
      [site.name, home],
      [
        texts.footer.musicians,
        `https://www.laboon-app.com${prefix}/trouver-des-musiciens`,
      ],
    ]);
  });

  it("has no accessibility violation", async () => {
    await renderHub(locale);
    expect(await axeViolations()).toEqual([]);
  });
});
