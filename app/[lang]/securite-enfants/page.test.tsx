import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LocaleProvider } from "@/components/i18n/LocaleProvider";
import { getContent } from "@/content";
import { LOCALES, type Locale } from "@/lib/i18n";
import { CONTACT_EMAIL } from "@/lib/site";
import { frenchSpacing as typo } from "@/lib/typography";
import { langParams } from "@/tests/params";
import Page, { generateMetadata } from "./page";

// Child safety standards page (Google Play policy): static, no API.
// See docs/features/child-safety.md.

vi.mock("next/navigation", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next/navigation")>()),
  usePathname: () => "/securite-enfants",
  useRouter: () => ({ push: vi.fn() }),
}));

async function renderPage(locale: Locale) {
  return render(
    <LocaleProvider locale={locale}>{await Page(langParams(locale))}</LocaleProvider>,
  );
}

const section = (id: string) => {
  const element = document.getElementById(id);
  if (!element) throw new Error(`No section #${id}`);
  return within(element);
};

describe.each(LOCALES)("child safety standards in %s", (locale) => {
  const { childSafety, ui } = getContent(locale);
  const en = locale === "en";
  const prefix = en ? "/en" : "";

  it("has its title, inside the site chrome", async () => {
    await renderPage(locale);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      typo(childSafety.title),
    );
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("explicitly prohibits child sexual abuse and exploitation", async () => {
    await renderPage(locale);
    expect(section("interdiction").getByText(/CSAE/)).toBeInTheDocument();
  });

  it("explains how to report an ad, a person and a message in the app", async () => {
    await renderPage(locale);
    const report = section("signaler");
    for (const what of en
      ? ["An ad", "A person", "A message"]
      : ["Une annonce", "Une personne", "Un message"]) {
      expect(report.getByText(new RegExp(`^${what}`))).toHaveTextContent(
        en ? "“Report”" : "« Signaler »",
      );
    }
  });

  it("explains removal, ban and the report to the authorities (PHAROS, NCMEC)", async () => {
    await renderPage(locale);
    const handling = section("traitement");
    expect(handling.getByText(en ? /removed/ : /retiré/)).toBeInTheDocument();
    expect(handling.getByText(en ? /banned/ : /banni/)).toBeInTheDocument();
    expect(handling.getByRole("link", { name: "PHAROS" })).toHaveAttribute(
      "href",
      "https://www.internet-signalement.gouv.fr",
    );
    expect(handling.getByRole("link", { name: "NCMEC" })).toHaveAttribute(
      "href",
      "https://report.cybertip.org",
    );
  });

  it("gives the dedicated contact address", async () => {
    await renderPage(locale);
    expect(section("contact").getByRole("link", { name: CONTACT_EMAIL })).toHaveAttribute(
      "href",
      `mailto:${CONTACT_EMAIL}`,
    );
  });

  it("is linked from the footer", async () => {
    await renderPage(locale);
    expect(screen.getByRole("link", { name: ui.footer.childSafety })).toHaveAttribute(
      "href",
      `${prefix}/securite-enfants`,
    );
  });

  it("has its own title, description and canonical address", async () => {
    const meta = await generateMetadata(langParams(locale));
    expect(meta.title).toBe(childSafety.metaTitle);
    expect(meta.description).toBe(childSafety.metaDescription);
    expect(meta.alternates?.canonical).toBe(`${prefix}/securite-enfants`);
    expect(childSafety.metaDescription.length).toBeLessThanOrEqual(160);
  });
});
