# "Postcards From..." — channel branding

The YouTube channel is **Postcards From...**. Each region is its own series on it ("Postcards From Africa" is the first), so the channel art stays location-neutral and only the banner's "Now showing" line and painted strip change per series.

| Asset | Choice | Files |
|---|---|---|
| **Profile picture** | **Stamp**: the traveler inside a postage stamp with a red postmark, on dark teal | `out/channel/PostcardsFrom-Icon-Stamp-800x800.png` (upload this) · `-98x98.png` (display size) · source `public/postcards/brand/icon-stamp.jpg` |
| **Banner** | "Postcards From..." · "Hand-painted travel journals, one place at a time" · "Now showing: Postcards From Africa", over the Morocco-to-Cape-Town painted strip | `out/channel/PostcardsFrom-Banner-2048x1152.jpg` · Remotion still `PostcardsChannelBanner` |
| Not used | Traveler and globe icons; the two Africa-shaped icons (kept as Africa series art, e.g. a playlist cover) | `public/postcards/brand/` |

**Uploading:** YouTube Studio → Customization → Branding → Picture (the 800×800 stamp) and Banner image. YouTube shows the picture as a 98×98 circle; the stamp keeps its frame and postmark inside that circle.

**A new series:** paint a new banner strip for the region (calm sky band in the middle third), save it to `public/postcards/brand/`, and change `background` and `series` on the `PostcardsChannelBanner` still in `src/Root.tsx`. The stamp stays.

## Channel description

YouTube Studio → Customization → Basic info → Description (about 750 of 1,000 characters):

```
Postcards From... is a hand-painted travel journal, one region at a time.

Each series follows a quiet traveler through one part of the world: its landmarks, wildlife, food, history and the people who live there, painted in watercolor and narrated like a postcard home. Every episode ends with practical tips for planning your own trip: when to go, money, language, and how to visit respectfully.

Now showing: Postcards From Africa, seven stops from Morocco to Cape Town, as one full-length journey and as short postcards from each stop.

New stops and new series are on the way. Subscribe to travel along.

Animation made with AI-assisted illustration and narration. Facts are checked before every episode; prices, visas and rules change, so confirm them before you travel.
```

For a new series, change only the "Now showing" paragraph.

**Keywords:** travel, travel guide, travel animation, watercolor animation, travel journal, Africa travel, Morocco, Egypt, Tanzania, Victoria Falls, Namibia, Cape Town, safari, travel tips, Postcards From

## Channel links (in order)

1. **Watch Season 1: Africa in 12 Minutes** → the Season 1 video
2. **Postcards From Africa (playlist)** → the Season 1 playlist
3. **Instagram** → a Postcards From... account, if made (the Shorts work as Reels)
4. **TikTok** → a matching account, if made
5. **Pinterest** → a "Postcards From" board (watercolor plates pin well)
6. **Newsletter / website** → later

Left off on purpose: the Kids Stories and Cuentos channels (different, made-for-kids audience) and the real-estate pages. Use YouTube's separate Contact info field for a dedicated channel email rather than a personal address.
