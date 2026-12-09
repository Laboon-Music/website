// "Find a violinist" page (/en/trouver-des-musiciens/violoniste). Same structure as the French page.
// ✏️ Safe to edit: change the text between quotes only; keep the structure.

import type { InstrumentPageContent } from "../../fr/instruments";

export const VIOLINIST: InstrumentPageContent = {
  linkLabel: "Find a violinist",
  summary: "Folk, trad, rock or pop: the touch that makes your band unforgettable.",
  metaTitle: "Find a violinist or fiddler near you — Laboon",
  metaDescription:
    "Where to find a violinist or fiddler for your folk, trad, rock or pop band, how to amplify them and blend classical violin with modern music.",

  title: "Find a violinist near you",
  lede: "A violin in a band never goes unnoticed. Folk, Irish music, gypsy jazz, rock or pop: here’s where to find the violinist who’ll make your sound unforgettable.",

  sections: [
    {
      title: "Classical or contemporary?",
      paragraphs: [
        "Most violinists learned at a conservatoire, from sheet music. Their technique is excellent, but playing over chords or improvising may be new to them.",
        "Others come from traditional music (Irish, folk, gypsy, dance music): they often play by ear and love to improvise. Depending on your project, one profile or the other will feel more at home.",
      ],
    },
    {
      title: "Where to look for a violinist",
      list: [
        "Irish sessions and folk dances: in many cities, trad fiddlers play there every week.",
        "Conservatoires and amateur orchestras: classical musicians who want something different.",
        "Gypsy jazz jams.",
        "Contemporary music schools, which sometimes run string workshops.",
        "Apps for musicians: with Laboon, you’ll be able to look for a violinist near you by style and level.",
      ],
      paragraphs: [
        "Violinists don’t always look in the same places, depending on their background:",
      ],
    },
    {
      title: "Amplification, the key point",
      paragraphs: [
        "An acoustic violin is no match for drums and amps. To play in a band, it needs a mic (clip-on, or a pickup fixed to the instrument) plugged into the PA or a small amp.",
        "Ask your violinist whether they already have one. If not, plan that budget together: it’s essential for them to hear themselves and be heard.",
      ],
    },
    {
      title: "Questions to ask",
      paragraphs: ["To find out whether it could work:"],
      list: [
        "“Did you learn classical, trad, or both?”",
        "“Do you play by ear, over chords, or from sheet music?”",
        "“Does your violin have a mic or a pickup?”",
        "“Have you played with drums before?”",
      ],
    },
    {
      title: "Find a violinist with Laboon",
      paragraphs: [
        "Laboon connects musicians by instrument, style, level and distance. Looking for a folk fiddler or a violinist for your rock band near you? The app shows you the profiles that match.",
        "The app is on its way: sign up just below to hear about the launch, or to test the beta early.",
      ],
    },
  ],

  faq: [
    {
      question: "Can a classical violinist play rock?",
      answer:
        "Yes, and the result is often surprising. Give them written parts or recordings at first, then leave them room to bring their own ideas.",
    },
    {
      question: "Acoustic or electric violin?",
      answer:
        "An acoustic violin with a good pickup is enough for most bands. An electric violin, with no body, avoids feedback at high volume and works well with effects, like a guitar.",
    },
    {
      question: "What about viola or cello?",
      answer:
        "They’re lovely options: the viola is a little lower than the violin, the cello much lower. You’ll find them in the same conservatoires and amateur orchestras.",
    },
  ],

  signup: {
    title: "Find your violinist on Laboon",
    text: "Leave your e-mail: we’ll let you know as soon as the app launches.",
  },
};
