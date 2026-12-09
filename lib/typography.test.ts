import { describe, expect, it } from "vitest";
import { frenchSpacing } from "./typography";

const NBSP = "\u00a0";

describe("frenchSpacing", () => {
  it("glues ? ! : ; and » to the word before", () => {
    expect(frenchSpacing("Concerts, enregistrement ?")).toBe(
      `Concerts, enregistrement${NBSP}?`,
    );
    expect(frenchSpacing("Précise : le style ; le rythme !")).toBe(
      `Précise${NBSP}: le style${NBSP}; le rythme${NBSP}!`,
    );
  });

  it("glues « to the word after", () => {
    expect(frenchSpacing("« Cherche batteur »")).toBe(`«${NBSP}Cherche batteur${NBSP}»`);
  });

  it("leaves English punctuation and links alone", () => {
    expect(frenchSpacing("Got a question? Have a look at [the FAQ](/#faq).")).toBe(
      "Got a question? Have a look at [the FAQ](/#faq).",
    );
  });
});
