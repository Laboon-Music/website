# Child safety standards

Public page required by the Google Play **Child Safety Standards** policy (Laboon is a social app with chat and user
content): it explicitly prohibits child sexual abuse and exploitation (CSAE), explains how to report content in the app,
how illegal content is handled and gives the dedicated contact. Its URL is declared in Play Console
(_App content → Child safety standards_). Issue: Laboon-Music/website#113.

## Route

| Route                                       | Page                                                    | Indexed |
| ------------------------------------------- | ------------------------------------------------------- | ------- |
| `/securite-enfants`, `/en/securite-enfants` | Normes de sécurité des enfants / Child safety standards | yes     |

Same slug in both languages, like the other pages. The page is static (built at deploy time, no API call) and sits in
the sitemap. It is linked from the footer ("Informations" column) and from the bottom of every public legal page
(`components/legal/LegalPage.tsx`; not from the app WebView embeds).

## Content

`content/fr/child-safety.ts` and `content/en/child-safety.ts` (same structure, the English one typed on the French one):
meta title and description, title, lede, then sections with a fixed anchor:

| Anchor          | Section                                                            |
| --------------- | ------------------------------------------------------------------ |
| `#interdiction` | Zero tolerance: what is prohibited (CSAE, grooming, AI-generated…) |
| `#signaler`     | Report an ad, a person, a message in the app (menu → "Signaler")   |
| `#traitement`   | Removal, permanent ban, evidence kept, report to PHAROS / NCMEC    |
| `#urgence`      | A child in danger: 17 / 112, 119, PHAROS                           |
| `#contact`      | Dedicated contact: `CONTACT_EMAIL` (`lib/site.ts`)                 |

Links are written `[label](address)` and rendered by `RichText` (French spacing applied at render time). Keep the
reporting steps in line with the FAQ answer "Comment signaler ou bloquer quelqu'un ?" and the app.

**Why not a back-office legal document**: the page is a policy statement required by a store, not a versioned contract
users accept; it needs no version history, and as a static page it can never be down when Google checks it.

## Tests

`app/[lang]/securite-enfants/page.test.tsx` (prohibition, the three reporting paths, PHAROS and NCMEC, contact, footer
link, metadata, in both languages), `app/a11y.test.tsx`, `app/sitemap.test.ts`, `components/layout/layout.test.tsx`,
`app/[lang]/legal-pages.test.tsx` (link from the legal pages, absent from the embeds).
