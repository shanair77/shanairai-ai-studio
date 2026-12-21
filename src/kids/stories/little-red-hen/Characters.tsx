/**
 * The Little Red Hen — flat characters and props (inline SVG, frame-driven).
 * Every character sits in a 400×400 box with its feet at the bottom (see `place()`).
 *  - The Hen is drawn in profile facing right (`flip` faces her left): a warm red hen with a
 *    pink comb, a butter-yellow beak and a mint gardening apron.
 *  - Chicks, Cat, Dog and Duck face the viewer (friends on the sofa face the "TV" = us).
 */

import React from "react";
import { interpolate, interpolateColors, useCurrentFrame } from "remotion";
import { C, clamp, place, type Placed } from "../../kit";

/** Story colours (mid-tones, so the storybook look keeps them readable). */
export const RC = {
  hen: "#EE7458",
  henDark: "#D35A44",
  henLight: "#F8A48C",
  comb: "#F0507A",
  beak: "#FFC44D",
  beakDark: "#F2A72E",
  legs: "#F5A33E",
  apron: "#7FD3BC",
  apronDark: "#5FBFA6",
  chick: "#FFD94F",
  chickDark: "#F5C02E",
  cat: "#A99BD6",
  catDark: "#8C7CC4",
  catLight: "#E3DDF5",
  dog: "#E0AE7E",
  dogDark: "#C68C5C",
  dogLight: "#F7E3CC",
  duck: "#FFFFFF",
  duckShade: "#E4E9F2",
  bill: "#FFA24A",
  billDark: "#EC8530",
  wheatGreen: "#8FCF7A",
  wheatGold: "#F3C24C",
  wheatGoldDark: "#D9A232",
  stalk: "#C9A94E",
  soil: "#A8795A",
  soilDark: "#8E6346",
  wood: "#D7A46E",
  woodDark: "#B9844F",
  crust: "#F2B866",
  crustDark: "#DE9A45",
  sauce: "#EE6A5A",
  cheese: "#FFE58A",
  basil: "#6FBF6A",
  phone: "#5E4B6E",
  screen: "#E4F4FB",
  pad: "#6E6290",
  padBtn: ["#F0507A", "#7FD3BC", "#FFC44D", "#7BB8F0"],
  sack: "#F1E2C6",
  sackDark: "#D9C29A",
  metal: "#B8C4D6",
  metalDark: "#8E9CB2",
  panel: "#4E6FA8",
  panelLine: "#8FB3E8",
};

/** Convert a point in a character's 400×400 box to composition pixels. */
export const toScene = (p: Placed, v: { x: number; y: number }) => {
  const size = p.size ?? 200;
  const vx = p.flip ? 400 - v.x : v.x;
  return { x: p.x - size / 2 + (vx * size) / 400, y: p.y - size + (v.y * size) / 400 };
};

export type Eyes = "open" | "happy" | "wide" | "sad" | "sleepy" | "closed";

const Eye: React.FC<{ cx: number; cy: number; r: number; kind: Eyes; blink: boolean; look?: { x: number; y: number } }> = ({ cx, cy, r, kind, blink, look = { x: 0, y: 0 } }) => {
  if (kind === "happy") return <path d={`M ${cx - r} ${cy + 4} Q ${cx} ${cy - r * 1.1} ${cx + r} ${cy + 4}`} stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />;
  if (kind === "closed" || blink) return <path d={`M ${cx - r} ${cy} Q ${cx} ${cy + r * 0.8} ${cx + r} ${cy}`} stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />;
  const rr = kind === "wide" ? r * 1.2 : r;
  return (
    <g>
      <circle cx={cx} cy={cy} r={rr + 6} fill="#fff" />
      <circle cx={cx + look.x * rr * 0.4} cy={cy + look.y * rr * 0.4} r={rr} fill={C.ink} />
      <circle cx={cx + look.x * rr * 0.4 + rr * 0.35} cy={cy + look.y * rr * 0.4 - rr * 0.35} r={rr * 0.33} fill="#fff" />
      {kind === "sleepy" ? <path d={`M ${cx - rr - 7} ${cy - 1} L ${cx + rr + 7} ${cy - 1} L ${cx + rr + 7} ${cy - rr - 8} L ${cx - rr - 7} ${cy - rr - 8} Z`} fill="currentColor" /> : null}
      {kind === "sad" ? <path d={`M ${cx - rr - 4} ${cy - rr - 14} L ${cx + rr + 4} ${cy - rr - 8}`} stroke={C.ink} strokeWidth={5} strokeLinecap="round" opacity={0.7} /> : null}
    </g>
  );
};

