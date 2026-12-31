// City page "Find musicians in Rennes" (/en/trouver-des-musiciens/ville/rennes).
// ✏️ Safe to edit: change the text between quotes only; keep the structure.
// The places are in content/places/rennes.ts. See docs/features/city-pages.md.

import type { CityPageContent } from "../../fr/city-page";

export const RENNES: CityPageContent = {
  name: "Rennes",
  linkLabel: "Musicians in Rennes",
  metaTitle: "Find musicians in Rennes: drummers, bass players… — Laboon",
  metaDescription:
    "Find musicians in Rennes: studios at Le Jardin Moderne and L’Antipode, jams at MJC Bréquigny and Little Beetles, music shops and schools.",

  title: "Find musicians in Rennes",
  lede: "In Rennes, amateur music has its homes: Le Jardin Moderne, L’Antipode, MJC Bréquigny. Push one of those doors and you will not be searching for long.",

  scene: {
    title: "Where to start in Rennes",
    paragraphs: [
      "Le Jardin Moderne is the first place to know. You can rehearse, watch public rehearsals and get [advice on your project](https://www.jardinmoderne.org/accompagnement-2/). With L’Antipode and Les Trans, it also picks out emerging projects every year through [Horizons](https://www.jardinmoderne.org/horizons/).",
      "Are you a student? On the Beaulieu campus, [L’Ampli](https://culture.univ-rennes.fr/pratiques-culturelles) runs the university’s rehearsal room and already brings together about 150 musicians. It is hard to find a quicker way to meet a bass player between classes.",
    ],
  },

  places: {
    studio: {
      title: "Rehearsal studios in Rennes",
      paragraphs: [
        "Community studios here work with a membership. At L’Antipode, every band member has to join: plan for it before your first booking.",
      ],
    },
    stage: {
      title: "Jams, open stages and gigs in Rennes",
      paragraphs: [
        "Jams have their habits: dates ending in 7 at Little Beetles, one Tuesday a month in Bréquigny for jazz. Noktambül mixes gigs, open stage and jam.",
      ],
    },
    shop: {
      title: "Music shops in Rennes",
      paragraphs: [
        "Rousseau and Duros are in the centre, Sonowest is on route de Lorient, not far from Le Jardin Moderne. Handy for a stop before rehearsal.",
      ],
    },
    school: {
      title: "Schools and band workshops in Rennes",
      paragraphs: [
        "MJC Bréquigny has the advantage of bringing it all together: workshops, rooms and a jam in one place. Music Axion goes for stage workshops with a full band.",
      ],
    },
  },

  faq: [
    {
      question: "Where can I jam in Rennes?",
      answer:
        "At Little Beetles on the 7th, 17th and 27th, at Noktambül and, for jazz, at MJC Bréquigny one Tuesday a month. Conservatoire students open the evening there.",
    },
    {
      question: "How do I book a rehearsal studio in Rennes?",
      answer:
        "At Le Jardin Moderne and L’Antipode, you have to become a member first. In Cesson-Sévigné, Miracle Studio rents by the hour or long term.",
    },
    {
      question: "Where can I find a bass player or a drummer in Rennes?",
      answer:
        "Watch a public rehearsal at Le Jardin Moderne or go to a jam, then ask around. Our [bass player](/trouver-des-musiciens/bassiste) and [drummer](/trouver-des-musiciens/batteur) guides help you win them over.",
    },
  ],

  signup: {
    title: "Find your musicians in Rennes",
    text: "Leave your e-mail: we will tell you as soon as you can look for musicians in Rennes on Laboon.",
  },
};
