// City page "Trouver des musiciens à Lille" (/trouver-des-musiciens/ville/lille).
// ✏️ Safe to edit: change the text between quotes only; keep the structure.
// The places are in content/places/lille.ts. See docs/features/city-pages.md.

import type { CityPageContent } from "../city-page";

export const LILLE: CityPageContent = {
  name: "Lille",
  linkLabel: "Musiciens à Lille",
  metaTitle: "Trouver des musiciens à Lille : batteur, bassiste… — Laboon",
  metaDescription:
    "Trouver des musiciens à Lille, Roubaix et Tourcoing : studios municipaux, jams à la Malterie et à L’Odéon, salles, magasins et écoles de musique.",

  title: "Trouver des musiciens à Lille",
  lede: "Lille, Roubaix, Tourcoing : en métro, toute la métropole devient ton terrain de jeu. Voici où répéter, jammer et trouver les musiciens qui vont avec ton projet.",

  scene: {
    title: "Par où commencer à Lille",
    paragraphs: [
      "Ne limite pas ta recherche à Lille : L’Aéronef, La Cave aux Poètes à Roubaix et Le Grand Mix à Tourcoing portent ensemble, avec d’autres, [Hello Music](https://caveauxpoetes.com/nos-projets/hellomusic/), qui accompagne des artistes émergents de la métropole.",
      "Les studios municipaux sont un point fort du coin. [Le Flow](https://flow.lille.fr/studio-de-musique) est ouvert à tous sur inscription, avec un tarif réduit pour les habitants de Lille, Lomme et Hellemmes. À Roubaix, l’ARA suit chaque année quelques groupes, du studio à la scène.",
    ],
  },

  places: {
    studio: {
      title: "Studios de répétition à Lille",
      paragraphs: [
        "Entre équipements publics et studios privés, tu as le choix. Pour un groupe réparti dans la métropole, Mons-en-Barœul ou Roubaix peuvent être de bons compromis.",
      ],
    },
    stage: {
      title: "Jams, scènes ouvertes et concerts à Lille",
      paragraphs: [
        "Deux portes d’entrée faciles : les jams jazz du Conservatoire, où les débutants sont bienvenus, et le mercredi de L’Odéon. Les grandes salles, elles, servent surtout à repérer les groupes du coin.",
      ],
    },
    shop: {
      title: "Magasins de musique à Lille",
      paragraphs: [
        "Neuf, occasion, piano : à chaque magasin sa clientèle. Pour croiser des guitaristes et des batteurs, Vinstage et Star’s Music sont les plus indiqués.",
      ],
    },
    school: {
      title: "Écoles et ateliers de groupe à Lille",
      paragraphs: [
        "Si le jazz t’attire, le Conservatoire a un département dédié. À Villeneuve-d’Ascq, l’école municipale propose un atelier de musiques actuelles.",
      ],
    },
  },

  faq: [
    {
      question: "Où jammer à Lille quand on débute ?",
      answer:
        "Les jams jazz du Conservatoire, à la Malterie, ont lieu un mercredi par mois en saison et accueillent les débutants. Viens écouter une première fois si tu n’oses pas jouer.",
    },
    {
      question: "Quels studios de répétition publics à Lille ?",
      answer:
        "Le Flow et le Faubourg des Musiques à Lille, et les Studios d’Allende à Mons-en-Barœul. Chacun a ses règles d’inscription : appelle avant de promettre une date à ton groupe.",
    },
    {
      question: "Faut-il chercher des musiciens dans toute la métropole lilloise ?",
      answer:
        "Oui, tu multiplies tes chances. Dis simplement dans ton annonce où tu répètes et jusqu’où tu te déplaces. Un [guide de l’annonce](/guides/annonce-musicien) est là pour t’aider.",
    },
  ],

  signup: {
    title: "Trouve tes musiciens à Lille",
    text: "Laisse ton e-mail : on te prévient dès que tu peux chercher des musiciens à Lille sur Laboon.",
  },
};
