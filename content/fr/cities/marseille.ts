// City page "Trouver des musiciens à Marseille" (/trouver-des-musiciens/ville/marseille).
// ✏️ Safe to edit: change the text between quotes only; keep the structure.
// The places are in content/places/marseille.ts. See docs/features/city-pages.md.

import type { CityPageContent } from "../city-page";

export const MARSEILLE: CityPageContent = {
  name: "Marseille",
  linkLabel: "Musiciens à Marseille",
  metaTitle: "Trouver des musiciens à Marseille : batteur, bassiste… — Laboon",
  metaDescription:
    "Trouver des musiciens à Marseille : studios d’Hypérion et de la Friche, jams du Club 27, scènes du Cours Julien et de La Plaine, magasins et écoles.",

  title: "Trouver des musiciens à Marseille",
  lede: "Du Cours Julien à la Belle de Mai, Marseille joue fort et mélange les styles. Voici où répéter, où monter sur scène et où trouver ceux qui joueront avec toi.",

  scene: {
    title: "Par où commencer à Marseille",
    paragraphs: [
      "Le Cours Julien et La Plaine sont le meilleur point de départ : l’Espace Julien, Le Molotov et un magasin de batteries se tiennent dans le même coin. Au nord du centre, la Belle de Mai a sa Friche et L’Embobineuse, plus portée sur l’expérimental.",
      "Côté Ville, [Hypérion](https://www.marseille4-5.fr/equipment/hyperion/), dans le 4e, ouvre ses studios aux amateurs comme aux pros et programme la scène émergente locale. Pour les projets plus avancés, l’AMI accompagne des artistes émergents avec [Be On](https://www.amicentre.biz/carrieres/be-on).",
    ],
  },

  places: {
    studio: {
      title: "Studios de répétition à Marseille",
      paragraphs: [
        "Un studio municipal, deux privés : compare, réserve tôt, et vise un créneau fixe si ton groupe répète chaque semaine.",
      ],
    },
    stage: {
      title: "Jams, scènes ouvertes et concerts à Marseille",
      paragraphs: [
        "Une jam est le moyen le plus rapide de savoir si le courant passe. Le Club 27 en fait un rendez-vous du jeudi ; au Café Julien, va écouter les artistes locaux à qui la salle donne carte blanche.",
      ],
    },
    shop: {
      title: "Magasins de musique à Marseille",
      paragraphs: [
        "Tu cherches un batteur ? La Baguetterie est à deux pas de l’Espace Julien. Pour les autres instruments, Scotto couvre presque toutes les familles.",
      ],
    },
    school: {
      title: "Écoles et ateliers de groupe à Marseille",
      paragraphs: [
        "La Cité de la Musique enseigne dans plusieurs quartiers, pratique si tu ne veux pas traverser la ville pour jouer avec d’autres.",
      ],
    },
  },

  faq: [
    {
      question: "Où répéter à Marseille ?",
      answer:
        "Hypérion est l’option municipale, ouverte à tous les niveaux. À la Friche la Belle de Mai et dans le 5e, des studios privés se réservent directement sur leur site.",
    },
    {
      question: "Dans quel quartier rencontrer des musiciens à Marseille ?",
      answer:
        "Autour du Cours Julien et de La Plaine, où se concentrent des salles et des magasins. Va aux concerts des groupes locaux et présente-toi : c’est simple et ça marche.",
    },
    {
      question: "Je joue seul, comment me lancer à Marseille ?",
      answer:
        "Prépare deux ou trois morceaux et viens à une jam ou à une scène ouverte, comme celles du Club 27. Lis aussi nos conseils pour [rejoindre un groupe](/trouver-des-musiciens/groupe).",
    },
  ],

  signup: {
    title: "Trouve tes musiciens à Marseille",
    text: "Laisse ton e-mail : on te prévient dès que tu peux chercher des musiciens à Marseille sur Laboon.",
  },
};
