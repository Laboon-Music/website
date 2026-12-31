// City page "Find musicians in Strasbourg" (/en/trouver-des-musiciens/ville/strasbourg).
// ✏️ Safe to edit: change the text between quotes only; keep the structure.
// The places are in content/places/strasbourg.ts. See docs/features/city-pages.md.

import type { CityPageContent } from "../../fr/city-page";

export const STRASBOURG: CityPageContent = {
  name: "Strasbourg",
  linkLabel: "Musicians in Strasbourg",
  metaTitle: "Find musicians in Strasbourg: drummers, bass players… — Laboon",
  metaDescription:
    "Where to meet musicians in Strasbourg: studios in Neudorf and Port-du-Rhin, an open stage, Espace Django, La Laiterie, shops and schools.",

  title: "Find musicians in Strasbourg",
  lede: "Strasbourg is small enough to keep running into people, and musical enough to start a band. Here are the places to know first.",

  scene: {
    title: "Where to start in Strasbourg",
    paragraphs: [
      "The must for a Strasbourg band is [La Plateforme](https://www.artefact.org/la-plateforme/), at La Laiterie: advice, coaching and contacts for contemporary music. The venue also keeps room for artists from the region, and you can [put your band forward](https://www.artefact.org/la-plateforme/jouer-a-la-laiterie/) as a support act.",
      "In Neuhof, [Espace Django](https://www.espacedjango.eu/accompagnement/) supports three Strasbourg projects for two years, free of charge. Going to see the bands that come out of it is a good way to feel the pulse of the scene.",
    ],
  },

  places: {
    studio: {
      title: "Rehearsal studios in Strasbourg",
      paragraphs: [
        "The terms are flexible: by the hour to try out musicians, by the month once the band is running. Check the access too if you come from Germany or the south of the city.",
      ],
    },
    stage: {
      title: "Jams, open stages and gigs in Strasbourg",
      paragraphs: [
        "The open stage at the Malraux library is free and takes all forms of expression: a kind first audience. For gigs put on by local associations, try the Molodoï.",
      ],
    },
    shop: {
      title: "Music shops in Strasbourg",
      paragraphs: [
        "Arpèges covers every family of instruments on rue de Lausanne; its boulevard de la Victoire shop focuses on guitars, basses and PA gear.",
      ],
    },
    school: {
      title: "Schools and band workshops in Strasbourg",
      paragraphs: [
        "This may be the best way in here: [several neighbourhood schools](https://www.strasbourg.eu/cours/-/entity/id/2113860) let you play in a group, not just take lessons.",
      ],
    },
  },

  faq: [
    {
      question: "Where can I rehearse in Strasbourg?",
      answer:
        "La Maison Bleue in Neudorf, La Boîte Musicale near the station and Kawati in Port-du-Rhin rent equipped rooms. Compare hourly and monthly rates with how often you play.",
    },
    {
      question: "Where can I perform in Strasbourg for the first time?",
      answer:
        "Try the monthly open stage at the André Malraux library, from age 12. Once the band is ready, La Laiterie considers support act proposals.",
    },
    {
      question: "How do I find a band in Strasbourg?",
      answer:
        "A band workshop at the Fossé des Treize school or at Saint-Thomas gets you playing with others from the start of term. Meanwhile, read how to [start a band](/guides/monter-un-groupe) with the people you meet there.",
    },
  ],

  signup: {
    title: "Find your musicians in Strasbourg",
    text: "Leave your e-mail: we will tell you as soon as you can look for musicians in Strasbourg on Laboon.",
  },
};
