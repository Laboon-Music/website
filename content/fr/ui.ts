// Interface texts (header, footer, forms, errors, account pages, error pages),
// in French. `{name}` placeholders are filled by `fmt()` (lib/i18n-format.ts).
// The English twin is content/en/ui.ts and must have the same keys (typed).
// ✏️ Safe to edit: change the text between quotes only. See docs/content.md.

export const UI = {
  skipLink: "Aller au contenu",
  newTab: "nouvel onglet",
  loading: "Chargement…",
  sending: "Envoi…",
  backHome: "Retour à l’accueil",
  backToTop: "Retour en haut de la page",

  header: { logoLabel: "Laboon, retour à l'accueil", join: "M’inscrire" },

  footer: {
    navLabel: "Pied de page",
    brand: "Laboon",
    information: "Informations",
    follow: "Nous suivre",
    faq: "FAQ",
    contact: "Contact",
    musicians: "Trouver des musiciens",
    guides: "Guides",
    legal: "Mentions légales",
    privacy: "Confidentialité",
    childSafety: "Sécurité des enfants",
    copyright: "Laboon",
  },

  language: {
    label: "Langue",
    fr: "Français",
    en: "English",
    /** Accessible name of the link to the other language, e.g. "English (switch language)". */
    switch: "{language} (changer de langue)",
  },

  social: { on: "Laboon sur {name}" },

  password: {
    show: "Afficher",
    hide: "Masquer",
    newLabel: "Nouveau mot de passe",
    confirmLabel: "Confirmer le mot de passe",
    ruleMet: " (respecté)",
    rules: {
      length: "{min} caractères minimum",
      upper: "Une majuscule",
      digit: "Un chiffre",
      special: "Un caractère spécial (ni lettre ni chiffre)",
    },
    invalidRules: "Ton mot de passe doit respecter les 4 conditions ci-dessus.",
    mismatch: "Les mots de passe ne correspondent pas.",
  },

  errors: {
    generic: "Une erreur est survenue.",
    invalidRequest: "Requête invalide.",
    network: "Erreur réseau. Réessaie plus tard.",
    invalidEmail: "Adresse email invalide.",
    tooFast: "Oups, c'était un peu rapide ! Réessaie dans quelques secondes.",
    turnstile: "La vérification anti-robot a échoué. Recharge la page et réessaie.",
    turnstileTimeout:
      "La vérification anti-robot n'a pas abouti. Recharge la page et réessaie.",
    noList: "Choisis au moins une option (lancement ou beta).",
    subscribeFailed: "Inscription impossible pour le moment. Réessaie plus tard.",
    sendFailed: "Envoi impossible pour le moment. Réessaie plus tard.",
    nameRequired: "Indique ton nom.",
    messageShort: "Ton message est un peu court ({min} caractères minimum).",
    messageLong: "Ton message est trop long ({max} caractères max).",
    // Account pages (Laboon API error codes)
    accountGeneric: "Impossible de terminer pour le moment. Réessaie dans un instant.",
    weakPassword: "Ce mot de passe ne respecte pas les conditions ci-dessus.",
    validationFailed: "Vérifie les informations saisies et réessaie.",
    rateLimited: "Trop de tentatives. Patiente quelques minutes et réessaie.",
    apiNetwork: "Impossible de joindre le serveur. Vérifie ta connexion et réessaie.",
  },

  contact: {
    metaTitle: "Contact — Laboon",
    metaDescription: "Une question, une idée, un partenariat ? Écris à l'équipe Laboon.",
    title: "Contacte-nous",
    lede: "Une question sur l’appli, une idée, un partenariat ? Écris-nous, on lit tout.",
    embedLede: "Une question, une idée, un problème ? Écris-nous, on lit tout.",
    name: "Nom",
    namePlaceholder: "Ton nom ou pseudo",
    email: "E-mail",
    emailPlaceholder: "prenom@mail.com",
    subject: "Sujet",
    message: "Message",
    messagePlaceholder: "Dis-nous tout…",
    send: "Envoyer",
    sending: "Envoi…",
    note: "Ton nom et ton e-mail servent uniquement à te répondre.",
    privacy: "Politique de confidentialité",
    sentTitle: "Message envoyé, merci !",
    sentText: "On te répond dès que possible à l'adresse {email}.",
    backHome: "Retour à l'accueil",
    socials: "Ou retrouve-nous sur les réseaux",
    subjects: {
      question: "Une question",
      beta: "Beta / tests",
      partenariat: "Partenariat / presse",
      bug: "Signaler un problème",
      autre: "Autre",
    },
  },

  confirmed: {
    metaTitle: "Inscription confirmée — Laboon",
    title: "Inscription confirmée",
    text: "Merci ! Ton adresse est validée. On te tiendra au courant du lancement de Laboon.",
    follow: "En attendant, suis-nous pour ne rien rater :",
    backHome: "Retour à l'accueil",
  },

  signupSent: {
    metaTitle: "Vérifie ta boîte mail — Laboon",
    // Non-breaking space before "!" (French typography): the mark never drops to its own line.
    title: "Presque fini\u00a0!",
    subtitle: "Vérifie ta boîte mail",
    text: "On vient de t’envoyer un e-mail : clique sur le lien pour confirmer ton inscription.",
    tip: "Pense à regarder dans tes spams.",
    backHome: "Retour à l'accueil",
  },

  notFound: {
    metaTitle: "Page introuvable — Laboon",
    title: "Cette page joue en sourdine",
    text: "La page que tu cherches n'existe pas ou a été déplacée.",
    backHome: "Retour à l'accueil",
  },

  error: {
    title: "Oups, une fausse note",
    text: "Quelque chose s'est mal passé de notre côté. Réessaie dans un instant.",
    retry: "Réessayer",
    backHome: "Retour à l'accueil",
  },

  faq: { metaTitle: "Questions fréquentes — Laboon" },

  instruments: {
    faqTitle: "Questions fréquentes",
    othersTitle: "Tu cherches un autre musicien ?",
    allLink: "Tous les musiciens",
    hub: {
      metaTitle: "Trouver des musiciens près de chez toi — Laboon",
      metaDescription:
        "Batteur, bassiste, chanteuse, saxophoniste, DJ… Nos guides pour trouver les musiciens qui manquent à ton groupe, près de chez toi.",
      title: "Trouver des musiciens près de chez toi",
      lede: "Chaque instrument a ses lieux, ses habitudes et ses questions à poser. Choisis le musicien qui te manque : on t’explique où le trouver et comment monter ton groupe.",
      signupTitle: "Trouve tes musiciens sur Laboon",
      signupText: "Laisse ton e-mail : on te prévient dès le lancement de l’appli.",
    },
  },

  // City pages ("Trouver des musiciens à Lyon"): {city} is replaced by the city's name.
  cities: {
    faqTitle: "Questions fréquentes",
    hubTitle: "Musiciens, studios et scènes par ville",
    laboonTitle: "Trouver des musiciens à {city} avec Laboon",
    laboonParagraphs: [
      "Laboon met les musiciens en relation selon l’instrument, le style, le niveau et la distance. Tu cherches un batteur, une bassiste ou un groupe à {city} ? L’appli te montrera les profils qui collent à ton projet.",
      "Elle est en préparation : inscris-toi juste en dessous pour être prévenu·e du lancement, ou pour tester la bêta en avant-première.",
    ],
    musiciansTitle: "Tu cherches quel musicien ?",
    othersTitle: "Tu joues dans une autre ville ?",
    sources:
      "Lieux vérifiés en décembre 2026 sur leurs propres sites ; vérifie les horaires et les programmes avant de te déplacer. Une partie des lieux a été repérée grâce à [OpenStreetMap](https://www.openstreetmap.org/copyright), © ses contributeurs, licence ODbL. Une erreur ou un lieu à ajouter ? [Écris-nous](/contact).",
  },

  guides: {
    faqTitle: "Questions fréquentes",
    othersTitle: "Nos autres guides",
    allLink: "Tous les guides",
    musiciansLink: "Trouver des musiciens par instrument",
    hub: {
      metaTitle: "Guides pour musiciens : monter un groupe, répéter, jammer — Laboon",
      metaDescription:
        "Monter un groupe, réussir sa première répète, organiser une jam, écrire une annonce : nos guides pratiques pour jouer avec d’autres musiciens.",
      title: "Guides pour musiciens",
      lede: "Monter un groupe, réussir ta première répète, organiser une jam : nos conseils pratiques pour passer moins de temps à chercher et plus de temps à jouer.",
      signupTitle: "Joue avec d’autres musiciens grâce à Laboon",
      signupText: "Laisse ton e-mail : on te prévient dès le lancement de l’appli.",
    },
  },

  legal: {
    backHome: "Retour à l’accueil",
    fallbackTitle: "Document légal — Laboon",
    versionsLink: "Voir les versions précédentes",
    childSafetyLink: "Normes de sécurité des enfants",
    versionsTitle: "{title} — historique des versions",
    versionsMetaTitle: "{title} — historique des versions — {site}",
    versionLabel: "Version {version}",
    effectiveFrom: "En vigueur à compter du {date}",
    inForce: "En vigueur",
    viewVersion: "Lire la version {version}",
  },

  account: {
    resetMetaTitle: "Mot de passe — Laboon",
    confirmMetaTitle: "Confirmation du compte — Laboon",
    invalidLink: "Lien invalide ou expiré",
    invalidLinkText: "Ce lien n'est plus valide (il a peut-être déjà servi ou expiré).",
    emailLabel: "E-mail du compte",
    emailPlaceholder: "prenom@mail.com",
    reset: {
      doneTitle: "Mot de passe mis à jour",
      doneText:
        "C'est tout bon ! Tu peux maintenant te reconnecter à l'app Laboon avec ton nouveau mot de passe.",
      doneCta: "Revenir sur Laboon",
      newTitle: "Choisis un nouveau mot de passe",
      newLede: "Il remplacera l'ancien sur l'app Laboon.",
      newSubmit: "Mettre à jour",
      askTitle: "Mot de passe oublié ?",
      askLede:
        "Pas de panique. Indique l'adresse e-mail de ton compte Laboon : on t'envoie un lien (valable 30 minutes) pour choisir un nouveau mot de passe.",
      askSubmit: "Recevoir le lien",
      sentTitle: "Vérifie ta boîte mail",
      sentText:
        "Si un compte existe avec cette adresse, on vient d'y envoyer un lien. Pense à regarder dans tes spams.",
    },
    confirm: {
      doneTitle: "Compte confirmé !",
      doneText:
        "Ton adresse est validée et ton mot de passe est enregistré. Ouvre l'app Laboon pour te connecter.",
      doneCta: "Revenir sur Laboon",
      newTitle: "Choisis ton mot de passe",
      newLede: "Dernière étape : ton mot de passe confirme ton adresse e-mail.",
      newSubmit: "Confirmer mon compte",
      askTitle: "Confirme ton adresse e-mail",
      askLede:
        "Ouvre le lien reçu par e-mail à l'inscription. Il a disparu ou il a expiré ? On t'en envoie un nouveau.",
      askSubmit: "Renvoyer le lien",
      sentTitle: "Vérifie ta boîte mail",
      sentText:
        "Si un compte en attente de confirmation existe avec cette adresse, on vient d'y envoyer un nouveau lien. Les anciens ne fonctionnent plus.",
    },
  },
};
