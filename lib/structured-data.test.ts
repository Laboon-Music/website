import { describe, expect, it } from "vitest";
import { homeStructuredData } from "./structured-data";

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
