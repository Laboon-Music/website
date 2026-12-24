// "Child safety standards" page (/en/securite-enfants), in English.
// Same structure as content/fr/child-safety.ts (typed). See docs/features/child-safety.md.
// ✏️ Safe to edit: change the text between quotes only; keep the structure.

import type { CHILD_SAFETY as FrChildSafety } from "../fr/child-safety";
import { CONTACT_EMAIL } from "@/lib/site";

export const CHILD_SAFETY: typeof FrChildSafety = {
  metaTitle: "Child safety standards — Laboon",
  metaDescription:
    "Laboon prohibits all child sexual abuse and exploitation. How to report content in the app, what we do about it and who to contact.",
  title: "Child safety standards",
  lede: "Laboon is an app to meet musicians and play together. It is for adults only, and we do not tolerate any form of child sexual abuse or exploitation. Here are our rules, how to report content and what we do when something is reported to us.",
  sections: [
    {
      id: "interdiction",
      title: "Zero tolerance",
      paragraphs: [
        "Child sexual abuse and exploitation (CSAE) is strictly prohibited on Laboon, in any form:",
      ],
      list: [
        "posting, sending, requesting or sharing sexual images, videos or texts involving a minor (child sexual abuse material), including drawn or AI-generated ones;",
        "approaching a minor for sexual purposes (grooming), asking them for pictures or offering to meet them;",
        "promoting, glorifying or trading such content or acts, or linking to them;",
        "using an ad, a profile or a conversation to exploit a child in any way.",
      ],
    },
    {
      id: "signaler",
      title: "Report content in the app",
      paragraphs: [
        "If you see something that makes you uncomfortable or could put a child at risk, report it right in the app.",
      ],
      list: [
        "An ad: from the ad, open the menu and choose “Report”.",
        "A person: from their profile, open the menu and choose “Report”.",
        "A message: from the conversation, open the menu and choose “Report”.",
        "You can also choose “Block”: the person can no longer write to you or see your ads.",
      ],
    },
    {
      id: "traitement",
      title: "What we do",
      paragraphs: [
        "Every report is reviewed by the Laboon team. Reports about child safety are handled first.",
      ],
      list: [
        "Illegal content is removed as soon as we become aware of it.",
        "The account involved is permanently banned.",
        "Information useful to an investigation is kept for as long as needed, as the law allows.",
        "We report child sexual abuse material to the authorities: in France, to the Ministry of the Interior’s [PHAROS](https://www.internet-signalement.gouv.fr) platform; outside France, to the [NCMEC](https://report.cybertip.org) (National Center for Missing & Exploited Children) or the competent authority of the country concerned. We respond to law enforcement requests.",
      ],
    },
    {
      id: "urgence",
      title: "Is a child in danger?",
      paragraphs: [
        "If there is immediate danger, call your local emergency number (112 in Europe). In France, 119 (Allô Enfance en Danger) is free and open 24/7. You can also report illegal content directly on [PHAROS](https://www.internet-signalement.gouv.fr).",
      ],
    },
    {
      id: "contact",
      title: "Contact us",
      paragraphs: [
        `For any question or report about child safety, write to us at [${CONTACT_EMAIL}](mailto:${CONTACT_EMAIL}). This address is our dedicated point of contact: we answer it promptly.`,
      ],
    },
  ],
};
