// City page "Trouver des musiciens à Toulouse" (/trouver-des-musiciens/ville/toulouse).
// ✏️ Safe to edit: change the text between quotes only; keep the structure.
// The places are in content/places/toulouse.ts. See docs/features/city-pages.md.

import type { CityPageContent } from "../city-page";

export const TOULOUSE: CityPageContent = {
  name: "Toulouse",
  linkLabel: "Musiciens à Toulouse",
  metaTitle: "Trouver des musiciens à Toulouse : batteur, bassiste… — Laboon",
  metaDescription:
    "Où trouver des musiciens à Toulouse : studios du Metronum et de Fondeyre, jams du Taquin et de Maison Blanche, tremplins, magasins et écoles.",

  title: "Trouver des musiciens à Toulouse",
  lede: "Ville créative de l’UNESCO pour la musique, Toulouse a des studios bien équipés et des jams toute l’année. Voici où aller pour trouver ton prochain groupe.",

  scene: {
    title: "Par où commencer à Toulouse",
    paragraphs: [
      "Toulouse fait partie des [villes créatives de l’UNESCO](https://metropole.toulouse.fr/sites/toulouse-fr/files/2025-07/toulousecreative_musique_2025.07.pdf) pour la musique depuis 2023. Concrètement, pour toi, ça commence à Borderouge : Le Metronum, au bout du métro B, a des studios, une scène ouverte et un accompagnement pour les projets qui se professionnalisent.",
      "Tu as entre 15 et 25 ans ? Le tremplin municipal [Décroche le Son](https://metropole.toulouse.fr/actualites/tremplin-musical-decroche-le-son) est ouvert aux amateurs d’Occitanie. Même sans y participer, ses soirées dans les centres culturels sont une bonne occasion de repérer des musiciens de ton âge.",
    ],
  },

  places: {
    studio: {
      title: "Studios de répétition à Toulouse",
      paragraphs: [
        "Regarde d’abord de quel côté de la ville habitent tes musiciens : il y a des studios au nord, au sud et à l’est, et la rocade aux heures de pointe peut manger ta répète.",
      ],
    },
    stage: {
      title: "Jams, scènes ouvertes et concerts à Toulouse",
      paragraphs: [
        "Arnaud-Bernard et les Amidonniers sont de bons coins pour les jams, plutôt jazz, swing et musiques du monde. Pour chanter tes propres textes, regarde du côté du Bijou.",
      ],
    },
    shop: {
      title: "Magasins de musique à Toulouse",
      paragraphs: [
        "Batteurs et percussionnistes sont bien servis ici, avec deux adresses spécialisées. Profites-en pour demander qui cherche un groupe.",
      ],
    },
    school: {
      title: "Écoles et ateliers de groupe à Toulouse",
      paragraphs: [
        "Music’Halle mélange cours, pratique amateur et jams. À Colomiers, le conservatoire propose des ateliers pop-rock et du coaching pour les groupes amateurs déjà formés.",
      ],
    },
  },

  faq: [
    {
      question: "Où faire une jam session à Toulouse ?",
      answer:
        "Le café associatif Maison Blanche en programme régulièrement à Arnaud-Bernard, et Music’Halle organise les siennes au Taquin. À Cugnaux, L’Atelier du Huit en accueille aussi.",
    },
    {
      question: "Existe-t-il un tremplin pour les groupes toulousains ?",
      answer:
        "Oui : Décroche le Son pour les jeunes amateurs d’Occitanie, et Osons au Bijou pour les projets en français. Vérifie les dates de candidature sur leurs sites.",
    },
    {
      question: "Où jouer en acoustique à Toulouse ?",
      answer:
        "La Touche Dorée, près du Palais de Justice, est une salle en libre accès avec un piano, faite pour les petites formations acoustiques. Pratique pour un duo ou un premier essai.",
    },
  ],

  signup: {
    title: "Trouve tes musiciens à Toulouse",
    text: "Laisse ton e-mail : on te prévient dès que tu peux chercher des musiciens à Toulouse sur Laboon.",
  },
};
