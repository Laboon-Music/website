// "Find a beatmaker" page (/en/trouver-des-musiciens/beatmaker). Same structure as the French page.
// ✏️ Safe to edit: change the text between quotes only; keep the structure.

import type { InstrumentPageContent } from "../../fr/instruments";

export const BEATMAKER: InstrumentPageContent = {
  linkLabel: "Find a beatmaker",
  summary: "Rap, R&B, pop: the producer who’ll give your lyrics a sound.",
  metaTitle: "Find a beatmaker or producer near you — Laboon",
  metaDescription:
    "Where to find a beatmaker for your rap, R&B or pop songs, how to work together and talk credits and rights from the start.",

  title: "Find a beatmaker near you",
  lede: "You’ve got lyrics, a voice, ideas, but no beats? The beatmaker is the one who’ll give your songs a sound. Here’s how to find the right one and work well together.",

  sections: [
    {
      title: "Buy a beat or collaborate?",
      paragraphs: [
        "Many artists start by buying ready-made beats online. It’s quick, but the same beat can be sold to dozens of people.",
        "Working with a beatmaker means building a sound that’s yours: they shape the beat around your voice, your flow, the ideas in your songs. And it’s often the start of a real team.",
      ],
    },
    {
      title: "Where to look for a beatmaker",
      paragraphs: [
        "Beatmakers often work alone in their home studio: you have to go and find them.",
      ],
      list: [
        "Open mics and rap nights: many beatmakers go there to spot artists.",
        "Youth centres and community studios, which often run production workshops.",
        "Social networks and streaming platforms: many share their beats, reach out to those whose sound speaks to you.",
        "Local rap and electronic collectives.",
        "Apps for musicians: with Laboon, you’ll be able to look for musicians near you by style.",
      ],
    },
    {
      title: "Questions to ask",
      paragraphs: ["To find out whether it could work:"],
      list: [
        "“Which styles do you produce? Do you have beats I can listen to?”",
        "“Can you record vocals, mix, master?” Some do it all, others only the beat.",
        "“Which software do you use?” Handy if you swap files.",
        "“How do you see the split of rights?”",
      ],
    },
    {
      title: "Talk credits and rights from the start",
      paragraphs: [
        "It’s the most common source of fallouts, and the easiest to settle early. Who’s credited on the song? How are the royalties split between music and lyrics? Who can use the beat elsewhere?",
        "Agree in writing, even in a simple message, before releasing anything. Then register the songs with your collecting society (SACEM in France) using the split you agreed on.",
      ],
    },
    {
      title: "Find a beatmaker with Laboon",
      paragraphs: [
        "We’re building Laboon to connect musicians who want to create together, near them and by style. Looking for a beatmaker for your R&B project or your first EP? Sign up to follow the launch.",
        "The app is on its way: sign up just below to hear about the launch, or to test the beta early.",
      ],
    },
  ],

  faq: [
    {
      question: "Do you have to pay a beatmaker?",
      answer:
        "It depends. Some sell their beats or charge for their work, others prefer sharing the rights on the songs. Talk about it openly before you start.",
    },
    {
      question: "Do you need a home studio to work with a beatmaker?",
      answer:
        "No. Many beatmakers can record vocals at home. Otherwise, community studios and youth centres often rent slots cheaply.",
    },
    {
      question: "Can a beatmaker perform live?",
      answer:
        "Yes: some play their beats live with pads or controllers. For a role closer to mixing, have a look at [our guide to finding a DJ](/trouver-des-musiciens/dj).",
    },
  ],

  signup: {
    title: "Find your beatmaker on Laboon",
    text: "Leave your e-mail: we’ll let you know as soon as the app launches.",
  },
};
