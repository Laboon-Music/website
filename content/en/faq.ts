// Texts of the FAQ in English, shown on the home page and in the mobile app
// (/faq/embed WebView). Same structure as content/fr/faq.ts.
// ✏️ Safe to edit: change the text between quotes only; keep the structure.
// A link is written [label](address): an internal path (/contact), an https://
// address or a mailto: address. See docs/content.md.

import type { FAQ_CONTENT as FrFaq } from "../fr/faq";
import { CONTACT_EMAIL, SOCIALS } from "@/lib/site";

export const FAQ_CONTENT: typeof FrFaq = {
  title: "Frequently asked questions about Laboon",
  subtitle:
    "Everything you need to know about the app to find musicians and form a band.",
  groups: [
    {
      title: "Understanding Laboon",
      items: [
        {
          question: "What is Laboon?",
          answer:
            "A mobile app that connects musicians to form bands, find a drummer, a singer, a guitarist… and play together close to home.",
        },
        {
          question: "Who is the app for?",
          answer:
            "Musicians of all levels (beginners, amateurs, experienced) looking for a band or for musicians to complete theirs.",
        },
        {
          question: "How does it work?",
          answer:
            "You create your profile (instruments, styles, level, availability), discover the musicians and bands around you, then get in touch with them.",
        },
        {
          question: "Why Laboon rather than Facebook, WhatsApp groups or classified ads?",
          answer:
            "Laboon is built only for musicians: filters by instrument, style, level and distance, without the noise of general social networks.",
        },
      ],
    },
    {
      title: "Launch and availability",
      items: [
        {
          question: "When is the app coming out?",
          answer: "[Join the waiting list](/#rejoindre) to be the first to know.",
        },
        {
          question: "What is the waiting list for? What do I get out of it?",
          answer:
            "You will be told as soon as the app opens and you will be able to create your profile among the first.",
        },
      ],
    },
    {
      title: "Data, security and trust",
      items: [
        {
          question: "What do you do with my data?",
          answer:
            "It is processed in accordance with the GDPR. Your consent is explicitly requested when you sign up and you can withdraw it or delete your account at any time. Details in the [Privacy policy](/confidentialite).",
        },
        {
          question: "How do you prevent inappropriate behaviour and fake profiles?",
          answer:
            "A [Code of conduct](/charte) governs exchanges, and every user can report a profile, an ad or a message: the team reviews every report.",
        },
      ],
    },
    {
      title: "Help and support",
      items: [
        {
          question: "I don't get notifications, what should I do?",
          answer:
            "First check that Laboon's notifications are allowed in your phone's settings, then in the app: Profile > Settings > “Notification preferences”, where you choose push notifications and each category. Battery saver or Do Not Disturb can also delay them. Everything stays visible in the app's notification centre.",
        },
        {
          question: "I forgot my password, how do I get it back?",
          answer:
            "On the sign-in screen, tap “Forgot password?” and enter your e-mail address: you get a link to choose a new one. Check your spam folder too. If you signed up with Google or Apple, just sign in again with the same button.",
        },
        {
          question: "How do I delete my account?",
          answer:
            "In the app: Profile > Settings > “Delete my account”. Deletion is final: your profile, ads, favourites and saved searches are erased, and the bands you own pass to another member. What is deleted and what is kept is detailed in the [Privacy policy](/confidentialite).",
        },
        {
          question: "How do I report or block someone?",
          answer:
            "From an ad, a band or a conversation, open the menu and choose “Report” or “Block”. The team reviews every report. A blocked person no longer sees your ads and can no longer write to you, and you no longer see theirs. You find and unblock them in Profile > Settings > “Blocked people”.",
        },
        {
          question: "What are the level and age of an ad for?",
          answer:
            "When you post an ad, you set the levels accepted and, if you like, an age range. They help the right musicians find you through the Explore filters (level, age range). They are guidelines: nothing stops someone of another level or age from contacting you.",
        },
        {
          question: "Is Laboon free? Is there a subscription?",
          answer:
            "Yes, Laboon is free and there is no paid subscription for now. Laboon shows no adverts. If a paid plan ever comes, it will stay optional and the essentials will stay free.",
        },
        {
          question: "Why did an ad disappear?",
          answer:
            "An ad stays visible for 30 days, then it expires: you are told a few days before and can republish it from the notification. It can also disappear if its author deleted it or deleted their account, if one of you blocked the other, or if it was removed after a report because it broke the [Code of conduct](/charte).",
        },
        {
          question: "Can I use Laboon without an internet connection?",
          answer:
            "No, Laboon needs a connection to load ads, profiles and messages and to send anything. Without a network, the app tells you: reconnect (Wi-Fi or mobile data) and try again.",
        },
        {
          question: "How do I change the app's language?",
          answer:
            "Laboon is in French and English and follows your phone's language: change the phone's language to change the app's. On iPhone, you can also pick a language for Laboon alone, in Settings > Laboon > Language.",
        },
        {
          question: "How do I contact the team or report a bug?",
          answer:
            "In the app: Profile > Settings, Help section > “Report a problem”. Pick a category (bug, suggestion, question, other) and write your message. If you leave the technical information box ticked, it reaches us with what we need to understand the problem (app version, phone, language), without your e-mail or the content of your conversations: you have nothing else to explain. You can also use the [contact form](/contact).",
        },
      ],
    },
    {
      title: "Contact",
      items: [
        {
          question: "How can I contact you or follow you?",
          answer: `On ${SOCIALS.map((s) => `[${s.name}](${s.href})`).join(" or ")}, by e-mail at [${CONTACT_EMAIL}](mailto:${CONTACT_EMAIL}) or through the [contact form](/contact).`,
        },
      ],
    },
  ],
};
