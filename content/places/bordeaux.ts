// Places of the Bordeaux page, checked on their own websites in December 2026.
// See docs/features/city-pages.md.

import type { Place } from "./types";

export const BORDEAUX_PLACES: Place[] = [
  {
    kind: "studio",
    name: "Rock School Barbey",
    area: "Cours Barbey, gare Saint-Jean",
    url: "https://www.rockschool-barbey.com/35/repetitions",
    what: {
      fr: "Quatre studios de répétition équipés en centre-ville, plus école de musique",
      en: "Four equipped rehearsal rooms in the city, plus a music school",
    },
  },
  {
    kind: "studio",
    name: "L’Inconnue (Rock & Chanson)",
    area: "Talence",
    url: "https://linconnue.fr/musicien-nes/repetition/",
    what: {
      fr: "Sept studios avec backline, ouverts à tous sur réservation, studio MAO",
      en: "Seven rehearsal rooms with backline, open to all by booking, production room",
    },
  },
  {
    kind: "studio",
    name: "Larsene (Cabinet Musical du Dr Larsène)",
    area: "Bègles",
    url: "https://www.docteurlarsene.fr/la-regie-repetitions/",
    what: {
      fr: "Association : cinq studios de répétition, accompagnement de groupes et concerts",
      en: "Non-profit with five rehearsal rooms, band mentoring and gigs",
    },
  },
  {
    kind: "studio",
    name: "Studio Rimshot Bordeaux",
    area: "Mérignac",
    url: "https://www.studio-rimshot.com/bordeaux",
    what: {
      fr: "Studios de répétition équipés, réservation en ligne",
      en: "Equipped rehearsal rooms with online booking",
    },
  },
  {
    kind: "stage",
    name: "Le Patro de Jeannot (US Chartrons)",
    area: "Saint-Martial, Chartrons",
    url: "https://uschartrons.fr/scene-ouverte-musicale-open-mic/",
    what: {
      fr: "Scène ouverte musicale un vendredi par mois, instruments à disposition",
      en: "Monthly Friday open mic with some instruments provided",
    },
  },
  {
    kind: "stage",
    name: "Guinguette Chez Alriq",
    area: "Bastide, quai des Queyries",
    url: "https://www.laguinguettechezalriq.com/",
    what: {
      fr: "Guinguette saisonnière : concerts et jam session mensuelle à la belle saison",
      en: "Seasonal riverside venue: concerts and a monthly summer jam session",
    },
  },
  {
    kind: "stage",
    name: "Le Pas de Lune (Moonlight Sessions)",
    area: "Sainte-Croix",
    url: "https://conservatoire.bordeaux.fr/fr/action-culturelle/agenda/evenement-moonlight-sessions-2",
    what: {
      fr: "Concerts d’élèves du conservatoire suivis d’une jam ouverte à tous",
      en: "Conservatoire students’ gigs followed by a jam open to all",
    },
  },
  {
    kind: "shop",
    name: "Hurricane Music Bordeaux",
    area: "Rue Francis Garnier",
    url: "https://hurricanemusic.fr/content/43-le-magasin-de-bordeaux",
    what: {
      fr: "Spécialiste guitares, aussi basses, amplis, claviers ; reprise et dépôt-vente",
      en: "Guitar specialist, also basses, amps, keyboards; trade-in and consignment",
    },
  },
  {
    kind: "shop",
    name: "Star’s Music Bordeaux",
    area: "Cours du Médoc, Grand Parc",
    url: "https://www.stars-music.fr/magasin-stars-music-bordeaux.html",
    what: {
      fr: "Grand magasin : guitares, claviers, DJ et matériel de studio",
      en: "Large store: guitars, keyboards, DJ and studio gear",
    },
  },
  {
    kind: "shop",
    name: "Au Son Vert",
    area: "Bastide",
    url: "https://www.ausonvert.com/",
    what: {
      fr: "Dépôt-vente d’instruments de musique d’occasion",
      en: "Second-hand instrument consignment shop",
    },
  },
  {
    kind: "school",
    name: "Conservatoire de Bordeaux, département jazz et musiques actuelles",
    area: "Sainte-Croix",
    url: "https://conservatoire.bordeaux.fr/fr/musiques/jazz-musiques-actuelles-amplifiees",
    what: {
      fr: "Formation jazz et musiques amplifiées centrée sur les pratiques collectives",
      en: "Jazz and amplified music training centred on group playing",
    },
  },
  {
    kind: "school",
    name: "CIAM",
    area: "Rue Leyteire",
    url: "https://www.le-ciam.com/",
    what: {
      fr: "Association : cours, ateliers de groupe, salles de répétition, scènes ouvertes",
      en: "Non-profit: lessons, band workshops, rehearsal rooms, open stages",
    },
  },
];
