// City page "Trouver des musiciens à Lyon" (/trouver-des-musiciens/ville/lyon).
// ✏️ Safe to edit: change the text between quotes only; keep the structure.
// The places are in content/places/lyon.ts. See docs/features/city-pages.md.

import type { CityPageContent } from "../city-page";

export const LYON: CityPageContent = {
  name: "Lyon",
  linkLabel: "Musiciens à Lyon",
  metaTitle: "Trouver des musiciens à Lyon : batteur, bassiste… — Laboon",
  metaDescription:
    "Studios de répétition, jams, scènes, magasins et écoles : où rencontrer un batteur, une bassiste ou un groupe à Lyon et autour, du 1er à Villeurbanne.",

  title: "Trouver des musiciens à Lyon",
  lede: "Du Hot Club aux studios de Vaise et de Villeurbanne, Lyon a de quoi occuper un groupe. Voici où répéter, où jouer et où croiser les musiciens qui te manquent.",

  scene: {
    title: "Par où commencer à Lyon",
    paragraphs: [
      "À Lyon, les musiciens se croisent beaucoup sur les pentes de la Croix-Rousse et dans le bas du 1er : clubs de jazz, petites salles et magasins de guitares y sont à quelques minutes à pied. Pour répéter fort, regarde plutôt vers le 9e, Villeurbanne, Vénissieux ou Saint-Priest.",
      "La ville aide aussi les groupes qui démarrent. [Le LABO du Conservatoire](https://www.conservatoire-lyon.fr/l-enseignement/musique/les-disciplines/musiques-actuelles-le-labo/) accompagne des groupes et des solistes sur audition, avec leurs compositions. Le Kraspek Myzik suit des projets locaux pendant un an avec [Premières Ondes](https://kraspekmyzik.com/premieres-ondes/), et A Thou Bout d’Chant organise son propre tremplin.",
    ],
  },

  places: {
    studio: {
      title: "Studios de répétition à Lyon",
      paragraphs: [
        "Un studio, c’est une salle, mais aussi un endroit où croiser d’autres groupes. Demande si tu peux y laisser une annonce : à Lyon comme ailleurs, c’est souvent là qu’un groupe trouve son batteur.",
      ],
    },
    stage: {
      title: "Jams, scènes ouvertes et concerts à Lyon",
      paragraphs: [
        "Pour rencontrer des musiciens sans passer par une annonce, commence par les jams jazz du mercredi. Les concerts comptent aussi : va parler aux groupes de ton style après leur set.",
      ],
    },
    shop: {
      title: "Magasins de musique à Lyon",
      paragraphs: [
        "Un vendeur qui connaît ses clients sait souvent qui cherche un groupe. Va au rayon de l’instrument qui te manque : batteries chez Rimocc’, guitares et basses rue Terme.",
      ],
    },
    school: {
      title: "Écoles et ateliers de groupe à Lyon",
      paragraphs: [
        "Les ateliers de groupe sont un bon raccourci quand tu ne connais personne : tu joues avec d’autres dès les premières semaines, et beaucoup de groupes naissent là.",
      ],
    },
  },

  faq: [
    {
      question: "Où trouver un batteur à Lyon ?",
      answer:
        "Commence par les studios de répétition et par Rimocc’, le magasin de batteries du 3e. Les ateliers rock de l’ENM de Villeurbanne et des écoles associatives réunissent aussi des batteurs. Notre guide pour [trouver un batteur](/trouver-des-musiciens/batteur) t’aide à écrire l’annonce.",
    },
    {
      question: "Y a-t-il des jam sessions à Lyon ?",
      answer:
        "Oui, surtout en jazz : le Hot Club de Lyon ouvre sa jam à tous les niveaux, et La Clef de Voûte en programme plusieurs par semaine. Regarde leur agenda avant de sortir ton instrument.",
    },
    {
      question: "Où répéter près de Lyon quand on débute ?",
      answer:
        "Les lieux publics et associatifs sont souvent les plus simples pour commencer : La Machinerie à Vénissieux et la MJC Jean Cocteau à Saint-Priest ont des salles équipées pour les musiques amplifiées.",
    },
  ],

  signup: {
    title: "Trouve tes musiciens à Lyon",
    text: "Laisse ton e-mail : on te prévient dès que tu peux chercher des musiciens à Lyon sur Laboon.",
  },
};
