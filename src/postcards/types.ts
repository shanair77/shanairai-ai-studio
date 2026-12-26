/**
 * Postcards from Africa — the episode data model.
 *
 * An episode is a list of beats. Each beat is timed to its voiceover line: its length is
 * LEAD + the line's duration + TAIL, never shorter than `minSeconds`. Swapping in a new
 * country means writing a new data file like `morocco.ts`; the engine stays the same.
 */

export type Visual =
  /** AI video clip. `still` is its last frame, shown if the beat outlasts the clip. */
  | {
      kind: "clip";
      src: string;
      still: string;
      seconds: number;
      /** Slowest playback rate allowed when stretching the clip to fill its beat (default 0.8). */
      minRate?: number;
    }
  /** A painted plate animated in code, with an optional foreground cut-out layer. */
  | {
      kind: "plate";
      src: string;
      /** push = slow zoom in · pan = left→right · tilt = bottom→top (tall subjects). */
      motion: "push" | "pan" | "tilt";
      fg?: {
        src: string;
        /** Width as % of the frame. */
        width: number;
        /** Start/end position of the layer's bottom-left corner, in % of the frame. */
        from: [number, number];
        to: [number, number];
        rotate?: [number, number];
      };
    }
  /** A fully code-drawn scene. */
  | { kind: "scene"; scene: "hook" | "timeline" | "footprints" | "moonbow" | "river" | "trees" | "penguins" | "walls" | "bench" | "clouds" | "mirror" | "drought" | "falls" | "glacier" | "title" | "notes" | "next" | "finale" };

export type Sound = { src: string; volume: number; at?: number };

export type Beat = {
  id: string;
  /** Narration line, as spoken (also the on-screen caption). */
  text: string;
  /** public/-relative voiceover file and its length in seconds. */
  vo: string;
  voSeconds: number;
  minSeconds?: number;
  visual: Visual;
  /** Location chip, e.g. "Marrakech". */
  place?: string;
  /** Taped note: a fact, tip or phrase. */
  note?: { label: string; text: string };
  /** Hand-written pop-up scribbles over the picture (e.g. theories). */
  scribbles?: string[];
  /** Looping ambient bed. */
  ambient?: Sound;
  /** One-shot effects; `at` is seconds from the beat start. */
  sfx?: Sound[];
};

/** A point on the timeline hook. `year` is negative for BC. */
export type TimelinePoint = { label: string; sub: string; year: number; icon: "pyramid" | "crown" | "moon" };

export type FlagId = "morocco" | "egypt" | "tanzania" | "zambia" | "zimbabwe" | "botswana" | "namibia" | "southafrica" | "colombia" | "ecuador" | "peru" | "bolivia" | "chile" | "argentina" | "brazil" | "japan" | "vietnam" | "cambodia" | "thailand" | "indonesia" | "nepal" | "india";

/** The map a season is drawn on (see regions.ts). */
export type RegionId = "africa" | "southamerica" | "asia";

export type Episode = {
  series: string;
  number: number;
  country: string;
  region: string;
  /** The map this episode is drawn on; Season 1 (Africa) leaves it out. */
  map?: RegionId;
  /** Which flag(s) the title card draws; a stop on a border shows both countries. */
  flag: FlagId | FlagId[];
  /** [longitude, latitude] of the stop's pin and of the next stop's pin. */
  pin: [number, number];
  /** The next stop, teased by the "next" scene. Leave it out on a season's last stop, which ends on the "finale" scene instead. */
  next?: { country: string; pin: [number, number]; doodle: "pyramids" | "mountain" | "waterfall" | "delta" | "dunes" | "tablemountain" | "tortoise" | "machupicchu" | "uyuni" | "atacama" | "glacier" | "karst" | "angkor" | "lanterns" | "terraces" | "taj" };
  /** Pins of the season's earlier stops, oldest first, so the route builds across episodes. */
  route: [number, number][];
  /** Data for the "timeline" hook scene, with brackets between consecutive points. */
  timeline?: { points: TimelinePoint[]; gaps: string[] };
  /** Labels for the "footprints" hook scene, written in as the last footprint lands. */
  footprints?: { date: string; place: string };
  /** Labels for the "moonbow" hook scene, and a painting (public/-relative) shown night-tinted beneath it. */
  moonbow?: { label: string; place: string; image?: string };
  /** Labels for the "river" hook scene: where the river rises and where it ends. */
  river?: { label: string; place: string; source: string; sink: string };
  /** Labels for the "walls" hook scene (a port city that pirate ships circle while walls rise around it). */
  walls?: { label: string; place: string };
  /** Labels for the "bench" hook scene (a sea lion flops onto a harbour bench and falls asleep). */
  bench?: { label: string; place: string };
  /** The "clouds" hook scene: clouds part to show a painted city (public/-relative image), then the labels are written in. */
  clouds?: { label: string; place: string; image: string };
  /** The "mirror" hook scene: a painting appears, then its reflection floods in below `waterline` (px from the top of the 1920 frame). */
  mirror?: { label: string; place: string; image: string; waterline: number };
  /** The "drought" hook scene: a dry plain appears, a lone cloud passes over without raining, then the labels are written in. */
  drought?: { label: string; place: string; image: string };
  /** The "falls" hook scene: water pours down the painting, then a flag is planted on each bank. */
  falls?: { label: string; place: string; image: string };
  /** The "glacier" hook scene: a slab of the painted ice face cracks off and drops into the lake. `slab` is [left, top, width, height] in px of the 1080x1920 frame. */
  glacier?: { label: string; place: string; image: string; slab: [number, number, number, number] };
  /** Labels for the "penguins" hook scene, written in as the last penguin arrives, and the penguin cut-out (public/-relative PNG) that waddles onto the beach. */
  penguins?: { label: string; place: string; image: string };
  /** Marks a season's last stop: the "finale" scene draws the whole season route and stamps the season complete. */
  finale?: { season: number };
  /** Labels for the "trees" hook scene (dead trees on a clay pan) and the age tag that lands on one. */
  trees?: { label: string; place: string; tag: string };
  beats: Beat[];
  notes: { title: string; items: [string, string][] };
};
