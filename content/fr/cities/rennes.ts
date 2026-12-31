// City page "Trouver des musiciens à Rennes" (/trouver-des-musiciens/ville/rennes).
// ✏️ Safe to edit: change the text between quotes only; keep the structure.
// The places are in content/places/rennes.ts. See docs/features/city-pages.md.

import type { CityPageContent } from "../city-page";

export const RENNES: CityPageContent = {
  name: "Rennes",
  linkLabel: "Musiciens à Rennes",
  metaTitle: "Trouver des musiciens à Rennes : batteur, bassiste… — Laboon",
  metaDescription:
    "Trouver des musiciens à Rennes : studios du Jardin Moderne et de l’Antipode, jams de la MJC Bréquigny et du Little Beetles, magasins et écoles.",

  title: "Trouver des musiciens à Rennes",
  lede: "À Rennes, la musique amateur a ses maisons : le Jardin Moderne, l’Antipode, la MJC Bréquigny. Pousse la porte de l’une d’elles, tu ne chercheras pas longtemps.",

  scene: {
    title: "Par où commencer à Rennes",
    paragraphs: [
      "Le Jardin Moderne est le lieu à connaître en premier. On y répète, on y assiste à des répétitions publiques et on y trouve des [conseils pour son projet](https://www.jardinmoderne.org/accompagnement-2/). Avec l’Antipode et les Trans, il repère aussi chaque année des projets émergents dans le cadre d’[Horizons](https://www.jardinmoderne.org/horizons/).",
      "Tu es étudiant·e ? Sur le campus de Beaulieu, l’association [L’Ampli](https://culture.univ-rennes.fr/pratiques-culturelles) gère le local de répétition de l’université et réunit déjà environ 150 musiciens. Difficile de trouver plus direct pour rencontrer un bassiste entre deux cours.",
    ],
  },

  places: {
    studio: {
      title: "Studios de répétition à Rennes",
      paragraphs: [
        "Ici, les studios associatifs fonctionnent avec une adhésion. À l’Antipode, chaque membre du groupe doit adhérer : prévois-le avant la première réservation.",
      ],
    },
    stage: {
      title: "Jams, scènes ouvertes et concerts à Rennes",
      paragraphs: [
        "Les jams ont leurs habitudes : dates en 7 au Little Beetles, un mardi par mois à Bréquigny pour le jazz. Le Noktambül mélange concerts, scène ouverte et jam.",
      ],
    },
    shop: {
      title: "Magasins de musique à Rennes",
      paragraphs: [
        "Rousseau et Duros sont dans le centre, Sonowest route de Lorient, pas loin du Jardin Moderne. De quoi passer au magasin avant la répète.",
      ],
    },
    school: {
      title: "Écoles et ateliers de groupe à Rennes",
      paragraphs: [
        "La MJC Bréquigny a l’avantage de tout réunir : ateliers, salles et jam au même endroit. Music Axion mise sur des ateliers scène avec un groupe complet.",
      ],
    },
  },

  faq: [
    {
      question: "Où faire une jam à Rennes ?",
      answer:
        "Au Little Beetles les 7, 17 et 27 du mois, au Noktambül et, pour le jazz, à la MJC Bréquigny un mardi par mois. Les étudiants du Conservatoire y ouvrent la soirée.",
    },
    {
      question: "Comment réserver un studio de répétition à Rennes ?",
      answer:
        "Au Jardin Moderne et à l’Antipode, il faut d’abord adhérer. À Cesson-Sévigné, Miracle Studio se loue à l’heure ou sur la durée.",
    },
    {
      question: "Où trouver un bassiste ou un batteur à Rennes ?",
      answer:
        "Assiste à une répétition publique au Jardin Moderne ou va à une jam, puis demande autour de toi. Nos guides [bassiste](/trouver-des-musiciens/bassiste) et [batteur](/trouver-des-musiciens/batteur) t’aident à les convaincre.",
    },
  ],

  signup: {
    title: "Trouve tes musiciens à Rennes",
    text: "Laisse ton e-mail : on te prévient dès que tu peux chercher des musiciens à Rennes sur Laboon.",
  },
};
