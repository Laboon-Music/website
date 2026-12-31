# SEO

## Metadata

`app/[lang]/layout.tsx` defines the default title, description, keywords, Open Graph and
Twitter card, with `metadataBase = SITE_URL`.

Every **indexable** page builds its metadata with `pageMetadata(locale, path, { title?, description? })`
(`lib/page-metadata.ts`): canonical + hreflang alternates, and its share texts (`og:title`,
`og:description`, `og:url`, X card). Without texts it keeps the site's title and description
(home page). Next.js replaces a parent's `openGraph` / `twitter` object as a whole, so the
helper always returns them complete (site name, language, card type). Non-indexable pages use
`robots: NOINDEX`.

## Structured data (schema.org)

On the home page only:

- `Organization` + `WebSite` — `homeStructuredData()` in `lib/structured-data.ts`. The logo is
  `app/icon.png` (`/icon.png`). The `WebSite` URL is always the domain root: Google reads the
  site name shown above results only there.
- `FAQPage` — `components/faq/FaqJsonLd.tsx`, built from `content/<lang>/faq.ts`.

On the musicians hub, the instrument pages, the city pages, the guides hub and the guides:

- `BreadcrumbList` — `breadcrumbStructuredData()` in `lib/structured-data.ts`, rendered by the
  shared guide template (`components/guides/GuideTemplate.tsx`). Google shows the trail
  (« Laboon › Trouver des musiciens › Trouver un batteur ») instead of the raw address in
  desktop results. Steps: site name → hub (named like its footer link) → page (`linkLabel`).

Check them with Google's [Rich Results Test](https://search.google.com/test/rich-results):
paste the production URL, or the page's HTML source ("Code" tab) to test before a release.

## Share image (Open Graph)

`app/[lang]/opengraph-image.tsx` generates a 1200×630 PNG at build time: the blue Laboon logo
(`public/brand/wordmark.svg`) centred on white, same image in both languages — used by Facebook,
Instagram, WhatsApp, Discord, X… The tags point to `SITE_URL` (production): on staging a link
preview stays empty until the site is released to production.

Next.js drops this file from pages that set their own `openGraph`, so `pageMetadata()` links
it explicitly (`/opengraph-image`, `/en/opengraph-image`). Pages that keep the layout's
defaults (non-indexable ones) get Next.js's own link, `/fr/opengraph-image?…` in French:
`proxy.ts` serves that address as is instead of redirecting it to `/…` like every other `/fr`
URL, because some apps (WhatsApp, LinkedIn) do not follow a redirect to fetch an image.

## robots.txt (`app/robots.ts` → `robotsFor()` in `lib/site.ts`)

- Production hosts (`www.laboon-app.com`, `laboon-app.com`): indexable,
  except `/api/`, `/legal/`, `/faq/embed`, `/reset-password`, `/confirm-email`, `/inscription-confirmee`, `/inscription-envoyee`;
  points to the sitemap.
- Any other host (staging, `*.vercel.app`, localhost): `Disallow: /` to avoid
  duplicate content.

## sitemap.xml (`app/sitemap.ts`)

`/`, `/contact`, the musicians hub and every instrument page ([instrument-pages.md](instrument-pages.md)), every city page ([city-pages.md](city-pages.md)), the guides hub and every guide ([guides.md](guides.md)) every legal document (`LEGAL_SLUGS` in `lib/legal-slugs.ts`) and the child safety standards page ([child-safety.md](child-safety.md)).
**Add every new public page here.**

## Search Console

Domain property `laboon-app.com` verified by DNS TXT — steps in
[deployment.md](../deployment.md#google-search-console).

## Tests

`lib/site.test.ts`, `app/sitemap.test.ts`, `lib/page-metadata.test.ts`,
`lib/structured-data.test.ts`, `proxy.test.ts` (share image).
