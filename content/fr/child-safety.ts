// Page "Normes de sécurité des enfants" (/securite-enfants), in French: the child safety
// standards Google Play asks of apps with chat and user content. The English twin is
// content/en/child-safety.ts (same structure, typed). See docs/features/child-safety.md.
// ✏️ Safe to edit: change the text between quotes only; keep the structure.
// Links are written `[label](address)` (internal path, `https://…` or `mailto:…`).

import { CONTACT_EMAIL } from "@/lib/site";

export type ChildSafetySection = {
  /** Anchor of the section (`/securite-enfants#signaler`): keep it when editing the title. */
  id: string;
  title: string;
  paragraphs: string[];
  /** Optional bullet list, shown after the paragraphs. */
  list?: string[];
};

export const CHILD_SAFETY = {
  metaTitle: "Normes de sécurité des enfants — Laboon",
  metaDescription:
    "Laboon interdit toute exploitation et tout abus sexuels sur des enfants. Comment signaler un contenu dans l’appli, ce que nous faisons et qui contacter.",
  title: "Normes de sécurité des enfants",
  lede: "Laboon est une appli pour rencontrer des musiciens et jouer ensemble. Elle est réservée aux adultes, et nous ne tolérons aucune forme d’exploitation ou d’abus sexuels sur des enfants. Voici nos règles, comment signaler un contenu et ce que nous faisons quand on nous en signale un.",
  sections: [
    {
      id: "interdiction",
      title: "Tolérance zéro",
      paragraphs: [
        "L’exploitation et les abus sexuels sur des enfants (en anglais CSAE, child sexual abuse and exploitation) sont strictement interdits sur Laboon, sous toutes leurs formes :",
      ],
      list: [
        "publier, envoyer, demander ou partager des images, des vidéos ou des textes à caractère sexuel impliquant un mineur (contenus pédocriminels), y compris dessinés ou générés par une IA ;",
        "approcher un mineur dans un but sexuel (pédopiégeage ou « grooming »), lui demander des photos ou lui proposer une rencontre ;",
        "faire la promotion, l’apologie ou le commerce de ces contenus ou de ces actes, ou y renvoyer par un lien ;",
        "utiliser une annonce, un profil ou une conversation pour exploiter un enfant de quelque manière que ce soit.",
      ],
    },
    {
      id: "signaler",
      title: "Signaler un contenu dans l’appli",
      paragraphs: [
        "Si tu vois quelque chose qui te met mal à l’aise ou qui pourrait mettre un enfant en danger, signale-le directement dans l’appli.",
      ],
      list: [
        "Une annonce : depuis l’annonce, ouvre le menu et choisis « Signaler ».",
        "Une personne : depuis son profil, ouvre le menu et choisis « Signaler ».",
        "Un message : depuis la conversation, ouvre le menu et choisis « Signaler ».",
        "Tu peux aussi choisir « Bloquer » : la personne ne peut plus t’écrire ni voir tes annonces.",
      ],
    },
    {
      id: "traitement",
      title: "Ce que nous faisons",
      paragraphs: [
        "Chaque signalement est examiné par l’équipe Laboon. Les signalements qui concernent la sécurité des enfants sont traités en priorité.",
      ],
      list: [
        "Le contenu illicite est retiré dès que nous en avons connaissance.",
        "Le compte en cause est banni définitivement.",
        "Les éléments utiles à une enquête sont conservés le temps nécessaire, dans le respect de la loi.",
        "Nous signalons les contenus pédocriminels aux autorités : en France, à la plateforme [PHAROS](https://www.internet-signalement.gouv.fr) du ministère de l’Intérieur ; hors de France, au [NCMEC](https://report.cybertip.org) (National Center for Missing & Exploited Children) ou à l’autorité compétente du pays concerné. Nous répondons aux demandes des forces de l’ordre.",
      ],
    },
    {
      id: "urgence",
      title: "Un enfant est en danger ?",
      paragraphs: [
        "En cas de danger immédiat, appelle le 17 ou le 112. En France, le 119 (Allô Enfance en Danger) est gratuit et joignable 24 h/24. Tu peux aussi signaler directement un contenu illicite sur [PHAROS](https://www.internet-signalement.gouv.fr).",
      ],
    },
    {
      id: "contact",
      title: "Nous contacter",
      paragraphs: [
        `Pour toute question ou tout signalement sur la sécurité des enfants, écris-nous à [${CONTACT_EMAIL}](mailto:${CONTACT_EMAIL}). Cette adresse est notre point de contact dédié : nous y répondons rapidement.`,
      ],
    },
  ] satisfies ChildSafetySection[],
};
