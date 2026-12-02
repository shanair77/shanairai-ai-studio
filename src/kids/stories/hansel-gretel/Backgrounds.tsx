/**
 * Hansel and Gretel — backgrounds, all 1920×1080 with the feet line at GROUND_Y.
 *
 * - `Forest`: layered round and pointy pastel trees, a winding path, mushrooms; `night`
 *   (0..1) fades in a soft periwinkle night with a smiling moon and stars (never dark or
 *   spooky). `home` places the family's little round-door house at the forest edge.
 * - `Clearing` + `GingerCottage`: the gingerbread cottage (frosting roof, lollipop flowers),
 *   with a bitten windowsill (`nibbled`) and a door that swings open (`door`).
 * - `Kitchen`: inside the cottage — candy-striped wallpaper, a gumdrop shelf, a round window
 *   and the front door on the right.
 * - `Stream`: two grassy banks and a wide, gently rippling stream.
 */

import React from "react";
import { AbsoluteFill, interpolate, interpolateColors, useCurrentFrame } from "remotion";
import { C, Cloud, clamp } from "../../kit";

export const GROUND_Y = 880;

export const P = {
  skyDay: "#D7EEF7",
  skyWarm: "#FFE6D4",
  skyNight: "#8E8AC6",
  ground: "#C3E8BD",
  groundDark: "#AEDDA8",
  path: "#F3E2C6",
  pathEdge: "#E6CDA6",
  trunk: "#D4B094",
  trunkDark: "#BE977A",
  leaf1: "#A8DDB5",
  leaf2: "#8FCFA0",
  leaf3: "#B9E6C9",
  pine: "#9ACFB0",
  pineDark: "#84C29E",
  far: "#CFEBD6",
  mushroom: "#F7A7BE",
  moon: "#FFF4C8",
  star: "#FFF8DD",
  tint: "#2F2B66",
  // home
  wall: "#FFE9D6",
  roof: "#E9A7A0",
  roofDark: "#D98D88",
  door: "#B9A8E8",
  window: "#FFF1B8",
  // gingerbread cottage
  ginger: "#D9A06F",
  gingerDark: "#C4865A",
  icing: "#FFFFFF",
  frost: "#FBD3E4",
  frostDark: "#F4B6D0",
  candy1: "#F7A7BE",
  candy2: "#A8D8F0",
  candy3: "#FFE08A",
  candy4: "#C9B6F0",
  // kitchen
  wallpaper: "#FFF0F4",
  stripe: "#FBDDE8",
  floor: "#E8C9A8",
  floorDark: "#DDBA95",
  shelf: "#D4B094",
  // stream
  water: "#A9DDF0",
  waterDark: "#8FCDE6",
  ripple: "#E4F6FC",
};

const wrap = (v: number, w: number) => ((v % w) + w) % w;

/* ───────────────────────────── Trees ───────────────────────────── */

export const RoundTree: React.FC<{ x: number; y?: number; s?: number; seed?: number; tone?: 0 | 1 }> = ({ x, y = GROUND_Y - 40, s = 1, seed = 0, tone = 0 }) => {
  const frame = useCurrentFrame();
  const sway = Math.sin((frame + seed * 31) / 26) * 1.4;
  const a = tone ? P.leaf3 : P.leaf1;
  const b = tone ? P.leaf1 : P.leaf2;
  return (
    <g style={{ translate: `${x}px ${y}px`, scale: `${s}` }}>
      <path d="M -24 0 L -14 -230 L 14 -230 L 24 0 Z" fill={P.trunk} />
      <g style={{ rotate: `${sway}deg`, transformOrigin: "0px 0px" }}>
        <circle cx={-80} cy={-270} r={96} fill={b} />
        <circle cx={80} cy={-280} r={100} fill={b} />
        <circle cx={0} cy={-360} r={124} fill={a} />
        <circle cx={-36} cy={-400} r={16} fill={C.pinkDark} opacity={0.7} />
        <circle cx={60} cy={-320} r={14} fill={C.pinkDark} opacity={0.7} />
      </g>
    </g>
  );
};

