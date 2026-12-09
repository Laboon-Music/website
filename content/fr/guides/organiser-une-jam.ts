// Guide "Organiser une jam session" (/guides/organiser-une-jam).
// ✏️ Safe to edit: change the text between quotes only; keep the structure.

import type { GuidePageContent } from "../guide-page";

export const ORGANISE_A_JAM: GuidePageContent = {
  linkLabel: "Organiser une jam session",
  summary:
    "Le lieu, les musiciens, les morceaux et les règles pour une jam où tout le monde prend du plaisir.",
  metaTitle: "Organiser une jam session — Laboon",
  metaDescription:
    "Trouver le lieu, inviter les musiciens, choisir les morceaux et poser les règles : le guide pour organiser une jam session réussie.",

  title: "Organiser une jam session",
  lede: "Une jam, c’est le meilleur moyen de jouer avec de nouveaux musiciens sans pression, et souvent le point de départ d’un groupe. Voici comment en organiser une où tout le monde prend du plaisir.",

  sections: [
    {
      title: "Jam privée ou jam ouverte ?",
      paragraphs: [
        "La jam privée réunit quelques musiciens invités, dans un studio ou chez quelqu’un. Idéale pour tester des affinités avant de monter un groupe.",
        "La jam ouverte, souvent dans un bar ou une salle, accueille tous ceux qui veulent monter sur scène. Plus festive, mais plus longue à organiser : il faut un lieu partant, du matériel et quelqu’un pour animer.",
      ],
    },
    {
      title: "Trouve le lieu",
      list: [
        "Un studio de répétition : matériel sur place, idéal pour une jam privée de quatre à six musiciens.",
        "Un bar ou un café-concert : beaucoup accueillent volontiers une jam un soir de semaine, parce qu’elle fait venir du monde.",
        "Une MJC ou une salle associative : souvent équipées et peu chères pour un projet régulier.",
      ],
      paragraphs: [
        "Vérifie toujours ce qui est fourni (batterie, amplis, sono, micros) et les horaires à respecter pour les voisins.",
      ],
    },
    {
      title: "Choisis un cadre musical",
      paragraphs: [
        "Une jam sans cadre tourne vite au bruit. Annonce un style (blues, funk, jazz, rock) et prépare une liste de standards ou de grilles simples que tout le monde peut suivre : un blues en douze mesures, quelques classiques funk ou des standards de jazz.",
        "Imprime ou partage les grilles d’accords à l’avance : les musiciens moins expérimentés oseront davantage monter sur scène.",
      ],
    },
    {
      title: "Pose les règles du jeu",
      paragraphs: ["Quelques règles simples font une bonne jam :"],
      list: [
        "Un groupe de base (souvent batterie, basse, guitare ou clavier) lance la soirée et accueille les autres.",
        "On tourne : chaque musicien joue quelques morceaux puis laisse sa place.",
        "On écoute plus qu’on ne joue : les solos se partagent, et on joue moins fort pendant ceux des autres.",
        "Un animateur annonce les morceaux et gère qui monte sur scène.",
      ],
    },
    {
      title: "Invite les bons musiciens",
      paragraphs: [
        "Pour une première jam, invite un noyau de musiciens fiables sur chaque instrument, en particulier un batteur et un bassiste : ce sont eux qui tiennent la soirée. Les autres viendront plus facilement si la base est solide.",
        "Précise le niveau attendu et le style dans ton invitation : ça évite les déceptions des deux côtés.",
      ],
    },
    {
      title: "Organiser une jam avec Laboon",
      paragraphs: [
        "Avec Laboon, tu pourras trouver des musiciens près de chez toi selon le style et le niveau, échanger avec eux et organiser des jams et des répètes.",
        "L’appli est en préparation : inscris-toi juste en dessous pour être prévenu·e du lancement, ou pour tester la bêta en avant-première.",
      ],
    },
  ],

  faq: [
    {
      question: "Faut-il un bon niveau pour participer à une jam ?",
      answer:
        "Non, il faut surtout savoir écouter et suivre une grille simple. Beaucoup de jams accueillent les débutants : précise-le dans ton annonce pour les mettre à l’aise.",
    },
    {
      question: "Comment rendre une jam régulière ?",
      answer:
        "Garde le même jour et le même lieu, par exemple le premier jeudi du mois. La régularité fait venir les habitués, et les habitués attirent les nouveaux.",
    },
    {
      question: "Une jam peut-elle mener à un groupe ?",
      answer:
        "Oui, c’est même l’un des meilleurs moyens d’en monter un : tu entends les musiciens jouer avant de leur proposer quoi que ce soit. Pour la suite, lis [notre guide pour monter un groupe](/guides/monter-un-groupe).",
    },
  ],

  signup: {
    title: "Organise ta prochaine jam avec Laboon",
    text: "Laisse ton e-mail : on te prévient dès le lancement de l’appli.",
  },
};
