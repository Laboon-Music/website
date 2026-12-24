import { NextResponse } from "next/server";

// Apple App Site Association (AASA) — serves Laboon's iOS Universal Links.
// Served at https://<domain>/.well-known/apple-app-site-association as application/json.
// Canonical reference: Laboon/docs/deeplinks/apple-app-site-association
// Keep both files in sync.
//
// Apple Team ID (Apple Developer -> Membership). appIDs are `<TeamID>.<BundleID>`.
const APPLE_TEAM_ID = "4UD73H55CM";

const AASA = {
  applinks: {
    details: [
      {
        appIDs: [
          `${APPLE_TEAM_ID}.com.laboon.app`,
          `${APPLE_TEAM_ID}.com.laboon.app.staging`,
        ],
        components: [
          {
            "/": "/reset-password",
            comment: "Open the Laboon app for the password recovery deeplink",
          },
          {
            "/": "/reset-password/*",
            comment: "Match any subpath of /reset-password",
          },
          {
            "/": "/confirm-email",
            comment: "Open the Laboon app for the e-mail confirmation deeplink",
          },
          {
            "/": "/confirm-email/*",
            comment: "Match any subpath of /confirm-email",
          },
        ],
      },
    ],
  },
};

// Static file: prerendered and cached by the CDN.
export const dynamic = "force-static";

export function GET() {
  return NextResponse.json(AASA);
}
