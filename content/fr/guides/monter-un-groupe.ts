// Guide "Comment monter un groupe de musique" (/guides/monter-un-groupe).
// ✏️ Safe to edit: change the text between quotes only; keep the structure.

import type { GuidePageContent } from "../guide-page";

export const START_A_BAND: GuidePageContent = {
  linkLabel: "Comment monter un groupe de musique",
  summary:
    "De l’idée à la première répète, puis au premier concert : les étapes, dans l’ordre.",
  metaTitle: "Comment monter un groupe de musique — Laboon",
  metaDescription:
    "Projet, formation, musiciens, lieu de répète, règles du jeu : toutes les étapes pour monter ton groupe de musique et le faire durer.",

  title: "Comment monter un groupe de musique",
  lede: "Tu as des morceaux en tête, l’envie de jouer avec d’autres, mais tu ne sais pas par où commencer ? Voici les étapes pour passer de l’idée à ta première répète, puis à ton premier concert.",

  sections: [
    {
      title: "Commence par ton projet",
      paragraphs: [
        "Avant de chercher qui que ce soit, sois clair sur ce que tu veux. Quel style ? Des reprises ou tes propres compositions ? Juste pour le plaisir, ou avec l’envie de faire des concerts, voire d’enregistrer ? Combien de temps par semaine peux-tu y consacrer ?",
        "Ces réponses vont attirer les bons musiciens et éloigner ceux qui ne cherchent pas la même chose. Un groupe qui se sépare au bout de trois mois, c’est très souvent un groupe qui n’avait pas les mêmes envies au départ.",
      ],
    },
    {
      title: "Choisis ta formation",
      paragraphs: [
        "Pas besoin d’être au complet pour commencer à répéter : à deux ou trois, tu avances déjà. Voici les formations les plus courantes :",
      ],
      list: [
        "Le groupe rock classique : batterie, basse, guitare, chant. La formation la plus courante, pour la pop, le rock ou le punk.",
        "Le trio : batterie, basse, guitare-chant. Moins de monde à coordonner, plus de place pour chacun.",
        "Le duo acoustique : guitare et voix, éventuellement un cajón. Facile à caser dans un bar ou une scène ouverte.",
        "Le groupe avec cuivres ou claviers : pour le funk, la soul, le ska. Plus riche, mais plus long à réunir.",
      ],
    },
    {
      title: "Trouve tes musiciens",
      paragraphs: [
        "Commence par le musicien le plus rare de ta formation, souvent le batteur. Les autres suivront plus facilement : un groupe qui a déjà un batteur attire. Nos guides t’expliquent où chercher chaque instrument, par exemple [notre guide pour trouver un batteur](/trouver-des-musiciens/batteur) ou [un bassiste](/trouver-des-musiciens/bassiste).",
        "Avant de t’engager, fais toujours une répète d’essai : le courant passe ou ne passe pas, et ça se sent vite.",
      ],
    },
    {
      title: "Trouve un lieu et un rythme",
      paragraphs: [
        "La plupart des groupes répètent dans un studio de répétition, loué à l’heure, avec batterie et amplis fournis. Le prix varie beaucoup selon les villes et les studios ; partagé entre tous les membres, il reste en général abordable.",
        "Le plus important, c’est la régularité. Une répète par semaine, au même créneau, fait plus avancer un groupe que trois répètes un mois puis plus rien.",
      ],
    },
    {
      title: "Réussis tes premières répètes",
      paragraphs: [
        "Commence par trois ou quatre reprises que tout le monde connaît. Elles servent à apprendre à jouer ensemble avant de vous lancer dans vos compositions. Pour bien la préparer, lis [notre guide pour réussir ta première répétition](/guides/premiere-repetition).",
        "Fixe-toi vite un objectif concret : une scène ouverte dans trois mois, un premier enregistrement au téléphone, une fête d’amis. Un groupe qui a une date avance deux fois plus vite.",
      ],
    },
    {
      title: "Pose les règles du jeu tôt",
      paragraphs: [
        "L’argent, les décisions, les compositions : parles-en dès le début, quand tout va bien. Qui paie quoi ? Comment on choisit les morceaux ? Comment on partage les droits sur les compositions ?",
        "Ces discussions sont faciles au départ, et beaucoup plus délicates une fois qu’un problème est arrivé.",
      ],
    },
    {
      title: "Monter ton groupe avec Laboon",
      paragraphs: [
        "Laboon te propose des musiciens et des groupes compatibles près de chez toi, selon l’instrument, le style, le niveau et ce que tu recherches. Tu peux discuter, caler une répète ou une jam, et lancer ton projet.",
        "L’appli est en préparation : inscris-toi juste en dessous pour être prévenu·e du lancement, ou pour tester la bêta en avant-première.",
      ],
    },
  ],

  faq: [
    {
      question: "Combien de musiciens faut-il pour former un groupe ?",
      answer:
        "Deux suffisent. La plupart des groupes comptent trois à cinq membres : au-delà, il devient plus difficile de caler les répètes.",
    },
    {
      question: "Faut-il trouver un nom tout de suite ?",
      answer:
        "Non. Prends le temps de jouer ensemble d’abord, le nom viendra souvent naturellement. Vérifie juste qu’il n’est pas déjà pris avant de l’afficher partout.",
    },
    {
      question: "Faut-il créer une association ?",
      answer:
        "Pas pour commencer. Beaucoup de groupes en créent une plus tard, par exemple pour être payés pour des concerts ou ouvrir un compte commun : renseigne-toi le moment venu.",
    },
  ],

  signup: {
    title: "Monte ton groupe avec Laboon",
    text: "Laisse ton e-mail : on te prévient dès le lancement de l’appli.",
  },
};
