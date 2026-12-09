// Page "Trouver un bassiste" (/trouver-des-musiciens/bassiste).
// ✏️ Safe to edit: change the text between quotes only; keep the structure.

import type { InstrumentPageContent } from "./index";

export const BASSIST: InstrumentPageContent = {
  linkLabel: "Trouver un bassiste",
  summary:
    "Celui qu’on remarque quand il n’est pas là : trouve le groove qui manque à ton groupe.",
  metaTitle: "Trouver un bassiste près de chez toi — Laboon",
  metaDescription:
    "Où trouver un bassiste ou une bassiste pour ton groupe, quoi lui demander et comment le faire accrocher avec ton batteur : le guide complet.",

  title: "Trouver un bassiste près de chez toi",
  lede: "La basse, on ne la remarque souvent que quand elle manque. Sans elle, le groupe sonne creux. Voici où trouver le bassiste ou la bassiste qui va poser les fondations de ton son.",

  sections: [
    {
      title: "Un rôle qu’on sous-estime",
      paragraphs: [
        "Le bassiste fait le lien entre le rythme et l’harmonie : il cale ses notes sur la grosse caisse du batteur et donne aux accords leur assise. Un bon bassiste ne joue pas forcément beaucoup de notes, il joue les bonnes, au bon moment.",
        "Beaucoup de bassistes ont commencé par la guitare avant de changer d’instrument, souvent parce qu’un groupe en avait besoin. C’est une piste à garder en tête : un guitariste curieux peut devenir ton bassiste.",
      ],
    },
    {
      title: "Où chercher un bassiste",
      paragraphs: [
        "Les bassistes sont moins nombreux que les guitaristes : élargis tes recherches.",
      ],
      list: [
        "Les écoles de musiques actuelles : les ateliers de groupe mélangent les instruments, et les bassistes y cherchent souvent un projet à côté.",
        "Les jams, surtout funk, soul et jazz : la basse y tient un rôle central et les bassistes du coin s’y retrouvent.",
        "Les studios de répétition : le gérant sait quels bassistes jouent dans plusieurs groupes ou cherchent un nouveau projet.",
        "Les guitaristes de ton entourage : certains seraient ravis de passer à la basse pour un projet qui leur plaît.",
        "Les applis pour musiciens : avec Laboon, tu pourras chercher un bassiste près de chez toi selon ton style et ton niveau.",
      ],
    },
    {
      title: "Ce qu’il faut lui demander",
      paragraphs: [
        "Avant de caler une répète, quelques questions évitent les mauvaises surprises :",
      ],
      list: [
        "« Tu joues aux doigts, au médiator, en slap ? » Ça dépend beaucoup du style que tu vises.",
        "« Tu as ton propre ampli ? » La plupart des studios en fournissent un, mais pas pour un concert.",
        "« Tu joues sur une quatre ou une cinq cordes ? » Une cinq cordes descend plus grave, utile en metal ou en musiques électroniques jouées live.",
        "« Tu peux faire des chœurs ? » Un bassiste qui chante est un vrai plus sur scène.",
        "« Tu lis les grilles d’accords, les tablatures, les partitions ? »",
      ],
    },
    {
      title: "Basse et batterie : le duo qui fait tout",
      paragraphs: [
        "On parle de « section rythmique » : si ton bassiste et ton batteur ne s’entendent pas, rien ne tient. Si tu as déjà un batteur, fais-les jouer ensemble le plus tôt possible, même juste un quart d’heure sur un groove simple.",
        "Écoute s’ils se regardent, s’ils se suivent quand l’un accélère, s’ils sourient. Ça ne trompe pas. Et si tu n’as pas encore de batteur, [notre guide pour trouver un batteur](/trouver-des-musiciens/batteur) peut t’aider.",
      ],
    },
    {
      title: "Trouver un bassiste avec Laboon",
      paragraphs: [
        "Laboon met les musiciens en relation selon l’instrument, le style, le niveau et la distance. Tu cherches une bassiste pour ton groupe de rock ou un bassiste funk près de chez toi ? L’appli te montre les profils qui collent.",
        "L’appli est en préparation : inscris-toi juste en dessous pour être prévenu·e du lancement, ou pour tester la bêta en avant-première.",
      ],
    },
  ],

  faq: [
    {
      question: "Un guitariste peut-il jouer de la basse ?",
      answer:
        "Oui, et c’est fréquent : les cordes et les positions se ressemblent. Mais la basse demande une autre façon de penser, plus rythmique et plus sobre. Un guitariste motivé s’y met en quelques semaines.",
    },
    {
      question: "Faut-il que le bassiste ait son propre ampli ?",
      answer:
        "Pour répéter, non : la plupart des studios en louent un avec la salle. Pour les concerts, c’est mieux, même si beaucoup de salles proposent une sortie directe vers la sono.",
    },
    {
      question: "Basse électrique ou contrebasse ?",
      answer:
        "La basse électrique convient à la plupart des styles actuels. La contrebasse se retrouve surtout en jazz, en folk et en rockabilly. Pour ces styles, jette un œil à [notre guide pour trouver un contrebassiste](/trouver-des-musiciens/contrebassiste).",
    },
  ],

  signup: {
    title: "Trouve ton bassiste sur Laboon",
    text: "Laisse ton e-mail : on te prévient dès le lancement de l’appli.",
  },
};
