// Places of the Strasbourg page, checked on their own websites in December 2026.
// See docs/features/city-pages.md.

import type { Place } from "./types";

export const STRASBOURG_PLACES: Place[] = [
  {
    kind: "studio",
    name: "La Maison Bleue",
    area: "Strasbourg Neudorf",
    url: "https://www.lamaisonbleue-stbg.com/locaux-de-repetitions/",
    what: {
      fr: "Locaux de répétition équipés, loués à l’heure, au créneau ou au mois",
      en: "Equipped rehearsal rooms, rented by the hour, slot or month",
    },
  },
  {
    kind: "studio",
    name: "La Boîte Musicale (Musicbox)",
    area: "Strasbourg centre, près de la gare",
    url: "https://www.laboitemusicale.fr/",
    what: {
      fr: "Studios de répétition en centre-ville, loués à l’heure ou à la soirée",
      en: "City-centre rehearsal studios, rented by the hour or evening",
    },
  },
  {
    kind: "studio",
    name: "Kawati Studios",
    area: "Strasbourg Port-du-Rhin",
    url: "https://www.kawatistudios.com/",
    what: {
      fr: "Quatre salles de répétition équipées, à l’heure ou en abonnement mensuel",
      en: "Four equipped rehearsal rooms, hourly or monthly subscription",
    },
  },
  {
    kind: "stage",
    name: "Espace Django",
    area: "Strasbourg Neuhof",
    url: "https://www.espacedjango.eu/",
    what: {
      fr: "Salle de concerts avec pépinière et résidences pour artistes locaux",
      en: "Concert venue with incubator and residencies for local artists",
    },
  },
  {
    kind: "stage",
    name: "La Laiterie (Artefact)",
    area: "Strasbourg Quartier Laiterie",
    url: "https://www.artefact.org/",
    what: {
      fr: "Grande salle de concerts, avec premières parties d’artistes de la région",
      en: "Major concert venue that books regional artists as support acts",
    },
  },
  {
    kind: "stage",
    name: "Quai de Scène",
    area: "Strasbourg, quai du Général-Koenig",
    url: "https://spectacles.quaidescene.fr/programmation",
    what: {
      fr: "Concerts, dont le Nid du Jazz mensuel des étudiants du Conservatoire",
      en: "Gigs, including a monthly jazz night by Conservatoire students",
    },
  },
  {
    kind: "stage",
    name: "CAJ Molodoï",
    area: "Strasbourg, rue du Ban-de-la-Roche",
    url: "https://www.molodoi.net/events/programmation.html",
    what: {
      fr: "Lieu autogéré accueillant des concerts organisés par des associations",
      en: "Self-managed venue hosting gigs organised by local associations",
    },
  },
  {
    kind: "stage",
    name: "Médiathèque André Malraux",
    area: "Strasbourg, presqu’île Malraux",
    url: "https://www.strasbourg.eu/lieu/-/entity/id/685930/mediatheque-andre-malraux",
    what: {
      fr: "Scène ouverte mensuelle gratuite, toutes formes d’expression, dès 12 ans",
      en: "Free monthly open stage for all forms of expression, ages 12+",
    },
  },
  {
    kind: "shop",
    name: "Arpèges Armand Meyer",
    area: "Strasbourg, rue de Lausanne",
    url: "https://www.arpegesarmandmeyer.fr/",
    what: {
      fr: "Grand magasin d’instruments : vente, location et réparation, tous pupitres",
      en: "Large instrument shop: sales, rental and repair across all instruments",
    },
  },
  {
    kind: "shop",
    name: "Le Studio par Arpèges",
    area: "Strasbourg, boulevard de la Victoire",
    url: "https://le-studio-arpeges.fr/",
    what: {
      fr: "Magasin de guitares, basses, batteries électroniques et sono, avec réparation",
      en: "Guitar, bass, electronic drum and PA shop, with repairs",
    },
  },
  {
    kind: "school",
    name: "Conservatoire de Strasbourg",
    area: "Strasbourg, place Dauphine",
    url: "https://www.conservatoire.strasbourg.eu/musique/disciplines-enseignees/jazz-et-musiques-improvisees/",
    what: {
      fr: "Conservatoire public avec département jazz et musiques improvisées",
      en: "Public conservatoire with a jazz and improvised music department",
    },
  },
  {
    kind: "school",
    name: "École de musique du Fossé des Treize (Studio 13)",
    area: "Strasbourg, rue Finkmatt",
    url: "https://cscf13.org/musique/",
    what: {
      fr: "École associative de musiques actuelles avec ateliers de jeu en groupe",
      en: "Community contemporary music school with band playing workshops",
    },
  },
  {
    kind: "school",
    name: "École de musique Saint-Thomas",
    area: "Strasbourg, rue de la Monnaie",
    url: "https://em-st-thomas.fr/",
    what: {
      fr: "École de la Ville avec ateliers rock, pop et jazz",
      en: "City music school with rock, pop and jazz workshops",
    },
  },
];
