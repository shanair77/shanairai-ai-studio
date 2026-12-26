/**
 * Postcards From Asia · Season 3, Stop 04 · Chiang Mai.
 * Beat sheet: docs/travel/chiangmai-beat-sheet.md. Media: public/postcards/chiangmai/.
 */

import type { Beat, Episode } from "./types";

const C = "postcards/chiangmai";
const vo = (n: number) => `${C}/vo/0${n}.mp3`;
const sound = (name: string, volume: number) => ({ src: `${C}/sfx/${name}.mp3`, volume });
/** Every clip is 5 s; it is slowed to as little as half speed to fill its beat. */
const clip = (name: string): Beat["visual"] => ({ kind: "clip", src: `${C}/clips/${name}.mp4`, still: `${C}/clips/${name}-last.jpg`, seconds: 5, minRate: 0.5 });

export const CHIANGMAI: Episode = {
  series: "Postcards From Asia",
  number: 4,
  country: "Chiang Mai",
  region: "Thailand",
  map: "asia",
  flag: "thailand",
  pin: [98.99, 18.79],
  route: [
    [135.77, 35.0],
    [107.04, 20.91],
    [103.87, 13.41],
  ],
  next: { country: "Bali", pin: [115.19, -8.41], doodle: "terraces" },
  clouds: { label: "Chiang Mai", place: "Thailand", image: `${C}/plates/lanterns.jpg` },
  notes: {
    title: "Traveler's notes · Chiang Mai",
    items: [
      ["Doi Suthep", "about 300 steps, or take the funicular"],
      ["Lanterns", "permitted sites and times only"],
      ["Elephants", "watch, don't ride or bathe"],
      ["Smoke", "about February to April, check air quality"],
      ["Dress", "shoulders and knees covered at temples"],
      ["Entry", "free arrival card (TDAC), check visa rules"],
    ],
  },
  beats: [
    {
      id: "hook",
      text: "Each November, during Yi Peng, thousands of paper lanterns can fill the night sky over northern Thailand.",
      vo: vo(0),
      voSeconds: 7.0,
      minSeconds: 8.5,
      visual: { kind: "scene", scene: "clouds" },
      ambient: sound("night", 0.6),
      sfx: [{ src: `${C}/sfx/pen.mp3`, volume: 0.6, at: 0.2 }],
    },
    {
      id: "title",
      text: "This is Postcards From Asia. Stop four: Chiang Mai, Thailand.",
      vo: vo(1),
      voSeconds: 5.41,
      minSeconds: 7,
      visual: { kind: "scene", scene: "title" },
      ambient: sound("wind", 0.55),
      sfx: [{ src: `${C}/sfx/pen.mp3`, volume: 0.5, at: 0 }, { src: `${C}/sfx/stamp.mp3`, volume: 0.7, at: 4.6 }],
    },
    {
      id: "doisuthep",
      text: "Up on the mountain, about three hundred steps lead to the golden temple of Doi Suthep.",
      vo: vo(2),
      voSeconds: 5.33,
      minSeconds: 8,
      visual: clip("doisuthep"),
      place: "Wat Phra That Doi Suthep",
      note: { label: "Did you know?", text: "The temple dates to the fourteenth century." },
      ambient: sound("birds", 0.7),
    },
    {
      id: "market",
      text: "After dark, the night markets glow. Come hungry, and carry some baht in cash.",
      vo: vo(3),
      voSeconds: 5.72,
      minSeconds: 8,
      visual: clip("market"),
      place: "Night market",
      note: { label: "Tip", text: "Small notes are easiest at food stalls." },
      ambient: sound("night", 0.6),
    },
    {
      id: "elephants",
      text: "If you visit elephants, choose a place where you only watch. No riding, and no bathing with them.",
      vo: vo(4),
      voSeconds: 6.61,
      minSeconds: 8.5,
      visual: clip("elephants"),
      place: "Elephant sanctuary",
      note: { label: "Be kind", text: "Animal welfare groups advise: look, don't touch." },
      ambient: sound("grass", 0.85),
    },
    {
      id: "lanterns",
      text: "From around February to April, farm and forest fires can fill the air with smoke, so check before you book.",
      vo: vo(5),
      voSeconds: 7.39,
      minSeconds: 9,
      visual: clip("lanterns"),
      place: "Chiang Mai",
      note: { label: "When to go", text: "November to January is usually clearer." },
      ambient: sound("wind", 0.55),
    },
    {
      id: "notes",
      text: "Release a lantern only where it's permitted, and cover up at temples.",
      vo: vo(6),
      voSeconds: 4.6,
      minSeconds: 10,
      visual: { kind: "scene", scene: "notes" },
      ambient: sound("night", 0.55),
      sfx: [{ src: `${C}/sfx/notes.mp3`, volume: 0.8, at: 0.3 }],
    },
    {
      id: "next",
      text: "Next stop: Bali, Indonesia.",
      vo: vo(7),
      voSeconds: 2.85,
      minSeconds: 6,
      visual: { kind: "scene", scene: "next" },
      ambient: sound("birds", 0.55),
      sfx: [{ src: `${C}/sfx/pen.mp3`, volume: 0.5, at: 0.3 }],
    },
  ],
};
