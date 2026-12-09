// "Find a bass player" page (/en/trouver-des-musiciens/bassiste). Same structure as the French page.
// ✏️ Safe to edit: change the text between quotes only; keep the structure.

import type { InstrumentPageContent } from "../../fr/instruments";

export const BASSIST: InstrumentPageContent = {
  linkLabel: "Find a bass player",
  summary:
    "The one you only notice when they’re missing: find the groove your band needs.",
  metaTitle: "Find a bass player near you — Laboon",
  metaDescription:
    "Where to find a bass player for your band, what to ask them and how to get them locked in with your drummer: the complete guide.",

  title: "Find a bass player near you",
  lede: "You often only notice the bass when it’s missing. Without it, the band sounds hollow. Here’s where to find the bass player who’ll lay the foundations of your sound.",

  sections: [
    {
      title: "An underrated role",
      paragraphs: [
        "The bass player links rhythm and harmony: they lock their notes to the drummer’s kick and give the chords something to stand on. A good bass player doesn’t necessarily play many notes, they play the right ones at the right time.",
        "Many bass players started on guitar before switching, often because a band needed one. Keep that in mind: a curious guitarist could become your bass player.",
      ],
    },
    {
      title: "Where to look for a bass player",
      paragraphs: ["There are fewer bass players than guitarists: cast a wide net."],
      list: [
        "Contemporary music schools: band workshops mix instruments, and bass players there often look for a project on the side.",
        "Jam sessions, especially funk, soul and jazz: bass plays a central role and local bass players meet there.",
        "Rehearsal studios: the manager knows which bass players are in several bands or looking for a new project.",
        "The guitarists you know: some would love to switch to bass for a project they like.",
        "Apps for musicians: with Laboon, you’ll be able to look for a bass player near you by style and level.",
      ],
    },
    {
      title: "What to ask them",
      paragraphs: ["Before booking a rehearsal, a few questions avoid bad surprises:"],
      list: [
        "“Do you play fingerstyle, with a pick, slap?” It depends a lot on the style you’re after.",
        "“Do you have your own amp?” Most studios provide one, but not for a gig.",
        "“Do you play a four or a five-string?” A five-string goes lower, handy for metal or electronic music played live.",
        "“Can you sing backing vocals?” A bass player who sings is a real plus on stage.",
        "“Do you read chord charts, tabs, sheet music?”",
      ],
    },
    {
      title: "Bass and drums: the duo that does it all",
      paragraphs: [
        "They’re called the “rhythm section” for a reason: if your bass player and drummer don’t click, nothing holds. If you already have a drummer, get them playing together as early as possible, even just fifteen minutes on a simple groove.",
        "Watch whether they look at each other, follow each other when one speeds up, smile. That never lies. And if you don’t have a drummer yet, [our guide to finding a drummer](/trouver-des-musiciens/batteur) can help.",
      ],
    },
    {
      title: "Find a bass player with Laboon",
      paragraphs: [
        "Laboon connects musicians by instrument, style, level and distance. Looking for a bass player for your rock band or a funk bassist near you? The app shows you the profiles that match.",
        "The app is on its way: sign up just below to hear about the launch, or to test the beta early.",
      ],
    },
  ],

  faq: [
    {
      question: "Can a guitarist play bass?",
      answer:
        "Yes, and it’s common: the strings and shapes are similar. But bass calls for a different mindset, more rhythmic and more restrained. A motivated guitarist gets there in a few weeks.",
    },
    {
      question: "Does the bass player need their own amp?",
      answer:
        "For rehearsals, no: most studios rent one with the room. For gigs it’s better, although many venues offer a direct line into the PA.",
    },
    {
      question: "Electric bass or double bass?",
      answer:
        "Electric bass suits most modern styles. Double bass is mostly heard in jazz, folk and rockabilly. For those styles, have a look at [our guide to finding a double bass player](/trouver-des-musiciens/contrebassiste).",
    },
  ],

  signup: {
    title: "Find your bass player on Laboon",
    text: "Leave your e-mail: we’ll let you know as soon as the app launches.",
  },
};
