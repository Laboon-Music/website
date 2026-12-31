// City page "Trouver des musiciens à Bordeaux" (/trouver-des-musiciens/ville/bordeaux).
// ✏️ Safe to edit: change the text between quotes only; keep the structure.
// The places are in content/places/bordeaux.ts. See docs/features/city-pages.md.

import type { CityPageContent } from "../city-page";

export const BORDEAUX: CityPageContent = {
  name: "Bordeaux",
  linkLabel: "Musiciens à Bordeaux",
  metaTitle: "Trouver des musiciens à Bordeaux : batteur, bassiste… — Laboon",
  metaDescription:
    "Où trouver des musiciens à Bordeaux : studios de Barbey, Talence, Bègles et Mérignac, scènes ouvertes, jams, magasins et écoles de musique.",

  title: "Trouver des musiciens à Bordeaux",
  lede: "À Bordeaux, les studios font bien plus que louer des salles : petites annonces, accompagnement, tremplins. Voici par où entrer dans la scène locale.",

  scene: {
    title: "Par où commencer à Bordeaux",
    paragraphs: [
      "Un bon réflexe ici : à Talence, [L’Inconnue](https://www.linconnue.fr/) invite les musiciens à déposer une petite annonce pour trouver un partenaire de répétition. À Bègles, Larsene accompagne les groupes de ses studios et les aide à organiser leurs concerts.",
      "La scène dépasse largement la ville-centre. À Mérignac, le Krakatoa a rouvert en septembre 2026 après travaux, et sa [Pépinière](https://www.krakatoa.org/nos-activites/pepiniere) suit des groupes locaux depuis 1993. À Bordeaux même, la Rock School Barbey est liée à plusieurs [tremplins](https://www.rockschool-barbey.com/102/tremplin).",
    ],
  },

  places: {
    studio: {
      title: "Studios de répétition à Bordeaux",
      paragraphs: [
        "Barbey est la plus centrale, à côté de la gare. Les autres sont en proche banlieue : pratique si quelqu’un du groupe vient en voiture avec le matériel.",
      ],
    },
    stage: {
      title: "Jams, scènes ouvertes et concerts à Bordeaux",
      paragraphs: [
        "Note ces rendez-vous réguliers : une scène ouverte mensuelle aux Chartrons, des jams avec les élèves du conservatoire à Sainte-Croix et, l’été, une jam en bord de Garonne.",
      ],
    },
    shop: {
      title: "Magasins de musique à Bordeaux",
      paragraphs: [
        "Passe voir les magasins de dépôt-vente : un musicien qui vend ou rachète du matériel est souvent un musicien qui joue. C’est le moment d’engager la conversation.",
      ],
    },
    school: {
      title: "Écoles et ateliers de groupe à Bordeaux",
      paragraphs: [
        "Le conservatoire vise un vrai cursus, le CIAM mêle cours, ateliers et scènes ouvertes. Choisis selon le temps que tu veux y consacrer.",
      ],
    },
  },

  faq: [
    {
      question: "Où déposer une annonce de musicien à Bordeaux ?",
      answer:
        "L’Inconnue, à Talence, accueille les petites annonces de musiciens. Tente aussi les autres studios et les magasins. Notre guide explique comment [écrire une annonce](/guides/annonce-musicien) qui donne envie.",
    },
    {
      question: "Où jouer sur scène à Bordeaux quand on est amateur ?",
      answer:
        "L’open mic du Patro de Jeannot, aux Chartrons, a lieu un vendredi par mois avec des instruments sur place. Les Moonlight Sessions, à Sainte-Croix, se terminent par une jam ouverte à tous.",
    },
    {
      question: "Y a-t-il des tremplins pour les étudiants bordelais ?",
      answer:
        "Oui, le tremplin Pulsations du Crous est réservé aux étudiants et aux groupes dont la moitié des membres étudient. Les dates changent chaque année : regarde le site de la Rock School Barbey.",
    },
  ],

  signup: {
    title: "Trouve tes musiciens à Bordeaux",
    text: "Laisse ton e-mail : on te prévient dès que tu peux chercher des musiciens à Bordeaux sur Laboon.",
  },
};