/* ───────────────────────────── Small held props ───────────────────────────── */

export const Phone: React.FC<{ glow?: number }> = ({ glow = 0 }) => (
  <g>
    <rect x={-22} y={-40} width={44} height={78} rx={10} fill={RC.phone} />
    <rect x={-17} y={-33} width={34} height={60} rx={6} fill={RC.screen} />
    <rect x={-11} y={-24} width={22} height={8} rx={4} fill={RC.apron} opacity={0.6 + glow * 0.4} />
    <rect x={-11} y={-10} width={16} height={8} rx={4} fill={RC.comb} opacity={0.6 + glow * 0.4} />
  </g>
);

export const Controller: React.FC<{ press?: number }> = ({ press = 0 }) => (
  <g>
    <path d="M -46 -12 Q -46 -24 -30 -24 L 30 -24 Q 46 -24 46 -12 L 50 14 Q 52 30 38 30 Q 28 30 22 16 L -22 16 Q -28 30 -38 30 Q -52 30 -50 14 Z" fill={RC.pad} />
    <rect x={-34} y={-8} width={18} height={6} rx={3} fill="#fff" opacity={0.85} />
    <rect x={-28} y={-14} width={6} height={18} rx={3} fill="#fff" opacity={0.85} />
    <circle cx={24} cy={-10 + (press > 0.5 ? 2 : 0)} r={5} fill={RC.padBtn[0]} />
    <circle cx={34} cy={-2} r={5} fill={RC.padBtn[1]} />
    <circle cx={14} cy={-2} r={5} fill={RC.padBtn[2]} />
    <circle cx={24} cy={6 - (press > 0.5 ? 0 : 1)} r={5} fill={RC.padBtn[3]} />
  </g>
);

export const WateringCan: React.FC<{ tilt?: number }> = ({ tilt = 0 }) => (
  <g style={{ rotate: `${tilt}deg` }}>
    <path d="M 20 -10 L 70 -40 L 74 -32 L 30 4 Z" fill={RC.apronDark} />
    <ellipse cx={74} cy={-38} rx={9} ry={12} fill={RC.apron} />
    <rect x={-40} y={-30} width={64} height={56} rx={14} fill={RC.apron} />
    <path d="M -34 -30 Q -8 -66 18 -30" stroke={RC.apronDark} strokeWidth={9} fill="none" strokeLinecap="round" />
  </g>
);

export const Shears: React.FC<{ open?: number }> = ({ open = 0 }) => (
  <g>
    <g style={{ rotate: `${-open * 22}deg` }}>
      <path d="M 0 0 L 70 -8 L 74 -2 L 4 6 Z" fill={RC.metal} />
      <ellipse cx={-14} cy={-8} rx={16} ry={11} fill="none" stroke={RC.comb} strokeWidth={7} />
    </g>
    <g style={{ rotate: `${open * 22}deg` }}>
      <path d="M 0 0 L 70 8 L 74 2 L 4 -6 Z" fill={RC.metalDark} />
      <ellipse cx={-14} cy={10} rx={16} ry={11} fill="none" stroke={RC.comb} strokeWidth={7} />
    </g>
    <circle r={5} fill={C.ink} />
  </g>
);

export const SeedPacket: React.FC = () => (
  <g>
    <rect x={-30} y={-40} width={60} height={78} rx={8} fill={RC.wheatGold} />
    <rect x={-30} y={-40} width={60} height={16} rx={6} fill={RC.wheatGoldDark} />
    <path d="M 0 30 L 0 -6" stroke={RC.stalk} strokeWidth={4} />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <ellipse cx={-7} cy={-2 + i * 10} rx={5} ry={8} fill="#fff" opacity={0.85} style={{ rotate: "-30deg", transformOrigin: `${-7}px ${-2 + i * 10}px` }} />
        <ellipse cx={7} cy={-2 + i * 10} rx={5} ry={8} fill="#fff" opacity={0.85} style={{ rotate: "30deg", transformOrigin: `${7}px ${-2 + i * 10}px` }} />
      </g>
    ))}
  </g>
);