export const PineTree: React.FC<{ x: number; y?: number; s?: number; seed?: number }> = ({ x, y = GROUND_Y - 40, s = 1, seed = 0 }) => {
  const frame = useCurrentFrame();
  const sway = Math.sin((frame + seed * 17) / 30) * 1.2;
  return (
    <g style={{ translate: `${x}px ${y}px`, scale: `${s}` }}>
      <rect x={-16} y={-80} width={32} height={80} rx={6} fill={P.trunkDark} />
      <g style={{ rotate: `${sway}deg`, transformOrigin: "0px 0px" }}>
        <path d="M -150 -70 Q 0 -150 150 -70 L 0 -300 Z" fill={P.pineDark} />
        <path d="M -120 -190 Q 0 -260 120 -190 L 0 -420 Z" fill={P.pine} />
        <path d="M -86 -310 Q 0 -360 86 -310 L 0 -520 Z" fill={P.pineDark} />
      </g>
    </g>
  );
};

const Mushroom: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g style={{ translate: `${x}px ${y}px`, scale: `${s}` }}>
    <rect x={-10} y={-34} width={20} height={34} rx={8} fill={C.cream} />
    <path d="M -36 -30 Q -34 -70 0 -72 Q 34 -70 36 -30 Z" fill={P.mushroom} />
    <circle cx={-14} cy={-50} r={6} fill="#fff" />
    <circle cx={12} cy={-58} r={5} fill="#fff" />
  </g>
);

const Flowers: React.FC<{ spots: [number, number][] }> = ({ spots }) => (
  <>
    {spots.map(([x, y], i) => (
      <g key={i} style={{ translate: `${x}px ${y}px` }}>
        {[0, 72, 144, 216, 288].map((a) => (
          <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 10} cy={Math.sin((a * Math.PI) / 180) * 10} r={8} fill={i % 3 === 0 ? C.pink : i % 3 === 1 ? C.lavender : C.butter} />
        ))}
        <circle r={6} fill={C.butterDark} />
      </g>
    ))}
  </>
);

/* ───────────────────────────── Moon & stars ───────────────────────────── */

export const Moon: React.FC<{ x: number; y: number; r?: number; o?: number }> = ({ x, y, r = 80, o = 1 }) => {
  const frame = useCurrentFrame();
  return (
    <g opacity={o} style={{ translate: `${x}px ${y}px` }}>
      <circle r={r * 1.6} fill={P.moon} opacity={0.18 + Math.sin(frame / 20) * 0.05} />
      <circle r={r} fill={P.moon} />
      <path d={`M ${-r * 0.36} ${-r * 0.12} Q ${-r * 0.26} ${-r * 0.24} ${-r * 0.16} ${-r * 0.12}`} stroke={C.ink} strokeWidth={r * 0.06} fill="none" strokeLinecap="round" />
      <path d={`M ${r * 0.16} ${-r * 0.12} Q ${r * 0.26} ${-r * 0.24} ${r * 0.36} ${-r * 0.12}`} stroke={C.ink} strokeWidth={r * 0.06} fill="none" strokeLinecap="round" />
      <path d={`M ${-r * 0.2} ${r * 0.16} Q 0 ${r * 0.34} ${r * 0.2} ${r * 0.16}`} stroke={C.ink} strokeWidth={r * 0.06} fill="none" strokeLinecap="round" />
      <circle cx={-r * 0.5} cy={r * 0.12} r={r * 0.12} fill={C.pink} opacity={0.7} />
      <circle cx={r * 0.5} cy={r * 0.12} r={r * 0.12} fill={C.pink} opacity={0.7} />
    </g>
  );
};

const STARS: [number, number][] = [
  [180, 120], [420, 220], [640, 90], [880, 180], [1080, 70], [1260, 200], [1500, 110], [1720, 240], [1850, 80], [320, 330], [1000, 300],
];

const Stars: React.FC<{ o: number }> = ({ o }) => {
  const frame = useCurrentFrame();
  return (
    <g opacity={o}>
      {STARS.map(([x, y], i) => {
        const tw = 0.6 + Math.abs(Math.sin((frame + i * 13) / 14)) * 0.4;
        return <path key={i} transform={`translate(${x} ${y}) scale(${tw})`} d="M 0 -16 Q 3 -3 16 0 Q 3 3 0 16 Q -3 3 -16 0 Q -3 -3 0 -16 Z" fill={P.star} />;
      })}
    </g>
  );
};

