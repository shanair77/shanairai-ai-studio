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
};

/** The region an episode is drawn on (Season 1 episodes leave it out and get Africa). */
export const regionOf = (ep: Pick<Episode, "map">): Region => REGIONS[ep.map ?? "africa"];
