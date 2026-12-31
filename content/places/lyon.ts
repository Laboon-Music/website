// Places of the Lyon page, checked on their own websites in December 2026.
// See docs/features/city-pages.md.

import type { Place } from "./types";

export const LYON_PLACES: Place[] = [
  {
    kind: "studio",
    name: "Bulle de Son",
    area: "Lyon 9e",
    url: "https://bulledeson.com/repetition/",
    what: {
      fr: "Studios de répétition équipés, réservables en ligne, avec bar sur place",
      en: "Equipped rehearsal rooms bookable online, with a bar on site",
    },
  },
  {
    kind: "studio",
    name: "A Thou Bout d’Chant, studio Le 1",
    area: "Lyon 1er",
    url: "https://athouboutdchant.com/louer-studio/",
    what: {
      fr: "Petit studio de répétition équipé, pour solistes ou groupes jusqu’à cinq",
      en: "Small equipped rehearsal room for solo artists or bands up to five",
    },
  },
  {
    kind: "studio",
    name: "Noise Trap",
    area: "Villeurbanne",
    url: "https://www.noisetrap.fr/",
    what: {
      fr: "Salles de répétition équipées et studio d’enregistrement",
      en: "Equipped rehearsal rooms and a recording studio",
    },
  },
  {
    kind: "studio",
    name: "La Machinerie",
    area: "Vénissieux",
    url: "https://www.lamachinerie-venissieux.fr/studios-de-repetition",
    what: {
      fr: "Studios de répétition équipés pour musiques amplifiées, gérés par un lieu public",
      en: "Equipped rehearsal studios for amplified music, run by a public venue",
    },
  },
  {
    kind: "studio",
    name: "MJC Jean Cocteau, Le Bocal à répet’",
    area: "Saint-Priest",
    url: "https://mjcjeancocteau.org/activites/bocalarepet-firstone/",
    what: {
      fr: "Salle de répétition équipée, à l’heure ou à l’année",
      en: "Equipped rehearsal room, booked hourly or for the season",
    },
  },
  {
    kind: "studio",
    name: "Jack Jack, MJC Louis Aragon",
    area: "Bron",
    url: "https://mjcbron.fr/",
    what: {
      fr: "Studios de répétition et d’enregistrement dans une MJC avec salle de concerts",
      en: "Rehearsal and recording studios at a youth centre with a venue",
    },
  },
  {
    kind: "stage",
    name: "Hot Club de Lyon",
    area: "Lyon 1er",
    url: "https://www.hotclubjazzlyon.com/jam-sessions/",
    what: {
      fr: "Jam session jazz le mercredi, ouverte à tous niveaux, et concerts",
      en: "Wednesday jazz jam session open to all levels, plus concerts",
    },
  },
  {
    kind: "stage",
    name: "La Clef de Voûte et Les Grandes Voûtes",
    area: "Lyon 1er",
    url: "https://www.laclefdevoute.fr/",
    what: {
      fr: "Jazz club : jam sessions le mercredi et le jeudi, concerts",
      en: "Jazz club with Wednesday and Thursday jam sessions, plus concerts",
    },
  },
  {
    kind: "stage",
    name: "Marché Gare",
    area: "Lyon 2e",
    url: "https://marchegare.fr/",
    what: {
      fr: "Concerts et accompagnement d’artistes dans une salle de musiques actuelles",
      en: "Concerts and artist support at a contemporary music venue",
    },
  },
  {
    kind: "stage",
    name: "Le Périscope",
    area: "Lyon 2e",
    url: "https://www.periscope-lyon.com/",
    what: {
      fr: "Concerts de jazz, musiques improvisées et expérimentales",
      en: "Jazz, improvised and experimental music concerts",
    },
  },
  {
    kind: "stage",
    name: "A Thou Bout d’Chant",
    area: "Lyon 1er",
    url: "https://athouboutdchant.com/",
    what: {
      fr: "Petite salle de concerts, tremplin et accompagnement de jeunes artistes",
      en: "Small concert venue with a talent contest and young artist support",
    },
  },
  {
    kind: "stage",
    name: "Grrrnd Zero",
    area: "Vaulx-en-Velin",
    url: "https://grrrndzero.org/",
    what: {
      fr: "Concerts de musiques indépendantes dans un lieu associatif",
      en: "Independent music concerts in a volunteer-run space",
    },
  },
  {
    kind: "shop",
    name: "Effect On Line",
    area: "Lyon 1er",
    url: "https://www.effect-on-line.com/magasin-de-musique-lyon",
    what: {
      fr: "Guitares, basses, amplis et effets, deux boutiques rues Terme et Constantine",
      en: "Guitars, basses, amps and effects in two shops",
    },
  },
  {
    kind: "shop",
    name: "Poussineau Musique",
    area: "Lyon 4e",
    url: "https://poussineau-musique.com/",
    what: {
      fr: "Vente, location et réparation de guitares, accordéons et autres instruments",
      en: "Sales, rental and repair of guitars, accordions and other instruments",
    },
  },
  {
    kind: "shop",
    name: "Rimocc’",
    area: "Lyon 3e",
    url: "https://www.rimocc.com/",
    what: {
      fr: "Batteries, cymbales et percussions, avec beaucoup d’occasion",
      en: "Drums, cymbals and percussion, with plenty of second-hand gear",
    },
  },
  {
    kind: "shop",
    name: "Le Shop",
    area: "Lyon 9e",
    url: "https://leshop-lyon.fr/",
    what: {
      fr: "Guitares, basses, amplis et effets d’occasion",
      en: "Second-hand guitars, basses, amps and effects",
    },
  },
  {
    kind: "shop",
    name: "Star’s Music Lyon",
    area: "Lyon 7e",
    url: "https://www.stars-music.fr/magasin-stars-music-lyon.html",
    what: {
      fr: "Grand magasin d’instruments, sonorisation et matériel de studio",
      en: "Large store for instruments, PA and studio gear",
    },
  },
  {
    kind: "school",
    name: "Conservatoire de Lyon, Le LABO",
    area: "Lyon 9e",
    url: "https://www.conservatoire-lyon.fr/l-enseignement/musique/les-disciplines/musiques-actuelles-le-labo/",
    what: {
      fr: "Accompagnement public de groupes et solistes en musiques actuelles amplifiées",
      en: "Public support programme for bands and solo artists in amplified music",
    },
  },
  {
    kind: "school",
    name: "ENM de Villeurbanne",
    area: "Villeurbanne",
    url: "https://www.enm-villeurbanne.fr/enseignements/musique/rock-et-musiques-amplifiees/",
    what: {
      fr: "École publique avec parcours rock et musiques amplifiées",
      en: "Public music school with rock and amplified music courses",
    },
  },
  {
    kind: "school",
    name: "Plug n’Play Music School",
    area: "Lyon 7e",
    url: "https://plugnplaymusicschool.com/",
    what: {
      fr: "École de musiques actuelles avec ateliers de groupe et concerts",
      en: "Contemporary music school with band workshops and gigs",
    },
  },
  {
    kind: "school",
    name: "Allegretto",
    area: "Lyon 6e",
    url: "https://www.allegretto-lyon.com/tarifs/",
    what: {
      fr: "École associative avec ateliers rock et musiques actuelles",
      en: "Community music school with rock and contemporary music workshops",
    },
  },
];