/* ───────────────────────────── The family's house ───────────────────────────── */

/** Little round-door cottage, centre x, sitting on the ground line. `lit` warms the window. */
export const HomeHouse: React.FC<{ x: number; s?: number; lit?: number }> = ({ x, s = 1, lit = 0 }) => {
  const frame = useCurrentFrame();
  return (
    <g style={{ translate: `${x}px ${GROUND_Y - 20}px`, scale: `${s}` }}>
      <rect x={110} y={-420} width={50} height={110} rx={8} fill={P.roofDark} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={135 + Math.sin((frame + i * 20) / 18) * 10} cy={-450 - (((frame * 0.8 + i * 40) % 120))} r={18 + i * 4} fill="#fff" opacity={0.6 - (((frame * 0.8 + i * 40) % 120) / 240)} />
      ))}
      <rect x={-200} y={-300} width={400} height={300} rx={20} fill={P.wall} />
      <path d="M -250 -280 Q 0 -500 250 -280 Z" fill={P.roof} />
      <path d="M -250 -280 Q 0 -330 250 -280" stroke={P.roofDark} strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d="M -60 0 L -60 -130 Q -60 -190 0 -190 Q 60 -190 60 -130 L 60 0 Z" fill={P.door} />
      <circle cx={34} cy={-80} r={8} fill={C.butterDark} />
      {[-130, 130].map((wx) => (
        <g key={wx}>
          <circle cx={wx} cy={-170} r={46} fill={interpolateColors(lit, [0, 1], ["#D6ECF6", P.window])} />
          <path d={`M ${wx - 46} -170 L ${wx + 46} -170 M ${wx} -216 L ${wx} -124`} stroke={P.wall} strokeWidth={8} />
          {lit > 0.3 ? <circle cx={wx} cy={-170} r={70} fill={P.window} opacity={0.25 * lit} /> : null}
        </g>
      ))}
      <rect x={-210} y={-12} width={420} height={18} rx={9} fill={P.pathEdge} />
      {/* a tidy woodpile */}
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={-240 + (i % 2) * 34} cy={-22 - Math.floor(i / 2) * 30} r={20} fill={P.trunk} stroke={P.trunkDark} strokeWidth={6} />
      ))}
    </g>
  );
};

/* ───────────────────────────── Forest ───────────────────────────── */

export type ForestProps = {
  /** 0 = sunny day, 1 = soft moonlit night. */
  night?: number;
  /** Warm late-afternoon sky. */
  warm?: number;
  /** Tree layout variation. */
  variant?: 0 | 1 | 2;
  /** Show the family's house at this x. */
  home?: number | null;
  homeLit?: number;
  moonX?: number;
  children?: React.ReactNode;
  /** Drawn above the night tint (glowing pebbles, flashlight beams). */
  lights?: React.ReactNode;
};

const LAYOUTS: { back: [number, "r" | "p"][]; front: [number, "r" | "p", number][] }[] = [
  {
    back: [[120, "p"], [380, "r"], [640, "p"], [900, "r"], [1180, "p"], [1440, "r"], [1700, "p"]],
    front: [[60, "r", 1.25], [1860, "p", 1.2]],
  },
  {
    back: [[200, "r"], [470, "p"], [760, "r"], [1050, "p"], [1330, "r"], [1610, "p"], [1880, "r"]],
    front: [[1820, "r", 1.3], [80, "p", 1.2]],
  },
  {
    back: [[100, "r"], [330, "p"], [1560, "p"], [1800, "r"]],
    front: [[1880, "p", 1.25]],
  },
];

