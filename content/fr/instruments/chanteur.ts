// Page "Trouver un chanteur ou une chanteuse" (/trouver-des-musiciens/chanteur).
// ✏️ Safe to edit: change the text between quotes only; keep the structure.

import type { InstrumentPageContent } from "./index";

export const SINGER: InstrumentPageContent = {
  linkLabel: "Trouver un chanteur",
  summary: "La voix, c’est l’identité du groupe : trouve celle qui portera tes morceaux.",
  metaTitle: "Trouver un chanteur ou une chanteuse près de chez toi — Laboon",
  metaDescription:
    "Où trouver un chanteur ou une chanteuse pour ton groupe, comment parler tessiture, textes et langue, et réussir le premier essai.",

  title: "Trouver un chanteur ou une chanteuse",
  lede: "La voix, c’est ce que le public retient en premier : elle donne son identité au groupe. Voici comment trouver le chanteur ou la chanteuse qui portera tes morceaux.",

  sections: [
    {
      title: "Plus qu’une voix",
      paragraphs: [
        "Un chanteur ou une chanteuse, c’est une voix, mais aussi souvent des textes, une présence sur scène et le lien avec le public. Beaucoup de groupes de reprises tiennent sans compositeur, rarement sans quelqu’un qui sait tenir une salle.",
        "Avant de chercher, demande-toi ce que tu attends : une voix pour chanter tes textes, ou quelqu’un qui écrit aussi ?",
      ],
    },
    {
      title: "Où chercher un chanteur",
      paragraphs: [
        "Les chanteurs et chanteuses sont partout, mais pas toujours là où on les attend :",
      ],
      list: [
        "Les cours de chant et les écoles de musiques actuelles : les élèves cherchent souvent un groupe pour mettre en pratique.",
        "Les chorales et les ensembles vocaux : de belles voix, parfois tentées par un projet plus rock, pop ou soul.",
        "Les scènes ouvertes : tu entends la voix en vrai, avec le trac et le public.",
        "Les soirées karaoké : on y croise des voix qui n’ont jamais osé monter un groupe.",
        "Les applis pour musiciens : avec Laboon, tu pourras chercher un chanteur ou une chanteuse près de chez toi selon ton style.",
      ],
    },
    {
      title: "Les questions à poser",
      paragraphs: [
        "Quelques questions pour savoir si sa voix et ton projet vont ensemble :",
      ],
      list: [
        "« Tu chantes plutôt grave ou aigu ? » Ta tessiture dira s’il faut changer la tonalité de certains morceaux.",
        "« Tu écris tes textes ? En français, en anglais ? »",
        "« Tu joues aussi d’un instrument ? » Un chanteur guitariste peut épaissir le son.",
        "« Tu as déjà chanté sur scène, avec un groupe et une sono ? »",
        "« Tu as un micro à toi ? » Pas indispensable, mais beaucoup de chanteurs préfèrent le leur.",
      ],
    },
    {
      title: "Réussir le premier essai",
      paragraphs: [
        "Choisis deux morceaux connus de tous et dans une tonalité qui lui va : demande-lui avant, quitte à transposer. Rien de pire qu’une première répète où la voix force sur chaque refrain.",
        "Pense au son : en studio, vérifie que la sono permet à la voix de passer au-dessus des instruments. Joue moins fort que d’habitude, c’est le meilleur moyen d’entendre vraiment la voix.",
      ],
    },
    {
      title: "Trouver un chanteur avec Laboon",
      paragraphs: [
        "Laboon met les musiciens en relation selon l’instrument, le style, le niveau et la distance. Tu cherches une chanteuse soul ou un chanteur rock près de chez toi ? L’appli te montre les profils qui collent.",
        "L’appli est en préparation : inscris-toi juste en dessous pour être prévenu·e du lancement, ou pour tester la bêta en avant-première.",
      ],
    },
  ],

  faq: [
    {
      question: "Comment savoir si une voix colle à notre style ?",
      answer:
        "Demande-lui de chanter un morceau du style que vous jouez, même a cappella ou au téléphone. Le timbre et l’énergie comptent souvent plus que la technique pure.",
    },
    {
      question: "Et si le chanteur ne connaît pas la théorie musicale ?",
      answer:
        "Ce n’est pas un problème : beaucoup de chanteurs travaillent à l’oreille. L’essentiel est qu’il chante juste, en rythme, et qu’il sache dire quand une tonalité ne lui va pas.",
    },
    {
      question: "Qui écrit les textes ?",
      answer:
        "Ça se discute dès le début. Certains chanteurs écrivent tout, d’autres chantent les textes du groupe. Mettez-vous d’accord sur la façon de partager les crédits avant de déposer vos morceaux.",
    },
  ],

  signup: {
    title: "Trouve ta voix sur Laboon",
    text: "Laisse ton e-mail : on te prévient dès le lancement de l’appli.",
  },
};
