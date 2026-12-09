// "Find a double bass player" page (/en/trouver-des-musiciens/contrebassiste). Same structure as the French page.
// ✏️ Safe to edit: change the text between quotes only; keep the structure.

import type { InstrumentPageContent } from "../../fr/instruments";

export const DOUBLE_BASSIST: InstrumentPageContent = {
  linkLabel: "Find a double bass player",
  summary: "Jazz, folk, rockabilly: the woody sound that makes your band swing.",
  metaTitle: "Find a double bass player near you — Laboon",
  metaDescription:
    "Where to find a double bass player for your jazz trio, folk or rockabilly band, and the practical questions to settle: transport and sound.",

  title: "Find a double bass player near you",
  lede: "The double bass has a round, woody sound no electric bass truly imitates. Jazz, folk, bluegrass, rockabilly, chanson: here’s where to find your double bass player.",

  sections: [
    {
      title: "An instrument apart",
      paragraphs: [
        "The double bass is played pizzicato (plucking the strings, mostly in jazz and folk), with a bow (in classical), or slapped, the clicking sound typical of rockabilly. Work out which style your project needs.",
        "Unlike the electric bass, it has no frets: it takes a sure ear to play in tune. A good double bass player is often a very complete musician.",
      ],
    },
    {
      title: "Where to look for a double bass player",
      paragraphs: ["Double bass players are rare: look where they already play."],
      list: [
        "Jazz jams: the double bass is the reference instrument there.",
        "Conservatoires and amateur orchestras: classical bassists tempted by jazz or folk.",
        "Folk dances, bluegrass festivals and rockabilly nights.",
        "Electric bass players: some also play double bass, ask them.",
        "Apps for musicians: with Laboon, you’ll be able to look for a double bass player near you by style and level.",
      ],
    },
    {
      title: "Transport and sound",
      paragraphs: [
        "A double bass is about 1.80 m tall: it travels neither on a rush-hour metro nor in a small car. Check that your bassist can get to the rehearsal space, or rehearse near them.",
        "To play with drums, it needs a pickup or a mic and an amp. Ask whether they already have one.",
      ],
    },
    {
      title: "Questions to ask",
      paragraphs: ["To find out whether it could work:"],
      list: [
        "“Do you mostly play pizzicato, with a bow, slap?”",
        "“Do you play electric bass too?”",
        "“Is your double bass set up to be amplified?”",
        "“Do you read chord charts?” Essential in jazz to follow the tunes.",
      ],
    },
    {
      title: "Find a double bass player with Laboon",
      paragraphs: [
        "Laboon connects musicians by instrument, style, level and distance. Looking for a double bass player for your jazz trio or your rockabilly band near you? The app shows you the profiles that match.",
        "The app is on its way: sign up just below to hear about the launch, or to test the beta early.",
      ],
    },
  ],

  faq: [
    {
      question: "Double bass or electric bass?",
      answer:
        "The double bass brings an acoustic, woody sound, ideal for jazz, folk and rockabilly. The electric bass is more practical and powerful for rock and pop. See also [our guide to finding a bass player](/trouver-des-musiciens/bassiste).",
    },
    {
      question: "Can a double bass be heard with drums?",
      answer:
        "Yes, once amplified. Also ask the drummer to play lighter, with brushes for instance: it’s the basis of the jazz trio sound.",
    },
    {
      question: "Are there double basses that are easier to carry?",
      answer:
        "Yes: electric upright basses, with no body, come apart or fit in a much smaller bag. They sound a little different, but do the job.",
    },
  ],

  signup: {
    title: "Find your double bass player on Laboon",
    text: "Leave your e-mail: we’ll let you know as soon as the app launches.",
  },
};
