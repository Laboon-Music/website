// City page "Find musicians in Paris" (/en/trouver-des-musiciens/ville/paris).
// ✏️ Safe to edit: change the text between quotes only; keep the structure.
// The places are in content/places/paris.ts. See docs/features/city-pages.md.

import type { CityPageContent } from "../../fr/city-page";

export const PARIS: CityPageContent = {
  name: "Paris",
  linkLabel: "Musicians in Paris",
  metaTitle: "Find musicians in Paris: drummers, bass players… — Laboon",
  metaDescription:
    "Where to rehearse, jam and meet musicians in Paris: studios from the 10th to the 20th, jazz jams, Paris Anim’ centres, Pigalle shops and schools.",

  title: "Find musicians in Paris",
  lede: "Paris is not short of musicians, only of chances to play with them. Studios, jams and workshops: here are places to go from ads to a real rehearsal.",

  scene: {
    title: "Where to start in Paris",
    paragraphs: [
      "The hard part in Paris is distance and space: few people can play drums at home, and crossing the city with an amp gets old fast. First pick a rehearsal area that suits everyone, then look for your musicians around it.",
      "On the public side, the [MPAA](https://www.mpaa.fr/nos_services/accueil_en_repetition), run by the City, books rooms for amateur groups from Paris and the surrounding region. In Barbès, [FGO-Barbara](https://fgo-barbara.fr/les-studios) brings studios, gigs and artist support under one roof.",
    ],
  },

  places: {
    studio: {
      title: "Rehearsal studios in Paris",
      paragraphs: [
        "Big complexes such as Studio Bleu or Luna Rossa see a huge number of bands: come a little early and talk to those on their way out. Public rooms need more planning, so ask early in the season.",
      ],
    },
    stage: {
      title: "Jams, open stages and gigs in Paris",
      paragraphs: [
        "Jazz has jams every week. If you are starting out, the free jams at the Paris Anim’ centres are a friendly first step.",
      ],
    },
    shop: {
      title: "Music shops in Paris",
      paragraphs: [
        "Pigalle is still the instrument shop district, around boulevard de Clichy. Smaller shops can be better for a chat and for asking who is looking for a band.",
      ],
    },
    school: {
      title: "Schools and band workshops in Paris",
      paragraphs: [
        "Some workshops expect you to be comfortable on your instrument: check the level before signing up. District conservatoires can also tell you whether they teach contemporary music.",
      ],
    },
  },

  faq: [
    {
      question: "Where can I jam for free in Paris?",
      answer:
        "The Paris Anim’ Bessie Smith centre, in the 12th, hosts free monthly jams open to musicians and singers. The City’s events page lists the dates.",
    },
    {
      question: "Where can an amateur band rehearse in Paris?",
      answer:
        "Compare a private studio, easy to book, with a room at the MPAA or FGO-Barbara, which also welcome amateurs. Our guide to [finding a rehearsal room](/guides/salle-de-repetition) lists the questions to ask.",
    },
    {
      question: "How do I find a band in Paris when I know nobody?",
      answer:
        "Join a band workshop or come back to the same jam: people soon recognise you. Also prepare a [clear ad](/guides/annonce-musicien) with your area, your style and when you are free.",
    },
  ],

  signup: {
    title: "Find your musicians in Paris",
    text: "Leave your e-mail: we will tell you as soon as you can look for musicians in Paris on Laboon.",
  },
};