/** A pizza seen from slightly above. `slices` (0..8) are left; `bake` 0 raw → 1 golden. */
export const PizzaArt: React.FC<{ r?: number; slices?: number; bake?: number; steam?: boolean }> = ({ r = 100, slices = 8, bake = 1, steam }) => {
  const frame = useCurrentFrame();
  const crust = interpolateColors(bake, [0, 1], ["#F7E2B8", RC.crust]);
  const cheese = interpolateColors(bake, [0, 1], ["#FFF4C8", RC.cheese]);
  const n = Math.max(0, Math.min(8, Math.round(slices)));
  const wedge = (i: number) => {
    const a0 = (i / 8) * Math.PI * 2 - Math.PI / 2;
    const a1 = ((i + 1) / 8) * Math.PI * 2 - Math.PI / 2;
    const p = (a: number, rr: number) => `${Math.cos(a) * rr} ${Math.sin(a) * rr * 0.62}`;
    return { a0, a1, d: `M 0 0 L ${p(a0, r)} A ${r} ${r * 0.62} 0 0 1 ${p(a1, r)} Z`, di: `M 0 0 L ${p(a0, r * 0.84)} A ${r * 0.84} ${r * 0.52} 0 0 1 ${p(a1, r * 0.84)} Z` };
  };
  return (
    <g>
      {steam
        ? [0, 1, 2].map((i) => {
            const d = (frame * 1.4 + i * 30) % 90;
            return (
              <path
                key={i}
                d={`M ${-r * 0.5 + i * r * 0.5} ${-r * 0.3 - d} q 12 -16 0 -32 q -12 -16 0 -32`}
                stroke="#fff"
                strokeWidth={8}
                fill="none"
                strokeLinecap="round"
                opacity={interpolate(d, [0, 20, 90], [0, 0.8, 0], clamp)}
              />
            );
          })
        : null}
      {Array.from({ length: n }).map((_, i) => {
        const w = wedge(i);
        const mid = (w.a0 + w.a1) / 2;
        return (
          <g key={i}>
            <path d={w.d} fill={crust} stroke={RC.crustDark} strokeWidth={2} />
            <path d={w.di} fill={cheese} />
            <circle cx={Math.cos(mid) * r * 0.5} cy={Math.sin(mid) * r * 0.31} r={r * 0.1} fill={RC.sauce} />
            {i % 2 ? <ellipse cx={Math.cos(mid) * r * 0.28} cy={Math.sin(mid) * r * 0.17} rx={r * 0.07} ry={r * 0.04} fill={RC.basil} /> : null}
          </g>
        );
      })}
    </g>
  );
};

/** One triangle slice, point down (for holding). */
export const SliceArt: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g style={{ scale: `${s}` }}>
    <path d="M -30 -34 Q 0 -46 30 -34 L 0 34 Z" fill={RC.cheese} />
    <path d="M -32 -34 Q 0 -50 32 -34 L 30 -28 Q 0 -40 -30 -28 Z" fill={RC.crust} />
    <circle cx={-6} cy={-16} r={7} fill={RC.sauce} />
    <circle cx={8} cy={2} r={6} fill={RC.sauce} />
  </g>
);

/* ───────────────────────────── The Little Red Hen ───────────────────────────── */

export type HenPose = "stand" | "wave" | "phone" | "plant" | "water" | "snip" | "knead" | "hold" | "cheer" | "call" | "count";

export type HenProps = Placed & {
  pose?: HenPose;
  walk?: number;
  mouthOpen?: number;
  eyes?: Eyes;
  /** Head tilt in degrees (+ = beak down). */
  headTilt?: number;
  /** Something held at the wing tip. */
  holding?: "phone" | "seeds" | "can" | "shears" | "pizza" | "slice" | "controller" | null;
  /** Count pose: how many feathers are raised (1..3). */
  count?: number;
  seed?: number;
};

