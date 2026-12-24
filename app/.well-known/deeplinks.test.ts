import { describe, expect, it } from "vitest";
import { GET as appleAssociation } from "./apple-app-site-association/route";
import { GET as assetLinks } from "./assetlinks.json/route";

describe("deep link association files", () => {
  it("serves the iOS association for /reset-password", async () => {
    const res = appleAssociation();
    expect(res.headers.get("content-type")).toContain("application/json");
    const { applinks } = await res.json();
    expect(applinks.details[0].components.map((c: { "/": string }) => c["/"])).toContain(
      "/reset-password",
    );
  });

  it("declares prod and staging iOS app ids with the real Team ID", async () => {
    const { applinks } = await appleAssociation().json();
    expect(applinks.details[0].appIDs).toEqual([
      "4UD73H55CM.com.laboon.app",
      "4UD73H55CM.com.laboon.app.staging",
    ]);
  });

  it("serves the iOS association for /confirm-email", async () => {
    const { applinks } = await appleAssociation().json();
    const paths = applinks.details[0].components.map((c: { "/": string }) => c["/"]);
    expect(paths).toEqual(
      expect.arrayContaining(["/reset-password", "/confirm-email", "/confirm-email/*"]),
    );
  });

  it("lists only real SHA-256 fingerprints, Play app signing first", async () => {
    const links: {
      target: { package_name: string; sha256_cert_fingerprints: string[] };
    }[] = await assetLinks().json();
    const fingerprint = /^([0-9A-F]{2}:){31}[0-9A-F]{2}$/;
    for (const link of links) {
      expect(link.target.sha256_cert_fingerprints.length).toBeGreaterThan(0);
      for (const sha of link.target.sha256_cert_fingerprints)
        expect(sha).toMatch(fingerprint);
    }
    const byPackage = Object.fromEntries(
      links.map((l) => [l.target.package_name, l.target.sha256_cert_fingerprints]),
    );
    expect(byPackage["com.laboon.app"][0]).toMatch(/^1C:73:9F:0E/);
    expect(byPackage["com.laboon.app.staging"][0]).toMatch(/^E1:94:60:BB/);
    // The debug key never verifies the production app.
    expect(byPackage["com.laboon.app"]).not.toContain(
      byPackage["com.laboon.app.staging"].find((sha) => sha.startsWith("82:C0")),
    );
  });

  it("serves the Android asset links for both app flavors", async () => {
    const links = await assetLinks().json();
    expect(
      links.map((l: { target: { package_name: string } }) => l.target.package_name),
    ).toEqual(["com.laboon.app", "com.laboon.app.staging"]);
  });
});
