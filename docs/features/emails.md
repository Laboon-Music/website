# E-mail templates

Branded HTML e-mails (blue header with the wordmark, card, social links),
readable in **light and dark mode** and on **phones**. French (informal "tu") and English, one file per language.

| Template             | File                                                                                                                       | Used for                                                                                                                                                                   |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Double opt-in        | `emails/dist/listmonk/subscriber-optin.html`                                                                               | Confirmation of the newsletter signup, both languages in one file                                                                                                          |
| Campaign frame       | `emails/dist/listmonk/campaign.fr.html` / `.en.html`                                                                       | Newsletters (launch, beta invitation), with a starter body in `campaign-content.*.html`                                                                                    |
| API transactional    | `emails/dist/listmonk/transactional/<email>.fr.html` / `.en.html`                                                          | Laboon API mails (api#99), `{{ .Tx.Data.* }}` only; subjects in `transactional/subjects.md`                                                                                |
| Legal change notice  | `emails/dist/listmonk/transactional/legal_change.fr.html` / `.en.html`                                                     | Laboon API, to every confirmed account when a substantial change of any legal document is published, ideally 30 days before it takes effect (api#286); variables below     |
| Moderation sanctions | `emails/dist/listmonk/transactional/moderation_{warning,suspension,suspension_lifted,ban,ban_lifted}.fr.html` / `.en.html` | Laboon API, when a moderator warns, suspends (with end date), lifts the suspension of, bans, or restores a banned account (api#143, api#507); variables below              |
| Account deleted      | `emails/dist/listmonk/transactional/account_deleted.fr.html` / `.en.html`                                                  | Laboon API, to the address of an account an admin deleted (api#508); variables: `subjectPrefix`, `firstName`, `reason`, `appealEmail`                                      |
| Venue claim code     | `emails/dist/listmonk/transactional/venue_claim_code.fr.html` / `.en.html`                                                 | Laboon API, to the address a user gives to claim a venue by the domain of its website (api#672); variables: `subjectPrefix`, `firstName`, `venueName`, `code`, `expiresIn` |
| Contact form message | `emails/dist/listmonk/contact-message.html`                                                                                | Message from the contact form to the team                                                                                                                                  |
| Report alert         | `emails/dist/listmonk/report-alert.html`                                                                                   | Laboon API alert to the team for each new report (api#334), French only                                                                                                    |
| Support report       | `emails/dist/listmonk/support-report.html`                                                                                 | Laboon API: message a user sends to the team from the app, "Signaler un problème" (api#362), French only                                                                   |
| Admin access         | `emails/dist/listmonk/admin-access-{changed,alert}.html`                                                                   | Laboon API, when an owner disables, re-enables, removes an admin or changes their role (epic .github#24): to the admin, and an alert to every owner, French only           |
| App auth mails       | `public/emails/auth/{confirmation,recovery,email_change}.html`                                                             | Sign-up confirmation, password reset, e-mail change, sent by the app's auth server (GoTrue)                                                                                |

See [Put it in listmonk](#put-it-in-listmonk).

## Code

- `emails/layout.ts` — shared frame, palette, button; `emails/templates.ts` — the texts.
- `emails/syntax.ts` — the listmonk variables.
- `npm run emails` regenerates `emails/dist/` (commit it). Never edit `dist` by hand.
- The logo is `public/brand/email/wordmark-white.png`, loaded from
  `https://www.laboon-app.com/brand/email/…`: it only shows once deployed to production.
  Same address for every e-mail, staging tests included.
- Social links come from `SOCIALS` in `lib/site.ts`: round blue buttons with a white icon
  (`public/brand/email/instagram.png`, `facebook.png`; a new network needs its own PNG).

## How it works

- Table layout and inline styles: the only thing every client (Outlook included) renders.
- **Dark mode**: `prefers-color-scheme: dark` (Apple Mail, iOS, Outlook apps) switches to
  the night blue. Gmail inverts colours by itself and ignores that rule: the palette
  (white card / navy text, solid blue header and button) stays readable when inverted.
- **Phones**: container fluid under 600 px, 20 px side padding, 26 px title, 16 px+ text,
  full-width button (≥ 48 px tall).
- Fonts: web fonts are not reliable in mail clients; titles fall back to Arial Black / system fonts.

## Put it in listmonk

The website's newsletter signup and contact form send through listmonk ([listmonk.md](../integrations/listmonk.md)). Files in `emails/dist/listmonk/`:

| File                                         | Where in listmonk                                                                                                                                                                          |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `campaign.fr.html` / `.en.html`              | _Campaigns → Templates_ → new template, type **Campaign**                                                                                                                                  |
| `campaign-content.fr.html` / `.en.html`      | Starter body: paste it in a new campaign, format **Raw HTML**, then write the message                                                                                                      |
| `subscriber-optin.html`                      | Not in the interface: system template, volume + `--static-dir`, see [listmonk.md](../integrations/listmonk.md) step 3                                                                      |
| `contact-message.html`                       | _Campaigns → Templates_ → type **Transactional** `contact-message`, subject in [listmonk.md](../integrations/listmonk.md#setup-in-listmonk-one-time) (`emails/contact.ts`)                 |
| `transactional/<email>.fr.html` / `.en.html` | _Campaigns → Templates_ → type **Transactional**, subject from `transactional/subjects.md`                                                                                                 |
| `report-alert.html`                          | _Campaigns → Templates_ → type **Transactional** `report_alert.fr`, subject in `emails/report-alert.ts`; its ID goes in the API (`LISTMONK_TEMPLATES`, `docs/emails.md`)                   |
| `support-report.html`                        | _Campaigns → Templates_ → type **Transactional** `support_report.fr`, subject in `emails/support-report.ts`; its ID goes in the API (`LISTMONK_TEMPLATES`, `docs/emails.md`)               |
| `admin-access-*.html`                        | _Campaigns → Templates_ → type **Transactional** `admin_access_changed.fr` / `admin_access_alert.fr`, subjects in `emails/admin-access.ts`; their IDs go in the API (`LISTMONK_TEMPLATES`) |

- **`legal_change` variables** (exactly these, all in `TRANSACTIONAL_PARAMS`): `subjectPrefix` (first thing of the subject,
  e.g. the environment tag), `firstName`, `documentTitle`, `summary` (admin text, shown as escaped text with its line breaks,
  never HTML), `effectiveDate` (already written in the language of the e-mail), `link` (https URL of the new version).
  Subjects (`transactional/subjects.md`) hold `{{ .Tx.Data.… }}` for this template.
- **`moderation_*` variables** (exactly those in `TRANSACTIONAL_PARAMS`): `subjectPrefix`, `firstName`, `reason`, `content` (not
  in `moderation_suspension_lifted` and `moderation_ban_lifted`; may be empty, the line then shows only its label), `untilDate` (`moderation_suspension`
  only, written in the language of the e-mail, UTC), `appealEmail`. Admin text is shown escaped, line breaks kept. The appeal
  address is text only, never in an attribute. No button, no `link`.
- Variables: `{{ .OptinURL }}`, `{{ MessageURL }}`, `{{ UnsubscribeURL }}`, `{{ .Tx.Data.* }}` (the API's params, same
  names). listmonk escapes them (Go `html/template`), so a first name holding HTML shows as text.
- **One opt-in template for both languages**: listmonk has a single system opt-in e-mail. It sends English when the
  subscriber's `language` attribute is `en`, French otherwise: the site must set `attribs.language` when it subscribes.
  The **subject** follows too: listmonk takes it from `<title data-i18n>` in the rendered template
  ([knadh/listmonk#1727](https://github.com/knadh/listmonk/issues/1727)), instead of its own subject, which exists in
  one language only (the instance's).
- **Greeting**: `first_name` attribute, `musicien·ne` / `musician` when empty (the site collects no name).
- **No tracking pixel** (`{{ TrackView }}` left out): no open tracking.
- A campaign template must hold `{{ template "content" . }}` exactly once: it is where the body of the campaign goes.

## Auth e-mails of the app (GoTrue)

The Laboon auth server (Supabase GoTrue, on Coolify) sends the sign-up confirmation, the password reset and the e-mail
change. It can only load a template **from a URL**, so the site serves them: `emails/auth.ts` → `npm run emails` →
`public/emails/auth/*.html` (commit them, like `dist`). They are not indexed (`robots.txt`) and skip the language routing
(`proxy.ts`).

- One file holds both languages: English when the account's `legal_locale` (user metadata, set at sign-up) is `en`,
  French otherwise. Variables are GoTrue's: `{{ .ConfirmationURL }}`, `{{ .Email }}`, `{{ .NewEmail }}`.
- Subjects are plain strings in GoTrue (not translated), so they carry both languages. They are set in the auth service (`GOTRUE_MAILER_SUBJECTS_*`), not in this repository.
- **Security:** GoTrue puts the recovery and confirmation links into whatever these files contain, so whoever can change `public/emails/auth/` can leak them. Treat these files, and the deployment of this site, as part of the account security: review every change to them, and keep the restricted deploy author.
- Images always come from `https://www.laboon-app.com/brand/email/`.
- Wiring (Coolify variables, per environment): see `documentation/COOLIFY_SUPABASE.md` in the app repository.
- If GoTrue cannot load a template it silently sends its default English one: after a change, send a real test.

## Tests

`emails/emails.test.ts`, `emails/transactional.test.ts`, `emails/auth.test.ts`, and `emails/compat.test.ts` for every
generated e-mail:

- **Client support**: each e-mail is checked against the [caniemail](https://www.caniemail.com) database
  (`doiuse-email`, Gmail, Apple Mail, Outlook, Yahoo, Samsung). A feature some client does not support fails the test,
  unless it is in `ACCEPTED` with the reason the e-mail stays readable there (e.g. square buttons in Outlook on
  Windows). Add a feature there only after checking it degrades gracefully. The package's data dates from 2023.
- **Size**: under 102 KB, the size above which Gmail clips the message.
- **Spam filters**: no text SpamAssassin counts as invisible (`color:transparent` or a tiny font before text): the hidden
  preheader relies on `display:none`, `max-height:0`, `opacity:0` and `mso-hide:all` instead. It cost 2.5 points on
  mail-tester.

The visual check (375 px / 600 px, light / dark) stays manual: send a test from listmonk to Gmail (web + app) and
Apple Mail, and run one send through [mail-tester.com](https://www.mail-tester.com) for SPF, DKIM, DMARC and spam score.
