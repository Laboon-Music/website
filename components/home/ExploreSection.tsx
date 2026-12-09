import { guidePath } from "@/components/guides/GuidePage";
import { instrumentPath } from "@/components/instruments/InstrumentPage";
import { Card, SectionTitle, TextLink } from "@/components/ui";
import { getContent } from "@/content";
import type { Locale } from "@/lib/i18n";
import { frenchSpacing } from "@/lib/typography";

// Last block of the home page, after the FAQ: two cards leading to the
// musicians hub and the guides hub, so visitors and search engines reach the
// SEO pages from the body of the home page. Texts: content/<lang>/home.ts →
// explore. See docs/features/home-scene.md.

export function ExploreSection({ locale }: { locale: Locale }) {
  const t = getContent(locale).home.explore;
  const cards = [
    { href: instrumentPath(), ...t.musicians },
    { href: guidePath(), ...t.guides },
  ];

  return (
    <section
      aria-labelledby="explore-title"
      className="relative px-(--gutter) pb-[clamp(80px,12vw,140px)] text-ink"
    >
      <div className="mx-auto mb-[clamp(32px,5vw,56px)] grid max-w-[640px] justify-items-center text-center">
        <h2
          id="explore-title"
          className="font-title text-[30px] leading-[1.05] font-extrabold tracking-[-0.05em] text-balance sm:text-[clamp(2.2rem,4.2vw,3.75rem)]"
        >
          {frenchSpacing(t.title)}
        </h2>
      </div>
      <ul className="mx-auto grid max-w-[1000px] gap-5 md:grid-cols-2">
        {cards.map((card) => (
          <li key={card.href}>
            <Card className="grid h-full content-start gap-3">
              <SectionTitle as="h3">
                <TextLink href={card.href}>{card.title}</TextLink>
              </SectionTitle>
              <p>{frenchSpacing(card.text)}</p>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