export const Hen: React.FC<HenProps> = (props) => {
  const frame = useCurrentFrame();
  const { pose = "stand", walk = 0, mouthOpen = 0, eyes = "open", headTilt = 0, holding = null, seed = 0 } = props;
  const f = frame + seed * 13;
  const breathe = 1 + Math.sin(f / 15) * 0.018;
  const blink = (eyes === "open" || eyes === "wide") && (f + 37) % 100 < 4;
  const step = Math.sin(f / 3);
  const bounce = walk ? -Math.abs(step) * 14 * walk : 0;
  const hop = pose === "cheer" ? -Math.abs(Math.sin(f / 5)) * 22 : 0;
  const peck = pose === "plant" ? Math.max(0, Math.sin(f / 4)) * 16 : 0;
  const tilt = headTilt + peck + (pose === "knead" ? 10 : 0);
  const tailSway = Math.sin(f / 11) * 5;

  // front wing: shoulder → tip
  const sh = { x: 228, y: 236 };
  let tip = { x: 176, y: 300 };
  if (pose === "wave") tip = { x: 330, y: 132 + Math.sin(f / 4) * 14 };
  if (pose === "phone") tip = { x: 318, y: 212 };
  if (pose === "plant") tip = { x: 322, y: 318 };
  if (pose === "water") tip = { x: 330, y: 244 };
  if (pose === "snip") tip = { x: 336, y: 262 };
  if (pose === "knead") tip = { x: 330, y: 292 + Math.sin(f / 3) * 14 };
  if (pose === "hold") tip = { x: 336, y: 250 };
  if (pose === "cheer") tip = { x: 318, y: 120 + Math.sin(f / 4) * 10 };
  if (pose === "call") tip = { x: 330, y: 172 };
  if (pose === "count") tip = { x: 322, y: 150 };
  const backTip = pose === "cheer" ? { x: 150, y: 124 - Math.sin(f / 4) * 10 } : { x: 170, y: 290 };
  const wing = (a: { x: number; y: number }, b: { x: number; y: number }, color: string) => {
    const cx = (a.x + b.x) / 2;
    const cy = (a.y + b.y) / 2;
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    const ang = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
    return <ellipse cx={cx} cy={cy} rx={len / 2 + 18} ry={30} fill={color} style={{ rotate: `${ang}deg`, transformOrigin: `${cx}px ${cy}px` }} />;
  };
  const legA = walk ? step * 12 * walk : 0;
  const snipOpen = pose === "snip" ? (Math.sin(f / 2.2) + 1) / 2 : 0;
  const talk = mouthOpen;

  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible", color: RC.hen }}>
        <g style={{ translate: `0px ${bounce + hop}px` }}>
          {/* legs */}
          <path d={`M 186 330 L ${182 - legA} 386`} stroke={RC.legs} strokeWidth={12} strokeLinecap="round" />
          <path d={`M 226 330 L ${232 + legA} 386`} stroke={RC.legs} strokeWidth={12} strokeLinecap="round" />
          <path d={`M ${162 - legA} 390 L ${200 - legA} 390`} stroke={RC.legs} strokeWidth={11} strokeLinecap="round" />
          <path d={`M ${214 + legA} 390 L ${252 + legA} 390`} stroke={RC.legs} strokeWidth={11} strokeLinecap="round" />
          {/* back wing (only shows when raised) */}
          {wing({ x: 196, y: 230 }, backTip, RC.henDark)}
          {/* tail */}
          <g style={{ rotate: `${tailSway}deg`, transformOrigin: "120px 250px" }}>
            <ellipse cx={86} cy={186} rx={26} ry={58} fill={RC.henDark} style={{ rotate: "-28deg", transformOrigin: "86px 186px" }} />
            <ellipse cx={108} cy={176} rx={26} ry={62} fill={RC.hen} style={{ rotate: "-12deg", transformOrigin: "108px 176px" }} />
            <ellipse cx={132} cy={182} rx={22} ry={52} fill={RC.henDark} style={{ rotate: "6deg", transformOrigin: "132px 182px" }} />
          </g>
          {/* body */}
          <g style={{ scale: `1 ${breathe}`, transformOrigin: "200px 360px" }}>
            <ellipse cx={200} cy={268} rx={106} ry={90} fill={RC.hen} />
            <ellipse cx={256} cy={212} rx={50} ry={56} fill={RC.hen} />
            {/* apron */}
            <path d="M 236 214 Q 300 222 304 280 Q 304 338 246 354 Q 214 360 204 336 Q 236 290 236 214 Z" fill={RC.apron} />
            <rect x={246} y={286} width={36} height={28} rx={8} fill={RC.apronDark} />
            <path d="M 236 214 Q 262 186 300 200" stroke={RC.apronDark} strokeWidth={7} fill="none" strokeLinecap="round" />
            {/* tummy feathers */}
            <path d="M 150 300 q 10 10 20 0 q 10 10 20 0" stroke={RC.henDark} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} />
          </g>
          {/* head */}
          <g style={{ rotate: `${tilt}deg`, transformOrigin: "262px 200px" }}>
            <circle cx={262} cy={92} r={18} fill={RC.comb} />
            <circle cx={284} cy={84} r={20} fill={RC.comb} />
            <circle cx={306} cy={94} r={17} fill={RC.comb} />
            <circle cx={282} cy={148} r={62} fill={RC.hen} />
            {/* beak */}
            <path d={`M 334 ${138 - talk * 6} L 376 ${152 - talk * 4} L 334 ${160 - talk * 2} Z`} fill={RC.beak} />
            <path d={`M 334 ${160 + talk * 4} L 366 ${164 + talk * 10} L 334 ${172 + talk * 8} Z`} fill={RC.beakDark} />
            <ellipse cx={336} cy={190 + talk * 6} rx={10} ry={16} fill={RC.comb} />
            <Eye cx={300} cy={136} r={14} kind={eyes} blink={blink} />
            <circle cx={300} cy={170} r={13} fill={RC.comb} opacity={0.35} />
          </g>
          {/* front wing */}
          {wing(sh, tip, RC.henDark)}
          {holding ? (
            <g style={{ translate: `${tip.x + 6}px ${tip.y - 4}px` }}>
              {holding === "phone" ? (
                <g style={{ translate: "4px -34px", rotate: "-8deg" }}>
                  <Phone glow={(Math.sin(f / 5) + 1) / 2} />
                </g>
              ) : null}
              {holding === "seeds" ? (
                <g style={{ translate: "10px -20px", rotate: "12deg" }}>
                  <SeedPacket />
                </g>
              ) : null}
              {holding === "can" ? (
                <g style={{ translate: "30px -10px" }}>
                  <WateringCan tilt={20} />
                </g>
              ) : null}
              {holding === "shears" ? (
                <g style={{ translate: "20px 0px" }}>
                  <Shears open={snipOpen} />
                </g>
              ) : null}
              {holding === "pizza" ? (
                <g style={{ translate: "70px 0px" }}>
                  <rect x={-90} y={-8} width={180} height={14} rx={7} fill={RC.wood} />
                  <g style={{ translate: "0px -10px" }}>
                    <PizzaArt r={76} />
                  </g>
                </g>
              ) : null}
              {holding === "controller" ? (
                <g style={{ translate: "14px 0px" }}>
                  <Controller press={Math.sin(f / 1.7) > 0 ? 1 : 0} />
                </g>
              ) : null}
              {holding === "slice" ? (
                <g style={{ translate: "18px -26px" }}>
                  <SliceArt s={0.9} />
                </g>
              ) : null}
            </g>
          ) : null}
        </g>
      </svg>
    </div>
  );
};

