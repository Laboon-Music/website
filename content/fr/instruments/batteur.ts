// Page "Trouver un batteur" (/trouver-des-musiciens/batteur).
// ✏️ Safe to edit: change the text between quotes only; keep the structure.
// A link inside a text is written `[label](address)`. See docs/features/instrument-pages.md.

import type { InstrumentPageContent } from "./index";

export const DRUMMER: InstrumentPageContent = {
  linkLabel: "Trouver un batteur",
  summary: "L’oiseau rare de tous les groupes : où le chercher et comment le convaincre.",
  metaTitle: "Trouver un batteur près de chez toi — Laboon",
  metaDescription:
    "Où trouver un batteur pour ton groupe, comment rédiger ton annonce et quoi lui demander avant la première répète : le guide pour trouver le tien.",

  title: "Trouver un batteur près de chez toi",
  lede: "Le batteur, c’est souvent la pièce qui manque pour que le groupe démarre vraiment. Où le chercher, quoi lui demander, comment réussir la première répète : le guide pour trouver le tien.",

  sections: [
    {
      title: "Pourquoi c’est si dur de trouver un batteur ?",
      paragraphs: [
        "Demande autour de toi : dans presque tous les groupes, le batteur ou la batteuse a été le plus long à trouver. Il y a moins de batteurs que de guitaristes, et ceux qui jouent bien sont souvent déjà pris dans un ou deux projets.",
        "La batterie pose aussi des questions pratiques que les autres instruments n’ont pas : c’est encombrant, c’est bruyant et ça ne se transporte pas en bus. Un batteur choisit donc ses projets avec soin. Bonne nouvelle : si ton projet est clair, tu as déjà une longueur d’avance.",
      ],
    },
    {
      title: "Où chercher un batteur",
      paragraphs: ["Multiplie les pistes : chacune touche des batteurs différents."],
      list: [
        "Les écoles de musique et les conservatoires : les élèves de batterie cherchent souvent un groupe pour jouer ailleurs qu’en cours.",
        "Les studios de répétition : laisse une annonce et parles-en au gérant, il connaît tous les batteurs du coin.",
        "Les jams et les scènes ouvertes : tu entends le batteur jouer en vrai avant même de lui parler.",
        "Les magasins de musique : au rayon batterie, les vendeurs connaissent leurs clients.",
        "Ton entourage : un batteur connaît toujours un autre batteur, même s’il n’est pas dispo lui-même.",
        "Les applis pour musiciens : c’est pour ça qu’on crée Laboon, pour trouver des batteurs près de chez toi selon ton style et ton niveau.",
      ],
    },
    {
      title: "Écrire une annonce qui donne envie",
      paragraphs: [
        "« Cherche batteur motivé » ne dit rien. Un batteur veut savoir dans quoi il met les pieds. Précise :",
      ],
      list: [
        "Le style, avec deux ou trois groupes de référence.",
        "Le projet : reprises pour le plaisir, compos, concerts, enregistrement ?",
        "Le rythme : une répète par semaine, deux par mois ?",
        "Le lieu de répète, et s’il y a une batterie sur place.",
        "Le niveau attendu, honnêtement.",
        "Un lien vers vos morceaux, même une maquette enregistrée au téléphone.",
      ],
    },
    {
      title: "Les questions à poser avant la première répète",
      paragraphs: [
        "Un premier échange par message ou par téléphone évite bien des répètes pour rien. Quelques questions simples :",
      ],
      list: [
        "« Tu as ta propre batterie ? » Dans la plupart des studios, une batterie est fournie : le batteur vient alors avec ses cymbales, sa caisse claire et sa pédale.",
        "« Tu peux venir jusqu’à notre local, et à quelle fréquence ? »",
        "« Tu écoutes et tu joues quoi en ce moment ? »",
        "« Tu as déjà joué en groupe, ou sur scène ? »",
        "« Tu as d’autres projets en cours ? » Un batteur pris dans trois groupes aura moins de temps pour le tien.",
      ],
    },
    {
      title: "Réussir la première répète",
      paragraphs: [
        "Envoie les morceaux à l’avance, avec leur structure (couplet, refrain, pont) et le tempo si tu l’as. Prévois deux ou trois morceaux simples plutôt qu’un set complet, et garde du temps pour improviser : c’est souvent là qu’on sent si le courant passe.",
        "Après la répète, dites-vous franchement si ça colle. Le bon batteur n’est pas forcément le plus technique : c’est celui qui écoute, qui tient le tempo et qui a envie du même projet que vous.",
      ],
    },
    {
      title: "Trouver un batteur avec Laboon",
      paragraphs: [
        "Laboon met les musiciens en relation selon l’instrument, le style, le niveau et la distance. Tu cherches un batteur ou une batteuse pour ton projet rock près de chez toi ? L’appli te montre les profils qui collent, sans passer des semaines sur les petites annonces.",
        "L’appli est en préparation : inscris-toi juste en dessous pour être prévenu·e du lancement, ou pour tester la bêta en avant-première. Une question ? Jette un œil à [la FAQ](/#faq).",
      ],
    },
  ],

  faq: [
    {
      question: "Combien de temps faut-il pour trouver un batteur ?",
      answer:
        "Ça dépend beaucoup de ta ville et de ton style. Ce qui accélère vraiment les choses : chercher sur plusieurs canaux à la fois (studios, écoles, jams, applis) et avoir une annonce précise.",
    },
    {
      question: "Faut-il payer un batteur ?",
      answer:
        "Dans un groupe amateur, chacun joue bénévolement et on partage les frais (studio, transport). Pour un concert ou un enregistrement ponctuel, on fait parfois appel à un batteur rémunéré : c’est à discuter dès le départ.",
    },
    {
      question: "On n’a pas de local avec une batterie, c’est un problème ?",
      answer:
        "Non : la plupart des studios de répétition qui se louent à l’heure fournissent une batterie. Le batteur vient avec ses cymbales, sa caisse claire et sa pédale. Vérifie juste avant de réserver.",
    },
    {
      question: "Une batterie électronique, c’est une bonne idée pour répéter ?",
      answer:
        "Pour travailler chez soi sans déranger les voisins, oui. Pour répéter en groupe, la plupart des batteurs préfèrent une batterie acoustique, mais une électronique peut dépanner dans un petit local.",
    },
  ],

  signup: {
    title: "Trouve ton batteur sur Laboon",
    text: "Laisse ton e-mail : on te prévient dès le lancement de l’appli.",
  },
};
