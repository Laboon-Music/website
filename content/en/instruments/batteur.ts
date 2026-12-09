// "Find a drummer" page (/en/trouver-des-musiciens/batteur). Same structure as
// content/fr/instruments/batteur.ts.
// ✏️ Safe to edit: change the text between quotes only; keep the structure.

import type { InstrumentPageContent } from "../../fr/instruments";

export const DRUMMER: InstrumentPageContent = {
  linkLabel: "Find a drummer",
  summary: "The rare bird every band needs: where to look and how to win them over.",
  metaTitle: "Find a drummer near you — Laboon",
  metaDescription:
    "Where to find a drummer for your band, how to write your ad and what to ask before the first rehearsal: the guide to finding yours.",

  title: "Find a drummer near you",
  lede: "The drummer is often the missing piece that gets a band going for real. Where to look, what to ask, how to nail the first rehearsal: the guide to finding yours.",

  sections: [
    {
      title: "Why is it so hard to find a drummer?",
      paragraphs: [
        "Ask around: in almost every band, the drummer took the longest to find. There are fewer drummers than guitarists, and the good ones are often already playing in one or two projects.",
        "Drums also raise practical questions other instruments don’t: they’re bulky, they’re loud and they don’t fit on a bus. So drummers pick their projects carefully. The good news: if your project is clear, you’re already one step ahead.",
      ],
    },
    {
      title: "Where to look for a drummer",
      paragraphs: ["Try several places at once: each one reaches different drummers."],
      list: [
        "Music schools and conservatoires: drum students often look for a band to play outside lessons.",
        "Rehearsal studios: leave an ad and talk to the manager, who knows every drummer around.",
        "Jam sessions and open mics: you hear the drummer play for real before you even talk.",
        "Music shops: in the drum section, the staff know their customers.",
        "Your friends and contacts: a drummer always knows another drummer, even if they’re not free themselves.",
        "Apps for musicians: that’s why we’re building Laboon, to find drummers near you who match your style and level.",
      ],
    },
    {
      title: "Write an ad that makes people want to join",
      paragraphs: [
        "“Looking for a motivated drummer” says nothing. A drummer wants to know what they’re getting into. Spell out:",
      ],
      list: [
        "The style, with two or three reference bands.",
        "The project: covers for fun, original songs, gigs, recording?",
        "How often: one rehearsal a week, two a month?",
        "Where you rehearse, and whether there’s a drum kit there.",
        "The level you expect, honestly.",
        "A link to your songs, even a demo recorded on a phone.",
      ],
    },
    {
      title: "Questions to ask before the first rehearsal",
      paragraphs: [
        "A first chat by message or phone saves a lot of wasted rehearsals. A few simple questions:",
      ],
      list: [
        "“Do you have your own kit?” Most studios provide one: drummers then bring their cymbals, snare and pedal.",
        "“Can you get to our rehearsal space, and how often?”",
        "“What are you listening to and playing at the moment?”",
        "“Have you played in a band before, or on stage?”",
        "“Are you in other projects?” A drummer in three bands will have less time for yours.",
      ],
    },
    {
      title: "Nail the first rehearsal",
      paragraphs: [
        "Send the songs in advance, with their structure (verse, chorus, bridge) and the tempo if you have it. Plan two or three simple songs rather than a full set, and leave time to jam: that’s often when you feel whether it clicks.",
        "After the rehearsal, be honest with each other about whether it works. The right drummer isn’t always the most technical one: it’s the one who listens, keeps time and wants the same project as you.",
      ],
    },
    {
      title: "Find a drummer with Laboon",
      paragraphs: [
        "Laboon connects musicians by instrument, style, level and distance. Looking for a drummer for your rock project near you? The app shows you the profiles that match, without spending weeks on classified ads.",
        "The app is on its way: sign up just below to hear about the launch, or to test the beta early. Got a question? Have a look at [the FAQ](/#faq).",
      ],
    },
  ],

  faq: [
    {
      question: "How long does it take to find a drummer?",
      answer:
        "It depends a lot on your city and your style. What really speeds things up: looking in several places at once (studios, schools, jams, apps) and writing a precise ad.",
    },
    {
      question: "Do you have to pay a drummer?",
      answer:
        "In an amateur band, everyone plays for free and shares the costs (studio, travel). For a one-off gig or recording, bands sometimes hire a paid drummer: talk about it from the start.",
    },
    {
      question: "We don’t have a space with a drum kit. Is that a problem?",
      answer:
        "No: most rehearsal studios you rent by the hour provide a kit. The drummer brings their cymbals, snare and pedal. Just check before booking.",
    },
    {
      question: "Is an electronic kit a good idea for rehearsing?",
      answer:
        "For practising at home without bothering the neighbours, yes. For band rehearsals, most drummers prefer an acoustic kit, but an electronic one can do the job in a small room.",
    },
  ],

  signup: {
    title: "Find your drummer on Laboon",
    text: "Leave your e-mail: we’ll let you know as soon as the app launches.",
  },
};
