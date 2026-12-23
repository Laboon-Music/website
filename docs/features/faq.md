# FAQ

Frequently asked questions, in French and English, shown on the website **and**
in the mobile app.

## Routes (English: `/en#faq`, `/faq/embed?lang=en`)

| Route        | For                | Chrome                  | Indexed        |
| ------------ | ------------------ | ----------------------- | -------------- |
| `/` (#faq)   | Website visitors   | Home page section       | yes            |
| `/faq`       | Old links          | 308 redirect to `/#faq` | —              |
| `/faq/embed` | Mobile app WebView | none (bare article)     | no (`noindex`) |

The footer links to `/#faq`. The app loads `https://www.laboon-app.com/faq/embed`.
In the embed, links stay on bare pages (`/contact` → `/contact/embed`, legal
pages → `/legal/<slug>`) and home anchors (`/#rejoindre`) are shown as plain
text: see `embedHref()`. Safe-area insets are respected (notch, home bar).

## Content

Besides the marketing questions, the group "Aide et assistance" / "Help and support" holds the
**ten support answers** the app's Help screen relies on (Laboon-Music/mobile#261): notifications,
forgotten password, account deletion, report and block, level and age of an ad, subscription
(none in V1), why an ad disappears, offline use, language, contacting the team. The paths they
quote (Profil > Réglages > …) and the button labels are those of the app: change them together
when the app changes. The last answer points to the in-app "Signaler un problème" form (sent to
`POST /v1/support/reports` of the API) and to the site's contact form.

## Code

- `content/<lang>/faq.ts` — the texts: groups of question/answer. A link in an
  answer is `[label](address)`. The contact address comes from `CONTACT_EMAIL`.
- `components/faq/Faq.tsx` — the standalone article (embed); `FaqSection.tsx` — the home section (two columns); `FaqJsonLd.tsx` — schema.org data.
- `components/faq/RichText.tsx` — turns `[label](address)` into `TextLink`.
- `components/ui/Disclosure.tsx` — the expandable row (native `<details>`).
- `app/[lang]/faq/embed/page.tsx` — thin route; the `/faq` redirect is in `next.config.ts`.

## Tests

`components/faq/Faq.test.tsx`, `components/ui/ui.test.tsx`,
`app/sitemap.test.ts`, `lib/site.test.ts`.
