// "Find a rehearsal room for your band" guide (/en/guides/salle-de-repetition). Same structure as the French page.
// ✏️ Safe to edit: change the text between quotes only; keep the structure.

import type { GuidePageContent } from "../../fr/guide-page";

export const REHEARSAL_ROOM: GuidePageContent = {
  linkLabel: "Find a rehearsal room",
  summary:
    "Hourly studio, shared room, community centre: where to rehearse, what it costs and what to check before booking.",
  metaTitle: "Find a rehearsal room: options, prices and tips — Laboon",
  metaDescription:
    "Hourly studio, shared room, community centre: where to rehearse with your band, what it costs and what to check before you book.",

  title: "Find a rehearsal room for your band",
  lede: "Drums and two amps in a flat: the neighbours won’t last long. To play loud and often, you need a real rehearsal room. Here are the options, the prices to expect and the questions to ask before you book.",

  sections: [
    {
      title: "Three ways to rehearse",
      paragraphs: [
        "Depending on your budget and how often your band plays, you can choose:",
      ],
      list: [
        "The hourly rehearsal studio: you book a slot and the room is equipped (drums, amps, PA). The easiest way to start.",
        "The shared room, rented by the month: several bands rent a room together and share the slots. You can leave your gear there.",
        "Public venues: youth and community centres, cultural centres, live music venues, music schools. They often have rehearsal studios at reduced rates, sometimes with a yearly membership.",
      ],
    },
    {
      title: "How much does it cost?",
      paragraphs: [
        "Prices vary a lot depending on the city and the equipment: these ranges are only a guide. An equipped studio often costs between €10 and €30 an hour for the whole band, more in big cities. Weekday daytime slots are often cheaper than evenings and weekends, and many studios offer bundles.",
        "A monthly room usually rents for €150 to €500 depending on its size, split between the bands that share it. Public venues are often the cheapest. Good news: split four ways, a two-hour rehearsal only costs a few euros each.",
      ],
    },
    {
      title: "Where to look",
      paragraphs: [
        "Start by searching “rehearsal studio” and the name of your town on an online map, and read the reviews: they quickly tell you about the state of the gear and the soundproofing.",
        "Also check the websites of your town hall, community centres and local music venues: many have studios open to amateur bands. Finally, ask around: music shops, schools, other musicians. Shared rooms are mostly passed on by word of mouth.",
        "We have already picked out studios in [Paris](/trouver-des-musiciens/ville/paris), [Lyon](/trouver-des-musiciens/ville/lyon), [Marseille](/trouver-des-musiciens/ville/marseille), [Toulouse](/trouver-des-musiciens/ville/toulouse), [Nantes](/trouver-des-musiciens/ville/nantes), [Bordeaux](/trouver-des-musiciens/ville/bordeaux), [Lille](/trouver-des-musiciens/ville/lille), [Strasbourg](/trouver-des-musiciens/ville/strasbourg), [Montpellier](/trouver-des-musiciens/ville/montpellier) and [Rennes](/trouver-des-musiciens/ville/rennes).",
      ],
    },
    {
      title: "Questions to ask before booking",
      paragraphs: ["Before booking a room, check:"],
      list: [
        "What’s provided: drums (with cymbals?), guitar and bass amps, PA, mics and stands.",
        "The size of the room compared to the number of musicians.",
        "Soundproofing and ventilation: two hours in a room with no air is a long time.",
        "Access: public transport, parking, and how easy it is to unload your gear.",
        "The cancellation policy: how long before can you cancel without paying?",
        "For a shared room: where to store your gear, and who is insured in case of theft?",
      ],
    },
    {
      title: "Which option for your band?",
      paragraphs: [
        "If your band is just starting or doesn’t rehearse every week, go for an hourly studio: you only pay for what you use. If you rehearse at least once a week, book a regular slot or look for a shared room: it’s cheaper and you no longer carry your amp every time.",
        "Once you’ve found the room, read [our guide to a great first rehearsal](/guides/premiere-repetition) to make the most of it.",
      ],
    },
    {
      title: "Find your band with Laboon",
      paragraphs: [
        "A room is good. Musicians to fill it are better. With Laboon, you’ll be able to [find musicians](/trouver-des-musiciens) who match you near you, chat with them and set up a rehearsal.",
        "The app is on its way: sign up just below to hear when it launches, or to try the beta first.",
      ],
    },
  ],

  faq: [
    {
      question: "Can you rehearse at home?",
      answer:
        "Acoustic, yes, at a reasonable volume and during the day. With drums and amps, it’s rarely possible without bothering the neighbours. An electronic drum kit and headphone amps can help for practising alone.",
    },
    {
      question: "How do you share the cost of the room?",
      answer:
        "The simplest way: split it equally, one person books and pays, the others pay them back straight away. For a monthly room, a shared kitty topped up every month avoids forgetting.",
    },
    {
      question: "How far ahead should you book?",
      answer:
        "Evenings and weekends go fast: book one to two weeks ahead. If you rehearse every week, ask the studio for a regular slot.",
    },
  ],

  signup: {
    title: "Find the musicians to fill your room",
    text: "Leave your e-mail: we’ll let you know as soon as the app launches.",
  },
};