export const Forest: React.FC<ForestProps> = ({ night = 0, warm = 0, variant = 0, home = null, homeLit = 0, moonX = 1560, children, lights }) => {
  const frame = useCurrentFrame();
  const sky = interpolateColors(night, [0, 1], [interpolateColors(warm, [0, 1], [P.skyDay, P.skyWarm]), P.skyNight]);
  const L = LAYOUTS[variant];
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute" }}>
        <rect width={1920} height={1080} fill={sky} />
        <g opacity={1 - night}>
          <circle cx={300} cy={170} r={80} fill={C.sun} />
          <Cloud x={wrap(500 + frame * 0.5, 2300) - 200} y={160} s={1} />
          <Cloud x={wrap(1500 + frame * 0.35, 2300) - 200} y={110} s={0.8} />
        </g>
        <ellipse cx={500} cy={760} rx={900} ry={120} fill={P.far} />
        <ellipse cx={1500} cy={770} rx={800} ry={110} fill={P.far} />
        {L.back.map(([x, k], i) =>
          k === "r" ? <RoundTree key={i} x={x} y={GROUND_Y - 120} s={0.72} seed={i} tone={1} /> : <PineTree key={i} x={x} y={GROUND_Y - 120} s={0.72} seed={i} />,
        )}
        <rect x={0} y={770} width={1920} height={310} fill={P.ground} />
        <path d="M 0 990 Q 600 900 960 920 T 1920 900 L 1920 1000 Q 1400 1040 960 1020 T 0 1080 Z" fill={P.path} />
        <path d="M 0 990 Q 600 900 960 920 T 1920 900" stroke={P.pathEdge} strokeWidth={8} fill="none" />
        {home !== null ? <HomeHouse x={home} s={0.9} lit={homeLit} /> : null}
        <Mushroom x={variant === 1 ? 520 : 1260} y={850} />
        <Mushroom x={variant === 1 ? 560 : 1300} y={862} s={0.7} />
        <Flowers spots={[[220, 1040], [700, 1050], [1180, 1060], [1500, 1040], [1760, 1060]]} />
      </svg>
      {children}
      {L.front.map(([x, k, s], i) => (
        <svg key={i} viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {k === "r" ? <RoundTree x={x} y={1100} s={s} seed={i + 5} /> : <PineTree x={x} y={1100} s={s} seed={i + 5} />}
        </svg>
      ))}
      {night > 0 ? <AbsoluteFill style={{ backgroundColor: P.tint, opacity: night * 0.32 }} /> : null}
      {night > 0 ? (
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <Stars o={night} />
          <Moon x={moonX} y={interpolate(night, [0, 1], [420, 180], clamp)} o={night} />
        </svg>
      ) : null}
      {lights}
    </AbsoluteFill>
  );
};

/* ───────────────────────────── Gingerbread cottage ───────────────────────────── */

