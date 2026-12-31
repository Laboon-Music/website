import { describe, expect, it } from "vitest";
import { CITY_SLUGS } from "@/content/fr/cities";
import { GUIDE_SLUGS } from "@/content/fr/guides";
import { INSTRUMENT_SLUGS } from "@/content/fr/instruments";
import { LEGAL_SLUGS } from "@/lib/legal-slugs";
import sitemap from "./sitemap";

describe("sitemap", () => {
  const urls = sitemap().map((entry) => entry.url);

  it("lists the home and contact pages on the canonical domain", () => {
    expect(urls).toContain("https://www.laboon-app.com/");
    expect(urls).toContain("https://www.laboon-app.com/contact");
  });

  it("lists every instrument page in both languages", () => {
    for (const slug of INSTRUMENT_SLUGS) {
      expect(urls).toContain(`https://www.laboon-app.com/trouver-des-musiciens/${slug}`);
      expect(urls).toContain(
        `https://www.laboon-app.com/en/trouver-des-musiciens/${slug}`,
      );
    }
  });

  it("lists every city page in both languages", () => {
    for (const slug of CITY_SLUGS) {
      const path = `trouver-des-musiciens/ville/${slug}`;
      expect(urls).toContain(`https://www.laboon-app.com/${path}`);
      expect(urls).toContain(`https://www.laboon-app.com/en/${path}`);
    }
  });

  it("lists the guides hub and every guide in both languages", () => {
    expect(urls).toContain("https://www.laboon-app.com/guides");
    for (const slug of GUIDE_SLUGS) {
      expect(urls).toContain(`https://www.laboon-app.com/guides/${slug}`);
      expect(urls).toContain(`https://www.laboon-app.com/en/guides/${slug}`);
    }
  });

  it("lists every legal document", () => {
    for (const slug of LEGAL_SLUGS) {
      expect(urls).toContain(`https://www.laboon-app.com/${slug}`);
    }
  });

  it("lists the child safety standards page in both languages", () => {
    expect(urls).toContain("https://www.laboon-app.com/securite-enfants");
    expect(urls).toContain("https://www.laboon-app.com/en/securite-enfants");
  });

  it("does not list the terms of sale (out of V1)", () => {
    expect(urls.some((u) => u.includes("cgv"))).toBe(false);
  });

  it("lists every page in French and English, each pointing to the other (hreflang)", () => {
    const entries = sitemap();
    const contactEn = entries.find(
      (e) => e.url === "https://www.laboon-app.com/en/contact",
    );
    expect(contactEn?.alternates?.languages).toEqual({
      fr: "https://www.laboon-app.com/contact",
      en: "https://www.laboon-app.com/en/contact",
    });
    expect(urls).toContain("https://www.laboon-app.com/en");
    for (const slug of LEGAL_SLUGS) {
      expect(urls).toContain(`https://www.laboon-app.com/en/${slug}`);
    }
  });

  it("never lists non-indexable pages", () => {
    expect(
      urls.some((u) =>
        /\/(api|legal|faq\/embed|reset-password|confirm-email|inscription-confirmee|inscription-envoyee)/.test(
          u,
        ),
      ),
    ).toBe(false);
  });
});
