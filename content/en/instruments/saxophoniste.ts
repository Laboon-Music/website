// "Find a saxophonist" page (/en/trouver-des-musiciens/saxophoniste). Same structure as the French page.
// ✏️ Safe to edit: change the text between quotes only; keep the structure.

import type { InstrumentPageContent } from "../../fr/instruments";

export const SAXOPHONIST: InstrumentPageContent = {
  linkLabel: "Find a saxophonist",
  summary: "Funk, soul, jazz, ska: the breath that lifts a whole room.",
  metaTitle: "Find a saxophonist near you — Laboon",
  metaDescription:
    "Where to find a saxophonist for your funk, soul, jazz or ska band, how to handle transposition and build a horn section.",

  title: "Find a saxophonist near you",
  lede: "One sax solo and the whole room is on its feet. Funk, soul, jazz, ska, rock: here’s where to find the saxophonist who’ll give your band some breath.",

  sections: [
    {
      title: "Alto, tenor, baritone: which one do you need?",
      paragraphs: [
        "The alto sax has a bright sound, often heard in jazz and pop. The tenor, lower and warmer, rules in funk, soul and rock. The baritone, lower still, thickens a horn section.",
        "Many saxophonists play several saxes but have a favourite. Listen to songs that inspire you and pick out the sound you’re after.",
      ],
    },
    {
      title: "Where to look for a saxophonist",
      paragraphs: ["Sax is often learned in group settings: that’s where to look."],
      list: [
        "Wind bands and brass bands: they often have several saxophonists, some of whom dream of playing something else.",
        "Big bands and the jazz workshops of music schools.",
        "Conservatoires: their advanced students look for projects outside lessons.",
        "Funk and jazz jams: you hear their sound and how comfortable they are improvising.",
        "Apps for musicians: with Laboon, you’ll be able to look for a saxophonist near you by style and level.",
      ],
    },
    {
      title: "The transposition trap",
      paragraphs: [
        "The saxophone is a “transposing” instrument: when an alto player reads a C, it sounds an E flat. The tenor is in B flat. Hand them the guitar chord chart as it is and they’ll play out of tune.",
        "The fix: send them the charts with the real key of each song. They’ll know how to transpose, or notation software will do it for you.",
      ],
    },
    {
      title: "Questions to ask",
      paragraphs: ["To find out whether it could work:"],
      list: [
        "“Which sax do you play, and in which styles?”",
        "“Do you improvise, or prefer written parts?”",
        "“Do you have a mic for your sax?” In a band you often need one to cut through the drums.",
        "“Do you know other horn players who’d like to join?”",
      ],
    },
    {
      title: "Find a saxophonist with Laboon",
      paragraphs: [
        "Laboon connects musicians by instrument, style, level and distance. Looking for a saxophonist for your soul band or a funky tenor near you? The app shows you the profiles that match.",
        "The app is on its way: sign up just below to hear about the launch, or to test the beta early.",
      ],
    },
  ],

  faq: [
    {
      question: "Do you need a full horn section?",
      answer:
        "No. A single sax already adds a lot. A sax and a trumpet make a small, very effective section in funk and ska. To complete it, have a look at [our guide to finding a trumpet player](/trouver-des-musiciens/trompettiste).",
    },
    {
      question: "Is the sax too loud for a small room?",
      answer:
        "It can be. Place the saxophonist so they don’t blow straight into the others’ ears, and turn the amps down a bit rather than asking them to play quieter.",
    },
    {
      question: "Does a saxophonist need to improvise?",
      answer:
        "Not necessarily. In many songs they play written lines or riffs. If your songs have solos, just ask whether they’re comfortable improvising.",
    },
  ],

  signup: {
    title: "Find your saxophonist on Laboon",
    text: "Leave your e-mail: we’ll let you know as soon as the app launches.",
  },
};
