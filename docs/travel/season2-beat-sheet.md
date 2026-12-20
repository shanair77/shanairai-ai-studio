# Postcards From... · Season 2: Season Beat Sheet (v2: region chosen)

Season 1 was **Postcards From Africa**: seven stops, Morocco to Cape Town, top to tip of a continent. Season 2 is the channel's second region. This sheet picks the region and the route; each stop then gets its own fact-checked beat sheet, exactly as in Season 1.

| | |
|---|---|
| **Format** | Same as Season 1: one vertical Short per stop (~100 s) plus one long open-journal Season video (~12 min) with chapters |
| **Look and voice** | Same watercolor travel journal, same faceless traveler (tan hat, mustard backpack, red scarf), same narrator (Kimberly), ambient sound only |
| **Channel** | Postcards From... (@postcardsfrom...wya1). The banner's "Now showing" line and painted strip switch to the new region |
| **Posting** | Same pipeline: Make scenario "Postcards From... → YouTube (Public)", one Short a day, then the Season video |

**Facts:** this sheet names places and hook ideas only. Every fact, number and claim gets checked in that stop's own beat sheet before anything is written into a script, as in Season 1.

---

## Decision 1: the region: **South America (chosen)**

Stop 01 is in production planning: `docs/travel/cartagena-beat-sheet.md`.

### Option A: Postcards From South America (recommended)

**Why:** it mirrors Season 1's shape, top to tip of a continent, so the season map draws the same satisfying line. It has the strongest single images of any option (a salt flat that turns into a mirror, the Galápagos, Machu Picchu, Patagonia), which suit watercolor. And it opens a Spanish-language audience you already reach with the Cuentos channel, if you ever want Spanish voice-overs.

| Stop | Place | Hook idea (to fact-check) | Fits the journal because |
|---|---|---|---|
| 01 | **Cartagena, Colombia** | A walled colonial port city on the Caribbean | Bright colonial streets, balconies, a warm opener |
| 02 | **Galápagos, Ecuador** | The islands that helped shape Darwin's thinking | Giant tortoises, marine iguanas, blue-footed boobies |
| 03 | **Machu Picchu and Cusco, Peru** | A mountain city that stayed hidden from the outside world for centuries | The season's "pyramids" moment |
| 04 | **Salar de Uyuni, Bolivia** | The largest salt flat on Earth turns into a mirror after rain | The traveler "walking on the sky": a signature image |
| 05 | **Atacama Desert, Chile** | One of the driest places on Earth, and some of the clearest night skies | Pairs with the Namibia stars beat for returning viewers |
| 06 | **Iguazú Falls, Argentina/Brazil** | A horseshoe of waterfalls on a national border | Rhymes with Victoria Falls (border flags, two-flag title card) |
| 07 | **Patagonia (Torres del Paine / Perito Moreno)** | A glacier that still pushes forward and cracks into a lake | The finale: "the end of the road", like Cape Town |

Route: north to south, Caribbean to the southern tip. A possible swap: Rio de Janeiro instead of Cartagena or the Atacama, if you want Brazil to have its own stop.

### Option B: Postcards From Japan

One country, seven very different stops: Tokyo, Mount Fuji, Kyoto, Nara (deer), Hiroshima and Miyajima, Hokkaido in snow, Okinawa. **Strengths:** huge travel-search interest and a clear seasonal story (cherry blossoms, autumn leaves, snow). **Trade-off:** it breaks the "one region = one continent" pattern Season 1 set, and every stop needs careful handling of etiquette and history (Hiroshima especially).

### Option C: Postcards From the Mediterranean

Lisbon → Seville → Barcelona → Provence → the Amalfi Coast → Rome → Santorini. **Strengths:** the easiest trips for many viewers to actually take, and food in every stop. **Trade-off:** the most crowded topic on YouTube, so the hooks have to work harder.

---

## Decision 2: the season opener

- **A (recommended):** open with the region's strongest image as a 15-second teaser before Stop 01. For South America, the Uyuni mirror. That way the Season video and the first Short both start on the "wow".
- **B:** start straight at Stop 01, as Season 1 did.

## Decision 3: the finale

- **A (recommended):** same as Season 1: the last stop ends on a finale page with the whole route and a "Season 2 · Complete" stamp.
- **B:** the last stop teases Season 3's region ("Next season: Postcards From ...").

---

## Engine work (once the region is chosen)

- **A map for the new region.** Every map in the engine (title page, mini map, next stop, finale, end card, thumbnail) currently draws Africa. They need to draw the season's own continent or country outline, with a matching projection for the pins. This is the only real engine change.
- **Series name per season.** Episodes already carry a `series` field; Season 2 episodes use "Postcards From South America" (or the chosen region), and `SEASON_2` joins `SEASON_1` in `src/postcards/seasons.ts`.
- **New flags** for each country, and new hook scenes per stop as in Season 1.
- **Banner:** a new painted strip for the region and a new "Now showing" line (`PostcardsChannelBanner`).
- **The Season 1 renders aren't in this workspace any more** (renders aren't saved to git). They're on YouTube and in what I sent you, and they can be re-rendered from the repo if ever needed.

## Rough budget

*Update: Higgsfield now offers Seedance 2.5 at 480p for free. If it holds up in the journal frame (tested on Cartagena), clips cost nothing and the season drops to roughly 60–80 credits (plates plus any upscales).*


Season 1 cost about 55–60 Higgsfield credits per stop (8–9 plates, 3 Kling clips, 1 MiniMax clip) and well under $1 of ElevenLabs per stop. Seven stops: **~400 Higgsfield credits** plus a small retake buffer, and **~$5 of ElevenLabs**.

## How we'll work (same as Season 1)

1. You pick the region (and the opener and finale).
2. I write Stop 01's beat sheet with checked facts and options; you pick.
3. I produce the stop: plates, clips, voice, sound, engine additions, render and checks, then deliver.
4. Repeat for each stop; the Season video grows with each one.
5. Post through Make: Shorts one a day, then the Season video.

## Decisions for you

1. **Region:** South America (chosen).
2. **Opener:** **A: 15-second teaser (recommended)** · B: straight into Stop 01.
3. **Finale:** **A: "Season 2 · Complete" (recommended)** · B: tease Season 3.
