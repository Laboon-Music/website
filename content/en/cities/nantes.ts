// City page "Find musicians in Nantes" (/en/trouver-des-musiciens/ville/nantes).
// ✏️ Safe to edit: change the text between quotes only; keep the structure.
// The places are in content/places/nantes.ts. See docs/features/city-pages.md.

import type { CityPageContent } from "../../fr/city-page";

export const NANTES: CityPageContent = {
  name: "Nantes",
  linkLabel: "Musicians in Nantes",
  metaTitle: "Find musicians in Nantes: drummers, bass players… — Laboon",
  metaDescription:
    "Find musicians in Nantes: the “Adopte un musicien !” forum, Trempo meet-ups, public studios, open stages, jams, shops and schools.",

  title: "Find musicians in Nantes",
  lede: "Nantes has a real advantage: events made for musicians to meet each other. Add public studios across the area, and you have what it takes to start a band.",

  scene: {
    title: "Where to start in Nantes",
    paragraphs: [
      "Two dates to note first. Every year the Conservatoire holds [Adopte un musicien !](https://conservatoire.nantes.fr/musique/pratiques-en-amateur/adopte-un-musicien/), a free forum to find people to play with. And Trempo regularly hosts a [meet-up](https://metropole.nantes.fr/que-faire-a-nantes/agenda/82899819_apero-rencontre-musiciennes-8831369) for those who are recruiting or starting a project.",
      "Much of the music life is on the Île de Nantes, with Trempo, Stereolux and the Conservatoire. And if you have no instrument yet, [four libraries](https://metropole.nantes.fr/mes-services-mon-quotidien/emprunter-un-instrument-de-musique) lend them to members.",
    ],
  },

  places: {
    studio: {
      title: "Rehearsal studios in Nantes",
      paragraphs: [
        "Several towns around Nantes run their own studios. If you live in Saint-Herblain or Couëron, start there: you will meet bands from your area.",
      ],
    },
    stage: {
      title: "Jams, open stages and gigs in Nantes",
      paragraphs: [
        "Open stages here tend to be monthly or quarterly rather than daily. Note the dates ahead and come with a song ready.",
      ],
    },
    shop: {
      title: "Music shops in Nantes",
      paragraphs: [
        "Michenaud is the big general store near the centre. To build a horn section, Art des Vents is the place to ask.",
      ],
    },
    school: {
      title: "Schools and band workshops in Nantes",
      paragraphs: [
        "Both are on the Île de Nantes and focus on playing in a group: ideal to play with others straight away.",
      ],
    },
  },

  faq: [
    {
      question: "How do I meet musicians in Nantes?",
      answer:
        "Go for the events made for it: the Conservatoire’s Adopte un musicien ! forum and Trempo’s meet-ups. In between, the city’s open stages do the rest.",
    },
    {
      question: "Where can I rehearse in Nantes on a budget?",
      answer:
        "Look at public places: Trempo on the Île de Nantes, the city-run studios in Saint-Herblain and Couëron, or the Doulon neighbourhood centre. Terms are on their websites.",
    },
    {
      question: "Where can I get on stage in Nantes for the first time?",
      answer:
        "La Bouche d’Air’s open stages, at Le Pannonica, are meant for amateur artists. Belle de Jour also has one every month. Get ready with our [first rehearsal guide](/guides/premiere-repetition).",
    },
  ],

  signup: {
    title: "Find your musicians in Nantes",
    text: "Leave your e-mail: we will tell you as soon as you can look for musicians in Nantes on Laboon.",
  },
};
