import type { ReactNode } from "react";
import { RichText } from "@/components/faq/RichText";
import { PageShell } from "@/components/layout";
import SignupForm from "@/components/newsletter/SignupForm";
import {
  Card,
  Disclosure,
  Lede,
  PageTitle,
  SectionTitle,
  TextLink,
} from "@/components/ui";
import { getContent } from "@/content";
import type { GuidePageContent } from "@/content/fr/guide-page";
import type { Locale } from "@/lib/i18n";
import { frenchSpacing } from "@/lib/typography";

// Template shared by the instrument pages and the guides: same layout, only the
// texts and the links change. See docs/features/instrument-pages.md.

/** Id of the signup block: the header's "Sign up" button scrolls to it. */
export const SIGNUP_ID = "inscription";

/** A link to another page, with an optional sentence (shown on hubs). */
export type GuideLink = { href: string; label: string; summary?: string };

/** Frame shared by hubs and articles: header block, content, signup panel. */
function GuideLayout({
  locale,
  title,
  lede,
  signup,
  children,
}: {
  locale: Locale;
  title: string;
  lede: string;
  signup: { title: string; text: string };
  children: ReactNode;
}) {
  const { home } = getContent(locale);
  return (
    <PageShell ctaHref={`#${SIGNUP_ID}`}>
      <article className="mx-auto w-full max-w-[760px] break-words">
        <header className="rise">
          <PageTitle>{frenchSpacing(title)}</PageTitle>
          <Lede>{frenchSpacing(lede)}</Lede>
        </header>
        {children}
        <section id={SIGNUP_ID} className="mt-14 scroll-mt-28 sm:mt-20">
          <Card className="grid justify-items-center gap-4 text-center">
            <SectionTitle>{frenchSpacing(signup.title)}</SectionTitle>
            <p className="max-w-[44ch]">{frenchSpacing(signup.text)}</p>
            <SignupForm id="inscription-form" texts={home.signup} />
          </Card>
        </section>
      </article>
    </PageShell>
  );
}

/**
 * Article page: title, sections in blue panels, FAQ, a list of related pages,
 * then a signup form.
 */
export function GuideArticle({
  locale,
  content,
  faqTitle,
  related,
}: {
  locale: Locale;
  content: GuidePageContent;
  faqTitle: string;
  /** Links at the end of the page; `id` must be unique on the site's pages. */
  related: { id: string; title: string; links: GuideLink[] };
}) {
  return (
    <GuideLayout
      locale={locale}
      title={content.title}
      lede={content.lede}
      signup={content.signup}
    >
      <div className="mt-10 grid gap-5 sm:mt-14">
        {content.sections.map((section) => (
          <Card key={section.title} className="space-y-4 text-[17px] leading-[1.65]">
            <SectionTitle>{frenchSpacing(section.title)}</SectionTitle>
            {section.paragraphs.map((text) => (
              <p key={text}>
                <RichText text={text} />
              </p>
            ))}
            {section.list && section.list.length > 0 && (
              <ul className="list-disc space-y-2 pl-5">
                {section.list.map((text) => (
                  <li key={text}>
                    <RichText text={text} />
                  </li>
                ))}
              </ul>
            )}
          </Card>
        ))}
      </div>

      <section className="mt-14 sm:mt-20">
        <SectionTitle>{faqTitle}</SectionTitle>
        <div className="mt-6 grid gap-3">
          {content.faq.map((item) => (
            <Disclosure key={item.question} summary={frenchSpacing(item.question)}>
              <p>
                <RichText text={item.answer} />
              </p>
            </Disclosure>
          ))}
        </div>
      </section>

      <nav aria-labelledby={related.id} className="mt-14 sm:mt-20">
        <SectionTitle id={related.id}>{frenchSpacing(related.title)}</SectionTitle>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-[17px]">
          {related.links.map((link) => (
            <li key={link.href}>
              <TextLink href={link.href}>{link.label}</TextLink>
            </li>
          ))}
        </ul>
      </nav>
    </GuideLayout>
  );
}

/** Hub page: title, one card per page (link + summary), then the signup form. */
export function GuideHub({
  locale,
  texts,
  pages,
}: {
  locale: Locale;
  texts: { title: string; lede: string; signupTitle: string; signupText: string };
  pages: GuideLink[];
}) {
  return (
    <GuideLayout
      locale={locale}
      title={texts.title}
      lede={texts.lede}
      signup={{ title: texts.signupTitle, text: texts.signupText }}
    >
      <ul className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2">
        {pages.map((page) => (
          <li key={page.href}>
            <Card className="h-full space-y-3">
              <SectionTitle>
                <TextLink href={page.href}>{page.label}</TextLink>
              </SectionTitle>
              {page.summary && <p>{frenchSpacing(page.summary)}</p>}
            </Card>
          </li>
        ))}
      </ul>
    </GuideLayout>
  );
}
