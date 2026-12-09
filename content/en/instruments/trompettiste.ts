// "Find a trumpet player" page (/en/trouver-des-musiciens/trompettiste). Same structure as the French page.
// ✏️ Safe to edit: change the text between quotes only; keep the structure.

import type { InstrumentPageContent } from "../../fr/instruments";

export const TRUMPETER: InstrumentPageContent = {
  linkLabel: "Find a trumpet player",
  summary: "Ska, funk, salsa, brass band: the shine that makes your choruses ring.",
  metaTitle: "Find a trumpet player near you — Laboon",
  metaDescription:
    "Where to find a trumpet player for your ska, funk, reggae or salsa band, and how to look after their stamina in rehearsals and gigs.",

  title: "Find a trumpet player near you",
  lede: "Trumpet is all about shine: one horn riff and the chorus takes on a new dimension. Ska, funk, reggae, salsa, pop: here’s where to find your trumpet player.",

  sections: [
    {
      title: "What the trumpet brings",
      paragraphs: [
        "The trumpet cuts through the whole band: it carries riffs, lifts choruses and answers the voice. In ska, funk, reggae or Latin music, it’s often part of the band’s signature sound.",
        "It blends beautifully with a sax or a trombone: with two or three players, the horns form a “section” that plays lines in harmony.",
      ],
    },
    {
      title: "Where to look for a trumpet player",
      paragraphs: [
        "Trumpet players mostly learn in groups: find them where they already play.",
      ],
      list: [
        "Wind bands, brass bands and street bands: many trumpet players have played there since childhood.",
        "Big bands and the jazz workshops of music schools.",
        "Conservatoires, where the trumpet class often has students who want to play contemporary music.",
        "Jazz, Latin and funk jams.",
        "Apps for musicians: with Laboon, you’ll be able to look for a trumpet player near you by style and level.",
      ],
    },
    {
      title: "Stamina, the constraint people forget",
      paragraphs: [
        "Playing trumpet tires the lips. A trumpet player can’t play loud and high for three hours straight like a guitarist. Plan breaks in rehearsals and, in your songs, passages where they don’t play.",
        "Think about the key too: the trumpet is in B flat, like the tenor sax. Send them the charts with the real key so they can transpose.",
      ],
    },
    {
      title: "Questions to ask",
      paragraphs: ["To find out whether it could work:"],
      list: [
        "“Which styles do you play? Written parts or improvised?”",
        "“Do you read sheet music, or prefer learning by ear?”",
        "“Do you have a mute?” Handy to play quieter or change the colour.",
        "“Do you know other horn players who’d like to build a section?”",
      ],
    },
    {
      title: "Find a trumpet player with Laboon",
      paragraphs: [
        "Laboon connects musicians by instrument, style, level and distance. Looking for a trumpet player for your ska band or your salsa group near you? The app shows you the profiles that match.",
        "The app is on its way: sign up just below to hear about the launch, or to test the beta early.",
      ],
    },
  ],

  faq: [
    {
      question: "Who writes the trumpet parts?",
      answer:
        "Often the trumpet player, from the chords and the melody. If you have a riff in mind, sing it or record it: they’ll adapt it to their instrument.",
    },
    {
      question: "Do trumpet and saxophone go together?",
      answer:
        "Very well: it’s the core of many horn sections. To find the second one, have a look at [our guide to finding a saxophonist](/trouver-des-musiciens/saxophoniste).",
    },
    {
      question: "Does the trumpet need a mic?",
      answer:
        "Rarely in rehearsals: it’s loud. At gigs, a mic helps balance the sound in the room, especially if the guitars are powerful.",
    },
  ],

  signup: {
    title: "Find your trumpet player on Laboon",
    text: "Leave your e-mail: we’ll let you know as soon as the app launches.",
  },
};
