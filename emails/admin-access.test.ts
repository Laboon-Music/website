import { describe, expect, it } from "vitest";
import {
  ADMIN_ACCESS_ACTIONS,
  ADMIN_ACCESS_ALERT_HTML,
  ADMIN_ACCESS_ALERT_NAME,
  ADMIN_ACCESS_ALERT_PARAMS,
  ADMIN_ACCESS_ALERT_SUBJECT,
  ADMIN_ACCESS_CHANGED_HTML,
  ADMIN_ACCESS_CHANGED_NAME,
  ADMIN_ACCESS_CHANGED_PARAMS,
  ADMIN_ACCESS_CHANGED_SUBJECT,
  ADMIN_ROLES,
} from "./admin-access";

/** Every `.Tx.Data.x` referenced, wherever it sits in an action (`{{ d.x }}`, `{{ if eq d.x "…" }}`). */
const dataOf = (template: string) =>
  new Set([...template.matchAll(/\.Tx\.Data\.(\w+)/g)].map(([, name]) => name));

const actionsOf = (template: string) =>
  [...template.matchAll(/\{\{\s*([^}]*?)\s*\}\}/g)].map(([, v]) => v);

const templates = [
  {
    name: ADMIN_ACCESS_CHANGED_NAME,
    subject: ADMIN_ACCESS_CHANGED_SUBJECT,
    html: ADMIN_ACCESS_CHANGED_HTML,
    params: ADMIN_ACCESS_CHANGED_PARAMS,
  },
  {
    name: ADMIN_ACCESS_ALERT_NAME,
    subject: ADMIN_ACCESS_ALERT_SUBJECT,
    html: ADMIN_ACCESS_ALERT_HTML,
    params: ADMIN_ACCESS_ALERT_PARAMS,
  },
];

describe("admin access templates (listmonk, epic .github#24)", () => {
  it("are French only, named like the API's other e-mails", () => {
    expect(ADMIN_ACCESS_CHANGED_NAME).toBe("admin_access_changed.fr");
    expect(ADMIN_ACCESS_ALERT_NAME).toBe("admin_access_alert.fr");
    for (const { html } of templates) expect(html).toContain('<html lang="fr">');
  });

  it("start the subject with the environment prefix", () => {
    for (const { subject } of templates)
      expect(subject.startsWith("{{ .Tx.Data.subjectPrefix }}[Admin Laboon] ")).toBe(
        true,
      );
  });

  it("use exactly the variables the API sends", () => {
    for (const { subject, html, params } of templates) {
      const used = new Set([...dataOf(subject), ...dataOf(html)]);
      expect([...used].sort()).toEqual([...params].sort());
    }
  });

  it("word every action and every role", () => {
    for (const { html } of templates) {
      for (const action of ADMIN_ACCESS_ACTIONS) expect(html).toContain(`"${action}"`);
      for (const code of Object.keys(ADMIN_ROLES)) {
        expect(html).toContain(`eq .Tx.Data.oldRole "${code}"`);
        expect(html).toContain(`eq .Tx.Data.newRole "${code}"`);
      }
    }
  });

  it("balance every if with an end", () => {
    for (const { html } of templates) {
      const actions = actionsOf(html);
      const opened = actions.filter((a) => /^if\s/.test(a)).length;
      const closed = actions.filter((a) => a === "end").length;
      expect(closed).toBe(opened);
    }
  });

  it("never use subscriber attributes, the safe filter or a tracking pixel", () => {
    for (const { subject, html } of templates) {
      for (const template of [subject, html]) {
        expect(template).not.toMatch(/\.Subscriber/);
        expect(template).not.toMatch(/Safe|\|\s*safe/i);
      }
      expect(html).not.toMatch(/<img/);
    }
  });
});
