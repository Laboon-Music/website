// City page "Find musicians in Toulouse" (/en/trouver-des-musiciens/ville/toulouse).
// ✏️ Safe to edit: change the text between quotes only; keep the structure.
// The places are in content/places/toulouse.ts. See docs/features/city-pages.md.

import type { CityPageContent } from "../../fr/city-page";

export const TOULOUSE: CityPageContent = {
  name: "Toulouse",
  linkLabel: "Musicians in Toulouse",
  metaTitle: "Find musicians in Toulouse: drummers, bass players… — Laboon",
  metaDescription:
    "Where to find musicians in Toulouse: the Metronum and Fondeyre studios, jams at Le Taquin and Maison Blanche, talent contests, shops and schools.",

  title: "Find musicians in Toulouse",
  lede: "A UNESCO creative city for music, Toulouse has well-equipped studios and jams all year round. Here is where to go to find your next band.",

  scene: {
    title: "Where to start in Toulouse",
    paragraphs: [
      "Toulouse has been a [UNESCO creative city](https://metropole.toulouse.fr/sites/toulouse-fr/files/2025-07/toulousecreative_musique_2025.07.pdf) for music since 2023. In practice, it starts in Borderouge: Le Metronum, on metro line B, has studios, an open stage and support for projects going professional.",
      "Aged 15 to 25? The city’s [Décroche le Son](https://metropole.toulouse.fr/actualites/tremplin-musical-decroche-le-son) contest is open to amateurs from Occitanie. Even if you do not enter, its nights in the cultural centres are a good chance to spot musicians your age.",
    ],
  },

  places: {
    studio: {
      title: "Rehearsal studios in Toulouse",
      paragraphs: [
        "First check which side of the city your musicians live on: there are studios in the north, the south and the east, and rush-hour traffic can eat up your rehearsal.",
      ],
    },
    stage: {
      title: "Jams, open stages and gigs in Toulouse",
      paragraphs: [
        "Arnaud-Bernard and Les Amidonniers are good areas for jams, mostly jazz, swing and world music. To sing your own songs, try Le Bijou.",
      ],
    },
    shop: {
      title: "Music shops in Toulouse",
      paragraphs: [
        "Drummers and percussionists are well served here, with two specialist shops. Take the chance to ask who is looking for a band.",
      ],
    },
    school: {
      title: "Schools and band workshops in Toulouse",
      paragraphs: [
        "Music’Halle mixes lessons, amateur practice and jams. In Colomiers, the conservatoire offers pop-rock workshops and coaching for existing amateur bands.",
      ],
    },
  },

  faq: [
    {
      question: "Where are the jam sessions in Toulouse?",
      answer:
        "The community café Maison Blanche hosts them regularly in Arnaud-Bernard, and Music’Halle runs its own at Le Taquin. In Cugnaux, L’Atelier du Huit has some too.",
    },
    {
      question: "Is there a contest for bands in Toulouse?",
      answer:
        "Yes: Décroche le Son for young amateurs from Occitanie, and Osons at Le Bijou for French-language projects. Check the application dates on their websites.",
    },
    {
      question: "Where can I play acoustic music in Toulouse?",
      answer:
        "La Touche Dorée, near the Palais de Justice, is a self-access room with a piano, made for small acoustic line-ups. Handy for a duo or a first try.",
    },
  ],

  signup: {
    title: "Find your musicians in Toulouse",
    text: "Leave your e-mail: we will tell you as soon as you can look for musicians in Toulouse on Laboon.",
  },
};
