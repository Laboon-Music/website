# Guides ("Comment monter un groupe"…)

SEO articles for musicians: practical questions people search for ("comment monter un groupe", "organiser une jam")
that lead naturally to Laboon. Same template and writing rules as the
[instrument pages](instrument-pages.md); each guide ends with the signup form.

## Routes

| Route (`/en/…` in English)    | Page                                               |
| ----------------------------- | -------------------------------------------------- |
| `/guides`                     | Guides pour musiciens / Guides for musicians (hub) |
| `/guides/monter-un-groupe`    | Comment monter un groupe de musique                |
| `/guides/premiere-repetition` | Réussir la première répétition de ton groupe       |
| `/guides/salle-de-repetition` | Trouver une salle de répétition pour ton groupe    |
| `/guides/organiser-une-jam`   | Organiser une jam session                          |
| `/guides/annonce-musicien`    | Écrire une annonce de musicien qui marche          |

Slugs are the same in both languages. Every guide is built at deploy time; any other slug is a 404.

## Content

One file per guide and language: `content/fr/guides/<slug>.ts` and `content/en/guides/<slug>.ts`, typed
`GuidePageContent` (`content/fr/guide-page.ts`, shared with the instrument pages — see
[instrument-pages.md](instrument-pages.md#content) for the fields). Texts shared by every guide (FAQ heading, "more
guides" list, hub texts) live in `content/<lang>/ui.ts` → `guides`.

### Writing rules

Same as the instrument pages, plus:

- Pick topics that match what the app does (profiles, compatible musicians nearby, chat, jams and rehearsals): a guide
  must lead to the signup form, not just bring traffic.
- Don't target the same search as an instrument page: give each its own angle and link between them (e.g. the "find a
  band" page covers joining a band, the first-rehearsal guide covers running one).
- No figures or legal advice you cannot back up: stay general ("le prix varie selon les villes").
- Never suggest that Laboon hosts ads or does something the home page does not describe.

## Linking

- **Hub** `/guides`: one card per guide (`linkLabel` + `summary`) in the order of `GUIDES`, then the signup form.
- **Cross-links**: every guide ends with "Nos autres guides": the other guides, the hub and the musicians hub
  (`/trouver-des-musiciens`). Guides and instrument pages also link to each other inside their texts.
- **Footer**: "Guides" link on every page (`SiteFooter`).
- **Breadcrumb**: declared to search engines (`BreadcrumbList`, see [seo.md](seo.md#structured-data-schemaorg)).
- **Home page**: the last block (`ExploreSection`) links to the hub.

## Add a guide

1. Write `content/fr/guides/<slug>.ts` and `content/en/guides/<slug>.ts` (copy an existing guide).
2. Add it to `GUIDES` in `content/fr/guides/index.ts` and `content/en/guides/index.ts` (the order is the display
   order).
3. Nothing else: route, hub, cross-links, sitemap and tests pick it up from `GUIDE_SLUGS`.

## Code

- `app/[lang]/guides/page.tsx` (hub) and `app/[lang]/guides/[guide]/page.tsx` (guides, metadata, 404).
- `components/guides/GuidePage.tsx` — `GuidePage`, `GuidesHub`, `guidePath()`.
- `components/guides/GuideTemplate.tsx` — template shared with the instrument pages: `GuideArticle`, `GuideHub`.

## Tests

`app/[lang]/guides/[guide]/page.test.tsx` (every guide, both languages: headings, FAQ, form, cross-links, metadata,
description length, axe), `app/[lang]/guides/page.test.tsx` (hub), `content/content.test.ts` (French/English parity,
English really translated, links to existing pages), `app/sitemap.test.ts`, `components/layout/layout.test.tsx`
(footer link).
