// "How to start a band" guide (/en/guides/monter-un-groupe). Same structure as the French page.
// ✏️ Safe to edit: change the text between quotes only; keep the structure.

import type { GuidePageContent } from "../../fr/guide-page";

export const START_A_BAND: GuidePageContent = {
  linkLabel: "How to start a band",
  summary:
    "From the idea to the first rehearsal, then the first gig: the steps, in order.",
  metaTitle: "How to start a band — Laboon",
  metaDescription:
    "Project, line-up, musicians, rehearsal space, ground rules: every step to start your band and make it last.",

  title: "How to start a band",
  lede: "Songs in your head, the urge to play with others, but no idea where to start? Here are the steps from the idea to your first rehearsal, then your first gig.",

  sections: [
    {
      title: "Start with your project",
      paragraphs: [
        "Before looking for anyone, be clear about what you want. Which style? Covers or your own songs? Just for fun, or with the wish to gig, or even record? How much time a week can you give it?",
        "Those answers will attract the right musicians and keep away those who want something else. A band that splits after three months is very often a band that didn’t want the same things to begin with.",
      ],
    },
    {
      title: "Pick your line-up",
      paragraphs: [
        "You don’t need a full band to start rehearsing: with two or three people you’re already moving. Here are the most common line-ups:",
      ],
      list: [
        "The classic rock band: drums, bass, guitar, vocals. The most common line-up, for pop, rock or punk.",
        "The trio: drums, bass, guitar and vocals. Fewer people to coordinate, more room for each.",
        "The acoustic duo: guitar and voice, maybe a cajón. Easy to book in a bar or an open mic.",
        "The band with horns or keys: for funk, soul, ska. Richer, but longer to put together.",
      ],
    },
    {
      title: "Find your musicians",
      paragraphs: [
        "Start with the rarest musician in your line-up, often the drummer. The others will follow more easily: a band that already has a drummer attracts people. Our guides explain where to look for each instrument, for example [our guide to finding a drummer](/trouver-des-musiciens/batteur) or [a bass player](/trouver-des-musiciens/bassiste).",
        "Before committing, always do a try-out rehearsal: the chemistry is there or it isn’t, and you feel it fast.",
      ],
    },
    {
      title: "Find a place and a rhythm",
      paragraphs: [
        "Most bands rehearse in a rehearsal studio, rented by the hour, with drums and amps provided. Prices vary a lot between cities and studios; split between all members, it’s usually affordable.",
        "What matters most is regularity. One rehearsal a week, in the same slot, moves a band further than three rehearsals one month and then nothing.",
      ],
    },
    {
      title: "Make your first rehearsals count",
      paragraphs: [
        "Start with three or four covers everyone knows. They’re for learning to play together before you move on to your own songs. To prepare it well, read [our guide to a great first rehearsal](/guides/premiere-repetition).",
        "Set a concrete goal early: an open mic in three months, a first phone recording, a friend’s party. A band with a date moves twice as fast.",
      ],
    },
    {
      title: "Set the ground rules early",
      paragraphs: [
        "Money, decisions, songwriting: talk about them from the start, while everything’s fine. Who pays for what? How do you choose songs? How do you share the rights on your songs?",
        "These talks are easy at the start, and much trickier once a problem has come up.",
      ],
    },
    {
      title: "Start your band with Laboon",
      paragraphs: [
        "Laboon suggests compatible musicians and bands near you, by instrument, style, level and what you’re looking for. You can chat, set up a rehearsal or a jam, and get your project going.",
        "The app is on its way: sign up just below to hear about the launch, or to test the beta early.",
      ],
    },
  ],

  faq: [
    {
      question: "How many musicians does a band need?",
      answer:
        "Two is enough. Most bands have three to five members: beyond that, it gets harder to schedule rehearsals.",
    },
    {
      question: "Do you need a name right away?",
      answer:
        "No. Take time to play together first, the name often comes naturally. Just check it isn’t already taken before putting it everywhere.",
    },
    {
      question: "Should you set up a legal entity?",
      answer:
        "Not at first. Many bands create one later, for example to get paid for gigs or open a shared bank account: look into it when the time comes.",
    },
  ],

  signup: {
    title: "Build your band on Laboon",
    text: "Leave your e-mail: we’ll let you know as soon as the app launches.",
  },
};
