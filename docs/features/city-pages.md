# City pages ("Trouver des musiciens à Lyon"…)

SEO landing pages for local searches ("trouver des musiciens lyon", "studio de répétition lyon"): real places where a
musician can rehearse, play and meet others, then the signup form. They complete the
[instrument pages](instrument-pages.md), which say nothing local.

## Routes

`/trouver-des-musiciens/ville/<city>` (`/en/…` in English), one page per entry of `CITIES`
(`content/fr/cities/index.ts`). Built at deploy time; any other slug is a 404. `/trouver-des-musiciens/ville` alone is
not a page: the list of cities is on the hub `/trouver-des-musiciens`.

## Content

- **Texts**, one file per city and language: `content/fr/cities/<slug>.ts`, `content/en/cities/<slug>.ts`, typed
  `CityPageContent` (`content/fr/city-page.ts`).
- **Places**, one file per city shared by both languages: `content/places/<slug>.ts`, typed `Place`
  (`content/places/types.ts`): studios, stages (jams, open mics, concerts), shops, schools. A category without any
  place is not shown.
- Texts shared by every city (Laboon section, sources, titles of the link lists): `content/<lang>/ui.ts` → `cities`.

### Rules for places

- Only public places, **checked on their own website**: still active, right address, music use. When in doubt, leave
  it out.
- Never a person's name, a phone number or an e-mail address; no prices or opening hours (they go stale).
- Never copy a private directory or Google Maps: their terms and database rights forbid it.
- OpenStreetMap helped find some of them: keep its credit (`ui.cities.sources`, ODbL licence).
- Check them again about twice a year, and update the date in `ui.cities.sources`.

### Rules for texts

Same as the [instrument pages](instrument-pages.md#writing-rules), plus:

- **Every city has its own texts** (tested): pages that only swap the city name are "doorway pages" for Google and can
  demote the whole site. A city without enough checked places, rehearsal studios included, gets no page.
- Never suggest that Laboon already has musicians or ads in a city.

## Add a city

1. Write `content/places/<slug>.ts` and add it to `content/places/index.ts`.
2. Write `content/fr/cities/<slug>.ts` and `content/en/cities/<slug>.ts`, and add them to both `index.ts`.
3. Nothing else: route, hub, cross-links, sitemap and tests pick it up from `CITY_SLUGS`.

## Next step

Once the app is public, show the city's Laboon ads above the places:
[website#118](https://github.com/Laboon-Music/website/issues/118).

## Code

- `app/[lang]/trouver-des-musiciens/ville/[city]/page.tsx` — route, metadata, 404.
- `components/cities/CityPage.tsx` — turns texts and places into the shared template
  (`components/guides/GuideTemplate.tsx`); `components/cities/city-links.ts` — `cityPath()`, `cityLinks()`.

## Tests

`app/[lang]/trouver-des-musiciens/ville/[city]/page.test.tsx` (every city, both languages), `content/content.test.ts`
(parity, no text shared between cities, places), `app/sitemap.test.ts`, hub test.
