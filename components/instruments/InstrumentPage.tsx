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
import type { InstrumentPageContent, InstrumentSlug } from "@/content/fr/instruments";
import type { Locale } from "@/lib/i18n";
import { frenchSpacing } from "@/lib/typography";

/** Id of the signup block: the header's "Sign up" button scrolls to it. */
export const SIGNUP_ID = "inscription";

/** Path of an instrument page, without language prefix (the hub when no slug). */
export function instrumentPath(slug?: InstrumentSlug): string {
  return slug ? `/trouver-des-musiciens/${slug}` : "/trouver-des-musiciens";
}

/** Frame shared by the hub and the instrument pages: header block, content, signup panel. */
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
 * "Find a <musician>" page: title, guide sections in blue panels, FAQ, links to
 * the other pages, then a signup form. Texts in content/<lang>/instruments/.
 * See docs/features/instrument-pages.md.
 */
export function InstrumentPage({
  locale,
  slug,
}: {
  locale: Locale;
  slug: InstrumentSlug;
}) {
  const { ui, instruments } = getContent(locale);
  const content: InstrumentPageContent = instruments[slug];
  const others = (Object.keys(instruments) as InstrumentSlug[]).filter(
    (s): boolean => s !== slug,
  );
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
        <SectionTitle>{ui.instruments.faqTitle}</SectionTitle>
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

      <nav aria-labelledby="autres-musiciens" className="mt-14 sm:mt-20">
        <SectionTitle id="autres-musiciens">
          {frenchSpacing(ui.instruments.othersTitle)}
        </SectionTitle>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-[17px]">
          {others.map((other) => (
            <li key={other}>
              <TextLink href={instrumentPath(other)}>
                {instruments[other].linkLabel}
              </TextLink>
            </li>
          ))}
          <li>
            <TextLink href={instrumentPath()}>{ui.instruments.allLink}</TextLink>
          </li>
        </ul>
      </nav>
    </GuideLayout>
  );
}

/** Hub page `/trouver-des-musiciens`: one card per instrument page, then the signup form. */
export function InstrumentsHub({ locale }: { locale: Locale }) {
  const { ui, instruments } = getContent(locale);
  const { hub } = ui.instruments;
  return (
    <GuideLayout
      locale={locale}
      title={hub.title}
      lede={hub.lede}
      signup={{ title: hub.signupTitle, text: hub.signupText }}
    >
      <ul className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2">
        {(Object.keys(instruments) as InstrumentSlug[]).map((slug) => (
          <li key={slug}>
            <Card className="h-full space-y-3">
              <SectionTitle>
                <TextLink href={instrumentPath(slug)}>
                  {instruments[slug].linkLabel}
                </TextLink>
              </SectionTitle>
              <p>{frenchSpacing(instruments[slug].summary)}</p>
            </Card>
          </li>
        ))}
      </ul>
    </GuideLayout>
  );
}
