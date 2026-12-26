/**
 * Postcards From Asia · Season 3, Stop 03 · Angkor.
 * Beat sheet: docs/travel/angkor-beat-sheet.md. Media: public/postcards/angkor/.
 */

import type { Beat, Episode } from "./types";

const C = "postcards/angkor";
const vo = (n: number) => `${C}/vo/0${n}.mp3`;
const sound = (name: string, volume: number) => ({ src: `${C}/sfx/${name}.mp3`, volume });
/** Every clip is 5 s; it is slowed to as little as half speed to fill its beat. */
const clip = (name: string): Beat["visual"] => ({ kind: "clip", src: `${C}/clips/${name}.mp4`, still: `${C}/clips/${name}-last.jpg`, seconds: 5, minRate: 0.5 });

export const ANGKOR: Episode = {
  series: "Postcards From Asia",
  number: 3,
  country: "Angkor",
  region: "Cambodia",
  map: "asia",
  flag: "cambodia",
  pin: [103.87, 13.41],
  route: [
    [135.77, 35.0],
    [107.04, 20.91],
  ],
  next: { country: "Chiang Mai", pin: [98.99, 18.79], doodle: "lanterns" },
  clouds: { label: "Angkor", place: "Cambodia", image: `${C}/plates/reflection.jpg` },
  notes: {
    title: "Traveler's notes · Angkor",
    items: [
      ["Base", "Siem Reap"],
      ["Angkor Pass", "US$37 one day, $62 three days, $72 seven"],
      ["Buy it", "only from the official seller, Angkor Enterprise"],
      ["Dress", "shoulders and knees covered"],
      ["From Thailand", "land crossings closed as of Dec 2026, fly"],
      ["Entry", "check visa and e-Arrival rules before you fly"],
    ],
  },
  beats: [
    {
      id: "hook",
      text: "Cambodia's most famous temple was built in the twelfth century, and it still catches the sunrise in its moat.",
      vo: vo(0),
      voSeconds: 6.84,
      minSeconds: 8.5,
      visual: { kind: "scene", scene: "clouds" },
      ambient: sound("birds", 0.6),
      sfx: [{ src: `${C}/sfx/pen.mp3`, volume: 0.6, at: 0.2 }],
    },
    {
      id: "title",
      text: "This is Postcards From Asia. Stop three: Angkor, Cambodia.",
      vo: vo(1),
      voSeconds: 5.56,
      minSeconds: 7,
      visual: { kind: "scene", scene: "title" },
      ambient: sound("wind", 0.55),
      sfx: [{ src: `${C}/sfx/pen.mp3`, volume: 0.5, at: 0 }, { src: `${C}/sfx/stamp.mp3`, volume: 0.7, at: 4.6 }],
    },
    {
      id: "causeway",
      text: "Walk the long causeway to Angkor Wat, raised for King Suryavarman the second.",
      vo: vo(2),
      voSeconds: 5.15,
      minSeconds: 8,
      visual: clip("causeway"),
      place: "Angkor Wat",
      note: { label: "Did you know?", text: "It was dedicated to the Hindu god Vishnu." },
      ambient: sound("birds", 0.75),
    },
    {
      id: "bayon",
      text: "At the Bayon, giant stone faces watch from the towers of a temple built for King Jayavarman the seventh.",
      vo: vo(3),
      voSeconds: 6.92,
      minSeconds: 8.5,
      visual: clip("bayon"),
      place: "Angkor Thom",
      note: { label: "Did you know?", text: "The Bayon stands at the center of the walled city of Angkor Thom." },
      ambient: sound("wind", 0.6),
    },
    {
      id: "taprohm",
      text: "At Ta Prohm, the forest moved in. Huge tree roots wrap the doorways and walls.",
      vo: vo(4),
      voSeconds: 6.27,
      minSeconds: 8,
      visual: clip("taprohm"),
      place: "Ta Prohm",
      note: { label: "Look closer", text: "Jayavarman the seventh founded this one too, as a Buddhist temple." },
      ambient: sound("grass", 0.85),
    },
    {
      id: "money",
      text: "A one day pass costs thirty-seven US dollars. Three days is sixty-two.",
      vo: vo(5),
      voSeconds: 5.41,
      minSeconds: 7.5,
      visual: clip("reflection"),
      place: "Angkor Pass",
      note: { label: "Money", text: "Seven days is US$72. Buy from Angkor Enterprise only." },
      ambient: sound("birds", 0.6),
    },
    {
      id: "notes",
      text: "Cover your shoulders and knees, start early, and carry plenty of water.",
      vo: vo(6),
      voSeconds: 4.83,
      minSeconds: 10,
      visual: { kind: "scene", scene: "notes" },
      ambient: sound("wind", 0.55),
      sfx: [{ src: `${C}/sfx/notes.mp3`, volume: 0.8, at: 0.3 }],
    },
    {
      id: "next",
      text: "Next stop: Chiang Mai, Thailand.",
      vo: vo(7),
      voSeconds: 3.0,
      minSeconds: 6,
      visual: { kind: "scene", scene: "next" },
      ambient: sound("night", 0.55),
      sfx: [{ src: `${C}/sfx/pen.mp3`, volume: 0.5, at: 0.3 }],
    },
  ],
};