/* ───────────────────────────── Chicks ───────────────────────────── */

export const Chick: React.FC<Placed & { hop?: number; eyes?: Eyes; mouthOpen?: number; seed?: number; slice?: boolean }> = (props) => {
  const frame = useCurrentFrame();
  const { hop = 0, eyes = "open", mouthOpen = 0, seed = 0, slice } = props;
  const f = frame + seed * 17;
  const jump = -Math.abs(Math.sin(f / 5)) * 40 * hop;
  const blink = eyes === "open" && (f + 23) % 90 < 4;
  const flap = Math.sin(f / 3) * (hop ? 18 : 4);
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `0px ${jump}px` }}>
          <path d="M 170 360 L 166 392 M 230 360 L 234 392" stroke={RC.legs} strokeWidth={14} strokeLinecap="round" />
          <path d="M 148 394 L 184 394 M 216 394 L 252 394" stroke={RC.legs} strokeWidth={12} strokeLinecap="round" />
          <ellipse cx={108} cy={270} rx={30} ry={46} fill={RC.chickDark} style={{ rotate: `${30 + flap}deg`, transformOrigin: "130px 240px" }} />
          <ellipse cx={292} cy={270} rx={30} ry={46} fill={RC.chickDark} style={{ rotate: `${-30 - flap}deg`, transformOrigin: "270px 240px" }} />
          <circle cx={200} cy={260} r={112} fill={RC.chick} />
          <path d="M 196 150 Q 186 110 168 112 M 204 150 Q 210 104 230 108" stroke={RC.chickDark} strokeWidth={12} fill="none" strokeLinecap="round" />
          <Eye cx={160} cy={236} r={17} kind={eyes} blink={blink} />
          <Eye cx={240} cy={236} r={17} kind={eyes} blink={blink} />
          <path d={`M 182 ${268 - mouthOpen * 4} L 218 ${268 - mouthOpen * 4} L 200 286 Z`} fill={RC.bill} />
          {mouthOpen > 0.1 ? <path d={`M 186 ${274} L 214 274 L 200 ${292 + mouthOpen * 12} Z`} fill={RC.billDark} /> : null}
          <circle cx={136} cy={282} r={16} fill={C.pinkDark} opacity={0.4} />
          <circle cx={264} cy={282} r={16} fill={C.pinkDark} opacity={0.4} />
          {slice ? (
            <g style={{ translate: "290px 300px", rotate: "-20deg" }}>
              <SliceArt s={1.3} />
            </g>
          ) : null}
        </g>
      </svg>
    </div>
  );
};

