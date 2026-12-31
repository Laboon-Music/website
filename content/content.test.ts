import { describe, expect, it } from "vitest";
import type { GuidePageContent } from "./fr/guide-page";
import { getContent } from "./index";
import { PLACES } from "./places";

// Both languages must say the same things: same keys, same placeholders, same
// links, nothing left empty. (The types already force the same shape.)

function leaves(value: unknown, path = ""): [string, string][] {
  if (typeof value === "string") return [[path, value]];
  if (Array.isArray(value)) return value.flatMap((v, i) => leaves(v, `${path}[${i}]`));
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([k, v]) =>
      leaves(v, path ? `${path}.${k}` : k),
    );
  }
  return [];
}

const placeholders = (text: string) =>
  [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
const links = (text: string) =>
  [...text.matchAll(/\]\(([^)\s]+)\)/g)].map((m) =>
    m[1].replace(/^https?:\/\/[^/]+/, ""),
  );

describe.each(["home", "faq", "site", "ui", "instruments", "guides", "cities"] as const)(
  "%s texts",
  (section) => {
    const fr = leaves(getContent("fr")[section]);
    const en = leaves(getContent("en")[section]);

    it("has the same keys in French and English", () => {
      expect(en.map(([path]) => path)).toEqual(fr.map(([path]) => path));
    });

    it("has no empty text", () => {
      for (const [path, text] of [...fr, ...en]) expect(text.trim(), path).not.toBe("");
    });

    it("keeps the same {placeholders} and links in both languages", () => {
      fr.forEach(([path, text], i) => {
        expect(placeholders(en[i][1]), path).toEqual(placeholders(text));
        expect(links(en[i][1]), path).toEqual(links(text));
      });
    });
  },
);

describe("English really is translated", () => {
  it("does not copy the French home texts", () => {
    const fr = getContent("fr").home;
    const en = getContent("en").home;
    expect(en.hero.title).not.toBe(fr.hero.title);
    expect(en.manifesto.text).not.toBe(fr.manifesto.text);
    expect(en.finalCta.title).not.toBe(fr.finalCta.title);
  });

  it.each(["instruments", "guides"] as const)(
    "does not copy the French %s",
    (collection) => {
      const fr: Record<string, GuidePageContent> = getContent("fr")[collection];
      const en: Record<string, GuidePageContent> = getContent("en")[collection];
      for (const [slug, page] of Object.entries(fr)) {
        const english = en[slug];
        expect(english.title, slug).not.toBe(page.title);
        expect(english.sections[0].paragraphs[0], slug).not.toBe(
          page.sections[0].paragraphs[0],
        );
      }
    },
  );
});

describe("city pages texts", () => {
  const { cities } = getContent("fr");

  // Near-identical pages are "doorway pages" for Google: each city has its own texts.
  it.each(["fr", "en"] as const)("share no text between two cities in %s", (locale) => {
    const texts = Object.values(getContent(locale).cities).flatMap((city) =>
      leaves(city).map(([, text]) => text),
    );
    expect(texts.filter((text, i) => texts.indexOf(text) !== i)).toEqual([]);
  });

  it("are translated into English", () => {
    for (const slug of Object.keys(cities) as (keyof typeof cities)[]) {
      const en = getContent("en").cities[slug];
      expect(en.title).not.toBe(cities[slug].title);
      expect(en.scene.paragraphs[0]).not.toBe(cities[slug].scene.paragraphs[0]);
    }
  });
});

describe("places of the city pages", () => {
  const all = Object.entries(PLACES).flatMap(([city, places]) =>
    places.map((place) => ({ city, ...place })),
  );

  it("give every city enough places to be useful, rehearsal studios included", () => {
    for (const [city, places] of Object.entries(PLACES)) {
      expect(places.length, city).toBeGreaterThanOrEqual(8);
      expect(places.filter((p) => p.kind === "studio").length, city).toBeGreaterThan(1);
    }
  });

  it("are listed once per city and category, with a link and both languages", () => {
    const keys = all.map((p) => `${p.city} ${p.kind} ${p.name}`);
    expect(new Set(keys).size).toBe(keys.length);
    for (const place of all) {
      expect(place.url, place.name).toMatch(/^https?:\/\/[^\s()]+$/);
      expect(place.what.fr, place.name).toMatch(/[^.]$/);
      expect(place.what.en, place.name).toMatch(/[^.]$/);
      expect(place.name).not.toMatch(/[[\]]/);
    }
  });

  it("never publish a phone number or an e-mail address", () => {
    for (const place of all) {
      const text = `${place.name} ${place.area} ${place.what.fr} ${place.what.en}`;
      expect(text, place.name).not.toMatch(/@|(\d[ .]?){9,}/);
    }
  });
});

describe("links of the instrument pages, guides and city pages", () => {
  it("only link to instrument pages, guides and city pages that exist", () => {
    const fr = getContent("fr");
    const targets = {
      "/trouver-des-musiciens/": [
        ...Object.keys(fr.instruments),
        ...Object.keys(fr.cities).map((slug) => `ville/${slug}`),
      ],
      "/guides/": Object.keys(fr.guides),
    };
    for (const locale of ["fr", "en"] as const) {
      const { instruments, guides, cities } = getContent(locale);
      for (const [path, text] of leaves({ instruments, guides, cities })) {
        for (const href of links(text)) {
          for (const [prefix, slugs] of Object.entries(targets)) {
            if (!href.startsWith(prefix)) continue;
            expect(slugs, `${locale} ${path}: ${href}`).toContain(
              href.slice(prefix.length),
            );
          }
        }
      }
    }
  });
});
