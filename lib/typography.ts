/**
 * No-break space before `? ! : ;` and inside « ». A full-width one: the narrow
 * no-break space (U+202F) is nearly invisible in Bricolage Grotesque.
 */
const NBSP = "\u00a0";

/**
 * Keeps French punctuation on the same line as its word: the space before
 * `? ! : ; »` and after `«` becomes a no-break space, so a phone never shows a
 * "?" alone at the start of a line. Texts are written with ordinary spaces in
 * content/; this runs at render time.
 */
export function frenchSpacing(text: string): string {
  return text.replace(/ ([?!:;»])/g, `${NBSP}$1`).replace(/« /g, `«${NBSP}`);
}
