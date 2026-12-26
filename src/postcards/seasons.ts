/**
 * Season line-ups for the long-form (open journal) YouTube videos. Season 1 is the whole
 * Africa run, from Morocco to the Cape (Cape Town is its finale): add each new Africa episode here, in travel order, and it joins the season
 * video. Every episode also stays a standalone vertical Short.
 */

import { CAPE_TOWN } from "./cape-town";
import { CARTAGENA } from "./cartagena";
import { GALAPAGOS } from "./galapagos";
import { ATACAMA } from "./atacama";
import { IGUAZU } from "./iguazu";
import { PATAGONIA } from "./patagonia";
import { UYUNI } from "./uyuni";
import { ANGKOR } from "./angkor";
import { BALI } from "./bali";
import { AGRA } from "./agra";
import { KATHMANDU } from "./kathmandu";
import { CHIANGMAI } from "./chiangmai";
import { HALONG } from "./halong";
import { KYOTO } from "./kyoto";
import { MACHUPICCHU } from "./machupicchu";
import { EGYPT } from "./egypt";
import { MOROCCO } from "./morocco";
import { NAMIBIA } from "./namibia";
import { OKAVANGO } from "./okavango";
import { TANZANIA } from "./tanzania";
import type { Episode } from "./types";
import { VICTORIA_FALLS } from "./victoria-falls";

export const SEASON_1: Episode[] = [MOROCCO, EGYPT, TANZANIA, VICTORIA_FALLS, OKAVANGO, NAMIBIA, CAPE_TOWN];

/** Season 2 · Postcards From South America, in travel order (Cartagena → …). */
export const SEASON_2: Episode[] = [CARTAGENA, GALAPAGOS, MACHUPICCHU, UYUNI, ATACAMA, IGUAZU, PATAGONIA];

/** Season 3 · Postcards From Asia, in travel order (Kyoto → …). */
export const SEASON_3: Episode[] = [KYOTO, HALONG, ANGKOR, CHIANGMAI, BALI, KATHMANDU, AGRA];
