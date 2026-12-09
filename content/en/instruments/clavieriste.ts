// "Find a keyboard player" page (/en/trouver-des-musiciens/clavieriste). Same structure as the French page.
// ✏️ Safe to edit: change the text between quotes only; keep the structure.

import type { InstrumentPageContent } from "../../fr/instruments";

export const KEYBOARDIST: InstrumentPageContent = {
  linkLabel: "Find a keyboard player",
  summary: "Piano, organ, synths: the colours that take your band to the next level.",
  metaTitle: "Find a keyboard player or pianist near you — Laboon",
  metaDescription:
    "Where to find a keyboard player or pianist for your band, how to talk gear and sounds, and how to get a classical pianist playing with a band.",

  title: "Find a keyboard player or pianist",
  lede: "Piano, organ, synth pads: keys add colours guitars can’t. Here’s how to find the keyboard player or pianist who’ll make your band take off.",

  sections: [
    {
      title: "One instrument, a thousand sounds",
      paragraphs: [
        "A keyboard player can play piano on a ballad, organ in soul, brass or strings, or synths in electro-pop. Before you look, list the sounds you need: it’ll help you find the right profile.",
        "Many pianists come from classical training: they read music very well, but have sometimes never played in a band or improvised over chords. Others learned by ear. Both can be brilliant, as long as you know which one you’re getting.",
      ],
    },
    {
      title: "Where to look for a keyboard player",
      paragraphs: ["Band keyboard players are fairly rare: look among pianists too."],
      list: [
        "Conservatoires and music schools: pianists there often want to play something other than classical.",
        "Jazz and soul jams: piano and organ rule there.",
        "Home studios and beatmakers: many play keys and love playing live.",
        "Choirs and amateur musicals: their accompanists know how to follow singers.",
        "Apps for musicians: with Laboon, you’ll be able to look for a keyboard player near you by style and level.",
      ],
    },
    {
      title: "The gear question",
      paragraphs: [
        "That’s the big difference with other musicians: rehearsal studios rarely provide a keyboard. Your keyboard player will bring their own, and an 88-key digital piano easily weighs more than 15 kilos.",
        "Ask whether they have a car, or a lighter keyboard for rehearsals. Also check that the studio has a free mixing desk input to plug it in.",
      ],
    },
    {
      title: "Questions to ask",
      list: [
        "“Do you mostly play piano, organ, synths?”",
        "“Do you read sheet music, chord charts, or play by ear?”",
        "“Have you played in a band before, with drums?” Volume and tempo change everything for a pianist used to playing solo.",
        "“Can you carry your keyboard to the rehearsal space?”",
      ],
      paragraphs: ["To find out whether it could work:"],
    },
    {
      title: "Find a keyboard player with Laboon",
      paragraphs: [
        "Laboon connects musicians by instrument, style, level and distance. Looking for a jazz pianist or a synth player near you? The app shows you the profiles that match.",
        "The app is on its way: sign up just below to hear about the launch, or to test the beta early.",
      ],
    },
  ],

  faq: [
    {
      question: "Can a classical pianist play in a pop or rock band?",
      answer:
        "Yes, if they want to. At first, give them written chord charts and recordings of the songs: they’ll quickly find their feet and often bring harmony ideas nobody had.",
    },
    {
      question: "Keyboard or synth, what’s the difference?",
      answer:
        "A digital piano mostly imitates the piano. A synth creates all kinds of sounds. Many keyboard players use a “stage” keyboard that does both, or combine two instruments.",
    },
    {
      question: "Won’t the keys just double the guitar?",
      answer:
        "They will if both play the same chords in the same register. Split the roles: for instance guitar in the mids, keys lower or higher, or take turns.",
    },
  ],

  signup: {
    title: "Find your keyboard player on Laboon",
    text: "Leave your e-mail: we’ll let you know as soon as the app launches.",
  },
};
