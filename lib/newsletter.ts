// Newsletter signup configuration shared by the form (client) and the API (server).
// (The messages live in content/<lang>/ui.ts.)

import { splitLocale } from "./i18n";

/** Lists a visitor can join: at least one is required. */
export const NEWSLETTER_LISTS = ["launch", "beta"] as const;

/**
 * Page a signup comes from, as stored in listmonk (`attribs.page`): the path
 * without language prefix (the language is stored apart), e.g.
 * "/trouver-des-musiciens/batteur". Anything that is not a plain site path is
 * dropped (undefined), so the attribute never holds free text.
 */
export function signupPage(value: unknown): string | undefined {
  if (typeof value !== "string" || value.length > 120) return undefined;
  if (!/^\/[a-z0-9\-/]*$/.test(value)) return undefined;
  const { path } = splitLocale(value);
  return path.length > 1 ? path.replace(/\/+$/, "") : "/";
}
