// City page "Find musicians in Lyon" (/en/trouver-des-musiciens/ville/lyon).
// ✏️ Safe to edit: change the text between quotes only; keep the structure.
// The places are in content/places/lyon.ts. See docs/features/city-pages.md.

import type { CityPageContent } from "../../fr/city-page";

export const LYON: CityPageContent = {
  name: "Lyon",
  linkLabel: "Musicians in Lyon",
  metaTitle: "Find musicians in Lyon: drummers, bass players… — Laboon",
  metaDescription:
    "Rehearsal studios, jams, stages, shops and schools: where to meet a drummer, a bass player or a band in and around Lyon, from the 1st to Villeurbanne.",

  title: "Find musicians in Lyon",
  lede: "From the Hot Club to the studios of Vaise and Villeurbanne, Lyon can keep a band busy. Here is where to rehearse, play and bump into the musicians you are missing.",

  scene: {
    title: "Where to start in Lyon",
    paragraphs: [
      "In Lyon, musicians often meet on the slopes of the Croix-Rousse and in the lower 1st district: jazz clubs, small venues and guitar shops are a few minutes’ walk apart. To rehearse loud, look towards the 9th district, Villeurbanne, Vénissieux or Saint-Priest.",
      "The city also helps new bands. [The Conservatoire’s LABO](https://www.conservatoire-lyon.fr/l-enseignement/musique/les-disciplines/musiques-actuelles-le-labo/) supports bands and solo artists playing their own songs, by audition. Kraspek Myzik follows local projects for a year with [Premières Ondes](https://kraspekmyzik.com/premieres-ondes/), and A Thou Bout d’Chant runs its own talent contest.",
    ],
  },

  places: {
    studio: {
      title: "Rehearsal studios in Lyon",
      paragraphs: [
        "A studio is a room, but also a place to meet other bands. Ask if you can leave an ad there: in Lyon as elsewhere, that is often how a band finds its drummer.",
      ],
    },
    stage: {
      title: "Jams, open stages and gigs in Lyon",
      paragraphs: [
        "To meet musicians without posting an ad, start with the Wednesday jazz jams. Gigs count too: go and talk to the bands of your style after their set.",
      ],
    },
    shop: {
      title: "Music shops in Lyon",
      paragraphs: [
        "Shop staff who know their customers often know who is looking for a band. Head for the instrument you are missing: drums at Rimocc’, guitars and basses on rue Terme.",
      ],
    },
    school: {
      title: "Schools and band workshops in Lyon",
      paragraphs: [
        "Band workshops are a good shortcut when you know nobody: you play with others within weeks, and many bands start there.",
      ],
    },
  },

  faq: [
    {
      question: "Where can I find a drummer in Lyon?",
      answer:
        "Start with the rehearsal studios and Rimocc’, the drum shop in the 3rd district. The rock workshops at the ENM in Villeurbanne and in community schools also bring drummers together. Our guide to [finding a drummer](/trouver-des-musiciens/batteur) helps you write the ad.",
    },
    {
      question: "Are there jam sessions in Lyon?",
      answer:
        "Yes, mostly jazz: the Hot Club de Lyon opens its jam to all levels, and La Clef de Voûte hosts several a week. Check their calendar before taking your instrument out.",
    },
    {
      question: "Where can beginners rehearse near Lyon?",
      answer:
        "Public and community places are often the easiest start: La Machinerie in Vénissieux and the MJC Jean Cocteau in Saint-Priest have rooms equipped for amplified music.",
    },
  ],

  signup: {
    title: "Find your musicians in Lyon",
    text: "Leave your e-mail: we will tell you as soon as you can look for musicians in Lyon on Laboon.",
  },
};
