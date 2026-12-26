/**
 * Postcards From Asia · Season 3, Stop 07 · Agra, the Season 3 finale.
 * Beat sheet: docs/travel/agra-beat-sheet.md. Media: public/postcards/agra/.
 */

import type { Beat, Episode } from "./types";

const C = "postcards/agra";
const vo = (n: number) => `${C}/vo/0${n}.mp3`;
const sound = (name: string, volume: number) => ({ src: `${C}/sfx/${name}.mp3`, volume });
/** Every clip is 5 s; it is slowed to as little as half speed to fill its beat. */
const clip = (name: string): Beat["visual"] => ({ kind: "clip", src: `${C}/clips/${name}.mp4`, still: `${C}/clips/${name}-last.jpg`, seconds: 5, minRate: 0.5 });

export const AGRA: Episode = {
  series: "Postcards From Asia",
  number: 7,
  country: "Agra",
  region: "India",
  map: "asia",
  flag: "india",
  pin: [78.04, 27.18],
  route: [
    [135.77, 35.0],
    [107.04, 20.91],
    [103.87, 13.41],
    [98.99, 18.79],
    [115.19, -8.41],
    [85.32, 27.72],
  ],
  finale: { season: 3 },
  clouds: { label: "Agra", place: "India", image: `${C}/plates/dusk.jpg` },
  notes: {
    title: "Traveler's notes · Agra",
    items: [
      ["Closed", "Fridays, to general visitors"],
      ["Foreign ticket", "₹1,100, plus ₹200 for the mausoleum"],
      ["Gates", "30 minutes before sunrise to 30 before sunset"],
      ["Leave behind", "drones, tripods, food and tobacco"],
      ["e-Visa", "apply at least 4 days before you land"],
      ["Arrival card", "free online, within 72 hours of landing"],
    ],
  },
  beats: [
    {
      id: "hook",
      text: "The emperor Shah Jahan built the Taj Mahal in memory of his wife, Mumtaz Mahal.",
      vo: vo(0),
      voSeconds: 5.56,
      minSeconds: 8,
      visual: { kind: "scene", scene: "clouds" },
      ambient: sound("wind", 0.6),
      sfx: [{ src: `${C}/sfx/pen.mp3`, volume: 0.6, at: 0.2 }],
    },
    {
      id: "title",
      text: "This is Postcards From Asia. Stop seven, our finale: Agra, India.",
      vo: vo(1),
      voSeconds: 6.27,
      minSeconds: 7.5,
      visual: { kind: "scene", scene: "title" },
      ambient: sound("wind", 0.55),
      sfx: [{ src: `${C}/sfx/pen.mp3`, volume: 0.5, at: 0 }, { src: `${C}/sfx/stamp.mp3`, volume: 0.7, at: 4.6 }],
    },
    {
      id: "sunrise",
      text: "Come early. At sunrise, the white marble catches the soft light, and the long pool holds its reflection.",
      vo: vo(2),
      voSeconds: 7.47,
      minSeconds: 9,
      visual: clip("sunrise"),
      place: "Taj Mahal",
      note: { label: "Tip", text: "Gates open 30 minutes before sunrise." },
      ambient: sound("birds", 0.65),
    },
    {
      id: "river",
      text: "Behind it flows the Yamuna River, where the view is quieter, and the dome seems to float above the water.",
      vo: vo(3),
      voSeconds: 6.69,
      minSeconds: 8.5,
      visual: clip("river"),
      place: "Yamuna River",
      note: { label: "Did you know?", text: "The Taj became a World Heritage Site in 1983." },
      ambient: sound("wind", 0.5),
    },
    {
      id: "inlay",
      text: "Look closely. The flowers are stones, set by hand into marble, a craft still practised in Agra.",
      vo: vo(4),
      voSeconds: 7.39,
      minSeconds: 9,
      visual: clip("inlay"),
      place: "Marble inlay",
      note: { label: "Did you know?", text: "In India this craft is called parchin kari." },
      ambient: sound("grass", 0.35),
    },
    {
      id: "dusk",
      text: "As evening falls, cross the river to Mehtab Bagh, the moonlight garden, for one last look.",
      vo: vo(5),
      voSeconds: 6.27,
      minSeconds: 8.5,
      visual: clip("dusk"),
      place: "Mehtab Bagh",
      note: { label: "Look closer", text: "The garden faces the Taj across the river." },
      ambient: sound("night", 0.55),
    },
    {
      id: "notes",
      text: "Remember, the Taj is closed to visitors on Fridays, and apply for your visa before you fly.",
      vo: vo(6),
      voSeconds: 6.43,
      minSeconds: 10,
      visual: { kind: "scene", scene: "notes" },
      ambient: sound("wind", 0.55),
      sfx: [{ src: `${C}/sfx/notes.mp3`, volume: 0.8, at: 0.3 }],
    },
    {
      id: "finale",
      text: "And that's the end of Season 3: seven stops, from Kyoto all the way to Agra. Thanks for travelling with us.",
      vo: vo(7),
      voSeconds: 7.89,
      minSeconds: 10.5,
      visual: { kind: "scene", scene: "finale" },
      ambient: sound("birds", 0.55),
      sfx: [{ src: `${C}/sfx/pen.mp3`, volume: 0.5, at: 0.2 }, { src: `${C}/sfx/stamp.mp3`, volume: 0.7, at: 5.2 }],
    },
  ],
};
