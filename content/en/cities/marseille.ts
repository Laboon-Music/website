// City page "Find musicians in Marseille" (/en/trouver-des-musiciens/ville/marseille).
// ✏️ Safe to edit: change the text between quotes only; keep the structure.
// The places are in content/places/marseille.ts. See docs/features/city-pages.md.

import type { CityPageContent } from "../../fr/city-page";

export const MARSEILLE: CityPageContent = {
  name: "Marseille",
  linkLabel: "Musicians in Marseille",
  metaTitle: "Find musicians in Marseille: drummers, bass players… — Laboon",
  metaDescription:
    "Find musicians in Marseille: the Hypérion and Friche studios, jams at Club 27, stages around Cours Julien and La Plaine, shops and schools.",

  title: "Find musicians in Marseille",
  lede: "From Cours Julien to La Belle de Mai, Marseille plays loud and mixes styles. Here is where to rehearse, get on stage and find people to play with.",

  scene: {
    title: "Where to start in Marseille",
    paragraphs: [
      "Cours Julien and La Plaine are the best place to start: Espace Julien, Le Molotov and a drum shop are all in the same area. North of the centre, La Belle de Mai has its Friche and L’Embobineuse, with a more experimental taste.",
      "On the city side, [Hypérion](https://www.marseille4-5.fr/equipment/hyperion/), in the 4th, opens its studios to amateurs and professionals and books emerging local acts. For more advanced projects, AMI supports emerging artists with [Be On](https://www.amicentre.biz/carrieres/be-on).",
    ],
  },

  places: {
    studio: {
      title: "Rehearsal studios in Marseille",
      paragraphs: [
        "One city-run studio, two private ones: compare, book early, and aim for a regular slot if your band rehearses every week.",
      ],
    },
    stage: {
      title: "Jams, open stages and gigs in Marseille",
      paragraphs: [
        "A jam is the quickest way to know whether you click. Club 27 makes it a Thursday habit; at Café Julien, go and hear the local artists who are given the stage.",
      ],
    },
    shop: {
      title: "Music shops in Marseille",
      paragraphs: [
        "Looking for a drummer? La Baguetterie is a stone’s throw from Espace Julien. For other instruments, Scotto covers almost every family.",
      ],
    },
    school: {
      title: "Schools and band workshops in Marseille",
      paragraphs: [
        "The Cité de la Musique teaches in several districts, handy if you would rather not cross the city to play with others.",
      ],
    },
  },

  faq: [
    {
      question: "Where can I rehearse in Marseille?",
      answer:
        "Hypérion is the city-run option, open to all levels. At the Friche la Belle de Mai and in the 5th, private studios can be booked on their own websites.",
    },
    {
      question: "Which area is best to meet musicians in Marseille?",
      answer:
        "Around Cours Julien and La Plaine, where venues and shops are close together. Go to local bands’ gigs and introduce yourself: it is simple and it works.",
    },
    {
      question: "I play alone, how do I get started in Marseille?",
      answer:
        "Prepare two or three songs and come to a jam or an open stage, like those at Club 27. Also read our tips on [joining a band](/trouver-des-musiciens/groupe).",
    },
  ],

  signup: {
    title: "Find your musicians in Marseille",
    text: "Leave your e-mail: we will tell you as soon as you can look for musicians in Marseille on Laboon.",
  },
};
