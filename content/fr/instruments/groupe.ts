// Page "Trouver un groupe" (/trouver-des-musiciens/groupe), for musicians looking for a band to join.
// ✏️ Safe to edit: change the text between quotes only; keep the structure.

import type { GuidePageContent } from "../guide-page";

export const BAND: GuidePageContent = {
  linkLabel: "Trouver un groupe",
  summary:
    "Tu joues seul·e dans ta chambre ? Voici comment trouver le groupe qui t’attend.",
  metaTitle: "Trouver un groupe de musique près de chez toi — Laboon",
  metaDescription:
    "Tu joues seul·e et tu veux rejoindre un groupe ? Où chercher, comment te présenter et réussir ta première répète : le guide pour trouver ton groupe.",

  title: "Trouver un groupe près de chez toi",
  lede: "Tu joues depuis des années dans ta chambre et tu as envie de partager ça avec d’autres ? Bonne nouvelle : beaucoup de groupes cherchent justement quelqu’un comme toi. Voici comment les trouver.",

  sections: [
    {
      title: "Pas besoin d’être un pro",
      paragraphs: [
        "Beaucoup de musiciens n’osent pas se lancer parce qu’ils se sentent « pas assez bons ». Pourtant, la plupart des groupes amateurs cherchent avant tout quelqu’un de motivé, régulier et agréable, pas un virtuose.",
        "Ce qui compte : connaître ton instrument suffisamment pour jouer quelques morceaux en entier, tenir le tempo et avoir envie de progresser avec les autres.",
      ],
    },
    {
      title: "Sache ce que tu cherches",
      paragraphs: [
        "Avant de chercher, pose-toi quelques questions. Elles t’éviteront de rejoindre un groupe qui ne te correspond pas :",
      ],
      list: [
        "Reprises ou compositions ? Les deux demandent un état d’esprit différent.",
        "Quel style, et à quel point tu es prêt·e à en sortir ?",
        "Combien de temps par semaine tu peux y consacrer ?",
        "Juste pour le plaisir, ou avec l’envie de faire des concerts, voire d’enregistrer ?",
      ],
    },
    {
      title: "Où trouver un groupe",
      list: [
        "Les studios de répétition : les groupes y laissent souvent des annonces, et le gérant sait qui cherche qui.",
        "Les jams et les scènes ouvertes : joue, fais-toi entendre, les groupes viennent aussi y recruter.",
        "Les écoles de musique et leurs ateliers de groupe : un moyen simple de jouer avec d’autres dès maintenant.",
        "Les concerts de groupes locaux : va discuter avec eux après le set, ils connaissent souvent des groupes qui cherchent.",
        "Les applis pour musiciens : avec Laboon, tu pourras être trouvé·e par les groupes près de chez toi qui cherchent ton instrument.",
      ],
      paragraphs: ["Les groupes qui recrutent ne sont jamais très loin :"],
    },
    {
      title: "Réussir ta première répète",
      paragraphs: [
        "Demande à l’avance la liste des morceaux et travaille-les sérieusement : arriver en les connaissant, c’est la meilleure impression possible. Mieux vaut deux morceaux bien maîtrisés que cinq approximatifs.",
        "Sois à l’heure, avec ton matériel en état, et écoute autant que tu joues. Après la répète, dis franchement ce que tu en as pensé : c’est le début d’une bonne relation, que ça marche ou non. Pour aller plus loin, lis [notre guide de la première répétition](/guides/premiere-repetition).",
      ],
    },
    {
      title: "Trouver un groupe avec Laboon",
      paragraphs: [
        "Laboon met les musiciens en relation selon l’instrument, le style, le niveau et la distance. Que tu sois bassiste, chanteuse ou batteur, ton profil pourra être vu par les groupes près de chez toi qui cherchent quelqu’un comme toi.",
        "L’appli est en préparation : inscris-toi juste en dessous pour être prévenu·e du lancement, ou pour tester la bêta en avant-première.",
      ],
    },
  ],

  faq: [
    {
      question: "Quel niveau faut-il pour rejoindre un groupe ?",
      answer:
        "Moins que tu ne le penses. Si tu sais jouer quelques morceaux en entier et tenir le tempo, beaucoup de groupes amateurs seront ravis de t’accueillir. Le reste s’apprend en jouant ensemble.",
    },
    {
      question: "Faut-il savoir lire la musique ?",
      answer:
        "Non. La grande majorité des groupes de musiques actuelles travaillent à l’oreille, avec des grilles d’accords ou des tablatures.",
    },
    {
      question: "Et si je préfère monter mon propre groupe ?",
      answer:
        "C’est tout à fait possible : commence par trouver un ou deux musiciens qui partagent tes envies. Tout est expliqué dans [notre guide pour monter un groupe](/guides/monter-un-groupe).",
    },
  ],

  signup: {
    title: "Trouve ton groupe sur Laboon",
    text: "Laisse ton e-mail : on te prévient dès le lancement de l’appli.",
  },
};
