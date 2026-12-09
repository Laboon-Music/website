// "Find a band" page (/en/trouver-des-musiciens/groupe), for musicians looking for a band to join. Same structure as the French page.
// ✏️ Safe to edit: change the text between quotes only; keep the structure.

import type { GuidePageContent } from "../../fr/guide-page";

export const BAND: GuidePageContent = {
  linkLabel: "Find a band",
  summary:
    "Playing alone in your bedroom? Here’s how to find the band that’s waiting for you.",
  metaTitle: "Find a band to join near you — Laboon",
  metaDescription:
    "Playing alone and want to join a band? Where to look, how to introduce yourself and nail your first rehearsal: the guide to finding your band.",

  title: "Find a band near you",
  lede: "Been playing in your bedroom for years and want to share it with others? Good news: plenty of bands are looking for someone just like you. Here’s how to find them.",

  sections: [
    {
      title: "You don’t need to be a pro",
      paragraphs: [
        "Many musicians never take the leap because they feel “not good enough”. Yet most amateur bands mainly want someone motivated, reliable and easy to get along with, not a virtuoso.",
        "What matters: knowing your instrument well enough to play a few songs all the way through, keeping time and wanting to improve with others.",
      ],
    },
    {
      title: "Know what you’re looking for",
      paragraphs: [
        "Before you look, ask yourself a few questions. They’ll stop you joining a band that isn’t right for you:",
      ],
      list: [
        "Covers or originals? Each calls for a different mindset.",
        "Which style, and how far are you willing to stray from it?",
        "How much time a week can you give it?",
        "Just for fun, or with the wish to gig, or even record?",
      ],
    },
    {
      title: "Where to find a band",
      list: [
        "Rehearsal studios: bands often leave ads there, and the manager knows who’s looking for whom.",
        "Jam sessions and open mics: play, get heard, bands come to recruit there too.",
        "Music schools and their band workshops: an easy way to play with others right now.",
        "Local band gigs: chat with them after the set, they often know bands that are looking.",
        "Apps for musicians: with Laboon, bands near you looking for your instrument will be able to find you.",
      ],
      paragraphs: ["Bands that are recruiting are never far away:"],
    },
    {
      title: "Nail your first rehearsal",
      paragraphs: [
        "Ask for the song list in advance and practise it seriously: turning up knowing the songs is the best impression you can make. Two songs played well beat five played roughly.",
        "Be on time, with your gear in working order, and listen as much as you play. Afterwards, say honestly what you thought: it’s the start of a good relationship, whether it works out or not. To go further, read [our first rehearsal guide](/guides/premiere-repetition).",
      ],
    },
    {
      title: "Find a band with Laboon",
      paragraphs: [
        "Laboon connects musicians by instrument, style, level and distance. Whether you play bass, sing or drum, bands near you looking for someone like you will be able to see your profile.",
        "The app is on its way: sign up just below to hear about the launch, or to test the beta early.",
      ],
    },
  ],

  faq: [
    {
      question: "What level do you need to join a band?",
      answer:
        "Less than you think. If you can play a few songs all the way through and keep time, many amateur bands will be happy to have you. The rest you learn by playing together.",
    },
    {
      question: "Do you need to read music?",
      answer:
        "No. The vast majority of contemporary bands work by ear, with chord charts or tabs.",
    },
    {
      question: "What if I’d rather start my own band?",
      answer:
        "Absolutely: start by finding one or two musicians who share your goals. It’s all explained in [our guide to starting a band](/guides/monter-un-groupe).",
    },
  ],

  signup: {
    title: "Find your band on Laboon",
    text: "Leave your e-mail: we’ll let you know as soon as the app launches.",
  },
};
