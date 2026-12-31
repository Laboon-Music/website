// City page "Find musicians in Lille" (/en/trouver-des-musiciens/ville/lille).
// ✏️ Safe to edit: change the text between quotes only; keep the structure.
// The places are in content/places/lille.ts. See docs/features/city-pages.md.

import type { CityPageContent } from "../../fr/city-page";

export const LILLE: CityPageContent = {
  name: "Lille",
  linkLabel: "Musicians in Lille",
  metaTitle: "Find musicians in Lille: drummers, bass players… — Laboon",
  metaDescription:
    "Find musicians in Lille, Roubaix and Tourcoing: city-run studios, jams at La Malterie and L’Odéon, venues, shops and music schools.",

  title: "Find musicians in Lille",
  lede: "Lille, Roubaix, Tourcoing: with the metro, the whole area is your playground. Here is where to rehearse, jam and find musicians who fit your project.",

  scene: {
    title: "Where to start in Lille",
    paragraphs: [
      "Do not limit your search to Lille: L’Aéronef, La Cave aux Poètes in Roubaix and Le Grand Mix in Tourcoing run [Hello Music](https://caveauxpoetes.com/nos-projets/hellomusic/) together with others, to support emerging artists in the area.",
      "City-run studios are a local strength. [Le Flow](https://flow.lille.fr/studio-de-musique) is open to all after registration, with a reduced rate for residents of Lille, Lomme and Hellemmes. In Roubaix, ARA follows a few bands each year, from studio to stage.",
    ],
  },

  places: {
    studio: {
      title: "Rehearsal studios in Lille",
      paragraphs: [
        "Between public facilities and private studios, you have a choice. For a band spread across the area, Mons-en-Barœul or Roubaix can be good compromises.",
      ],
    },
    stage: {
      title: "Jams, open stages and gigs in Lille",
      paragraphs: [
        "Two easy ways in: the Conservatoire’s jazz jams, where beginners are welcome, and Wednesdays at L’Odéon. The bigger venues are mostly good for spotting local bands.",
      ],
    },
    shop: {
      title: "Music shops in Lille",
      paragraphs: [
        "New, second-hand, piano: each shop has its own crowd. To meet guitarists and drummers, Vinstage and Star’s Music are your best bets.",
      ],
    },
    school: {
      title: "Schools and band workshops in Lille",
      paragraphs: [
        "If jazz appeals to you, the Conservatoire has its own department. In Villeneuve-d’Ascq, the city school runs a contemporary music workshop.",
      ],
    },
  },

  faq: [
    {
      question: "Where can beginners jam in Lille?",
      answer:
        "The Conservatoire’s jazz jams, at La Malterie, take place one Wednesday a month in season and welcome beginners. Come and listen first if you do not dare play.",
    },
    {
      question: "Which rehearsal studios are city-run around Lille?",
      answer:
        "Le Flow and the Faubourg des Musiques in Lille, and the Studios d’Allende in Mons-en-Barœul. Each has its own registration rules: call before promising your band a date.",
    },
    {
      question: "Should I look for musicians across the whole Lille area?",
      answer:
        "Yes, it multiplies your chances. Just say in your ad where you rehearse and how far you will travel. Our [guide to writing an ad](/guides/annonce-musicien) can help.",
    },
  ],

  signup: {
    title: "Find your musicians in Lille",
    text: "Leave your e-mail: we will tell you as soon as you can look for musicians in Lille on Laboon.",
  },
};
