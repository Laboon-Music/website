// City page "Trouver des musiciens à Nantes" (/trouver-des-musiciens/ville/nantes).
// ✏️ Safe to edit: change the text between quotes only; keep the structure.
// The places are in content/places/nantes.ts. See docs/features/city-pages.md.

import type { CityPageContent } from "../city-page";

export const NANTES: CityPageContent = {
  name: "Nantes",
  linkLabel: "Musiciens à Nantes",
  metaTitle: "Trouver des musiciens à Nantes : batteur, bassiste… — Laboon",
  metaDescription:
    "Trouver des musiciens à Nantes : forum « Adopte un musicien ! », apéros de Trempo, studios publics, scènes ouvertes, jams, magasins et écoles.",

  title: "Trouver des musiciens à Nantes",
  lede: "Nantes a un vrai avantage : des rendez-vous faits exprès pour que les musiciens se rencontrent. Ajoute des studios publics dans toute l’agglo, et tu as de quoi monter ton groupe.",

  scene: {
    title: "Par où commencer à Nantes",
    paragraphs: [
      "Deux rendez-vous à noter en priorité. Le Conservatoire organise chaque année [Adopte un musicien !](https://conservatoire.nantes.fr/musique/pratiques-en-amateur/adopte-un-musicien/), un forum gratuit pour trouver des partenaires de jeu. Et Trempo propose régulièrement un [apéro](https://metropole.nantes.fr/que-faire-a-nantes/agenda/82899819_apero-rencontre-musiciennes-8831369) à celles et ceux qui recrutent ou lancent un projet.",
      "L’île de Nantes concentre une bonne partie de la vie musicale, avec Trempo, Stereolux et le Conservatoire. Et si tu n’as pas encore d’instrument, [quatre médiathèques](https://metropole.nantes.fr/mes-services-mon-quotidien/emprunter-un-instrument-de-musique) en prêtent à leurs abonnés.",
    ],
  },

  places: {
    studio: {
      title: "Studios de répétition à Nantes",
      paragraphs: [
        "Plusieurs communes de l’agglomération gèrent leurs propres studios. Si tu habites Saint-Herblain ou Couëron, commence par là : tu y croiseras des groupes de ton coin.",
      ],
    },
    stage: {
      title: "Jams, scènes ouvertes et concerts à Nantes",
      paragraphs: [
        "Ici, les scènes ouvertes sont plutôt mensuelles ou trimestrielles que quotidiennes. Note les dates à l’avance et viens avec un morceau prêt.",
      ],
    },
    shop: {
      title: "Magasins de musique à Nantes",
      paragraphs: [
        "Michenaud est la grande adresse généraliste, près du centre. Pour monter une section de cuivres, Art des Vents est l’endroit où poser la question.",
      ],
    },
    school: {
      title: "Écoles et ateliers de groupe à Nantes",
      paragraphs: [
        "Les deux propositions sont sur l’île de Nantes et mettent la pratique en groupe au centre : idéal pour jouer tout de suite avec d’autres.",
      ],
    },
  },

  faq: [
    {
      question: "Comment rencontrer des musiciens à Nantes ?",
      answer:
        "Vise les rendez-vous prévus pour ça : le forum Adopte un musicien ! du Conservatoire et les apéros de Trempo. Entre deux, les scènes ouvertes de la ville font le reste.",
    },
    {
      question: "Où répéter à Nantes sans se ruiner ?",
      answer:
        "Regarde les équipements publics : Trempo sur l’île de Nantes, les studios municipaux de Saint-Herblain et de Couëron, ou la maison de quartier Doulon. Les conditions sont sur leurs sites.",
    },
    {
      question: "Où monter sur scène à Nantes pour la première fois ?",
      answer:
        "Les scènes ouvertes de La Bouche d’Air, au Pannonica, s’adressent aux artistes amateurs. Belle de Jour a aussi la sienne chaque mois. Prépare-toi avec notre guide de la [première répétition](/guides/premiere-repetition).",
    },
  ],

  signup: {
    title: "Trouve tes musiciens à Nantes",
    text: "Laisse ton e-mail : on te prévient dès que tu peux chercher des musiciens à Nantes sur Laboon.",
  },
};