/** The gingerbread cottage, centre x, on the ground line. Door is left of centre; window right. */
export const GingerCottage: React.FC<{ x: number; s?: number; nibbled?: boolean; door?: number; glow?: number }> = ({ x, s = 1, nibbled, door = 0, glow = 0 }) => {
  const frame = useCurrentFrame();
  const drip = (x0: number, w: number) =>
    Array.from({ length: Math.floor(w / 40) }).map((_, i) => <ellipse key={i} cx={x0 + 20 + i * 40} cy={-468 + (i % 2) * 14} rx={16} ry={22 + (i % 2) * 10} fill={P.frost} />);
  return (
    <g style={{ translate: `${x}px ${GROUND_Y - 20}px`, scale: `${s}` }}>
      {glow > 0 ? <ellipse cx={0} cy={-260} rx={420} ry={340} fill={C.butter} opacity={glow * 0.35} /> : null}
      {/* candy-cane chimney */}
      <rect x={140} y={-600} width={56} height={160} rx={10} fill="#fff" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={140} y={-590 + i * 40} width={56} height={16} fill={P.candy1} />
      ))}
      {/* walls */}
      <rect x={-260} y={-400} width={520} height={400} rx={24} fill={P.ginger} />
      <path d="M -260 -330 L 260 -330 M -260 -200 L 260 -200" stroke={P.gingerDark} strokeWidth={6} opacity={0.4} />
      {/* frosting roof */}
      <path d="M -320 -380 Q -300 -420 -260 -440 L 0 -600 L 260 -440 Q 300 -420 320 -380 Z" fill={P.frost} />
      {drip(-320, 640)}
      <path d="M -260 -440 L 0 -600 L 260 -440" stroke={P.frostDark} strokeWidth={14} fill="none" strokeLinejoin="round" />
      {[[-150, -480, P.candy2], [-60, -530, P.candy3], [60, -530, P.candy1], [150, -480, P.candy4], [0, -470, P.candy2]].map(([cx, cy, c], i) => (
        <circle key={i} cx={cx as number} cy={cy as number} r={20} fill={c as string} />
      ))}
      {/* icing zigzag */}
      <path d={`M -260 -60 ${Array.from({ length: 13 }).map((_, i) => `L ${-260 + (i + 1) * 40} ${i % 2 ? -60 : -40}`).join(" ")}`} stroke={P.icing} strokeWidth={8} fill="none" strokeLinejoin="round" />
      {/* door (opens to the left) */}
      <path d="M -170 0 L -170 -190 Q -170 -250 -110 -250 Q -50 -250 -50 -190 L -50 0 Z" fill="#8F5E44" />
      <g style={{ scale: `${1 - door * 0.85} 1`, transformOrigin: "-170px 0px" }}>
        <path d="M -170 0 L -170 -190 Q -170 -250 -110 -250 Q -50 -250 -50 -190 L -50 0 Z" fill={P.candy4} />
        <path d="M -150 -40 L -150 -180 M -110 -40 L -110 -230 M -70 -40 L -70 -180" stroke="#fff" strokeWidth={8} opacity={0.6} strokeLinecap="round" />
        <circle cx={-72} cy={-110} r={12} fill={P.candy3} />
      </g>
      {/* window with candy panes and a windowsill */}
      <rect x={40} y={-290} width={170} height={150} rx={20} fill="#fff" />
      <rect x={52} y={-278} width={70} height={60} rx={10} fill={P.candy2} />
      <rect x={128} y={-278} width={70} height={60} rx={10} fill={P.candy3} />
      <rect x={52} y={-212} width={70} height={60} rx={10} fill={P.candy1} />
      <rect x={128} y={-212} width={70} height={60} rx={10} fill={P.candy4} />
      <rect x={24} y={-148} width={202} height={30} rx={12} fill={P.gingerDark} />
      <path d="M 24 -138 Q 125 -126 226 -138" stroke={P.icing} strokeWidth={8} fill="none" />
      {nibbled ? (
        <g>
          <circle cx={190} cy={-132} r={22} fill={P.ginger} />
          <circle cx={214} cy={-122} r={20} fill={P.ginger} />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={180 + i * 18} cy={-90 + ((frame / 2 + i * 7) % 20)} r={5} fill={P.gingerDark} opacity={0.6} />
          ))}
        </g>
      ) : null}
      {/* gumdrop path stones */}
      {[-150, -90].map((gx, i) => (
        <ellipse key={i} cx={gx} cy={14 + i * 12} rx={34} ry={12} fill={i ? P.candy1 : P.candy2} />
      ))}
    </g>
  );
};

/** A lollipop flower stuck in the ground. */
export const Lollipop: React.FC<{ x: number; y?: number; color: string; s?: number; seed?: number }> = ({ x, y = GROUND_Y + 10, color, s = 1, seed = 0 }) => {
  const frame = useCurrentFrame();
  return (
    <g style={{ translate: `${x}px ${y}px`, scale: `${s}`, rotate: `${Math.sin((frame + seed * 20) / 24) * 3}deg` }}>
      <rect x={-5} y={-170} width={10} height={170} rx={5} fill="#fff" />
      <circle cx={0} cy={-190} r={46} fill={color} />
      <path d="M 0 -190 m -30 0 a 30 30 0 1 1 30 30 a 18 18 0 1 1 -18 -18" stroke="#fff" strokeWidth={8} fill="none" opacity={0.7} />
    </g>
  );
};

export const Clearing: React.FC<{ cottageX?: number; nibbled?: boolean; door?: number; glow?: number; warm?: number; children?: React.ReactNode }> = ({
  cottageX = 1180,
  nibbled,
  door,
  glow,
  warm = 0.3,
  children,
}) => (
  <Forest variant={2} warm={warm}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
      <GingerCottage x={cottageX} nibbled={nibbled} door={door} glow={glow} />
      <Lollipop x={cottageX - 380} color={P.candy1} seed={1} />
      <Lollipop x={cottageX - 450} color={P.candy3} s={0.8} seed={2} />
      <Lollipop x={cottageX + 360} color={P.candy2} seed={3} />
      <Lollipop x={cottageX + 430} color={P.candy4} s={0.75} seed={4} />
    </svg>
    {children}
  </Forest>
);

/* ───────────────────────────── Kitchen ───────────────────────────── */

export const KITCHEN_DOOR_X = 1700;

