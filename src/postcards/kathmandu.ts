/**
 * Postcards From Asia · Season 3, Stop 06 · Kathmandu.
 * Beat sheet: docs/travel/kathmandu-beat-sheet.md. Media: public/postcards/kathmandu/.
 */

import type { Beat, Episode } from "./types";

const C = "postcards/kathmandu";
const vo = (n: number) => `${C}/vo/0${n}.mp3`;
const sound = (name: string, volume: number) => ({ src: `${C}/sfx/${name}.mp3`, volume });
/** Every clip is 5 s; it is slowed to as little as half speed to fill its beat. */
const clip = (name: string): Beat["visual"] => ({ kind: "clip", src: `${C}/clips/${name}.mp4`, still: `${C}/clips/${name}-last.jpg`, seconds: 5, minRate: 0.5 });

export const KATHMANDU: Episode = {
  series: "Postcards From Asia",
  number: 6,
  country: "Kathmandu",
  region: "Nepal",
  map: "asia",
  flag: "nepal",
  pin: [85.32, 27.72],
  route: [
    [135.77, 35.0],
    [107.04, 20.91],
    [103.87, 13.41],
    [98.99, 18.79],
    [115.19, -8.41],
  ],
  next: { country: "Agra", pin: [78.04, 27.18], doodle: "taj" },
  clouds: { label: "Himalaya", place: "Nepal", image: `${C}/plates/alpenglow.jpg` },
  notes: {
    title: "Traveler's notes · Nepal",
    items: [
      ["Visa", "US$30 for 15 days, US$50 for 30"],
      ["Boudha", "NPR 400 for foreign visitors"],
      ["Altitude", "climb slowly, descend if it worsens"],
      ["Mountain flights", "weather delays, add spare days"],
      ["Trekking", "guide and permit rules vary by area"],
      ["Busy seasons", "March to May, October and November"],
    ],
  },
  beats: [
    {
      id: "hook",
      text: "Nepal is home to eight of the fourteen mountains that rise above eight thousand meters.",
      vo: vo(0),
      voSeconds: 5.33,
      minSeconds: 8,
      visual: { kind: "scene", scene: "clouds" },
      ambient: sound("wind", 0.6),
      sfx: [{ src: `${C}/sfx/pen.mp3`, volume: 0.6, at: 0.2 }],
    },
    {
      id: "title",
      text: "This is Postcards From Asia. Stop six: Kathmandu and the Himalaya.",
      vo: vo(1),
      voSeconds: 5.72,
      minSeconds: 7,
      visual: { kind: "scene", scene: "title" },
      ambient: sound("wind", 0.55),
      sfx: [{ src: `${C}/sfx/pen.mp3`, volume: 0.5, at: 0 }, { src: `${C}/sfx/stamp.mp3`, volume: 0.7, at: 4.6 }],
    },
    {
      id: "plane",
      text: "Small planes thread between the peaks, but mountain weather can ground them, so leave a spare day.",
      vo: vo(2),
      voSeconds: 6.11,
      minSeconds: 8,
      visual: clip("plane"),
      place: "The Himalaya",
      note: { label: "Tip", text: "Flights to Lukla, gateway to Everest, are often delayed." },
      ambient: sound("wind", 0.7),
    },
    {
      id: "stupa",
      text: "In Kathmandu, painted eyes gaze out from the great stupa of Boudha. Walk around it clockwise.",
      vo: vo(3),
      voSeconds: 6.92,
      minSeconds: 8.5,
      visual: clip("stupa"),
      place: "Boudhanath",
      note: { label: "Money", text: "Entry is NPR 400 for foreign visitors." },
      ambient: sound("birds", 0.7),
    },
    {
      id: "bridge",
      text: "Out on the trails, long suspension bridges, strung with prayer flags, carry you across deep valleys.",
      vo: vo(4),
      voSeconds: 6.92,
      minSeconds: 8.5,
      visual: clip("bridge"),
      place: "Himalayan trail",
      note: { label: "Before you trek", text: "Check current guide and permit rules for your route." },
      ambient: sound("grass", 0.7),
    },
    {
      id: "alpenglow",
      text: "Climb slowly. Your body needs time to adjust, and if you feel unwell, don't go higher.",
      vo: vo(5),
      voSeconds: 6.27,
      minSeconds: 8.5,
      visual: clip("alpenglow"),
      place: "High country",
      note: { label: "Stay safe", text: "Above 3,000 m, add rest days as you gain height." },
      ambient: sound("night", 0.5),
    },
    {
      id: "notes",
      text: "Bring US dollars for your visa, and check the trekking rules before you go.",
      vo: vo(6),
      voSeconds: 4.99,
      minSeconds: 10,
      visual: { kind: "scene", scene: "notes" },
      ambient: sound("wind", 0.55),
      sfx: [{ src: `${C}/sfx/notes.mp3`, volume: 0.8, at: 0.3 }],
    },
    {
      id: "next",
      text: "Next stop, our finale: Agra, India.",
      vo: vo(7),
      voSeconds: 3.55,
      minSeconds: 6,
      visual: { kind: "scene", scene: "next" },
      ambient: sound("birds", 0.55),
      sfx: [{ src: `${C}/sfx/pen.mp3`, volume: 0.5, at: 0.3 }],
    },
  ],
};
