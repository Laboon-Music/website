import { NextResponse } from "next/server";

// Android App Links (Digital Asset Links) — serves Android App Links verification.
// Served at https://<domain>/.well-known/assetlinks.json as application/json.
// Canonical reference: Laboon/docs/deeplinks/assetlinks.json
// Keep both files in sync.
//
// SHA-256 of the Android signing certificates (public fingerprints):
// - Play app signing key: signs the builds installed from Google Play
//   (Play Console -> Protected with Play -> App signing, one key per app).
// - Upload key: signs the release builds sent to Firebase App Distribution.
// - Staging debug key: shared debug key of local builds.
const UPLOAD_SHA256 =
  "DE:CB:D3:4F:67:B5:2B:EE:81:69:ED:F9:3B:05:39:84:A2:3D:A7:C8:51:B8:F0:DA:69:49:39:4F:E9:F6:51:1A";
const PROD_PLAY_SIGNING_SHA256 =
  "1C:73:9F:0E:A7:2D:27:5A:2D:09:9E:B9:2D:4B:F2:C8:1F:1C:F1:C2:2E:22:36:A5:60:76:97:2C:D8:C4:8F:82";
const STAGING_PLAY_SIGNING_SHA256 =
  "E1:94:60:BB:FA:44:B0:70:DA:F9:83:AB:7B:1B:A8:1F:36:2E:D8:16:FA:59:05:2F:D4:29:88:BF:C4:AD:B5:01";
const STAGING_DEBUG_SHA256 =
  "82:C0:10:ED:CB:32:28:A4:F1:86:80:90:1C:F5:59:CE:27:57:13:8F:A4:50:08:24:9D:4D:80:21:6F:D7:64:29";

const ASSET_LINKS = [
  {
    relation: ["delegate_permission/common.handle_all_urls"],
    target: {
      namespace: "android_app",
      package_name: "com.laboon.app",
      sha256_cert_fingerprints: [PROD_PLAY_SIGNING_SHA256, UPLOAD_SHA256],
    },
  },
  {
    relation: ["delegate_permission/common.handle_all_urls"],
    target: {
      namespace: "android_app",
      package_name: "com.laboon.app.staging",
      sha256_cert_fingerprints: [
        STAGING_PLAY_SIGNING_SHA256,
        UPLOAD_SHA256,
        STAGING_DEBUG_SHA256,
      ],
    },
  },
];

// Static file: prerendered and cached by the CDN.
export const dynamic = "force-static";

export function GET() {
  return NextResponse.json(ASSET_LINKS);
}