export const Kitchen: React.FC<{ dusk?: number; door?: number; children?: React.ReactNode }> = ({ dusk = 0, door = 0, children }) => {
  const frame = useCurrentFrame();
  const outside = interpolateColors(dusk, [0, 1], [P.skyDay, "#F7C9B8"]);
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute" }}>
        <rect width={1920} height={1080} fill={P.wallpaper} />
        {Array.from({ length: 17 }).map((_, i) => (
          <rect key={i} x={i * 120} y={0} width={56} height={800} fill={P.stripe} />
        ))}
        {/* gingerbread beams */}
        <rect x={0} y={0} width={1920} height={60} fill={P.ginger} />
        <path d={`M 0 60 ${Array.from({ length: 48 }).map((_, i) => `Q ${i * 40 + 20} ${i % 2 ? 76 : 92} ${(i + 1) * 40} 60`).join(" ")}`} fill={P.icing} />
        {/* round window */}
        <circle cx={760} cy={300} r={130} fill={outside} stroke={P.ginger} strokeWidth={26} />
        <path d="M 630 300 L 890 300 M 760 170 L 760 430" stroke={P.ginger} strokeWidth={12} />
        <circle cx={700} cy={250} r={24} fill={interpolateColors(dusk, [0, 1], [C.sun, "#FFB38A"])} />
        {/* gumdrop shelf */}
        <rect x={180} y={330} width={380} height={22} rx={8} fill={P.shelf} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i} style={{ translate: `${230 + i * 90}px 330px` }}>
            <rect x={-30} y={-100} width={60} height={100} rx={14} fill="#fff" opacity={0.85} />
            <rect x={-30} y={-110} width={60} height={20} rx={8} fill={[P.candy1, P.candy2, P.candy3, P.candy4][i]} />
            {[0, 1, 2].map((k) => (
              <path key={k} d={`M ${-18 + k * 18} -14 q 9 -30 18 0 z`} fill={[P.candy1, P.candy2, P.candy3, P.candy4][(i + k) % 4]} />
            ))}
          </g>
        ))}
        {/* floor */}
        <rect x={0} y={800} width={1920} height={280} fill={P.floor} />
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={i} x1={i * 240} y1={800} x2={i * 240 - 120} y2={1080} stroke={P.floorDark} strokeWidth={6} />
        ))}
        <ellipse cx={980} cy={960} rx={360} ry={70} fill={C.lavender} opacity={0.8} />
        <ellipse cx={980} cy={960} rx={300} ry={52} fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="20 16" opacity={0.7} />
        {/* front door */}
        <rect x={KITCHEN_DOOR_X - 110} y={380} width={220} height={430} rx={20} fill={interpolateColors(dusk, [0, 1], ["#CDEFD4", "#F9D6C4"])} />
        <g style={{ scale: `${1 - door * 0.85} 1`, transformOrigin: `${KITCHEN_DOOR_X + 110}px 0px` }}>
          <rect x={KITCHEN_DOOR_X - 110} y={380} width={220} height={430} rx={20} fill={P.candy4} />
          <path d={`M ${KITCHEN_DOOR_X - 60} 420 L ${KITCHEN_DOOR_X - 60} 780 M ${KITCHEN_DOOR_X} 420 L ${KITCHEN_DOOR_X} 780 M ${KITCHEN_DOOR_X + 60} 420 L ${KITCHEN_DOOR_X + 60} 780`} stroke="#fff" strokeWidth={10} opacity={0.5} strokeLinecap="round" />
          <circle cx={KITCHEN_DOOR_X - 80} cy={610} r={14} fill={P.candy3} />
        </g>
        <rect x={KITCHEN_DOOR_X - 130} y={360} width={260} height={30} rx={12} fill={P.ginger} />
        {/* hanging candy garland */}
        {Array.from({ length: 9 }).map((_, i) => (
          <circle key={i} cx={1000 + i * 70} cy={150 + Math.sin(i / 1.4) * 26 + Math.sin((frame + i * 10) / 30) * 3} r={14} fill={[P.candy1, P.candy2, P.candy3][i % 3]} />
        ))}
      </svg>
      {children}
    </AbsoluteFill>
  );
};

