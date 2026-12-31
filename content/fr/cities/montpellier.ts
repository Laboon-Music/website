// City page "Trouver des musiciens à Montpellier" (/trouver-des-musiciens/ville/montpellier).
// ✏️ Safe to edit: change the text between quotes only; keep the structure.
// The places are in content/places/montpellier.ts. See docs/features/city-pages.md.

import type { CityPageContent } from "../city-page";

export const MONTPELLIER: CityPageContent = {
  name: "Montpellier",
  linkLabel: "Musiciens à Montpellier",
  metaTitle: "Trouver des musiciens à Montpellier : batteur, bassiste… — Laboon",
  metaDescription:
    "Trouver des musiciens à Montpellier : studios de Victoire 2, Secret Place et ZE Local, open mic, jams, tremplin du JAM, magasins et écoles.",

  title: "Trouver des musiciens à Montpellier",
  lede: "À Montpellier, beaucoup de groupes répètent en périphérie et jouent en ville. Voici comment te repérer entre les studios, les scènes et les écoles pour trouver les tiens.",

  scene: {
    title: "Par où commencer à Montpellier",
    paragraphs: [
      "Le pôle à connaître est à Saint-Jean-de-Védas : Victoire 2 et la Secret Place y ont chacune une salle de concerts et des studios. À la Secret Place, les groupes qui [répètent sur place](https://www.toutafond.com/locaux-de-repetitions) sont prioritaires pour les premières parties : une vraie raison d’y prendre un créneau.",
      "En ville, Le JAM est à la fois une école et une salle, avec un [tremplin](https://encommun.montpellier.fr/articles/2026-02-14-le-jam-lance-son-tremplin-2026) ouvert aux solistes comme aux groupes et des concerts gratuits le jeudi en saison. C’est l’endroit où venir écouter, puis parler.",
    ],
  },

  places: {
    studio: {
      title: "Studios de répétition à Montpellier",
      paragraphs: [
        "La plupart sont hors du centre. ZE Local est accessible en tram, ce qui compte quand une partie du groupe n’a pas de voiture ; un magasin de batteries se trouve à la même adresse.",
      ],
    },
    stage: {
      title: "Jams, scènes ouvertes et concerts à Montpellier",
      paragraphs: [
        "Pour un premier passage au micro, l’Irish Tavern ouvre sa scène le samedi. Pour repérer des musiciens de rock, de punk ou de métal, va plutôt voir les concerts de la Secret Place.",
      ],
    },
    shop: {
      title: "Magasins de musique à Montpellier",
      paragraphs: [
        "Chaque magasin a sa spécialité : vents, batteries, claviers. Choisis celui de l’instrument que tu cherches, et demande si tu peux y laisser un mot.",
      ],
    },
    school: {
      title: "Écoles et ateliers de groupe à Montpellier",
      paragraphs: [
        "Le conservatoire et Le JAM font tous deux jouer en groupe. Le JAM accueille des amateurs comme de futurs professionnels, avec un penchant pour le jazz.",
      ],
    },
  },

  faq: [
    {
      question: "Où répéter à Montpellier sans voiture ?",
      answer:
        "Red Star Studio est dans le centre, et ZE Local, à Castelnau-le-Lez, est sur la ligne 2 du tram. Les deux se réservent en ligne.",
    },
    {
      question: "Y a-t-il un open mic à Montpellier ?",
      answer:
        "Oui, à l’Irish Tavern, dans le quartier des Beaux-Arts, le samedi. Vérifie sur leur site qu’il a bien lieu la semaine où tu veux passer.",
    },
    {
      question: "Comment faire jouer mon groupe à Montpellier ?",
      answer:
        "Répète là où il y a une scène : à la Secret Place, les groupes du lieu passent en priorité en première partie. Et avant d’y aller, assure avec notre guide de la [première répétition](/guides/premiere-repetition).",
    },
  ],

  signup: {
    title: "Trouve tes musiciens à Montpellier",
    text: "Laisse ton e-mail : on te prévient dès que tu peux chercher des musiciens à Montpellier sur Laboon.",
  },
};
