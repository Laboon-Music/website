// Page "Trouver un DJ" (/trouver-des-musiciens/dj).
// ✏️ Safe to edit: change the text between quotes only; keep the structure.

import type { InstrumentPageContent } from "./index";

export const DJ: InstrumentPageContent = {
  linkLabel: "Trouver un DJ",
  summary:
    "Pour ton groupe, ton collectif ou ton projet live : trouve le DJ qui partage ton univers.",
  metaTitle: "Trouver un DJ pour ton groupe ou ton projet — Laboon",
  metaDescription:
    "Où trouver un DJ pour ton groupe de hip-hop, ton projet électro live ou ton collectif, et comment parler style, matériel et rôle sur scène.",

  title: "Trouver un DJ pour ton groupe ou ton projet",
  lede: "Le DJ n’est pas qu’un animateur de soirée : dans un groupe de hip-hop, un live électro ou un collectif, c’est un musicien à part entière. Voici comment trouver celui ou celle qui partage ton univers.",

  sections: [
    {
      title: "Quel DJ te faut-il ?",
      paragraphs: [
        "Selon ton projet, le rôle change complètement. Dans un groupe de hip-hop, le DJ lance les instrus, scratche et relance le public. Dans un live électro, il mixe et transforme les sons en direct. Dans un collectif, il porte une identité musicale sur des soirées.",
        "Décris précisément ce que tu attends : un DJ de mix, un turntablist qui scratche, ou quelqu’un qui produit aussi ses morceaux ?",
      ],
    },
    {
      title: "Où chercher un DJ",
      paragraphs: ["Les DJ se croisent surtout là où on fait danser :"],
      list: [
        "Les soirées des petites salles et des bars, et les collectifs qui les organisent.",
        "Les radios associatives : beaucoup y ont une émission ou un mix régulier.",
        "Les ateliers DJ des MJC et des écoles de musiques actuelles.",
        "Les open decks, ces soirées où chacun peut venir mixer.",
        "Les applis pour musiciens : avec Laboon, tu pourras chercher des musiciens près de chez toi selon ton style.",
      ],
    },
    {
      title: "Les questions à poser",
      paragraphs: ["Pour savoir si ça peut coller :"],
      list: [
        "« Tu mixes quels styles ? Tu as des mixes en ligne à écouter ? »",
        "« Tu joues sur vinyles, sur platines numériques ou sur contrôleur ? »",
        "« Tu scratches ? » Indispensable pour un groupe de hip-hop old school.",
        "« Tu produis aussi tes propres morceaux ? »",
        "« Tu as ton matériel, ou tu joues sur celui des salles ? »",
      ],
    },
    {
      title: "Un DJ dans un groupe live",
      paragraphs: [
        "Mélanger DJ et instruments demande de la préparation : tempo calé, ordre des morceaux, qui lance quoi. Répétez les transitions autant que les morceaux eux-mêmes.",
        "Si ton projet tourne autour de la production plus que du mix, [notre guide pour trouver un beatmaker](/trouver-des-musiciens/beatmaker) sera peut-être plus adapté.",
      ],
    },
    {
      title: "Trouver un DJ avec Laboon",
      paragraphs: [
        "On crée Laboon pour mettre en relation les musiciens qui veulent jouer ensemble, près de chez eux et selon leur style. Tu cherches une DJ pour ton groupe de rap ou un DJ pour ton projet électro ? Inscris-toi pour suivre le lancement.",
        "L’appli est en préparation : inscris-toi juste en dessous pour être prévenu·e du lancement, ou pour tester la bêta en avant-première.",
      ],
    },
  ],

  faq: [
    {
      question: "Quelle différence entre un DJ et un beatmaker ?",
      answer:
        "Le DJ joue et enchaîne des morceaux en direct, les siens ou ceux des autres. Le beatmaker compose des instrumentaux, le plus souvent en studio. Beaucoup font les deux.",
    },
    {
      question: "Un DJ a-t-il besoin de son matériel ?",
      answer:
        "Pour les répètes, souvent oui. En club, les salles fournissent fréquemment des platines standard : demande-lui sur quoi il a l’habitude de jouer.",
    },
    {
      question: "Comment juger le niveau d’un DJ ?",
      answer:
        "Écoute un de ses mixes en entier : les transitions sont-elles propres, l’énergie monte-t-elle au bon moment, la sélection te parle-t-elle ? C’est plus parlant que la liste de son matériel.",
    },
  ],

  signup: {
    title: "Trouve ton DJ sur Laboon",
    text: "Laisse ton e-mail : on te prévient dès le lancement de l’appli.",
  },
};
