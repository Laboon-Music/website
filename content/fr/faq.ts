// Texts of the FAQ, shown on the home page and in the mobile app (/faq/embed WebView).
// ✏️ Safe to edit: change the text between quotes only; keep the structure.
// A link is written [label](address): an internal path (/contact), an https://
// address or a mailto: address. See docs/content.md.

import { CONTACT_EMAIL, SOCIALS } from "@/lib/site";

export const FAQ_CONTENT = {
  title: "Questions fréquentes sur Laboon",
  subtitle:
    "Tout ce qu’il faut savoir sur l’appli pour trouver des musiciens et former un groupe.",
  groups: [
    {
      title: "Comprendre Laboon",
      items: [
        {
          question: "C'est quoi Laboon ?",
          answer:
            "Une application mobile qui met en relation les musiciens pour former des groupes, trouver un batteur, une chanteuse, un guitariste… et jouer ensemble près de chez soi.",
        },
        {
          question: "À qui s'adresse l'appli ?",
          answer:
            "Aux musiciens de tous niveaux (débutants, amateurs, confirmés) qui cherchent un groupe ou des musiciens pour compléter le leur.",
        },
        {
          question: "Comment ça marche ?",
          answer:
            "Tu crées ton profil (instruments, styles, niveau, disponibilités), tu découvres les musiciens et les groupes autour de toi, puis tu les contactes.",
        },
        {
          question:
            "Pourquoi Laboon plutôt que Facebook, les groupes WhatsApp ou les petites annonces ?",
          answer:
            "Laboon est pensé uniquement pour les musiciens : filtres par instrument, style, niveau et distance, sans le bruit des réseaux généralistes.",
        },
      ],
    },
    {
      title: "Lancement et disponibilité",
      items: [
        {
          question: "Quand l'appli sort-elle ?",
          answer:
            "[Inscris-toi à la liste d'attente](/#rejoindre) pour être prévenu·e en premier.",
        },
        {
          question: "À quoi sert la liste d'attente ? Qu'est-ce que j'y gagne ?",
          answer:
            "Tu seras averti·e dès l'ouverture et tu pourras créer ton profil parmi les premiers.",
        },
      ],
    },
    {
      title: "Données, sécurité et confiance",
      items: [
        {
          question: "Que faites-vous de mes données ?",
          answer:
            "Elles sont traitées conformément au RGPD. Ton consentement est demandé explicitement à l'inscription et tu peux le retirer ou supprimer ton compte à tout moment. Détails dans la [Politique de confidentialité](/confidentialite).",
        },
        {
          question: "Comment éviter les comportements déplacés ou les faux profils ?",
          answer:
            "Une [Charte de bonne conduite](/charte) encadre les échanges, et chaque utilisateur peut signaler un profil, une annonce ou un message : l'équipe examine chaque signalement.",
        },
      ],
    },
    {
      title: "Aide et assistance",
      items: [
        {
          question: "Je ne reçois pas les notifications, que faire ?",
          answer:
            "Vérifie d'abord que les notifications de Laboon sont autorisées dans les réglages de ton téléphone, puis dans l'appli : Profil > Réglages > « Préférences de notifications », où tu choisis les notifications push et chaque catégorie. Le mode économie d'énergie ou « Ne pas déranger » peut aussi les retarder. Tout reste visible dans le centre de notifications de l'appli.",
        },
        {
          question: "J'ai oublié mon mot de passe, comment le récupérer ?",
          answer:
            "Sur l'écran de connexion, touche « Mot de passe oublié ? » et entre ton adresse e-mail : tu reçois un lien pour en choisir un nouveau. Pense à regarder dans tes spams. Si tu t'es inscrit·e avec Google ou Apple, reconnecte-toi simplement avec le même bouton.",
        },
        {
          question: "Comment supprimer mon compte ?",
          answer:
            "Dans l'appli : Profil > Réglages > « Supprimer mon compte ». La suppression est définitive : ton profil, tes annonces, tes favoris et tes recherches enregistrées sont effacés, et les groupes dont tu es propriétaire passent à un autre membre. Ce qui est supprimé et ce qui est conservé est détaillé dans la [Politique de confidentialité](/confidentialite).",
        },
        {
          question: "Comment signaler ou bloquer quelqu'un ?",
          answer:
            "Depuis une annonce, un groupe ou une conversation, ouvre le menu et choisis « Signaler » ou « Bloquer ». Chaque signalement est examiné par l'équipe. Une personne bloquée ne voit plus tes annonces et ne peut plus t'écrire, et tu ne vois plus les siennes. Tu retrouves et débloques ces personnes dans Profil > Réglages > « Personnes bloquées ».",
        },
        {
          question: "À quoi servent le niveau et l'âge d'une annonce ?",
          answer:
            "Quand tu publies une annonce, tu indiques les niveaux acceptés et, si tu veux, une tranche d'âge recherchée. Ils aident les bons musiciens à te trouver grâce aux filtres d'Explorer (niveau, tranche d'âge). Ce sont des indications : rien n'empêche quelqu'un d'un autre niveau ou d'un autre âge de te contacter.",
        },
        {
          question: "Laboon est-elle gratuite ? Y a-t-il un abonnement ?",
          answer:
            "Oui, Laboon est gratuite et il n'y a aucun abonnement payant pour l'instant. Laboon ne propose aucune publicité. Si une formule payante arrive un jour, elle restera optionnelle et l'essentiel restera gratuit.",
        },
        {
          question: "Pourquoi une annonce a-t-elle disparu ?",
          answer:
            "Une annonce reste visible 30 jours, puis elle expire : tu es prévenu·e quelques jours avant et tu peux la republier depuis la notification. Elle peut aussi disparaître si son auteur·rice l'a supprimée ou a supprimé son compte, si l'un de vous a bloqué l'autre, ou si elle a été retirée après un signalement parce qu'elle ne respectait pas la [Charte de bonne conduite](/charte).",
        },
        {
          question: "Puis-je utiliser Laboon sans connexion internet ?",
          answer:
            "Non, Laboon a besoin d'une connexion pour charger les annonces, les profils et les messages et pour envoyer quoi que ce soit. Sans réseau, l'appli te le signale : reconnecte-toi (Wi-Fi ou données mobiles) et réessaie.",
        },
        {
          question: "Comment changer la langue de l'appli ?",
          answer:
            "Laboon est en français et en anglais et suit la langue de ton téléphone : change la langue du téléphone pour changer celle de l'appli. Sur iPhone, tu peux aussi choisir une langue pour Laboon seule, dans Réglages > Laboon > Langue.",
        },
        {
          question: "Comment contacter l'équipe ou signaler un bug ?",
          answer:
            "Dans l'appli : Profil > Réglages, rubrique Aide > « Signaler un problème ». Choisis une catégorie (bug, suggestion, question, autre) et écris ton message. Si tu laisses cochée la case des informations techniques, il nous arrive avec ce qu'il faut pour comprendre le problème (version de l'appli, téléphone, langue), sans ton e-mail ni le contenu de tes conversations : tu n'as rien d'autre à expliquer. Tu peux aussi passer par le [formulaire de contact](/contact).",
        },
      ],
    },
    {
      title: "Contact",
      items: [
        {
          question: "Comment vous contacter ou vous suivre ?",
          answer: `Sur ${SOCIALS.map((s) => `[${s.name}](${s.href})`).join(" ou ")}, par mail à [${CONTACT_EMAIL}](mailto:${CONTACT_EMAIL}) ou via le [formulaire de contact](/contact).`,
        },
      ],
    },
  ],
};
