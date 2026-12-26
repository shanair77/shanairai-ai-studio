/**
 * Postcards From Asia · Season 3, Stop 05 · Bali.
 * Beat sheet: docs/travel/bali-beat-sheet.md. Media: public/postcards/bali/.
 */

import type { Beat, Episode } from "./types";

const C = "postcards/bali";
const vo = (n: number) => `${C}/vo/0${n}.mp3`;
const sound = (name: string, volume: number) => ({ src: `${C}/sfx/${name}.mp3`, volume });
/** Every clip is 5 s; it is slowed to as little as half speed to fill its beat. */
const clip = (name: string): Beat["visual"] => ({ kind: "clip", src: `${C}/clips/${name}.mp4`, still: `${C}/clips/${name}-last.jpg`, seconds: 5, minRate: 0.5 });

export const BALI: Episode = {
  series: "Postcards From Asia",
  number: 5,
  country: "Bali",
  region: "Indonesia",
  map: "asia",
  flag: "indonesia",
  pin: [115.19, -8.41],
  route: [
    [135.77, 35.0],
    [107.04, 20.91],
    [103.87, 13.41],
    [98.99, 18.79],
  ],
  next: { country: "Kathmandu", pin: [85.32, 27.72], doodle: "mountain" },
  clouds: { label: "Bali", place: "Indonesia", image: `${C}/plates/tanahlot.jpg` },
  notes: {
    title: "Traveler's notes · Bali",
    items: [
      ["Tourist levy", "IDR 150,000, pay on Love Bali"],
      ["Arrival card", "All Indonesia, free"],
      ["Temples", "sarong and sash, shoulders covered"],
      ["Offerings", "step around them"],
      ["Nyepi", "March 8, 2027: stay in, airport expected to close"],
      ["Entry", "check visa rules before you fly"],
    ],
  },
  beats: [
    {
      id: "hook",
      text: "On Bali, temples stand beside lakes and the sea, and rice climbs the hills in bright green steps.",
      vo: vo(0),
      voSeconds: 6.92,
      minSeconds: 8.5,
      visual: { kind: "scene", scene: "clouds" },
      ambient: sound("birds", 0.6),
      sfx: [{ src: `${C}/sfx/pen.mp3`, volume: 0.6, at: 0.2 }],
    },
    {
      id: "title",
      text: "This is Postcards From Asia. Stop five: Bali, Indonesia.",
      vo: vo(1),
      voSeconds: 5.41,
      minSeconds: 7,
      visual: { kind: "scene", scene: "title" },
      ambient: sound("wind", 0.55),
      sfx: [{ src: `${C}/sfx/pen.mp3`, volume: 0.5, at: 0 }, { src: `${C}/sfx/stamp.mp3`, volume: 0.7, at: 4.6 }],
    },
    {
      id: "terraces",
      text: "Farmers share the water through subak, a cooperative system recognized by UNESCO.",
      vo: vo(2),
      voSeconds: 5.49,
      minSeconds: 8,
      visual: clip("terraces"),
      place: "Rice terraces",
      note: { label: "Did you know?", text: "See subak at work in Jatiluwih. UNESCO listed it in 2012." },
      ambient: sound("grass", 0.85),
    },
    {
      id: "watertemple",
      text: "On Lake Beratan, the Ulun Danu temple honors the goddess of the water.",
      vo: vo(3),
      voSeconds: 4.75,
      minSeconds: 8,
      visual: clip("watertemple"),
      place: "Ulun Danu Beratan",
      note: { label: "Look closer", text: "The goddess is called Dewi Danu." },
      ambient: sound("birds", 0.6),
    },
    {
      id: "offering",
      text: "Watch your step. Little offerings of flowers and palm leaf rest on paths and doorsteps.",
      vo: vo(4),
      voSeconds: 6.03,
      minSeconds: 8.5,
      visual: clip("offering"),
      place: "A doorstep",
      note: { label: "Be kind", text: "These are canang sari. Step around them." },
      ambient: sound("wind", 0.45),
    },
    {
      id: "tanahlot",
      text: "End the day at Tanah Lot, a temple on a rock beside the sea, as the sun goes down.",
      vo: vo(5),
      voSeconds: 5.72,
      minSeconds: 8.5,
      visual: clip("tanahlot"),
      place: "Tanah Lot",
      note: { label: "Tip", text: "Come early for a spot with a view." },
      ambient: sound("wind", 0.7),
    },
    {
      id: "notes",
      text: "At temples, wear a sarong and sash, and pay the visitor levy on the official Love Bali site.",
      vo: vo(6),
      voSeconds: 6.35,
      minSeconds: 10,
      visual: { kind: "scene", scene: "notes" },
      ambient: sound("night", 0.55),
      sfx: [{ src: `${C}/sfx/notes.mp3`, volume: 0.8, at: 0.3 }],
    },
    {
      id: "next",
      text: "Next stop: Kathmandu, Nepal.",
      vo: vo(7),
      voSeconds: 2.85,
      minSeconds: 6,
      visual: { kind: "scene", scene: "next" },
      ambient: sound("wind", 0.55),
      sfx: [{ src: `${C}/sfx/pen.mp3`, volume: 0.5, at: 0.3 }],
    },
  ],
};
