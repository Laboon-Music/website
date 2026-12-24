import type { Metadata } from "next";
import { RichText } from "@/components/faq/RichText";
import { DocBody, List, Section } from "@/components/legal/_shared";
import { LegalPageShell } from "@/components/legal/LegalPage";
import { Lede, PageTitle } from "@/components/ui";
import { getContent } from "@/content";
import { resolveLocale, type LangParams } from "@/lib/locale-params";
import { pageMetadata } from "@/lib/page-metadata";
import { frenchSpacing } from "@/lib/typography";

// Child safety standards (Google Play "Child Safety Standards" policy): a static
// page whose texts live in content/<lang>/child-safety.ts, not in the back office.
// See docs/features/child-safety.md.

const CHILD_SAFETY_PATH = "/securite-enfants";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { childSafety } = getContent(locale);
  return pageMetadata(locale, CHILD_SAFETY_PATH, {
    title: childSafety.metaTitle,
    description: childSafety.metaDescription,
  });
}

export default async function Page({ params }: LangParams) {
  const { childSafety } = getContent(await resolveLocale(params));
  return (
    <LegalPageShell>
      <article className="space-y-8">
        <header>
          <PageTitle>{frenchSpacing(childSafety.title)}</PageTitle>
          <Lede>
            <RichText text={childSafety.lede} />
          </Lede>
        </header>
        <DocBody>
          {childSafety.sections.map((section) => (
            <Section
              key={section.id}
              id={section.id}
              title={frenchSpacing(section.title)}
            >
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>
                  <RichText text={paragraph} />
                </p>
              ))}
              {section.list && (
                <List>
                  {section.list.map((item) => (
                    <li key={item}>
                      <RichText text={item} />
                    </li>
                  ))}
                </List>
              )}
            </Section>
          ))}
        </DocBody>
      </article>
    </LegalPageShell>
  );
}
