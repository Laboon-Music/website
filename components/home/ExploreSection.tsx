import { guidePath } from "@/components/guides/GuidePage";
import { instrumentPath } from "@/components/instruments/InstrumentPage";
import { TextLink } from "@/components/ui";
import { getContent } from "@/content";
import type { GuideSlug } from "@/content/fr/guides";
import type { InstrumentSlug } from "@/content/fr/instruments";
import type { Locale } from "@/lib/i18n";
import { frenchSpacing } from "@/lib/typography";

// Last block of the home page, after the FAQ: links to every instrument page
// and guide, so visitors and search engines reach them from the most important
// page of the site. Texts: content/<lang>/home.ts → explore. See docs/features/home-scene.md.

type LinkGroup = { title: string; links: { href: string; label: string }[] };

export function ExploreSection({ locale }: { locale: Locale }) {
  const { home, instruments, guides } = getContent(locale);
  const t = home.explore;
  const groups: LinkGroup[] = [
    {
      title: t.musiciansTitle,
      links: [
        ...(Object.keys(instruments) as InstrumentSlug[]).map((slug) => ({
          href: instrumentPath(slug),
          label: instruments[slug].linkLabel,
        })),
        { href: instrumentPath(), label: t.allMusicians },
      ],
    },
    {
      title: t.guidesTitle,
      links: [
        ...(Object.keys(guides) as GuideSlug[]).map((slug) => ({
          href: guidePath(slug),
          label: guides[slug].linkLabel,
        })),
        { href: guidePath(), label: t.allGuides },
      ],
    },
  ];

  return (
    <section
      aria-labelledby="explore-title"
      className="relative px-(--gutter) pb-[clamp(80px,12vw,140px)] text-ink"
    >
      <div className="mx-auto mb-[clamp(32px,5vw,56px)] grid max-w-[640px] justify-items-center gap-4 text-center">
        <h2
          id="explore-title"
          className="font-title text-[30px] leading-[1.05] font-extrabold tracking-[-0.05em] text-balance sm:text-[clamp(2.2rem,4.2vw,3.75rem)]"
        >
          {frenchSpacing(t.title)}
        </h2>
        <p className="text-base leading-snug text-ink-soft sm:text-[clamp(1.05rem,1.4vw,1.25rem)]">
          {frenchSpacing(t.subtitle)}
        </p>
      </div>
      <div className="mx-auto grid max-w-[1000px] gap-10 md:grid-cols-[2fr_1fr] md:gap-12">
        {groups.map((group) => (
          <nav
            key={group.title}
            aria-label={group.title}
            className="grid content-start gap-4"
          >
            <h3 className="ml-1 font-title text-[13px] font-extrabold tracking-[-0.01em] text-[#4753ff]">
              {group.title}
            </h3>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[15px] sm:text-[17px]">
              {group.links.map((link) => (
                <li key={link.href}>
                  <TextLink href={link.href}>{link.label}</TextLink>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </section>
  );
}
