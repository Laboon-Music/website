// Guide "Réussir la première répétition de ton groupe" (/guides/premiere-repetition).
// ✏️ Safe to edit: change the text between quotes only; keep the structure.

import type { GuidePageContent } from "../guide-page";

export const FIRST_REHEARSAL: GuidePageContent = {
  linkLabel: "Réussir la première répétition",
  summary:
    "Studio, morceaux, matériel, déroulé : tout préparer pour que la première répète donne envie de revenir.",
  metaTitle: "Réussir la première répétition de ton groupe — Laboon",
  metaDescription:
    "Réserver le studio, choisir les morceaux, préparer le matériel, organiser le temps : la checklist pour réussir la première répète de ton groupe.",

  title: "Réussir la première répétition de ton groupe",
  lede: "Tu as trouvé tes musiciens, la date est calée : reste à transformer l’essai. Une première répète bien préparée donne envie à tout le monde de revenir la semaine suivante. Voici comment l’organiser.",

  sections: [
    {
      title: "Avant : réserve le bon studio",
      paragraphs: [
        "Pour une première fois, deux heures suffisent : assez pour s’installer, jouer et discuter, pas assez pour s’épuiser. Choisis un studio facile d’accès pour tout le monde (voir [notre guide pour trouver une salle de répétition](/guides/salle-de-repetition)).",
        "Au moment de réserver, demande ce qui est fourni : batterie (avec ou sans cymbales ?), amplis guitare et basse, sono et micros pour le chant. Transmets l’info au groupe pour que chacun sache quoi apporter.",
      ],
    },
    {
      title: "Choisis les morceaux à l’avance",
      paragraphs: [
        "Mets-vous d’accord sur trois ou quatre morceaux au moins une semaine avant. Des reprises connues de tous sont idéales : chacun peut les travailler seul, et vous vous concentrez sur le fait de jouer ensemble.",
        "Partage une playlist avec les versions de référence et, si possible, les grilles d’accords ou les tablatures. Pense à la tonalité : vérifie avec le chanteur ou la chanteuse qu’elle lui convient, quitte à transposer.",
      ],
    },
    {
      title: "La checklist du matériel",
      paragraphs: ["La veille, chacun vérifie son matériel :"],
      list: [
        "Instrument accordé, cordes en bon état, et un jeu de cordes de rechange.",
        "Câbles jack (toujours un de plus que nécessaire), pédales et leur alimentation.",
        "Baguettes, et ses propres cymbales ou caisse claire si le batteur y tient.",
        "Bouchons d’oreilles : en studio, le volume monte vite.",
        "De l’eau, et de quoi noter : un téléphone pour enregistrer suffit.",
      ],
    },
    {
      title: "Pendant : un déroulé simple",
      paragraphs: [
        "Prévois une vingtaine de minutes pour s’installer et régler les volumes : c’est normal, surtout la première fois. Règle d’or : la voix doit passer au-dessus des instruments. Si on n’entend pas le chant, ce sont les amplis qui baissent.",
        "Ensuite, joue chaque morceau une première fois en entier sans t’arrêter, même s’il y a des erreurs. Puis reprends les passages qui coincent. Garde dix minutes à la fin pour enregistrer un ou deux morceaux au téléphone et discuter.",
      ],
    },
    {
      title: "Après : débriefe et fixe la suite",
      paragraphs: [
        "Réécoute l’enregistrement ensemble ou chacun de son côté : on entend beaucoup mieux qu’en jouant. Dites franchement ce qui a plu et ce qui coince, sans viser personne.",
        "Et surtout, fixe la prochaine date avant de partir. Un groupe qui laisse passer trois semaines entre la première et la deuxième répète perd souvent son élan. Si tu rejoins un groupe existant plutôt que de monter le tien, lis aussi [notre guide pour trouver un groupe](/trouver-des-musiciens/groupe).",
      ],
    },
    {
      title: "Organiser tes répètes avec Laboon",
      paragraphs: [
        "Avec Laboon, tu pourras trouver des musiciens compatibles près de chez toi, discuter avec eux et caler une répète ou une jam.",
        "L’appli est en préparation : inscris-toi juste en dessous pour être prévenu·e du lancement, ou pour tester la bêta en avant-première.",
      ],
    },
  ],

  faq: [
    {
      question: "Combien de temps doit durer une répétition ?",
      answer:
        "Deux heures, c’est le format le plus courant. En dessous, le temps d’installation prend trop de place. Au-delà, la concentration baisse, surtout pour les chanteurs.",
    },
    {
      question: "Et si un musicien n’a pas travaillé les morceaux ?",
      answer:
        "Ça arrive, surtout la première fois. Jouez quand même, puis rappelez simplement pour la prochaine fois qu’il faut arriver en connaissant les morceaux. Si ça se répète, il faudra en parler.",
    },
    {
      question: "Faut-il jouer fort ?",
      answer:
        "Non. Plus le volume est bas, mieux vous vous entendez, et plus vous progressez. Montez le son pour les concerts, pas pour les répètes.",
    },
  ],

  signup: {
    title: "Cale ta prochaine répète avec Laboon",
    text: "Laisse ton e-mail : on te prévient dès le lancement de l’appli.",
  },
};
