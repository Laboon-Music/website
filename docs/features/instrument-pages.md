# Instrument pages ("Trouver un batteur"…)

SEO landing pages: one guide per musician people search for ("trouver un batteur", "find a drummer"), each ending
with the signup form. Goal: bring visitors from Google on precise searches the home page cannot answer.

## Routes

| Route (`/en/…` in English)               | Page                                                            |
| ---------------------------------------- | --------------------------------------------------------------- |
| `/trouver-des-musiciens`                 | Trouver des musiciens / Find musicians (hub: one card per page) |
| `/trouver-des-musiciens/batteur`         | Trouver un batteur / Find a drummer                             |
| `/trouver-des-musiciens/bassiste`        | bass player                                                     |
| `/trouver-des-musiciens/guitariste`      | guitarist                                                       |
| `/trouver-des-musiciens/chanteur`        | singer                                                          |
| `/trouver-des-musiciens/clavieriste`     | keyboard player / pianist                                       |
| `/trouver-des-musiciens/saxophoniste`    | saxophonist                                                     |
| `/trouver-des-musiciens/trompettiste`    | trumpet player                                                  |
| `/trouver-des-musiciens/violoniste`      | violinist                                                       |
| `/trouver-des-musiciens/contrebassiste`  | double bass player                                              |
| `/trouver-des-musiciens/percussionniste` | percussionist                                                   |
| `/trouver-des-musiciens/dj`              | DJ                                                              |
| `/trouver-des-musiciens/beatmaker`       | beatmaker                                                       |
| `/trouver-des-musiciens/rappeur`         | rapper                                                          |
| `/trouver-des-musiciens/groupe`          | band to join (for musicians on their own)                       |

The slug is the same in both languages (site convention: one path, `/en` prefix in English). The pages sit under
`/trouver-des-musiciens/` because a single-segment URL (`/trouver-un-batteur`) would be caught by the legal documents'
dynamic segment (`app/[lang]/[document]`). Every page is built at deploy time; any other slug is a 404
(`dynamicParams = false`).

## Content

One file per page and language: `content/fr/instruments/<slug>.ts` and `content/en/instruments/<slug>.ts`, typed
`GuidePageContent` (`content/fr/guide-page.ts`, shared with the [guides](guides.md)):

- `metaTitle`, `metaDescription` (≤ 160 characters, tested): search result and share texts;
- `title` (the `<h1>`), `lede`;
- `sections`: heading, paragraphs, optional bulleted list — each shown in a blue `Card`;
- `faq`: questions shown as `Disclosure` rows;
- `linkLabel`, `summary`: text of the links to the page and sentence shown under it on the hub;
- `signup`: title and text of the panel holding the signup form (`#inscription`, also the target of the header's
  "M'inscrire" button on these pages).

Links inside texts are written `[label](/path)` (rendered by `RichText`). Template texts shared by every page (FAQ
heading, "other musicians" list, hub texts) live in `content/<lang>/ui.ts` → `instruments`. A link to another
instrument page must point to an existing slug (tested).

## Linking

- **Hub** `/trouver-des-musiciens`: title, lede, one card per page (`linkLabel` + `summary`) in the order of
  `INSTRUMENTS`, then the signup form.
- **City pages**: the hub also lists the [city pages](city-pages.md), under the instrument cards.
- **Cross-links**: every instrument page ends with a "Tu cherches un autre musicien ?" list linking to all the other
  pages and to the hub, so Google (and visitors) reach every page.
- **Footer**: "Trouver des musiciens" link to the hub on every page of the site (`SiteFooter`).
- **Breadcrumb**: declared to search engines (`BreadcrumbList`, see [seo.md](seo.md#structured-data-schemaorg)).
- **Home page**: the last block (`ExploreSection`) links to the hub.

### Writing rules

- **Every page must be useful on its own** — no page that only swaps the instrument name: Google treats near-identical
  pages as "doorway pages" and can demote the whole site. Write what is specific to the instrument (where those
  musicians are, what to ask them, practical constraints).
- Never promise an app feature that the home page does not describe.
- Informal "tu", inclusive where natural ("un batteur ou une batteuse"); keep the searched word ("batteur") in the
  title.

## Add a page

1. Copy `content/fr/instruments/batteur.ts` to `content/fr/instruments/<slug>.ts` and write the French text; same in
   `content/en/instruments/`.
2. Add the page to `INSTRUMENTS` (the order is the display order on the hub and in the lists) in `content/fr/instruments/index.ts` and `content/en/instruments/index.ts`.
3. Nothing else: the route, the hub, the cross-links, the sitemap (`app/sitemap.ts`) and the tests pick it up from `INSTRUMENT_SLUGS`.

## Code

- `app/[lang]/trouver-des-musiciens/page.tsx` — hub route and metadata.
- `app/[lang]/trouver-des-musiciens/[instrument]/page.tsx` — route, metadata (`pageMetadata()`), 404.
- `components/instruments/InstrumentPage.tsx` — `InstrumentPage`, `InstrumentsHub` and `instrumentPath()`.
- `components/guides/GuideTemplate.tsx` — the template shared with the [guides](guides.md): `GuideArticle`, `GuideHub`
  (`PageShell`, `PageTitle`, `SectionTitle`, `Card`, `Disclosure`, `SignupForm`).

## Tests

`app/[lang]/trouver-des-musiciens/[instrument]/page.test.tsx` (every page, both languages: headings, FAQ, form,
cross-links, metadata, description length, axe), `app/[lang]/trouver-des-musiciens/page.test.tsx` (hub), `content/content.test.ts` (same keys in French and English, English really
translated, links to existing pages), `app/sitemap.test.ts`, `components/layout/layout.test.tsx` (footer link).
