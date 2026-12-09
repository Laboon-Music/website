// "Find a guitarist" page (/en/trouver-des-musiciens/guitariste). Same structure as the French page.
// ✏️ Safe to edit: change the text between quotes only; keep the structure.

import type { InstrumentPageContent } from "../../fr/instruments";

export const GUITARIST: InstrumentPageContent = {
  linkLabel: "Find a guitarist",
  summary: "Guitarists are everywhere: the challenge is finding the right one.",
  metaTitle: "Find a guitarist near you — Laboon",
  metaDescription:
    "Rhythm or lead, electric or acoustic: how to find the guitarist who fits your band and your style, near you.",

  title: "Find a guitarist near you",
  lede: "Guitarists are everywhere. The real challenge is finding the one who plays your style, at your level, and wants the same project as you.",

  sections: [
    {
      title: "The problem is choice",
      paragraphs: [
        "Guitar is one of the most played instruments around: unlike drummers, guitarists are not rare. But between someone strumming three chords by the campfire and someone shredding solos, there’s a world of difference.",
        "Before you look, be clear about what your band needs. It’ll save you hours of auditions that go nowhere.",
      ],
    },
    {
      title: "Rhythm, lead or both?",
      paragraphs: [
        "In many bands the roles are split: one guitar holds the chords and the groove, the other adds melodies, riffs and solos. If you already play guitar, look for someone who complements your playing rather than a copy of you.",
        "If there’s only one guitar, you need someone solid on rhythm: it carries the song.",
      ],
    },
    {
      title: "Where to look for a guitarist",
      list: [
        "Music schools and private teachers: teachers know their advanced students who are looking for a band.",
        "Jam sessions and open mics: you judge their playing, their tone and how they listen to others, live.",
        "Guitar shops: guitarists spend hours there, and often leave their ads there too.",
        "Rehearsal studios: many guitarists play in several bands and know lots of people.",
        "Apps for musicians: with Laboon, you’ll be able to filter guitarists near you by style and level.",
      ],
      paragraphs: ["Guitarists are everywhere, so be precise about what you’re after."],
    },
    {
      title: "Questions to ask",
      paragraphs: ["To find out whether it could work, ask them:"],
      list: [
        "“Do you prefer rhythm or lead?”",
        "“What gear do you play?” Amp, pedals or multi-effects: it says a lot about the sound they’re after.",
        "“Do you write?” A guitarist who brings riffs can change a band’s life.",
        "“Do you play acoustic too?” Handy for small, intimate gigs.",
        "“What are the three albums that made you want to play?”",
      ],
    },
    {
      title: "Find a guitarist with Laboon",
      paragraphs: [
        "Laboon connects musicians by instrument, style, level and distance. Looking for a blues guitarist or a metal guitarist near you? The app shows you the profiles that match, without sifting through dozens of ads.",
        "The app is on its way: sign up just below to hear about the launch, or to test the beta early.",
      ],
    },
  ],

  faq: [
    {
      question: "Does a band need one guitarist or two?",
      answer:
        "It depends on the style. Rock and metal often like two guitars answering each other. In pop, funk or a trio, a single guitar leaves more room for the other instruments.",
    },
    {
      question: "Should the guitarist bring their amp?",
      answer:
        "Not necessarily for rehearsals: studios usually provide guitar amps. Many guitarists bring their pedals or a multi-effects unit to get their own sound.",
    },
    {
      question: "How do you judge a guitarist’s level?",
      answer:
        "Not by how fast they solo. Check whether they keep time, listen to the others and know when to play quieter. That’s what makes a good band guitarist.",
    },
  ],

  signup: {
    title: "Find your guitarist on Laboon",
    text: "Leave your e-mail: we’ll let you know as soon as the app launches.",
  },
};
