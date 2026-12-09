import { describe, expect, it } from "vitest";
import { breadcrumbStructuredData, homeStructuredData } from "./structured-data";

describe("homeStructuredData", () => {
  it("describes the organisation with its logo, in the page's language", () => {
    const [organization] = homeStructuredData("en");
    expect(organization).toMatchObject({
      "@type": "Organization",
      name: "Laboon",
      url: "https://www.laboon-app.com/en",
      logo: "https://www.laboon-app.com/icon.png",
    });
  });

  it.each(["fr", "en"] as const)(
    "names the website at the domain root (%s), as Google requires",
    (locale) => {
      const website = homeStructuredData(locale)[1];
      expect(website).toMatchObject({
        "@type": "WebSite",
        name: "Laboon",
        url: "https://www.laboon-app.com/",
        inLanguage: locale,
      });
    },
  );
});

describe("breadcrumbStructuredData", () => {
  const trail = [
    { name: "Laboon", path: "/" },
    { name: "Guides", path: "/guides" },
  ];

  it("numbers the steps from 1 with absolute addresses", () => {
    expect(breadcrumbStructuredData("fr", trail)).toEqual({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Laboon",
          item: "https://www.laboon-app.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Guides",
          item: "https://www.laboon-app.com/guides",
        },
      ],
    });
  });

  it("adds the language prefix in English", () => {
    const items = breadcrumbStructuredData("en", trail).itemListElement;
    expect(items.map((item) => item.item)).toEqual([
      "https://www.laboon-app.com/en",
      "https://www.laboon-app.com/en/guides",
    ]);
  });
});
