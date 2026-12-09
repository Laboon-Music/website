// "Find a DJ" page (/en/trouver-des-musiciens/dj). Same structure as the French page.
// ✏️ Safe to edit: change the text between quotes only; keep the structure.

import type { InstrumentPageContent } from "../../fr/instruments";

export const DJ: InstrumentPageContent = {
  linkLabel: "Find a DJ",
  summary:
    "For your band, your collective or your live project: find a DJ who shares your world.",
  metaTitle: "Find a DJ for your band or project — Laboon",
  metaDescription:
    "Where to find a DJ for your hip-hop band, live electronic project or collective, and how to talk style, gear and role on stage.",

  title: "Find a DJ for your band or project",
  lede: "A DJ isn’t just a party host: in a hip-hop band, a live electronic set or a collective, they’re a musician in their own right. Here’s how to find one who shares your world.",

  sections: [
    {
      title: "What kind of DJ do you need?",
      paragraphs: [
        "Depending on your project, the role changes completely. In a hip-hop band, the DJ drops the beats, scratches and hypes the crowd. In a live electronic set, they mix and reshape sounds on the fly. In a collective, they carry a musical identity across nights.",
        "Describe exactly what you expect: a mixing DJ, a turntablist who scratches, or someone who also produces their own tracks?",
      ],
    },
    {
      title: "Where to look for a DJ",
      paragraphs: ["DJs mostly meet where people dance:"],
      list: [
        "Nights at small venues and bars, and the collectives that run them.",
        "Community radio stations: many DJs have a show or a regular mix there.",
        "DJ workshops at youth and community centres and contemporary music schools.",
        "Open decks, the nights where anyone can come and mix.",
        "Apps for musicians: with Laboon, you’ll be able to look for musicians near you by style.",
      ],
    },
    {
      title: "Questions to ask",
      paragraphs: ["To find out whether it could work:"],
      list: [
        "“Which styles do you mix? Do you have mixes online I can listen to?”",
        "“Do you play vinyl, digital decks or a controller?”",
        "“Do you scratch?” Essential for an old-school hip-hop band.",
        "“Do you produce your own tracks too?”",
        "“Do you have your own gear, or play on the venue’s?”",
      ],
    },
    {
      title: "A DJ in a live band",
      paragraphs: [
        "Mixing a DJ and instruments takes preparation: locked tempos, running order, who triggers what. Rehearse the transitions as much as the songs themselves.",
        "If your project is more about production than mixing, [our guide to finding a beatmaker](/trouver-des-musiciens/beatmaker) may suit you better.",
      ],
    },
    {
      title: "Find a DJ with Laboon",
      paragraphs: [
        "We’re building Laboon to connect musicians who want to play together, near them and by style. Looking for a DJ for your rap band or your electronic project? Sign up to follow the launch.",
        "The app is on its way: sign up just below to hear about the launch, or to test the beta early.",
      ],
    },
  ],

  faq: [
    {
      question: "What’s the difference between a DJ and a beatmaker?",
      answer:
        "A DJ plays and blends tracks live, their own or other people’s. A beatmaker writes instrumentals, mostly in the studio. Many do both.",
    },
    {
      question: "Does a DJ need their own gear?",
      answer:
        "For rehearsals, often yes. In clubs, venues frequently provide standard decks: ask what they’re used to playing on.",
    },
    {
      question: "How do you judge a DJ’s level?",
      answer:
        "Listen to one of their mixes all the way through: are the transitions clean, does the energy build at the right time, does the selection speak to you? It says more than their gear list.",
    },
  ],

  signup: {
    title: "Find your DJ on Laboon",
    text: "Leave your e-mail: we’ll let you know as soon as the app launches.",
  },
};
