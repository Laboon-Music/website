// City page "Trouver des musiciens à Strasbourg" (/trouver-des-musiciens/ville/strasbourg).
// ✏️ Safe to edit: change the text between quotes only; keep the structure.
// The places are in content/places/strasbourg.ts. See docs/features/city-pages.md.

import type { CityPageContent } from "../city-page";

export const STRASBOURG: CityPageContent = {
  name: "Strasbourg",
  linkLabel: "Musiciens à Strasbourg",
  metaTitle: "Trouver des musiciens à Strasbourg : batteur, bassiste… — Laboon",
  metaDescription:
    "Où rencontrer des musiciens à Strasbourg : studios du Neudorf et du Port-du-Rhin, scène ouverte, Espace Django, Laiterie, magasins et écoles.",

  title: "Trouver des musiciens à Strasbourg",
  lede: "Strasbourg est assez petite pour qu’on s’y recroise vite, et assez musicienne pour qu’on y monte un groupe. Voici les lieux à connaître pour commencer.",

  scene: {
    title: "Par où commencer à Strasbourg",
    paragraphs: [
      "Le passage obligé pour un groupe strasbourgeois, c’est [la Plateforme](https://www.artefact.org/la-plateforme/), à la Laiterie : conseils, coaching et réseau pour les musiques actuelles. La salle réserve aussi une place aux artistes de la région, et tu peux lui [proposer ton groupe](https://www.artefact.org/la-plateforme/jouer-a-la-laiterie/) en première partie.",
      "Au Neuhof, [l’Espace Django](https://www.espacedjango.eu/accompagnement/) accompagne gratuitement trois projets strasbourgeois pendant deux ans. Aller voir les groupes qui en sortent, c’est prendre le pouls de la scène du moment.",
    ],
  },

  places: {
    studio: {
      title: "Studios de répétition à Strasbourg",
      paragraphs: [
        "Les formules sont souples : à l’heure pour tester des musiciens, au mois quand le groupe est lancé. Regarde aussi l’accès si tu viens d’Allemagne ou du sud de la ville.",
      ],
    },
    stage: {
      title: "Jams, scènes ouvertes et concerts à Strasbourg",
      paragraphs: [
        "La scène ouverte de la médiathèque Malraux est gratuite et accepte toutes les formes d’expression : un bon premier public. Pour les concerts montés par des associations, va voir au Molodoï.",
      ],
    },
    shop: {
      title: "Magasins de musique à Strasbourg",
      paragraphs: [
        "Arpèges couvre toutes les familles d’instruments rue de Lausanne ; sa boutique du boulevard de la Victoire se concentre sur guitares, basses et sono.",
      ],
    },
    school: {
      title: "Écoles et ateliers de groupe à Strasbourg",
      paragraphs: [
        "C’est peut-être le meilleur point d’entrée ici : [plusieurs écoles de quartier](https://www.strasbourg.eu/cours/-/entity/id/2113860) proposent de jouer en groupe, pas seulement de prendre des cours.",
      ],
    },
  },

  faq: [
    {
      question: "Où répéter à Strasbourg ?",
      answer:
        "La Maison Bleue au Neudorf, La Boîte Musicale près de la gare et Kawati au Port-du-Rhin louent des salles équipées. Compare l’heure et le mois selon ton rythme.",
    },
    {
      question: "Où se produire à Strasbourg pour une première fois ?",
      answer:
        "Essaie la scène ouverte mensuelle de la médiathèque André Malraux, dès 12 ans. Quand le groupe est prêt, la Laiterie étudie les propositions de premières parties.",
    },
    {
      question: "Comment trouver un groupe à Strasbourg ?",
      answer:
        "Un atelier de groupe à l’école du Fossé des Treize ou à Saint-Thomas te fait jouer avec d’autres dès la rentrée. En parallèle, lis comment [monter un groupe](/guides/monter-un-groupe) avec les gens que tu y croises.",
    },
  ],

  signup: {
    title: "Trouve tes musiciens à Strasbourg",
    text: "Laisse ton e-mail : on te prévient dès que tu peux chercher des musiciens à Strasbourg sur Laboon.",
  },
};
