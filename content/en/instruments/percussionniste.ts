// "Find a percussionist" page (/en/trouver-des-musiciens/percussionniste). Same structure as the French page.
// ✏️ Safe to edit: change the text between quotes only; keep the structure.

import type { InstrumentPageContent } from "../../fr/instruments";

export const PERCUSSIONIST: InstrumentPageContent = {
  linkLabel: "Find a percussionist",
  summary:
    "Congas, cajón, djembe: the rhythm that gets people dancing, acoustic or full band.",
  metaTitle: "Find a percussionist near you — Laboon",
  metaDescription:
    "Congas, cajón, djembe, bongos: where to find a percussionist for your band or acoustic duo, and how to get them playing with a drummer.",

  title: "Find a percussionist near you",
  lede: "Congas, cajón, djembe, bongos, shaker: percussion gives the rhythm depth and warmth. Here’s where to find the percussionist who’ll get your audience dancing.",

  sections: [
    {
      title: "A percussionist is not a drummer",
      paragraphs: [
        "The drummer holds the main beat on a full kit. The percussionist adds colours around it: patterns on congas, accents on timbales, a shaker that lets a chorus breathe.",
        "In an acoustic duo or trio, a percussionist on cajón can also replace the drums: less volume, just as much groove.",
      ],
    },
    {
      title: "Where to look for a percussionist",
      paragraphs: ["Percussionists often meet in group activities:"],
      list: [
        "African and Afro-Cuban percussion workshops.",
        "Batucadas and street samba groups: real pools of motivated percussionists.",
        "Latin, Afro and world music jams.",
        "Conservatoires, whose percussion class also teaches timpani and mallets (marimba, vibraphone).",
        "Apps for musicians: with Laboon, you’ll be able to look for a percussionist near you by style and level.",
      ],
    },
    {
      title: "Questions to ask",
      paragraphs: ["To find out whether it could work:"],
      list: [
        "“Which percussion do you play?” A conga specialist and a cajón player don’t bring the same thing.",
        "“Have you played with a drummer before?”",
        "“Do you have your own gear, and a way to carry it?”",
        "“Do you know the rhythms of the style we play?” Salsa, afrobeat, bossa or reggae each have their patterns.",
      ],
    },
    {
      title: "Playing with a drummer without stepping on each other",
      paragraphs: [
        "The risk is everyone hitting at once. The rule: the drummer keeps the backbone of the beat, the percussionist plays in the gaps. Have them play together on a single song at first, and listen for whether it breathes.",
        "If you don’t have a drummer yet, have a look at [our guide to finding a drummer](/trouver-des-musiciens/batteur).",
      ],
    },
    {
      title: "Find a percussionist with Laboon",
      paragraphs: [
        "Laboon connects musicians by instrument, style, level and distance. Looking for a percussionist for your Afro band or a cajón player for your acoustic duo near you? The app shows you the profiles that match.",
        "The app is on its way: sign up just below to hear about the launch, or to test the beta early.",
      ],
    },
  ],

  faq: [
    {
      question: "Can a cajón replace a drum kit?",
      answer:
        "In acoustic settings, yes: it gives you a kick and a snare in one instrument. For a loud electric band, you’ll need to amplify it, or keep a real kit.",
    },
    {
      question: "Does percussion need mics?",
      answer:
        "Rarely in rehearsals. At gigs, yes as soon as the band plays loud: one or two mics are often enough for congas or a cajón.",
    },
    {
      question: "Does a percussionist need to read music?",
      answer:
        "Not necessarily. Many learn rhythms by ear, passed on from player to player. What matters is solid time and good listening.",
    },
  ],

  signup: {
    title: "Find your percussionist on Laboon",
    text: "Leave your e-mail: we’ll let you know as soon as the app launches.",
  },
};
