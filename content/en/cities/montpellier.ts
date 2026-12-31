// City page "Find musicians in Montpellier" (/en/trouver-des-musiciens/ville/montpellier).
// ✏️ Safe to edit: change the text between quotes only; keep the structure.
// The places are in content/places/montpellier.ts. See docs/features/city-pages.md.

import type { CityPageContent } from "../../fr/city-page";

export const MONTPELLIER: CityPageContent = {
  name: "Montpellier",
  linkLabel: "Musicians in Montpellier",
  metaTitle: "Find musicians in Montpellier: drummers, bass players… — Laboon",
  metaDescription:
    "Find musicians in Montpellier: studios at Victoire 2, Secret Place and ZE Local, an open mic, jams, Le JAM’s talent contest, shops and schools.",

  title: "Find musicians in Montpellier",
  lede: "In Montpellier, many bands rehearse on the outskirts and play in town. Here is how to find your way around the studios, stages and schools, and find your people.",

  scene: {
    title: "Where to start in Montpellier",
    paragraphs: [
      "The hub to know is in Saint-Jean-de-Védas: Victoire 2 and Secret Place each have a concert venue and studios there. At Secret Place, bands that [rehearse on site](https://www.toutafond.com/locaux-de-repetitions) get priority for support slots: a real reason to book a room.",
      "In town, Le JAM is both a school and a venue, with a [talent contest](https://encommun.montpellier.fr/articles/2026-02-14-le-jam-lance-son-tremplin-2026) open to solo artists and bands, and free Thursday concerts in season. It is the place to come and listen, then talk.",
    ],
  },

  places: {
    studio: {
      title: "Rehearsal studios in Montpellier",
      paragraphs: [
        "Most are outside the centre. ZE Local can be reached by tram, which matters when part of the band has no car; there is a drum shop at the same address.",
      ],
    },
    stage: {
      title: "Jams, open stages and gigs in Montpellier",
      paragraphs: [
        "For your first time at the mic, the Irish Tavern opens its stage on Saturdays. To spot rock, punk or metal musicians, go to gigs at Secret Place instead.",
      ],
    },
    shop: {
      title: "Music shops in Montpellier",
      paragraphs: [
        "Each shop has its speciality: wind instruments, drums, keyboards. Pick the one for the instrument you are after, and ask if you can leave a note.",
      ],
    },
    school: {
      title: "Schools and band workshops in Montpellier",
      paragraphs: [
        "The conservatoire and Le JAM both get you playing in a group. Le JAM takes amateurs as well as future professionals, with a taste for jazz.",
      ],
    },
  },

  faq: [
    {
      question: "Where can I rehearse in Montpellier without a car?",
      answer:
        "Red Star Studio is in the centre, and ZE Local, in Castelnau-le-Lez, is on tram line 2. Both can be booked online.",
    },
    {
      question: "Is there an open mic in Montpellier?",
      answer:
        "Yes, at the Irish Tavern, in the Beaux-Arts district, on Saturdays. Check on their website that it is on the week you want to go.",
    },
    {
      question: "How do I get my band on stage in Montpellier?",
      answer:
        "Rehearse where there is a stage: at Secret Place, the house bands come first for support slots. Before you go, get tight with our [first rehearsal guide](/guides/premiere-repetition).",
    },
  ],

  signup: {
    title: "Find your musicians in Montpellier",
    text: "Leave your e-mail: we will tell you as soon as you can look for musicians in Montpellier on Laboon.",
  },
};
