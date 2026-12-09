// "Nail your band's first rehearsal" guide (/en/guides/premiere-repetition). Same structure as the French page.
// ✏️ Safe to edit: change the text between quotes only; keep the structure.

import type { GuidePageContent } from "../../fr/guide-page";

export const FIRST_REHEARSAL: GuidePageContent = {
  linkLabel: "Nail your first rehearsal",
  summary:
    "Studio, songs, gear, running order: prepare everything so the first rehearsal makes everyone want to come back.",
  metaTitle: "Nail your band’s first rehearsal — Laboon",
  metaDescription:
    "Book the studio, pick the songs, prepare the gear, plan the time: the checklist for your band’s first rehearsal.",

  title: "Nail your band’s first rehearsal",
  lede: "You’ve found your musicians and the date is set: now make it count. A well-prepared first rehearsal makes everyone want to come back next week. Here’s how to organise it.",

  sections: [
    {
      title: "Before: book the right studio",
      paragraphs: [
        "For a first time, two hours is enough: time to set up, play and talk, not enough to wear yourselves out. Pick a studio that’s easy for everyone to reach (see [our guide to finding a rehearsal room](/guides/salle-de-repetition)).",
        "When booking, ask what’s provided: drums (with or without cymbals?), guitar and bass amps, PA and mics for vocals. Pass it on to the band so everyone knows what to bring.",
      ],
    },
    {
      title: "Pick the songs in advance",
      paragraphs: [
        "Agree on three or four songs at least a week before. Covers everyone knows are ideal: each person can practise alone, and you focus on playing together.",
        "Share a playlist with the reference versions and, if possible, chord charts or tabs. Think about the key: check it suits the singer, and transpose if needed.",
      ],
    },
    {
      title: "The gear checklist",
      paragraphs: ["The day before, everyone checks their gear:"],
      list: [
        "Instrument in tune, strings in good shape, and a spare set.",
        "Jack cables (always one more than you need), pedals and their power supply.",
        "Sticks, and their own cymbals or snare if the drummer cares.",
        "Earplugs: in a studio, volume goes up fast.",
        "Water, and something to take notes: a phone to record is enough.",
      ],
    },
    {
      title: "During: a simple running order",
      paragraphs: [
        "Allow about twenty minutes to set up and balance volumes: that’s normal, especially the first time. Golden rule: the voice must sit above the instruments. If you can’t hear the vocals, the amps go down.",
        "Then play each song once all the way through without stopping, even with mistakes. Then go back over the tricky parts. Keep ten minutes at the end to record one or two songs on a phone and talk.",
      ],
    },
    {
      title: "After: debrief and set the next date",
      paragraphs: [
        "Listen back to the recording together or on your own: you hear much better than while playing. Say honestly what worked and what didn’t, without pointing fingers.",
        "Above all, set the next date before leaving. A band that lets three weeks pass between the first and second rehearsal often loses momentum. If you’re joining an existing band rather than starting your own, also read [our guide to finding a band](/trouver-des-musiciens/groupe).",
      ],
    },
    {
      title: "Organise your rehearsals with Laboon",
      paragraphs: [
        "With Laboon, you’ll be able to find compatible musicians near you, chat with them and set up a rehearsal or a jam.",
        "The app is on its way: sign up just below to hear about the launch, or to test the beta early.",
      ],
    },
  ],

  faq: [
    {
      question: "How long should a rehearsal last?",
      answer:
        "Two hours is the most common format. Less, and setting up takes too much of the time. More, and focus drops, especially for singers.",
    },
    {
      question: "What if a musician hasn’t learned the songs?",
      answer:
        "It happens, especially the first time. Play anyway, then simply remind everyone to come knowing the songs next time. If it keeps happening, you’ll need to talk about it.",
    },
    {
      question: "Should you play loud?",
      answer:
        "No. The lower the volume, the better you hear each other, and the faster you improve. Turn it up for gigs, not rehearsals.",
    },
  ],

  signup: {
    title: "Set up your next rehearsal with Laboon",
    text: "Leave your e-mail: we’ll let you know as soon as the app launches.",
  },
};
