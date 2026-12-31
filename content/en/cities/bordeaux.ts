// City page "Find musicians in Bordeaux" (/en/trouver-des-musiciens/ville/bordeaux).
// ✏️ Safe to edit: change the text between quotes only; keep the structure.
// The places are in content/places/bordeaux.ts. See docs/features/city-pages.md.

import type { CityPageContent } from "../../fr/city-page";

export const BORDEAUX: CityPageContent = {
  name: "Bordeaux",
  linkLabel: "Musicians in Bordeaux",
  metaTitle: "Find musicians in Bordeaux: drummers, bass players… — Laboon",
  metaDescription:
    "Where to find musicians in Bordeaux: studios in Barbey, Talence, Bègles and Mérignac, open stages, jams, music shops and schools.",

  title: "Find musicians in Bordeaux",
  lede: "In Bordeaux, studios do far more than rent rooms: musician ads, support, contests. Here is how to get into the local scene.",

  scene: {
    title: "Where to start in Bordeaux",
    paragraphs: [
      "A good habit here: in Talence, [L’Inconnue](https://www.linconnue.fr/) invites musicians to leave an ad to find a rehearsal partner. In Bègles, Larsene supports the bands in its studios and helps them put on gigs.",
      "The scene reaches well beyond the city itself. In Mérignac, Krakatoa reopened in September 2026 after building works, and its [Pépinière](https://www.krakatoa.org/nos-activites/pepiniere) has backed local bands since 1993. In Bordeaux, the Rock School Barbey is involved in several [contests](https://www.rockschool-barbey.com/102/tremplin).",
    ],
  },

  places: {
    studio: {
      title: "Rehearsal studios in Bordeaux",
      paragraphs: [
        "Barbey is the most central, next to the station. The others are in the nearby suburbs: handy if someone in the band drives with the gear.",
      ],
    },
    stage: {
      title: "Jams, open stages and gigs in Bordeaux",
      paragraphs: [
        "Note these regular dates: a monthly open mic in Les Chartrons, jams with conservatoire students in Sainte-Croix and, in summer, a jam by the Garonne.",
      ],
    },
    shop: {
      title: "Music shops in Bordeaux",
      paragraphs: [
        "Try the second-hand shops: someone selling or buying gear is often someone who plays. It is the time to start a conversation.",
      ],
    },
    school: {
      title: "Schools and band workshops in Bordeaux",
      paragraphs: [
        "The conservatoire is for a full course, while the CIAM mixes lessons, workshops and open stages. Choose by the time you want to put in.",
      ],
    },
  },

  faq: [
    {
      question: "Where can I post a musician ad in Bordeaux?",
      answer:
        "L’Inconnue, in Talence, takes musicians’ ads. Try the other studios and the shops too. Our guide explains how to [write an ad](/guides/annonce-musicien) people want to answer.",
    },
    {
      question: "Where can amateurs play on stage in Bordeaux?",
      answer:
        "The open mic at Le Patro de Jeannot, in Les Chartrons, takes place one Friday a month with instruments on site. The Moonlight Sessions, in Sainte-Croix, end with a jam open to all.",
    },
    {
      question: "Are there contests for students in Bordeaux?",
      answer:
        "Yes, the Crous Pulsations contest is for students and bands in which half the members study. Dates change every year: see the Rock School Barbey website.",
    },
  ],

  signup: {
    title: "Find your musicians in Bordeaux",
    text: "Leave your e-mail: we will tell you as soon as you can look for musicians in Bordeaux on Laboon.",
  },
};
