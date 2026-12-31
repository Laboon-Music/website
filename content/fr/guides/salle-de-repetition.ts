// Guide "Trouver une salle de répétition pour ton groupe" (/guides/salle-de-repetition).
// ✏️ Safe to edit: change the text between quotes only; keep the structure.

import type { GuidePageContent } from "../guide-page";

export const REHEARSAL_ROOM: GuidePageContent = {
  linkLabel: "Trouver une salle de répétition",
  summary:
    "Studio à l’heure, local partagé, salle de MJC : où répéter, combien ça coûte et quoi vérifier avant de réserver.",
  metaTitle: "Trouver une salle de répétition : options, prix et conseils — Laboon",
  metaDescription:
    "Studio à l’heure, local partagé, salle de MJC : où répéter avec ton groupe, combien ça coûte et ce qu’il faut vérifier avant de réserver.",

  title: "Trouver une salle de répétition pour ton groupe",
  lede: "Une batterie et deux amplis dans un appartement, les voisins ne tiennent pas longtemps. Pour jouer fort et régulièrement, il te faut une vraie salle de répète. Voici les options, les prix à prévoir et les questions à poser avant de réserver.",

  sections: [
    {
      title: "Les trois façons de répéter",
      paragraphs: ["Selon ton budget et le rythme de ton groupe, tu as le choix entre :"],
      list: [
        "Le studio de répétition à l’heure : tu réserves un créneau, la salle est équipée (batterie, amplis, sono). Le plus simple pour commencer.",
        "Le local partagé au mois : plusieurs groupes louent ensemble une salle et s’y partagent les créneaux. Tu peux y laisser ton matériel.",
        "Les structures publiques : MJC, centres culturels, salles de musiques actuelles, écoles de musique. Elles ont souvent des studios de répète à tarif réduit, parfois avec une adhésion à l’année.",
      ],
    },
    {
      title: "Combien ça coûte ?",
      paragraphs: [
        "Les prix varient beaucoup selon la ville et l’équipement : ces fourchettes sont indicatives. Un studio équipé coûte souvent entre 10 et 30 € de l’heure pour tout le groupe, plus cher dans les grandes villes. Les créneaux en journée et en semaine sont souvent moins chers que le soir et le week-end, et beaucoup de studios proposent des forfaits.",
        "Un local au mois se loue en général entre 150 et 500 € selon sa taille, à diviser entre les groupes qui le partagent. Les structures publiques sont souvent les moins chères. Bonne nouvelle : partagée à quatre, une répète de deux heures ne revient qu’à quelques euros par personne.",
      ],
    },
    {
      title: "Où chercher",
      paragraphs: [
        "Commence par une recherche « studio de répétition » suivie du nom de ta ville sur une carte en ligne, et lis les avis : ils parlent vite de l’état du matériel et de l’isolation.",
        "Regarde aussi le site de ta mairie, des MJC et des salles de concert de ta région : beaucoup ont des studios ouverts aux groupes amateurs. Enfin, demande autour de toi : magasins de musique, écoles, autres musiciens. Les locaux partagés se transmettent surtout de bouche à oreille.",
        "On a déjà repéré des studios à [Paris](/trouver-des-musiciens/ville/paris), [Lyon](/trouver-des-musiciens/ville/lyon), [Marseille](/trouver-des-musiciens/ville/marseille), [Toulouse](/trouver-des-musiciens/ville/toulouse), [Nantes](/trouver-des-musiciens/ville/nantes), [Bordeaux](/trouver-des-musiciens/ville/bordeaux), [Lille](/trouver-des-musiciens/ville/lille), [Strasbourg](/trouver-des-musiciens/ville/strasbourg), [Montpellier](/trouver-des-musiciens/ville/montpellier) et [Rennes](/trouver-des-musiciens/ville/rennes).",
      ],
    },
    {
      title: "Les questions à poser avant de réserver",
      paragraphs: ["Avant de réserver une salle, vérifie :"],
      list: [
        "Ce qui est fourni : batterie (avec cymbales ?), amplis guitare et basse, sono, micros et pieds.",
        "La taille de la salle par rapport au nombre de musiciens.",
        "L’isolation et l’aération : deux heures dans une pièce sans air, c’est long.",
        "L’accès : transports, parking, et facilité pour décharger le matériel.",
        "Les conditions d’annulation : combien de temps avant peux-tu annuler sans payer ?",
        "Pour un local partagé : où ranger ton matériel, et qui est assuré en cas de vol ?",
      ],
    },
    {
      title: "Quelle option pour ton groupe ?",
      paragraphs: [
        "Si ton groupe débute ou ne répète pas chaque semaine, prends un studio à l’heure : tu ne paies que ce que tu utilises. Si vous répétez au moins une fois par semaine, réservez un créneau fixe ou cherchez un local partagé : c’est plus économique et tu ne transportes plus ton ampli à chaque fois.",
        "Une fois la salle trouvée, lis [notre guide pour réussir ta première répétition](/guides/premiere-repetition) pour en profiter au maximum.",
      ],
    },
    {
      title: "Trouver ton groupe avec Laboon",
      paragraphs: [
        "Une salle, c’est bien. Des musiciens avec qui la remplir, c’est mieux. Avec Laboon, tu pourras [trouver des musiciens](/trouver-des-musiciens) compatibles près de chez toi, discuter avec eux et caler une répète.",
        "L’appli est en préparation : inscris-toi juste en dessous pour être prévenu·e du lancement, ou pour tester la bêta en avant-première.",
      ],
    },
  ],

  faq: [
    {
      question: "Peut-on répéter chez soi ?",
      answer:
        "En acoustique, oui, à volume raisonnable et en journée. Avec une batterie et des amplis, c’est rarement possible sans gêner les voisins. Une batterie électronique et des amplis au casque peuvent dépanner pour travailler seul.",
    },
    {
      question: "Comment partager les frais de la salle ?",
      answer:
        "Le plus simple : diviser à parts égales, une personne réserve et paie, les autres la remboursent juste après. Pour un local au mois, une caisse commune alimentée chaque mois évite les oublis.",
    },
    {
      question: "Faut-il réserver longtemps à l’avance ?",
      answer:
        "Les soirées et les week-ends partent vite : réserve une à deux semaines avant. Si vous répétez chaque semaine, demande au studio un créneau fixe.",
    },
  ],

  signup: {
    title: "Trouve les musiciens qui rempliront ta salle",
    text: "Laisse ton e-mail : on te prévient dès le lancement de l’appli.",
  },
};
