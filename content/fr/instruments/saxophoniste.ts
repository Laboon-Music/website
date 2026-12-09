// Page "Trouver un saxophoniste" (/trouver-des-musiciens/saxophoniste).
// ✏️ Safe to edit: change the text between quotes only; keep the structure.

import type { InstrumentPageContent } from "./index";

export const SAXOPHONIST: InstrumentPageContent = {
  linkLabel: "Trouver un saxophoniste",
  summary: "Funk, soul, jazz, ska : le souffle qui fait lever une salle.",
  metaTitle: "Trouver un saxophoniste près de chez toi — Laboon",
  metaDescription:
    "Où trouver un saxophoniste pour ton groupe de funk, soul, jazz ou ska, comment gérer la transposition et monter une section de cuivres.",

  title: "Trouver un saxophoniste près de chez toi",
  lede: "Un solo de sax, et c’est toute la salle qui se lève. Funk, soul, jazz, ska, rock : voici où trouver le saxophoniste qui donnera du souffle à ton groupe.",

  sections: [
    {
      title: "Alto, ténor, baryton : lequel te faut-il ?",
      paragraphs: [
        "Le saxophone alto a un son brillant, souvent utilisé en jazz et en pop. Le ténor, plus grave et plus chaud, est roi en funk, en soul et en rock. Le baryton, encore plus grave, épaissit une section de cuivres.",
        "Beaucoup de saxophonistes jouent de plusieurs saxophones, mais ont un instrument de prédilection. Écoute des morceaux qui t’inspirent et repère le son que tu cherches.",
      ],
    },
    {
      title: "Où chercher un saxophoniste",
      paragraphs: [
        "Le sax s’apprend beaucoup dans des structures collectives : c’est là qu’il faut chercher.",
      ],
      list: [
        "Les harmonies et les fanfares : elles comptent souvent plusieurs saxophonistes, dont certains rêvent de jouer autre chose.",
        "Les big bands et les ateliers jazz des écoles de musique.",
        "Les conservatoires : leurs élèves avancés cherchent des projets hors des cours.",
        "Les jams funk et jazz : tu entends le son et l’aisance en improvisation.",
        "Les applis pour musiciens : avec Laboon, tu pourras chercher un saxophoniste près de chez toi selon ton style et ton niveau.",
      ],
    },
    {
      title: "Le piège de la transposition",
      paragraphs: [
        "Le saxophone est un instrument « transpositeur » : quand un saxophoniste alto lit un do, il sonne un mi bémol. Le ténor, lui, est en si bémol. Si tu lui donnes la grille d’accords de la guitare telle quelle, il jouera faux.",
        "La solution : envoie-lui les grilles en précisant la tonalité réelle des morceaux. Il saura transposer, ou les logiciels de partitions le feront pour vous.",
      ],
    },
    {
      title: "Les questions à poser",
      paragraphs: ["Pour savoir si ça peut coller :"],
      list: [
        "« Tu joues de quel saxophone, et dans quels styles ? »",
        "« Tu improvises, ou tu préfères des parties écrites ? »",
        "« Tu as un micro pour ton sax ? » En groupe, il en faut souvent un pour passer au-dessus de la batterie.",
        "« Tu connais d’autres cuivres qui voudraient nous rejoindre ? »",
      ],
    },
    {
      title: "Trouver un saxophoniste avec Laboon",
      paragraphs: [
        "Laboon met les musiciens en relation selon l’instrument, le style, le niveau et la distance. Tu cherches une saxophoniste pour ton groupe de soul ou un ténor funk près de chez toi ? L’appli te montre les profils qui collent.",
        "L’appli est en préparation : inscris-toi juste en dessous pour être prévenu·e du lancement, ou pour tester la bêta en avant-première.",
      ],
    },
  ],

  faq: [
    {
      question: "Faut-il une section de cuivres complète ?",
      answer:
        "Non. Un seul saxophone apporte déjà beaucoup. Un sax et une trompette forment une petite section très efficace en funk et en ska. Pour compléter, jette un œil à [notre guide pour trouver un trompettiste](/trouver-des-musiciens/trompettiste).",
    },
    {
      question: "Le saxophone est-il trop fort pour un petit local ?",
      answer:
        "Il peut l’être. Placez le saxophoniste de façon à ce qu’il ne souffle pas directement dans les oreilles des autres, et baissez un peu les amplis plutôt que de lui demander de jouer moins fort.",
    },
    {
      question: "Un saxophoniste doit-il savoir improviser ?",
      answer:
        "Pas forcément. Dans beaucoup de morceaux, il joue des lignes écrites ou des riffs. Si tes morceaux ont des solos, demande-lui simplement s’il est à l’aise pour improviser.",
    },
  ],

  signup: {
    title: "Trouve ton saxophoniste sur Laboon",
    text: "Laisse ton e-mail : on te prévient dès le lancement de l’appli.",
  },
};
