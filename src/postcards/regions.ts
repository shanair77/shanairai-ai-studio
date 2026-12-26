/**
 * The map each season is drawn on. Every map in the engine (title page, mini map, next stop,
 * finale, end card, thumbnail) asks the episode for its region and draws that outline with that
 * projection, so a new season is a new entry here, not a change to the scenes.
 *
 * All regions share one 200×220 map box (the Africa one the scenes were laid out for) at the
 * same degrees-per-unit scale, so the scenes' sizes and positions work for every region.
 */

import { AFRICA_PATH, proj as africaProj } from "../styletest/shared";
import type { Episode, RegionId } from "./types";

export type Region = {
  id: RegionId;
  /** As written in titles: "from Africa", "stops across South America". */
  name: string;
  /** Short upper-case form for the passport stamp's bottom line. */
  stamp: string;
  path: string;
  proj: (lon: number, lat: number) => { x: number; y: number };
};

/** Simplified South American coastline as [longitude, latitude] pairs, clockwise from Panama. */
const SOUTH_AMERICA_COAST: [number, number][] = [
  [-77.3, 8.6], [-75.5, 10.5], [-74.2, 11.3], [-72, 12.4], [-71.5, 11], [-70, 12.1], [-68, 10.5],
  [-64, 10.6], [-61.8, 10.7], [-60, 8.5], [-57, 6], [-54, 5.7], [-51.5, 4.2], [-50, 1.8], [-50, 0],
  [-48.5, -1.2], [-44.5, -2.5], [-41, -2.9], [-38.5, -3.7], [-35.3, -5.2], [-34.8, -7.5],
  [-35.3, -9.5], [-37, -11], [-38.9, -13], [-39, -17.5], [-40, -20], [-41, -22], [-43.2, -23],
  [-44.5, -23.3], [-46.5, -24], [-48.5, -26], [-48.6, -28.5], [-50.5, -30.5], [-52.5, -33],
  [-54, -34.8], [-56.5, -34.9], [-58.4, -34.6], [-57.3, -36.3], [-57.6, -38], [-62.2, -38.8],
  [-62.3, -40.8], [-65, -41], [-64.5, -42.5], [-65.3, -45], [-67.5, -46.5], [-65.8, -47.8],
  [-68.5, -50.2], [-69.2, -52.2], [-68.5, -53], [-65.3, -54.8], [-67.5, -55.6], [-70, -55],
  [-72.5, -53.5], [-74.5, -52], [-75.5, -48], [-74, -45], [-73.5, -41.5], [-73.7, -37.2],
  [-72.5, -34], [-71.5, -30], [-71.4, -25], [-70.4, -23.6], [-70.2, -18.5], [-71.4, -17.6],
  [-75.5, -14.8], [-76.4, -13], [-77.8, -11], [-79.6, -7.5], [-81.2, -5.9], [-81.3, -4.5],
  [-80.3, -3.4], [-80.9, -2.2], [-80, 0.5], [-79, 1.6], [-77.5, 4], [-77.3, 7],
];

// Same scale as Africa (200 units per 70° of longitude, 220 per 72° of latitude), centred in the box.
const SA_X = 200 / 70;
const SA_Y = 220 / 72;
const southAmericaProj = (lon: number, lat: number) => ({ x: 31 + (lon + 82) * SA_X, y: 4 + (13 - lat) * SA_Y });

/** Simplified Asian coastlines: the mainland, then Japan and the larger islands, as separate rings. */
const ASIA_COASTS: [number, number][][] = [
  [
    [66, 25.3], [70, 21], [72.8, 19], [73.5, 16], [75, 12], [77.5, 8.1], [79.8, 10.3], [80.3, 13.5], [85, 19.5], [88, 21.7], [91.8, 22.3], [94.3, 16],
    [97.6, 16.5], [98.3, 8], [103.5, 1.3], [103.4, 4.5], [100.4, 7.5], [99.5, 11], [100.9, 13.5], [102.5, 11.8], [104.8, 8.6], [109.3, 11.5], [108.8, 15.5],
    [105.9, 19], [108, 21.5], [113.5, 22.3], [118, 24.5], [121.9, 30.9], [119.2, 35], [122.5, 37.2], [118, 39], [121.5, 39], [124.5, 39.8],
    [126.5, 34.5], [129.4, 35.5], [128.4, 38.6], [132, 43], [140, 48], [140, 50], [66, 50],
  ],
  [[130.2, 33.5], [132.5, 34.3], [135, 34.6], [136.9, 37.3], [140, 40.5], [141.5, 41.4], [142, 39], [140.8, 35.7], [137, 34.6], [135.5, 33.5], [131.5, 31.4], [130.2, 31.3]],
  [[140, 42], [141.8, 45.4], [145.5, 43.3], [143.2, 42], [140.8, 41.8]],
  [[95.3, 5.5], [98.7, 3.7], [104, -1], [106, -3], [105.8, -5.8], [102, -4], [98.5, 1.7]],
  [[105.3, -6.8], [110.5, -6.9], [114.5, -8], [114.4, -8.7], [108, -7.7], [105.5, -6.8]],
  [[109, 1.5], [113, 3], [116.8, 7], [119, 5.2], [117.5, 1], [116.5, -3.5], [110.2, -2.9]],
  [[120, 18.5], [122.2, 18.5], [122, 14], [124, 12.5], [126.5, 7], [122, 7], [123, 10.5], [120, 14.5]],
];

// A wider continent than the other two, so it is drawn a little smaller to fit the same box.
const AS_K = 200 / 84;
const asiaProj = (lon: number, lat: number) => ({ x: (lon - 64) * AS_K, y: 40 + (50 - lat) * AS_K });

const toPath = (coast: [number, number][], p: Region["proj"]) =>
  coast
    .map(([lo, la], i) => {
      const q = p(lo, la);
      return `${i ? "L" : "M"} ${q.x.toFixed(1)} ${q.y.toFixed(1)}`;
    })
    .join(" ") + " Z";

export const REGIONS: Record<RegionId, Region> = {
  africa: { id: "africa", name: "Africa", stamp: "AFRICA", path: AFRICA_PATH, proj: africaProj },
  southamerica: {
    id: "southamerica",
    name: "South America",
    stamp: "S. AMERICA",
    path: toPath(SOUTH_AMERICA_COAST, southAmericaProj),
    proj: southAmericaProj,
  },
  asia: { id: "asia", name: "Asia", stamp: "ASIA", path: ASIA_COASTS.map((c) => toPath(c, asiaProj)).join(" "), proj: asiaProj },
};

/** The region an episode is drawn on (Season 1 episodes leave it out and get Africa). */
export const regionOf = (ep: Pick<Episode, "map">): Region => REGIONS[ep.map ?? "africa"];
