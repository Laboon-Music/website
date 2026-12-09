// Guide "Écrire une annonce de musicien qui marche" (/guides/annonce-musicien).
// ✏️ Safe to edit: change the text between quotes only; keep the structure.

import type { GuidePageContent } from "../guide-page";

export const MUSICIAN_AD: GuidePageContent = {
  linkLabel: "Écrire une annonce de musicien",
  summary:
    "Ce qu’il faut dire, ce qu’il vaut mieux éviter, et un modèle à copier pour enfin avoir des réponses.",
  metaTitle: "Écrire une annonce de musicien qui marche — Laboon",
  metaDescription:
    "Style, références, niveau, disponibilités : comment écrire une annonce de musicien qui donne envie de répondre, avec un modèle prêt à adapter.",

  title: "Écrire une annonce de musicien qui marche",
  lede: "« Groupe cherche batteur motivé » : des annonces comme celle-là, il y en a des milliers, et elles restent souvent sans réponse. Voici comment écrire une annonce précise, qui attire les bons musiciens.",

  sections: [
    {
      title: "Pourquoi tant d’annonces restent sans réponse",
      paragraphs: [
        "Une annonce trop vague oblige le musicien à poser dix questions avant de savoir si ça peut l’intéresser. La plupart passent leur chemin.",
        "À l’inverse, une annonce précise fait le tri pour toi : ceux qui répondent savent déjà que le style, le niveau et le rythme leur conviennent.",
      ],
    },
    {
      title: "Ce que ton annonce doit dire",
      paragraphs: ["Les informations indispensables, dans l’ordre où on les cherche :"],
      list: [
        "Qui tu es : un groupe déjà formé, un duo, ou un musicien seul qui monte un projet.",
        "Ce que tu cherches : l’instrument, et le rôle si besoin (guitare rythmique, chœurs…).",
        "Le style, avec deux ou trois groupes de référence : « rock » ne veut rien dire, « entre les Arctic Monkeys et les Strokes » si.",
        "Reprises ou compositions, et le niveau attendu, honnêtement.",
        "Le rythme et le lieu : une répète par semaine, quel jour, dans quel quartier ou quelle ville.",
        "Ton ambition : pour le plaisir, des concerts, un enregistrement.",
      ],
    },
    {
      title: "Ajoute de quoi t’écouter",
      paragraphs: [
        "Un lien vers une démo, une vidéo de répète ou même un enregistrement au téléphone change tout. Le musicien entend en trente secondes si votre son lui parle, et toi tu reçois des réponses de gens qui ont vraiment écouté.",
      ],
    },
    {
      title: "Un modèle à adapter",
      paragraphs: [
        "« Groupe de rock indé (guitare, basse, chant) cherche batteur ou batteuse à Nantes. Influences : Arctic Monkeys, The Strokes, Last Train. Compos, un premier concert visé au printemps. Une répète par semaine, le mardi soir, dans un studio du centre. Niveau intermédiaire, surtout de la régularité. Écoute nos démos ici, et écris-nous ! »",
        "En quelques lignes, tout y est : qui, quoi, où, quand, quel son, quelle ambition.",
      ],
    },
    {
      title: "Les erreurs à éviter",
      list: [
        "Lister dix styles différents : ça montre surtout que tu ne sais pas encore ce que tu veux.",
        "Exiger un niveau professionnel pour un projet amateur.",
        "Écrire un roman : six à huit lignes suffisent, le reste se dit à la première rencontre.",
        "Oublier la ville : c’est souvent le premier critère.",
      ],
      paragraphs: ["Quelques pièges classiques :"],
    },
    {
      title: "Et sans annonce, avec Laboon",
      paragraphs: [
        "Sur Laboon, ton profil de musicien reprend les informations essentielles : tes instruments, tes styles, ton niveau et ce que tu recherches. L’appli te propose ensuite des musiciens et des groupes compatibles près de chez toi, sans attendre qu’ils tombent sur ton annonce.",
        "L’appli est en préparation : inscris-toi juste en dessous pour être prévenu·e du lancement, ou pour tester la bêta en avant-première.",
      ],
    },
  ],

  faq: [
    {
      question: "Faut-il préciser son âge dans une annonce ?",
      answer:
        "Ce n’est pas obligatoire, mais une tranche d’âge indicative peut aider certains groupes à trouver des musiciens avec qui ils se sentiront bien. Reste ouvert : la musique rassemble souvent des générations différentes.",
    },
    {
      question: "Où publier son annonce de musicien ?",
      answer:
        "Dans les studios de répétition, les écoles de musique, les magasins d’instruments et les groupes de musiciens de ta ville sur les réseaux sociaux. Nos guides par instrument détaillent les meilleurs endroits, par exemple [notre guide pour trouver un batteur](/trouver-des-musiciens/batteur).",
    },
    {
      question: "Combien de temps faut-il pour avoir des réponses ?",
      answer:
        "Ça dépend beaucoup de l’instrument : un guitariste répond vite, un batteur ou un bassiste peut prendre plusieurs semaines. Republie régulièrement et élargis la zone si besoin.",
    },
  ],

  signup: {
    title: "Trouve tes musiciens sur Laboon",
    text: "Laisse ton e-mail : on te prévient dès le lancement de l’appli.",
  },
};