/* ───────────────────────────── Cat, Dog and Duck ───────────────────────────── */

export type Species = "cat" | "dog" | "duck";
export type FriendPose = "stand" | "game" | "cheer" | "wave" | "hold" | "sniff" | "yawn";

export type FriendProps = Placed & {
  species: Species;
  pose?: FriendPose;
  walk?: number;
  eyes?: Eyes;
  /** Pupil direction, each −1..1. */
  look?: { x: number; y: number };
  mouthOpen?: number;
  /** Head drop 0..1 (looking down at their feet). */
  sad?: number;
  holding?: "controller" | "seeds" | "can" | "shears" | "slice" | null;
  seed?: number;
};

const SPECIES = {
  cat: { fur: RC.cat, dark: RC.catDark, light: RC.catLight, hand: RC.catDark },
  dog: { fur: RC.dog, dark: RC.dogDark, light: RC.dogLight, hand: RC.dogDark },
  duck: { fur: RC.duck, dark: RC.duckShade, light: RC.duck, hand: RC.duckShade },
} as const;

export const Friend: React.FC<FriendProps> = (props) => {
  const frame = useCurrentFrame();
  const { species, pose = "stand", walk = 0, eyes = "open", look = { x: 0, y: 0 }, mouthOpen = 0, sad = 0, holding = null, seed = 0 } = props;
  const sp = SPECIES[species];
  const f = frame + seed * 11;
  const breathe = 1 + Math.sin(f / 14) * 0.02;
  const blink = (eyes === "open" || eyes === "wide") && (f + 29 + seed * 7) % 104 < 4;
  const step = Math.sin(f / 3.1);
  const bounce = walk ? -Math.abs(step) * 14 * walk : 0;
  const hop = pose === "cheer" ? -Math.abs(Math.sin(f / 5)) * 24 : 0;
  const legA = walk ? step * 12 * walk : 0;
  const sniff = pose === "sniff" ? Math.sin(f / 2) * 3 : 0;
  const headDrop = sad * 22;
  const press = pose === "game" ? (Math.sin(f / 1.7) > 0 ? 1 : 0) : 0;

  let hl = { x: 128, y: 326 };
  let hr = { x: 272, y: 326 };
  if (pose === "game" || holding === "controller") {
    hl = { x: 166, y: 300 + press * 2 };
    hr = { x: 234, y: 300 - press * 2 };
  }
  if (pose === "cheer") {
    hl = { x: 104, y: 160 + Math.sin(f / 4) * 10 };
    hr = { x: 296, y: 160 - Math.sin(f / 4) * 10 };
  }
  if (pose === "wave") hr = { x: 300, y: 170 + Math.sin(f / 4) * 12 };
  if (pose === "hold") hr = { x: 290, y: 280 };
  if (pose === "yawn") hl = { x: 186, y: 214 };
  const holdAt = pose === "game" || holding === "controller" ? { x: 200, y: 300 } : hr;

  const arm = (a: { x: number; y: number }, b: { x: number; y: number }) => (
    <g>
      <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={species === "duck" ? RC.duckShade : sp.fur} strokeWidth={species === "duck" ? 34 : 26} strokeLinecap="round" />
      <circle cx={b.x} cy={b.y} r={species === "duck" ? 17 : 16} fill={sp.hand} />
    </g>
  );

  const yawn = pose === "yawn" ? 1 : 0;
  const mouth = Math.max(mouthOpen, yawn);

  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible", color: sp.fur }}>
        <g style={{ translate: `0px ${bounce + hop}px` }}>
          {/* tail */}
          {species === "cat" ? (
            <path d={`M 250 330 Q 330 320 320 ${250 + Math.sin(f / 9) * 14} Q 316 220 296 214`} stroke={sp.fur} strokeWidth={22} fill="none" strokeLinecap="round" />
          ) : null}
          {species === "dog" ? (
            <path d={`M 256 320 Q 300 300 ${312 + Math.sin(f / 3) * 12} 262`} stroke={sp.dark} strokeWidth={22} fill="none" strokeLinecap="round" />
          ) : null}
          {/* legs */}
          {species === "duck" ? (
            <g>
              <path d={`M 176 330 L ${174 - legA} 384 M 224 330 L ${226 + legA} 384`} stroke={RC.bill} strokeWidth={12} strokeLinecap="round" />
              <path d={`M ${150 - legA} 392 L ${198 - legA} 392 L ${174 - legA} 378 Z M ${202 + legA} 392 L ${250 + legA} 392 L ${226 + legA} 378 Z`} fill={RC.bill} stroke={RC.bill} strokeWidth={8} strokeLinejoin="round" />
            </g>
          ) : (
            <g>
              <rect x={152 - legA} y={320} width={38} height={66} rx={16} fill={sp.dark} />
              <rect x={210 + legA} y={320} width={38} height={66} rx={16} fill={sp.dark} />
              <ellipse cx={171 - legA} cy={388} rx={25} ry={11} fill={sp.light} />
              <ellipse cx={229 + legA} cy={388} rx={25} ry={11} fill={sp.light} />
            </g>
          )}
          {/* body */}
          <g style={{ scale: `1 ${breathe}`, transformOrigin: "200px 360px" }}>
            <ellipse cx={200} cy={272} rx={species === "duck" ? 90 : 80} ry={84} fill={sp.fur} />
            {species === "duck" ? null : <ellipse cx={200} cy={292} rx={48} ry={56} fill={sp.light} />}
            {species === "duck" ? <ellipse cx={200} cy={300} rx={70} ry={50} fill={RC.duckShade} opacity={0.5} /> : null}
          </g>
          {/* head */}
          <g style={{ translate: `${sniff}px ${headDrop}px`, rotate: `${pose === "sniff" ? -8 : 0}deg`, transformOrigin: "200px 220px" }}>
            {species === "cat" ? (
              <g>
                <path d="M 128 112 L 136 30 L 194 84 Z" fill={sp.fur} />
                <path d="M 142 98 L 146 52 L 178 84 Z" fill={C.pinkDark} opacity={0.7} />
                <path d="M 272 112 L 264 30 L 206 84 Z" fill={sp.fur} />
                <path d="M 258 98 L 254 52 L 222 84 Z" fill={C.pinkDark} opacity={0.7} />
              </g>
            ) : null}
            <circle cx={200} cy={146} r={species === "duck" ? 76 : 80} fill={sp.fur} />
            {species === "dog" ? (
              <g>
                <ellipse cx={170} cy={124} rx={26} ry={22} fill={sp.dark} opacity={0.55} />
                <ellipse cx={122} cy={150} rx={26} ry={58} fill={sp.dark} style={{ rotate: `${18 + sad * 14 + Math.sin(f / 8) * 3}deg`, transformOrigin: "130px 100px" }} />
                <ellipse cx={278} cy={150} rx={26} ry={58} fill={sp.dark} style={{ rotate: `${-18 - sad * 14 - Math.sin(f / 8) * 3}deg`, transformOrigin: "270px 100px" }} />
              </g>
            ) : null}
            {species === "duck" ? (
              <path d="M 196 72 Q 186 36 160 40 M 202 72 Q 206 30 230 34" stroke={RC.duckShade} strokeWidth={12} fill="none" strokeLinecap="round" />
            ) : null}
            {/* muzzle / bill */}
            {species === "duck" ? (
              <g>
                <ellipse cx={200} cy={178 - mouth * 4} rx={46} ry={16} fill={RC.bill} />
                <ellipse cx={200} cy={190 + mouth * 14} rx={40} ry={12 + mouth * 4} fill={RC.billDark} />
              </g>
            ) : (
              <g>
                <ellipse cx={200} cy={182} rx={44} ry={30} fill={sp.light} />
                <ellipse cx={200} cy={166} rx={species === "dog" ? 15 : 10} ry={species === "dog" ? 11 : 7} fill={species === "dog" ? C.ink : C.pinkDark} />
                {mouth > 0.12 ? (
                  <ellipse cx={200} cy={190 + mouth * 4} rx={14 + mouth * 4} ry={6 + mouth * 14} fill={C.ink} />
                ) : sad > 0.3 ? (
                  <path d="M 184 196 Q 200 186 216 196" stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
                ) : (
                  <path d="M 184 186 Q 192 196 200 186 Q 208 196 216 186" stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
                )}
                {species === "cat" ? (
                  <g stroke={C.ink} strokeWidth={3} opacity={0.55} strokeLinecap="round">
                    <line x1={150} y1={178} x2={110} y2={170} />
                    <line x1={150} y1={188} x2={110} y2={192} />
                    <line x1={250} y1={178} x2={290} y2={170} />
                    <line x1={250} y1={188} x2={290} y2={192} />
                  </g>
                ) : null}
              </g>
            )}
            <Eye cx={168} cy={128} r={15} kind={yawn ? "closed" : eyes} blink={blink} look={{ x: look.x, y: Math.max(look.y, sad) }} />
            <Eye cx={232} cy={128} r={15} kind={yawn ? "closed" : eyes} blink={blink} look={{ x: look.x, y: Math.max(look.y, sad) }} />
            <circle cx={140} cy={166} r={13} fill={C.pinkDark} opacity={0.35} />
            <circle cx={260} cy={166} r={13} fill={C.pinkDark} opacity={0.35} />
          </g>
          {/* arms */}
          {arm({ x: 142, y: 238 }, hl)}
          {arm({ x: 258, y: 238 }, hr)}
          {holding ? (
            <g style={{ translate: `${holdAt.x}px ${holdAt.y}px` }}>
              {holding === "controller" ? <Controller press={press} /> : null}
              {holding === "seeds" ? (
                <g style={{ translate: "10px -30px" }}>
                  <SeedPacket />
                </g>
              ) : null}
              {holding === "can" ? (
                <g style={{ translate: "34px -6px" }}>
                  <WateringCan tilt={24} />
                </g>
              ) : null}
              {holding === "shears" ? (
                <g style={{ translate: "20px 0px" }}>
                  <Shears open={(Math.sin(f / 2.2) + 1) / 2} />
                </g>
              ) : null}
              {holding === "slice" ? (
                <g style={{ translate: "10px -30px" }}>
                  <SliceArt />
                </g>
              ) : null}
            </g>
          ) : null}
        </g>
      </svg>
    </div>
  );
};
