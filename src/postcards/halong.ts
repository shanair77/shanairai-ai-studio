/**
 * Postcards From Asia · Season 3, Stop 02 · Ha Long Bay.
 * Beat sheet: docs/travel/halong-beat-sheet.md. Media: public/postcards/halong/.
 */

import type { Beat, Episode } from "./types";

const C = "postcards/halong";
const vo = (n: number) => `${C}/vo/0${n}.mp3`;
const sound = (name: string, volume: number) => ({ src: `${C}/sfx/${name}.mp3`, volume });
/** Every clip is 5 s; it is slowed to as little as half speed to fill its beat. */
const clip = (name: string): Beat["visual"] => ({ kind: "clip", src: `${C}/clips/${name}.mp4`, still: `${C}/clips/${name}-last.jpg`, seconds: 5, minRate: 0.5 });

export const HALONG: Episode = {
  series: "Postcards From Asia",
  number: 2,
  country: "Ha Long Bay",
  region: "Vietnam",
  map: "asia",
  flag: "vietnam",
  pin: [107.04, 20.91],
  route: [[135.77, 35.0]],
  next: { country: "Angkor", pin: [103.87, 13.41], doodle: "angkor" },
  clouds: { label: "Ha Long Bay", place: "Vietnam", image: `${C}/plates/sunset.jpg` },
  notes: {
    title: "Traveler's notes · Ha Long Bay",
    items: [
      ["Getting there", "about 2½ to 3 hours by road from Hanoi"],
      ["Entry fee", "set by route, check what your cruise includes"],
      ["Money", "Vietnamese dong"],
      ["Visa", "e-visa up to 90 days, check your passport's rules"],
      ["Weather", "ask your operator about cancellations"],
      ["Also see", "Cat Ba, part of the same World Heritage site"],
    ],
  },
  beats: [
    {
      id: "hook",
      text: "More than a thousand limestone islands rise from the sea across Ha Long Bay and its neighbour, Cat Ba.",
      vo: vo(0),
      voSeconds: 6.27,
      minSeconds: 8,
      visual: { kind: "scene", scene: "clouds" },
      sfx: [{ src: `${C}/sfx/pen.mp3`, volume: 0.6, at: 0.2 }],
      ambient: sound("wind", 0.55),
    },
    {
      id: "title",
      text: "This is Postcards From Asia. Stop two: Ha Long Bay, Vietnam.",
      vo: vo(1),
      voSeconds: 5.33,
      minSeconds: 6.8,
      visual: { kind: "scene", scene: "title" },
      sfx: [
        { src: `${C}/sfx/pen.mp3`, volume: 0.5, at: 0 },
        { src: `${C}/sfx/stamp.mp3`, volume: 0.7, at: 4.4 },
      ],
      ambient: sound("birds", 0.55),
    },
    {
      id: "boats",
      text: "Day boats and overnight cruises glide between the peaks, often through a soft morning mist.",
      vo: vo(2),
      voSeconds: 5.88,
      minSeconds: 8,
      visual: clip("junk"),
      place: "On the water",
      note: { label: "Did you know?", text: "Ha Long Bay joined the UNESCO World Heritage list in 1994. Cat Ba was added in 2023." },
      ambient: sound("wind", 0.7),
    },
    {
      id: "kayak",
      text: "A kayak gets you close, under rock arches and into quiet green water.",
      vo: vo(3),
      voSeconds: 5.25,
      minSeconds: 7.5,
      visual: clip("kayak"),
      place: "Among the islands",
      note: { label: "By the numbers", text: "The World Heritage site counts 1,133 islands and islets." },
      ambient: sound("birds", 0.75),
    },
    {
      id: "village",
      text: "At the floating village of Vung Vieng, households were moved ashore in twenty fourteen. Fish farming carries on here.",
      vo: vo(4),
      voSeconds: 7.24,
      minSeconds: 9,
      visual: clip("village"),
      place: "Vung Vieng",
      note: { label: "Respect", text: "People still work here. Ask before you photograph them." },
      ambient: sound("wind", 0.5),
    },
    {
      id: "sunset",
      text: "Stay the night if you can, and watch the sun sink behind the islands.",
      vo: vo(5),
      voSeconds: 4.44,
      minSeconds: 7,
      visual: clip("sunset"),
      place: "Sunset",
      note: { label: "From Hanoi", text: "The bay is about 2½ to 3 hours away by road." },
      ambient: sound("night", 0.75),
    },
    {
      id: "money",
      text: "The bay's entry fee depends on your route, and you'll pay in Vietnamese dong.",
      vo: vo(6),
      voSeconds: 4.6,
      minSeconds: 7,
      visual: clip("junk"),
      place: "Tickets",
      note: { label: "Money", text: "Ask whether your cruise price already includes the bay fee." },
      ambient: sound("wind", 0.6),
    },
    {
      id: "notes",
      text: "Check your visa, and ask what happens if weather cancels your cruise.",
      vo: vo(7),
      voSeconds: 4.36,
      minSeconds: 10,
      visual: { kind: "scene", scene: "notes" },
      sfx: [{ src: `${C}/sfx/notes.mp3`, volume: 0.8, at: 0.3 }],
      ambient: sound("birds", 0.6),
    },
    {
      id: "next",
      text: "Next stop: Angkor, Cambodia.",
      vo: vo(8),
      voSeconds: 2.93,
      minSeconds: 6,
      visual: { kind: "scene", scene: "next" },
      sfx: [{ src: `${C}/sfx/pen.mp3`, volume: 0.5, at: 0.3 }],
      ambient: sound("wind", 0.55),
    },
  ],
};
