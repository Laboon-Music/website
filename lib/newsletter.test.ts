import { describe, expect, it } from "vitest";
import { signupPage } from "./newsletter";

describe("signupPage", () => {
  it("keeps the path of the page, without language prefix", () => {
    expect(signupPage("/")).toBe("/");
    expect(signupPage("/trouver-des-musiciens/batteur")).toBe(
      "/trouver-des-musiciens/batteur",
    );
    expect(signupPage("/en/guides/organiser-une-jam")).toBe("/guides/organiser-une-jam");
    expect(signupPage("/en")).toBe("/");
    expect(signupPage("/guides/")).toBe("/guides");
  });

  it("drops anything that is not a plain site path", () => {
    expect(signupPage(undefined)).toBeUndefined();
    expect(signupPage(42)).toBeUndefined();
    expect(signupPage("https://evil.example")).toBeUndefined();
    expect(signupPage("/a?email=jane@example.com")).toBeUndefined();
    expect(signupPage("/Guides")).toBeUndefined();
    expect(signupPage(`/${"a".repeat(130)}`)).toBeUndefined();
  });
});
