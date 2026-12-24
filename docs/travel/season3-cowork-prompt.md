# Season 3 · Claude Cowork prompt for the 28 clips

Paste everything in the block into Claude Cowork.

```text
Make the video clips for my YouTube series "Postcards From Asia" using Higgsfield.

SETTINGS (same for every clip)
- Model: Seedance 2.5 (seedance_2_5), image-to-video
- Resolution 480p, length 5 seconds, aspect ratio 9:16, sound off if there is an option
- Use my free unlimited Seedance generations (use_unlim: true). If a clip would cost any credits, do not generate it: stop and tell me.
- Do not switch to another model or resolution.
- Start image: the image job ID listed with each clip
- Destination: folder_id d535bc0b-fd72-4e7c-a0e3-61c64f83dbf1 (project "Postcards From Asia - Season 3", folder "S3 Clips"). Pass this folder_id on every generation.

ADD TO THE END OF EVERY MOTION PROMPT
"Keep the hand-painted watercolor look and paper texture exactly as in the start image. Gentle, slow motion. No new people or objects, no text. The traveler, if present, stays seen from behind and the face is never shown."

HOW TO WORK
1. Make clip S3-01-torii first. Show it to me and wait for my OK.
2. After my OK, make the other 27 without stopping to ask, as many at a time as my plan allows.
3. If one fails, retry it once. If it fails again, skip it and list it at the end.
4. Name each finished clip in the folder with its clip name below.
5. When done, list the folder and give me a table: clip name, video job ID, status.

CLIPS (name | start image job ID | motion)
S3-01-torii | a3b76899-cd1b-4880-9c41-d1b3edd24a2e | The traveler walks slowly up the path, leaves drift down, light flickers between the gates, camera pushes gently forward.
S3-01-bamboo | c8229b9e-27b2-4532-b633-e28faa47f991 | Bamboo stalks sway gently, light shifts, the scarf stirs, camera tilts slowly upward.
S3-01-kiyomizu | e96a0006-685d-46a0-a474-ec5071bea466 | Maple leaves drift past, thin clouds move, camera drifts slowly sideways.
S3-01-lanterns | 95ac0604-21c1-4830-8edc-18b335c14635 | Lanterns sway slightly and glow, reflections shimmer on the stones, camera pushes slowly forward.
S3-02-junk | bd68e40a-868e-4a07-bb7c-fe2624c1eb25 | The boat glides slowly forward leaving a soft wake, mist drifts between the islands, camera steady.
S3-02-kayak | 75a755b7-2dbe-45d7-8eaa-0214701aa1f8 | The paddle dips once and again, ripples spread, the kayak moves through the arch toward the light.
S3-02-village | e2ee98de-b440-465d-bee6-b010e92055d2 | Boats bob gently, water ripples, laundry flutters, camera drifts slowly sideways.
S3-02-sunset | 20585c09-1ac4-4e20-b757-ded10891b9f8 | Clouds move slowly, light on the water shimmers, tiny boats creep along, slow push forward.
S3-03-sunrise | fc1c44db-0940-47d4-9feb-0623153e6725 | The sun rises slightly behind the towers, the reflection ripples gently, a few birds cross the sky.
S3-03-roots | 83053f38-e4ed-4cb9-88fc-8f83fced11be | Leaves rustle, light beams shift, a butterfly crosses, camera tilts slowly up the roots.
S3-03-faces | a451df57-2cb2-4b11-b58b-d957a05df5a3 | Camera moves slowly sideways past the stone faces, clouds drift, birds pass.
S3-03-causeway | 65b49ad4-531d-4ac3-ac96-28167bb04732 | The traveler walks slowly away toward the temple, palms sway, clouds drift.
S3-04-skylanterns | 32323a0f-3a7e-4609-a8cc-9dc4f45c7cc6 | Lanterns float steadily upward and flicker warmly, camera tilts slowly up.
S3-04-doisuthep | 10e5babd-1b9f-4c4d-847e-57b9d387f9d3 | Sunlight glints across the gold, small bells swing, clouds drift, camera pushes slowly forward.
S3-04-market | dc006e0c-7fe2-4f43-b953-22f622e2f30d | Steam rises from the stalls, bulbs glow and sway, shoppers move gently, slow push forward.
S3-04-elephants | 560ddee8-6448-4e58-a657-2b80829d7e5b | One elephant sprays water with its trunk, the other sways, ripples spread, camera steady.
S3-05-terraces | 4f902f8b-ec78-40dc-a25d-8e89b7ef7f7f | Water trickles between the terraces, palm fronds sway, mist lifts, camera drifts slowly forward.
S3-05-watertemple | a54f4c8f-43b7-4b5f-99c8-86219c84d737 | Mist slides across the lake, the reflection ripples, camera pushes slowly forward.
S3-05-offering | 60fff4da-7b2a-4f5f-8255-6e44e13c1b93 | A thin ribbon of incense smoke curls upward, a petal stirs, very slow push in.
S3-05-tanahlot | 32622037-bbc6-400f-b27c-12aac5d63bff | Waves roll in and break with spray, clouds drift, slow push forward.
S3-06-stupa | ffd6c750-f4b0-4063-b8e6-93869fc17241 | Prayer flags flutter, a few pigeons take off, camera drifts slowly sideways.
S3-06-plane | d41133ae-d077-4be9-843c-97af07a5484c | The plane glides slowly across the frame, thin cloud streams from the summit.
S3-06-bridge | 95ef2419-6dad-4cbc-855d-2135d2a8e33f | The traveler walks slowly across, flags flap in the wind, the bridge sways very slightly.
S3-06-alpenglow | a72f6cc2-eb39-4e7a-b985-c86f816c44a1 | Clouds move below the peak, the glow deepens, snow blows from the ridge, slow push forward.
S3-07-sunrise | 725a5d3d-d43d-4905-8c18-e637b3e09a1f | The light warms slowly across the white marble, the reflection ripples, a few birds fly over.
S3-07-river | e0dfccc0-b650-462c-99ef-a0e5dc13d050 | The boat drifts gently, water ripples, birds skim the river.
S3-07-inlay | 9ab78780-2a13-4123-b678-f9c97231d458 | The hands place one small stone and press it in, light glints on the marble, very slow push in.
S3-07-dusk | 736601dd-e9cc-413a-95fe-c8532da38c94 | The sky deepens slightly, the moon brightens, leaves in the foreground sway, slow push forward.
```
