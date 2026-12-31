// City page "Trouver des musiciens à Paris" (/trouver-des-musiciens/ville/paris).
// ✏️ Safe to edit: change the text between quotes only; keep the structure.
// The places are in content/places/paris.ts. See docs/features/city-pages.md.

import type { CityPageContent } from "../city-page";

export const PARIS: CityPageContent = {
  name: "Paris",
  linkLabel: "Musiciens à Paris",
  metaTitle: "Trouver des musiciens à Paris : batteur, bassiste… — Laboon",
  metaDescription:
    "Où répéter, jammer et rencontrer des musiciens à Paris : studios du 10e au 20e, jams jazz, centres Paris Anim’, magasins de Pigalle et écoles.",

  title: "Trouver des musiciens à Paris",
  lede: "À Paris, ce ne sont pas les musiciens qui manquent, c’est l’occasion de jouer avec eux. Studios, jams et ateliers : voici des adresses pour passer des annonces à la vraie répète.",

  scene: {
    title: "Par où commencer à Paris",
    paragraphs: [
      "La difficulté à Paris, c’est la distance et la place : peu de gens peuvent jouer de la batterie chez eux, et traverser la ville avec un ampli décourage vite. Choisis d’abord un quartier de répète qui arrange tout le monde, puis cherche tes musiciens autour.",
      "Côté public, la [MPAA](https://www.mpaa.fr/nos_services/accueil_en_repetition), établissement de la Ville, réserve des salles aux groupes amateurs de Paris et d’Île-de-France. À Barbès, [FGO-Barbara](https://fgo-barbara.fr/les-studios) réunit studios, concerts et accompagnement d’artistes au même endroit.",
    ],
  },

  places: {
    studio: {
      title: "Studios de répétition à Paris",
      paragraphs: [
        "Les grands complexes comme Studio Bleu ou Luna Rossa voient passer énormément de groupes : arrive un peu en avance et parle avec ceux qui sortent. Les salles publiques demandent plus d’anticipation, renseigne-toi tôt dans la saison.",
      ],
    },
    stage: {
      title: "Jams, scènes ouvertes et concerts à Paris",
      paragraphs: [
        "Le jazz a ses jams chaque semaine. Si tu débutes, l’ambiance des jams gratuites en centre Paris Anim’ est une bonne première marche.",
      ],
    },
    shop: {
      title: "Magasins de musique à Paris",
      paragraphs: [
        "Pigalle reste le quartier des magasins d’instruments, autour du boulevard de Clichy. Mais les adresses plus petites sont parfois meilleures pour discuter et demander qui cherche un groupe.",
      ],
    },
    school: {
      title: "Écoles et ateliers de groupe à Paris",
      paragraphs: [
        "Certains ateliers demandent d’être déjà à l’aise sur ton instrument : vérifie le niveau attendu avant de t’inscrire. Les conservatoires d’arrondissement peuvent aussi te dire s’ils ont une filière musiques actuelles.",
      ],
    },
  },

  faq: [
    {
      question: "Où jammer gratuitement à Paris ?",
      answer:
        "Le centre Paris Anim’ Bessie Smith, dans le 12e, organise des jams mensuelles gratuites ouvertes aux musiciens et aux chanteurs. L’agenda de la Ville annonce les dates.",
    },
    {
      question: "Où répéter à Paris avec un groupe amateur ?",
      answer:
        "Compare un studio privé, facile à réserver, et une salle de la MPAA ou de FGO-Barbara, pensées aussi pour les amateurs. Notre guide pour [trouver une salle de répétition](/guides/salle-de-repetition) liste les questions à poser.",
    },
    {
      question: "Comment trouver un groupe à Paris quand on ne connaît personne ?",
      answer:
        "Inscris-toi à un atelier de groupe ou viens régulièrement à la même jam : on te reconnaît vite. Prépare aussi une [annonce précise](/guides/annonce-musicien) avec ton quartier, ton style et tes disponibilités.",
    },
  ],

  signup: {
    title: "Trouve tes musiciens à Paris",
    text: "Laisse ton e-mail : on te prévient dès que tu peux chercher des musiciens à Paris sur Laboon.",
  },
};
