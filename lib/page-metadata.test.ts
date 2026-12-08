import { describe, expect, it } from "vitest";
import { getContent } from "@/content";
import { pageMetadata } from "./page-metadata";

describe("pageMetadata", () => {
  it("gives a page its own share texts and URL, keeping the site-wide fields", () => {
    const meta = pageMetadata("en", "/contact", {
      title: "Contact — Laboon",
      description: "Write to us.",
    });
    expect(meta.title).toBe("Contact — Laboon");
    expect(meta.description).toBe("Write to us.");
    expect(meta.openGraph).toMatchObject({
      url: "/en/contact",
      title: "Contact — Laboon",
      description: "Write to us.",
      siteName: "Laboon",
      type: "website",
      locale: "en_GB",
      alternateLocale: ["fr_FR"],
      images: [{ url: "/en/opengraph-image", width: 1200, height: 630 }],
    });
    expect(meta.twitter).toMatchObject({
      card: "summary_large_image",
      title: "Contact — Laboon",
      description: "Write to us.",
    });
  });

  it("sets the canonical address and hreflang alternates", () => {
    expect(pageMetadata("fr", "/contact").alternates).toEqual({
      canonical: "/contact",
      languages: { fr: "/contact", en: "/en/contact", "x-default": "/contact" },
    });
  });

  it("falls back to the site's share texts and keeps the layout's title", () => {
    const { site } = getContent("fr");
    const meta = pageMetadata("fr", "/");
    expect(meta).not.toHaveProperty("title");
    expect(meta).not.toHaveProperty("description");
    expect(meta.openGraph).toMatchObject({
      url: "/",
      title: site.shareTitle,
      description: site.description,
      locale: "fr_FR",
      images: [{ url: "/opengraph-image" }],
    });
  });
});
