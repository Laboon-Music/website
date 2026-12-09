// "Find a singer" page (/en/trouver-des-musiciens/chanteur). Same structure as the French page.
// ✏️ Safe to edit: change the text between quotes only; keep the structure.

import type { InstrumentPageContent } from "../../fr/instruments";

export const SINGER: InstrumentPageContent = {
  linkLabel: "Find a singer",
  summary: "The voice is the band’s identity: find the one who’ll carry your songs.",
  metaTitle: "Find a singer near you — Laboon",
  metaDescription:
    "Where to find a singer for your band, how to talk vocal range, lyrics and language, and how to nail the first try-out.",

  title: "Find a singer near you",
  lede: "The voice is what the audience remembers first: it gives the band its identity. Here’s how to find the singer who’ll carry your songs.",

  sections: [
    {
      title: "More than a voice",
      paragraphs: [
        "A singer brings a voice, but often lyrics too, stage presence and the connection with the audience. Plenty of cover bands manage without a songwriter, rarely without someone who can hold a room.",
        "Before you look, ask yourself what you expect: a voice to sing your lyrics, or someone who writes too?",
      ],
    },
    {
      title: "Where to look for a singer",
      paragraphs: ["Singers are everywhere, but not always where you’d expect:"],
      list: [
        "Singing lessons and contemporary music schools: students often look for a band to put it into practice.",
        "Choirs and vocal ensembles: great voices, sometimes tempted by a more rock, pop or soul project.",
        "Open mics: you hear the voice for real, with stage fright and an audience.",
        "Karaoke nights: you’ll meet voices that never dared to start a band.",
        "Apps for musicians: with Laboon, you’ll be able to look for a singer near you by style.",
      ],
    },
    {
      title: "Questions to ask",
      paragraphs: [
        "A few questions to find out whether their voice and your project fit:",
      ],
      list: [
        "“Is your voice on the low or high side?” Their range tells you whether some songs need a new key.",
        "“Do you write your lyrics? In French, in English?”",
        "“Do you also play an instrument?” A singer who plays guitar can thicken the sound.",
        "“Have you sung on stage before, with a band and a PA?”",
        "“Do you have your own mic?” Not essential, but many singers prefer their own.",
      ],
    },
    {
      title: "Nail the first try-out",
      paragraphs: [
        "Pick two songs everyone knows, in a key that suits them: ask beforehand, and transpose if needed. Nothing’s worse than a first rehearsal where the voice strains on every chorus.",
        "Think about sound: in the studio, check the PA lets the voice cut through the instruments. Play quieter than usual, it’s the best way to really hear the voice.",
      ],
    },
    {
      title: "Find a singer with Laboon",
      paragraphs: [
        "Laboon connects musicians by instrument, style, level and distance. Looking for a soul singer or a rock vocalist near you? The app shows you the profiles that match.",
        "The app is on its way: sign up just below to hear about the launch, or to test the beta early.",
      ],
    },
  ],

  faq: [
    {
      question: "How do you know if a voice suits your style?",
      answer:
        "Ask them to sing a song in the style you play, even a cappella or over the phone. Tone and energy often count more than pure technique.",
    },
    {
      question: "What if the singer doesn’t know music theory?",
      answer:
        "Not a problem: many singers work by ear. What matters is that they sing in tune, in time, and can tell you when a key doesn’t suit them.",
    },
    {
      question: "Who writes the lyrics?",
      answer:
        "Talk about it from the start. Some singers write everything, others sing the band’s lyrics. Agree on how to share credits before registering your songs.",
    },
  ],

  signup: {
    title: "Find your voice on Laboon",
    text: "Leave your e-mail: we’ll let you know as soon as the app launches.",
  },
};
