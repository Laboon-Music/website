// "How to write a musician ad that works" guide (/en/guides/annonce-musicien). Same structure as the French page.
// ✏️ Safe to edit: change the text between quotes only; keep the structure.

import type { GuidePageContent } from "../../fr/guide-page";

export const MUSICIAN_AD: GuidePageContent = {
  linkLabel: "Write a musician ad",
  summary:
    "What to say, what to avoid, and a template to copy so you finally get answers.",
  metaTitle: "How to write a musician ad that works — Laboon",
  metaDescription:
    "Style, references, level, availability: how to write a musician wanted ad that makes people reply, with a template ready to adapt.",

  title: "How to write a musician ad that works",
  lede: "“Band seeks motivated drummer”: there are thousands of ads like that, and they often get no reply. Here’s how to write a precise ad that attracts the right musicians.",

  sections: [
    {
      title: "Why so many ads get no reply",
      paragraphs: [
        "A vague ad forces musicians to ask ten questions before knowing whether it’s for them. Most just move on.",
        "A precise ad, on the other hand, does the filtering for you: those who reply already know the style, level and pace suit them.",
      ],
    },
    {
      title: "What your ad must say",
      paragraphs: ["The essential information, in the order people look for it:"],
      list: [
        "Who you are: an existing band, a duo, or a solo musician starting a project.",
        "What you’re looking for: the instrument, and the role if needed (rhythm guitar, backing vocals…).",
        "The style, with two or three reference bands: “rock” means nothing, “somewhere between Arctic Monkeys and The Strokes” does.",
        "Covers or originals, and the expected level, honestly.",
        "Pace and place: one rehearsal a week, which day, which area or city.",
        "Your ambition: for fun, gigs, a recording.",
      ],
    },
    {
      title: "Add something to listen to",
      paragraphs: [
        "A link to a demo, a rehearsal video or even a phone recording changes everything. Musicians hear in thirty seconds whether your sound speaks to them, and you get replies from people who actually listened.",
      ],
    },
    {
      title: "A template to adapt",
      paragraphs: [
        "“Indie rock band (guitar, bass, vocals) looking for a drummer in Nantes. Influences: Arctic Monkeys, The Strokes, Last Train. Original songs, first gig planned for spring. One rehearsal a week, Tuesday evenings, in a studio downtown. Intermediate level, reliability matters most. Listen to our demos here, and drop us a line!”",
        "In a few lines, it’s all there: who, what, where, when, what sound, what ambition.",
      ],
    },
    {
      title: "Mistakes to avoid",
      list: [
        "Listing ten different styles: it mostly shows you don’t know what you want yet.",
        "Demanding a professional level for an amateur project.",
        "Writing a novel: six to eight lines is enough, the rest gets said at the first meeting.",
        "Forgetting the city: it’s often the first criterion.",
      ],
      paragraphs: ["A few classic traps:"],
    },
    {
      title: "And without an ad, with Laboon",
      paragraphs: [
        "On Laboon, your musician profile holds the essentials: your instruments, your styles, your level and what you’re looking for. The app then suggests compatible musicians and bands near you, without waiting for them to stumble on your ad.",
        "The app is on its way: sign up just below to hear about the launch, or to test the beta early.",
      ],
    },
  ],

  faq: [
    {
      question: "Should you state your age in an ad?",
      answer:
        "It’s not required, but a rough age range can help some bands find musicians they’ll feel at ease with. Stay open: music often brings different generations together.",
    },
    {
      question: "Where should you post your musician ad?",
      answer:
        "In rehearsal studios, music schools, instrument shops and your city’s musician groups on social networks. Our instrument guides detail the best places, for example [our guide to finding a drummer](/trouver-des-musiciens/batteur).",
    },
    {
      question: "How long does it take to get replies?",
      answer:
        "It depends a lot on the instrument: guitarists reply fast, a drummer or bass player can take several weeks. Repost regularly and widen the area if needed.",
    },
  ],

  signup: {
    title: "Find your musicians on Laboon",
    text: "Leave your e-mail: we’ll let you know as soon as the app launches.",
  },
};
