import { getContent } from "@/content";
import { localePath, type Locale } from "@/lib/i18n";
import { CONTACT_EMAIL, SITE_URL, SOCIALS } from "@/lib/site";

/**
 * schema.org data of the home page, read by search engines:
 * - `Organization`: who runs the site, its logo and social accounts;
 * - `WebSite`: the site name Google shows above results. Google only reads it
 *   for the domain root, so its URL is the root in every language.
 * See docs/features/seo.md.
 */
export function homeStructuredData(locale: Locale) {
  const { site } = getContent(locale);
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: site.name,
      url: `${SITE_URL}${localePath(locale, "/")}`,
      logo: `${SITE_URL}/icon.png`,
      email: CONTACT_EMAIL,
      sameAs: SOCIALS.map((social) => social.href),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: site.name,
      url: `${SITE_URL}/`,
      inLanguage: locale,
    },
  ];
}
