// Page "Trouver un rappeur ou une rappeuse" (/trouver-des-musiciens/rappeur).
// ✏️ Safe to edit: change the text between quotes only; keep the structure.

import type { InstrumentPageContent } from "./index";

export const RAPPER: InstrumentPageContent = {
  linkLabel: "Trouver un rappeur",
  summary: "Des instrus qui attendent une voix ? Trouve le flow qui va avec.",
  metaTitle: "Trouver un rappeur ou une rappeuse près de chez toi — Laboon",
  metaDescription:
    "Où trouver un rappeur ou une rappeuse pour tes instrus ou ton groupe, comment juger écriture, flow et scène, et bien démarrer ensemble.",

  title: "Trouver un rappeur ou une rappeuse",
  lede: "Tu produis des instrus, tu joues dans un groupe ou tu montes un collectif, et il te manque une voix ? Voici où trouver le rappeur ou la rappeuse dont le flow ira avec ton son.",

  sections: [
    {
      title: "Ce qui fait un bon rappeur pour ton projet",
      paragraphs: [
        "L’écriture, le flow et la présence sur scène : un rappeur peut exceller dans l’un et débuter dans les autres. Pour un projet studio, l’écriture et la précision comptent le plus. Pour la scène, l’énergie et la capacité à tenir un public font la différence.",
        "Écoute aussi si son univers colle au tien : un rappeur boom bap et un beatmaker trap peuvent faire de belles choses, mais il faut que les deux en aient envie.",
      ],
    },
    {
      title: "Où chercher un rappeur",
      paragraphs: ["Le rap se pratique beaucoup en direct, alors va l’écouter :"],
      list: [
        "Les open mics rap et les scènes ouvertes : tu juges le flow et la présence en vrai.",
        "Les battles et les concours d’écriture.",
        "Les ateliers d’écriture et de rap des MJC et des centres culturels.",
        "Les collectifs locaux, qui rassemblent souvent rappeurs, beatmakers et DJ.",
        "Les applis pour musiciens : avec Laboon, tu pourras chercher des musiciens près de chez toi selon ton style.",
      ],
    },
    {
      title: "Les questions à poser",
      paragraphs: ["Pour savoir si ça peut coller :"],
      list: [
        "« Tu as des sons à me faire écouter ? » Même une maquette au téléphone suffit.",
        "« Tu écris seul·e, ou tu aimes écrire en équipe ? »",
        "« Tu as déjà fait de la scène ? »",
        "« Tu peux venir en studio, à quel rythme ? »",
        "« Tu fais aussi des refrains chantés ? » Un vrai plus pour certains morceaux.",
      ],
    },
    {
      title: "Bien démarrer ensemble",
      paragraphs: [
        "Commencez par un seul morceau, du début à la fin : un couplet, un refrain, un enregistrement. Ça montre plus vite que dix sessions si vous avancez au même rythme.",
        "Comme avec un beatmaker, parlez dès le début de la façon de partager les crédits et les droits. Ça évite les malentendus le jour où un morceau commence à tourner. Si tu cherches encore tes instrus, [notre guide pour trouver un beatmaker](/trouver-des-musiciens/beatmaker) peut t’aider.",
      ],
    },
    {
      title: "Trouver un rappeur avec Laboon",
      paragraphs: [
        "On crée Laboon pour mettre en relation les musiciens qui veulent créer ensemble, près de chez eux et selon leur style. Tu cherches une rappeuse pour tes instrus ou un rappeur pour ton groupe live ? Inscris-toi pour suivre le lancement.",
        "L’appli est en préparation : inscris-toi juste en dessous pour être prévenu·e du lancement, ou pour tester la bêta en avant-première.",
      ],
    },
  ],

  faq: [
    {
      question: "Un rappeur peut-il jouer avec un groupe live ?",
      answer:
        "Oui, et ça donne souvent des concerts très puissants. Il faut juste que le groupe joue plus serré et moins fort que d’habitude, pour que chaque mot s’entende.",
    },
    {
      question: "Comment juger un rappeur débutant ?",
      answer:
        "Regarde l’envie, la régularité et la capacité à progresser plus que le niveau actuel. Un rappeur qui écrit chaque semaine avancera vite.",
    },
    {
      question: "Qui possède les morceaux qu’on crée ensemble ?",
      answer:
        "En général, les paroles reviennent à celui qui les écrit et la musique à celui qui la compose. Fixez la répartition par écrit avant de sortir quoi que ce soit.",
    },
  ],

  signup: {
    title: "Trouve ton rappeur sur Laboon",
    text: "Laisse ton e-mail : on te prévient dès le lancement de l’appli.",
  },
};