/** Granny's rocking chair (back view from the front), seat at about GROUND_Y-190. Centre x. */
export const RockingChair: React.FC<{ x: number; rock?: number; front?: boolean }> = ({ x, rock = 0, front }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <g style={{ translate: `${x}px ${GROUND_Y}px`, rotate: `${rock}deg`, transformOrigin: `${x}px ${GROUND_Y}px` }}>
      {front ? (
        <>
          <rect x={-170} y={-210} width={340} height={44} rx={18} fill={P.candy1} />
          <path d="M -180 -170 L -150 -10 M 180 -170 L 150 -10" stroke={P.gingerDark} strokeWidth={20} strokeLinecap="round" />
          <path d="M -240 -10 Q 0 30 240 -10" stroke={P.ginger} strokeWidth={22} fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M -170 -200 L -180 -560 Q 0 -620 180 -560 L 170 -200 Z" fill={P.ginger} />
          <path d="M -120 -260 L -126 -520 M 0 -260 L 0 -560 M 120 -260 L 126 -520" stroke={P.gingerDark} strokeWidth={16} strokeLinecap="round" />
          <rect x={-110} y={-480} width={220} height={140} rx={30} fill={P.frost} />
        </>
      )}
    </g>
  </svg>
);

/* ───────────────────────────── Stream ───────────────────────────── */

/** Where the water starts and ends along the feet line (left bank | water | right bank). */
export const WATER_L = 620;
export const WATER_R = 1300;

export const Stream: React.FC<{ warm?: number; children?: React.ReactNode }> = ({ warm = 0.5, children }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute" }}>
        <rect width={1920} height={1080} fill={interpolateColors(warm, [0, 1], [P.skyDay, P.skyWarm])} />
        <circle cx={1600} cy={240} r={80} fill="#FFD2A8" />
        <Cloud x={wrap(300 + frame * 0.4, 2300) - 200} y={150} s={0.9} />
        <ellipse cx={500} cy={720} rx={900} ry={110} fill={P.far} />
        <ellipse cx={1500} cy={730} rx={800} ry={100} fill={P.far} />
        {[[140, "p"], [380, "r"], [1560, "r"], [1820, "p"]].map(([x, k], i) =>
          k === "r" ? <RoundTree key={i} x={x as number} y={GROUND_Y - 110} s={0.66} seed={i} tone={1} /> : <PineTree key={i} x={x as number} y={GROUND_Y - 110} s={0.66} seed={i} />,
        )}
        <rect x={0} y={760} width={1920} height={320} fill={P.ground} />
        {/* the stream flows towards us between two grassy banks */}
        <path d={`M ${WATER_L + 120} 760 L ${WATER_R - 120} 760 Q ${WATER_R - 40} 900 ${WATER_R + 60} 1080 L ${WATER_L - 60} 1080 Q ${WATER_L + 40} 900 ${WATER_L + 120} 760 Z`} fill={P.water} />
        <path d={`M ${WATER_L + 120} 760 Q ${WATER_L + 40} 900 ${WATER_L - 60} 1080`} stroke={P.groundDark} strokeWidth={14} fill="none" />
        <path d={`M ${WATER_R - 120} 760 Q ${WATER_R - 40} 900 ${WATER_R + 60} 1080`} stroke={P.groundDark} strokeWidth={14} fill="none" />
        {Array.from({ length: 10 }).map((_, i) => {
          const y = 790 + ((i * 53 + frame * 1.1) % 280);
          const x = WATER_L + 120 + (i % 3) * 170 + (y - 760) * (i % 2 ? 0.1 : -0.05);
          return <path key={i} d={`M ${x} ${y} q 30 -12 60 0 t 60 0`} stroke={P.ripple} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.9} />;
        })}
        {[[160, 1000], [420, 1050], [1500, 1040], [1780, 1000]].map(([x, y], i) => (
          <g key={i} style={{ translate: `${x}px ${y}px` }}>
            <path d="M -20 0 Q -26 -50 -10 -70 M 0 0 Q 0 -60 6 -80 M 20 0 Q 26 -40 14 -60" stroke={P.pineDark} strokeWidth={8} fill="none" strokeLinecap="round" />
          </g>
        ))}
        <Flowers spots={[[300, 1040], [1660, 1050]]} />
      </svg>
      {children}
    </AbsoluteFill>
  );
};
