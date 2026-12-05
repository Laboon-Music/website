// The two e-mails the Laboon API sends when an owner changes an admin's access (epic Laboon-Music/.github#24: api#546
// disable / re-enable, api#511 remove, api#545 change the role). listmonk "transactional" templates, read by the team
// only, so plain and in French only, like `report_alert`.
// - `admin_access_changed`: to the admin concerned.
// - `admin_access_alert`: to every owner, so that a compromised owner account cannot act silently.
// The API sends codes (`action`, `oldRole`, `newRole`); the French wording lives here. `at` is already formatted by the
// API (French date and time, Europe/Paris). `reason` may be empty. `subjectPrefix` is `[STAGING] ` on staging, empty in
// production. listmonk escapes `{{ .Tx.Data.* }}` (Go html/template). See docs/features/emails.md.

import { LISTMONK } from "./syntax.ts";

/** What happened to the admin's access, as sent by the API in `action`. */
export const ADMIN_ACCESS_ACTIONS = [
  "disabled",
  "enabled",
  "revoked",
  "role_changed",
] as const;

/** The four fixed admin roles (api#544), as sent by the API in `oldRole` / `newRole`. */
export const ADMIN_ROLES = {
  owner: "propriétaire",
  admin: "admin",
  moderator: "modérateur",
  support: "support",
} as const;

/** The variables the API sends with `admin_access_changed`, exactly. */
export const ADMIN_ACCESS_CHANGED_PARAMS = [
  "subjectPrefix",
  "firstName",
  "action",
  "actorName",
  "reason",
  "oldRole",
  "newRole",
  "at",
] as const;

/** The variables the API sends with `admin_access_alert`, exactly. */
export const ADMIN_ACCESS_ALERT_PARAMS = [
  "subjectPrefix",
  "firstName",
  "action",
  "targetName",
  "actorName",
  "reason",
  "oldRole",
  "newRole",
  "at",
] as const;

type Param = (typeof ADMIN_ACCESS_ALERT_PARAMS)[number];
const d = (param: Param) => LISTMONK.param(param);
const data = (param: Param) => `.Tx.Data.${param}`;

/** `{{ if eq .Tx.Data.<param> "a" }}A{{ else if … }}…{{ end }}` over a code → text map. */
const select = (param: Param, labels: Record<string, string>) =>
  Object.entries(labels)
    .map(
      ([code, text], i) =>
        `{{ ${i === 0 ? "if" : "else if"} eq ${data(param)} "${code}" }}${text}`,
    )
    .join("") + "{{ end }}";

const role = (param: "oldRole" | "newRole") => select(param, ADMIN_ROLES);

const reasonLine = `{{ if ${data("reason")} }}<p><strong>Motif :</strong> ${d("reason")}</p>{{ end }}`;

const page = (body: string) => `<!doctype html>
<html lang="fr">
<body style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#000873;">
${body}
</body>
</html>
`;

/** Names of the templates in listmonk (`<email>.<lang>`, like the API's other e-mails). */
export const ADMIN_ACCESS_CHANGED_NAME = "admin_access_changed.fr";
export const ADMIN_ACCESS_ALERT_NAME = "admin_access_alert.fr";

/** Subjects of the listmonk templates: start with the environment prefix, like every API e-mail. */
export const ADMIN_ACCESS_CHANGED_SUBJECT = `${d("subjectPrefix")}[Admin Laboon] Ton accès administrateur a changé`;
export const ADMIN_ACCESS_ALERT_SUBJECT = `${d("subjectPrefix")}[Admin Laboon] Accès modifié : ${d("targetName")}`;

/** emails/dist/listmonk/admin-access-changed.html */
export const ADMIN_ACCESS_CHANGED_HTML = page(`<p>Bonjour ${d("firstName")},</p>
<p>${select("action", {
  disabled: `Ton accès administrateur Laboon a été désactivé par ${d("actorName")}. Par sécurité, tes sessions ont été fermées et tu vas recevoir un e-mail pour changer ton mot de passe. Ton accès pourra être réactivé une fois le mot de passe changé.`,
  enabled: `Ton accès administrateur Laboon a été réactivé par ${d("actorName")}.`,
  revoked: `Ton accès administrateur Laboon a été retiré par ${d("actorName")}. Ton compte Laboon reste actif.`,
  role_changed: `Ton rôle administrateur Laboon est passé de ${role("oldRole")} à ${role("newRole")}, par ${d("actorName")}.`,
})}</p>
${reasonLine}
<p><strong>Date :</strong> ${d("at")}</p>
<hr>
<p>Si tu n’es pas à l’origine de ce changement ou si quelque chose te semble anormal, préviens un propriétaire.</p>`);

/** emails/dist/listmonk/admin-access-alert.html */
export const ADMIN_ACCESS_ALERT_HTML = page(`<p>Bonjour ${d("firstName")},</p>
<p>${select("action", {
  disabled: `${d("actorName")} a désactivé l’accès administrateur de ${d("targetName")}. Ses sessions ont été fermées et un e-mail de changement de mot de passe lui a été envoyé.`,
  enabled: `${d("actorName")} a réactivé l’accès administrateur de ${d("targetName")}.`,
  revoked: `${d("actorName")} a retiré l’accès administrateur de ${d("targetName")}.`,
  role_changed: `${d("actorName")} a changé le rôle administrateur de ${d("targetName")} : ${role("oldRole")} → ${role("newRole")}.`,
})}</p>
${reasonLine}
<p><strong>Date :</strong> ${d("at")}</p>
<hr>
<p>Tu reçois cet e-mail parce que tu es propriétaire du back office. Si ce changement n’était pas prévu, vérifie le journal d’audit et préviens les autres propriétaires.</p>`);
