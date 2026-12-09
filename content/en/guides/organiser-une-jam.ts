// "How to organise a jam session" guide (/en/guides/organiser-une-jam). Same structure as the French page.
// ✏️ Safe to edit: change the text between quotes only; keep the structure.

import type { GuidePageContent } from "../../fr/guide-page";

export const ORGANISE_A_JAM: GuidePageContent = {
  linkLabel: "How to organise a jam session",
  summary: "The place, the musicians, the songs and the rules for a jam everyone enjoys.",
  metaTitle: "How to organise a jam session — Laboon",
  metaDescription:
    "Find the venue, invite the musicians, pick the songs and set the rules: the guide to organising a great jam session.",

  title: "How to organise a jam session",
  lede: "A jam is the best way to play with new musicians with no pressure, and often the starting point of a band. Here’s how to organise one everyone enjoys.",

  sections: [
    {
      title: "Private jam or open jam?",
      paragraphs: [
        "A private jam brings together a few invited musicians, in a studio or at someone’s place. Ideal to test the chemistry before starting a band.",
        "An open jam, often in a bar or a venue, welcomes anyone who wants to get on stage. More festive, but more work to organise: you need a willing venue, gear and someone to host.",
      ],
    },
    {
      title: "Find the place",
      list: [
        "A rehearsal studio: gear on site, ideal for a private jam with four to six musicians.",
        "A bar or a music café: many happily host a weeknight jam, because it brings people in.",
        "A youth or community centre: often equipped and cheap for a regular event.",
      ],
      paragraphs: [
        "Always check what’s provided (drums, amps, PA, mics) and the hours to respect for the neighbours.",
      ],
    },
    {
      title: "Set a musical frame",
      paragraphs: [
        "A jam with no frame quickly turns into noise. Announce a style (blues, funk, jazz, rock) and prepare a list of standards or simple chord progressions everyone can follow: a twelve-bar blues, a few funk classics or jazz standards.",
        "Print or share the chord charts in advance: less experienced musicians will feel braver about getting on stage.",
      ],
    },
    {
      title: "Set the ground rules",
      paragraphs: ["A few simple rules make a good jam:"],
      list: [
        "A house band (often drums, bass, guitar or keys) opens the night and welcomes the others.",
        "People rotate: each musician plays a few songs, then hands over.",
        "Listen more than you play: solos are shared, and you play quieter during the others’.",
        "A host announces the songs and manages who gets on stage.",
      ],
    },
    {
      title: "Invite the right musicians",
      paragraphs: [
        "For a first jam, invite a core of reliable musicians on each instrument, especially a drummer and a bass player: they hold the night together. Others will come more easily if the base is solid.",
        "State the expected level and the style in your invitation: it avoids disappointment on both sides.",
      ],
    },
    {
      title: "Organise a jam with Laboon",
      paragraphs: [
        "With Laboon, you’ll be able to find musicians near you by style and level, chat with them and organise jams and rehearsals.",
        "The app is on its way: sign up just below to hear about the launch, or to test the beta early.",
      ],
    },
  ],

  faq: [
    {
      question: "Do you need to be good to join a jam?",
      answer:
        "No, you mostly need to listen and follow a simple chord progression. Many jams welcome beginners: say so in your invitation to put them at ease.",
    },
    {
      question: "How do you make a jam a regular thing?",
      answer:
        "Keep the same day and place, for example the first Thursday of the month. Regularity brings regulars, and regulars bring newcomers.",
    },
    {
      question: "Can a jam lead to a band?",
      answer:
        "Yes, it’s one of the best ways to start one: you hear musicians play before suggesting anything. For what comes next, read [our guide to starting a band](/guides/monter-un-groupe).",
    },
  ],

  signup: {
    title: "Organise your next jam with Laboon",
    text: "Leave your e-mail: we’ll let you know as soon as the app launches.",
  },
};
