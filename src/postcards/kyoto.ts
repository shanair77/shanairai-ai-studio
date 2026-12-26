/**
 * Postcards From Asia · Season 3, Stop 01 · Kyoto.
 * Beat sheet: docs/travel/kyoto-beat-sheet.md. Media: public/postcards/kyoto/.
 */

import type { Beat, Episode } from "./types";

const C = "postcards/kyoto";
const vo = (n: number) => `${C}/vo/0${n}.mp3`;
const sound = (name: string, volume: number) => ({ src: `${C}/sfx/${name}.mp3`, volume });
const plate = (name: string, motion: "push" | "pan" | "tilt"): Beat["visual"] => ({ kind: "plate", src: `${C}/plates/${name}.jpg`, motion });

export const KYOTO: Episode = {
  series: "Postcards From Asia",
  number: 1,
  country: "Kyoto",
  region: "Japan",
  map: "asia",
  flag: "japan",
  pin: [135.77, 35.0],
  route: [],
  next: { country: "Ha Long Bay", pin: [107.04, 20.91], doodle: "karst" },
  clouds: { label: "Kyoto", place: "Japan", image: `${C}/plates/kiyomizu.jpg` },
  notes: {
    title: "Traveler's notes · Kyoto",
    items: [
      ["Best time", "spring blossom or autumn leaves, both busy"],
      ["Getting there", "fly to Osaka (Kansai), then train to Kyoto"],
      ["City bus", "flat ¥230 in the central zone"],
      ["Lodging tax", "¥200 to ¥10,000 per person, per night"],
      ["Tax-free shopping", "since Nov 2026, pay tax, claim it back leaving"],
      ["In Gion", "stay off private lanes (¥10,000 penalty posted)"],
    ],
  },
  beats: [
    {
      id: "hook",
      text: "Thousands of red gates climb a single mountain, and you can walk through them for free.",
      vo: vo(0),
      voSeconds: 4.99,
      minSeconds: 7,
      visual: { kind: "scene", scene: "clouds" },
      ambient: sound("wind", 0.55),
      sfx: [{ src: `${C}/sfx/pen.mp3`, volume: 0.6, at: 0.2 }],
    },
    {
      id: "title",
      text: "This is Postcards From Asia. Stop one: Kyoto, Japan.",
      vo: vo(1),
      voSeconds: 5.15,
      minSeconds: 6.5,
      visual: { kind: "scene", scene: "title" },
      ambient: sound("birds", 0.55),
      sfx: [
        { src: `${C}/sfx/pen.mp3`, volume: 0.5, at: 0 },
        { src: `${C}/sfx/stamp.mp3`, volume: 0.7, at: 4.4 },
      ],
    },
    {
      id: "gates",
      text: "At Fushimi Inari, people and businesses have donated the gates. Allow two to three hours to hike the whole mountain.",
      vo: vo(2),
      voSeconds: 7.63,
      minSeconds: 9,
      visual: { kind: "clip", src: `${C}/clips/torii.mp4`, still: `${C}/clips/torii-last.jpg`, seconds: 5, minRate: 0.6 },
      place: "Fushimi Inari",
      note: { label: "Did you know?", text: "Look on the back of a gate: donors' names and dates are written there." },
      ambient: sound("birds", 0.75),
    },
    {
      id: "bamboo",
      text: "Across town in Arashiyama, bamboo towers over the path. Come early, before the crowds.",
      vo: vo(3),
      voSeconds: 6.77,
      minSeconds: 8.5,
      visual: plate("bamboo", "tilt"),
      place: "Arashiyama",
      note: { label: "Local tip", text: "The grove is busiest from about 10 in the morning to 4 in the afternoon." },
      ambient: sound("grass", 0.85),
    },
    {
      id: "stage",
      text: "The wooden stage at Kiyomizu-dera stands on tall pillars, about thirteen metres above the hillside. It's famous for being built without nails.",
      vo: vo(4),
      voSeconds: 9.4,
      minSeconds: 10.5,
      visual: plate("kiyomizu", "push"),
      place: "Kiyomizu-dera",
      note: { label: "Did you know?", text: "The temple has been on the UNESCO World Heritage list since 1994." },
      ambient: sound("wind", 0.6),
    },
    {
      id: "gion",
      text: "In the evening, lanterns glow along the old lanes of Gion. Some private lanes are off limits, so stick to the public streets.",
      vo: vo(5),
      voSeconds: 8.44,
      minSeconds: 9.5,
      visual: plate("lanterns", "push"),
      place: "Gion",
      note: { label: "Respect", text: "Signs post a ¥10,000 penalty for entering or photographing on private lanes." },
      ambient: sound("night", 0.85),
    },
    {
      id: "money",
      text: "City buses charge a flat two hundred and thirty yen, and hotels add a lodging tax for every person, every night.",
      vo: vo(6),
      voSeconds: 7.39,
      minSeconds: 8.5,
      visual: plate("bamboo", "push"),
      place: "Getting around",
      note: { label: "Money", text: "Lodging tax since March 2026: ¥200 to ¥10,000, by room price." },
      ambient: sound("grass", 0.6),
    },
    {
      id: "notes",
      text: "Come in spring or autumn, walk quietly, and ask before you photograph people.",
      vo: vo(7),
      voSeconds: 5.56,
      minSeconds: 10,
      visual: { kind: "scene", scene: "notes" },
      ambient: sound("birds", 0.6),
      sfx: [{ src: `${C}/sfx/notes.mp3`, volume: 0.8, at: 0.3 }],
    },
    {
      id: "next",
      text: "Next stop: Ha Long Bay, Vietnam.",
      vo: vo(8),
      voSeconds: 3.0,
      minSeconds: 6,
      visual: { kind: "scene", scene: "next" },
      ambient: sound("wind", 0.55),
      sfx: [{ src: `${C}/sfx/pen.mp3`, volume: 0.5, at: 0.3 }],
    },
  ],
};
