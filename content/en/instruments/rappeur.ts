// "Find a rapper" page (/en/trouver-des-musiciens/rappeur). Same structure as the French page.
// ✏️ Safe to edit: change the text between quotes only; keep the structure.

import type { InstrumentPageContent } from "../../fr/instruments";

export const RAPPER: InstrumentPageContent = {
  linkLabel: "Find a rapper",
  summary: "Beats waiting for a voice? Find the flow that fits.",
  metaTitle: "Find a rapper near you — Laboon",
  metaDescription:
    "Where to find a rapper for your beats or your band, how to judge writing, flow and stage presence, and how to get off to a good start.",

  title: "Find a rapper near you",
  lede: "You make beats, play in a band or run a collective, and you’re missing a voice? Here’s where to find the rapper whose flow fits your sound.",

  sections: [
    {
      title: "What makes the right rapper for your project",
      paragraphs: [
        "Writing, flow and stage presence: a rapper can excel at one and be starting out at the others. For a studio project, writing and precision count most. On stage, energy and the ability to hold a crowd make the difference.",
        "Also listen for whether their world matches yours: a boom bap rapper and a trap beatmaker can make great things, but both need to want it.",
      ],
    },
    {
      title: "Where to look for a rapper",
      paragraphs: ["Rap is very much a live practice, so go and listen:"],
      list: [
        "Rap open mics and open stages: you judge their flow and presence for real.",
        "Battles and writing contests.",
        "Writing and rap workshops at youth centres and cultural centres.",
        "Local collectives, which often bring rappers, beatmakers and DJs together.",
        "Apps for musicians: with Laboon, you’ll be able to look for musicians near you by style.",
      ],
    },
    {
      title: "Questions to ask",
      paragraphs: ["To find out whether it could work:"],
      list: [
        "“Do you have tracks I can listen to?” Even a phone demo will do.",
        "“Do you write alone, or like writing as a team?”",
        "“Have you performed on stage before?”",
        "“Can you come to the studio, and how often?”",
        "“Do you sing hooks too?” A real plus for some songs.",
      ],
    },
    {
      title: "Getting off to a good start",
      paragraphs: [
        "Start with a single song, from start to finish: a verse, a hook, a recording. It shows faster than ten sessions whether you move at the same pace.",
        "As with a beatmaker, talk early about how to share credits and rights. It avoids misunderstandings the day a song starts to take off. If you’re still looking for beats, [our guide to finding a beatmaker](/trouver-des-musiciens/beatmaker) can help.",
      ],
    },
    {
      title: "Find a rapper with Laboon",
      paragraphs: [
        "We’re building Laboon to connect musicians who want to create together, near them and by style. Looking for a rapper for your beats or for your live band? Sign up to follow the launch.",
        "The app is on its way: sign up just below to hear about the launch, or to test the beta early.",
      ],
    },
  ],

  faq: [
    {
      question: "Can a rapper perform with a live band?",
      answer:
        "Yes, and it often makes for very powerful gigs. The band just needs to play tighter and quieter than usual, so every word comes through.",
    },
    {
      question: "How do you judge a beginner rapper?",
      answer:
        "Look at their drive, consistency and ability to improve more than their current level. A rapper who writes every week will progress fast.",
    },
    {
      question: "Who owns the songs we make together?",
      answer:
        "Usually, lyrics belong to whoever writes them and music to whoever composes it. Put the split in writing before releasing anything.",
    },
  ],

  signup: {
    title: "Find your rapper on Laboon",
    text: "Leave your e-mail: we’ll let you know as soon as the app launches.",
  },
};
