/**
 * The Fox and the Stork — flat pastel characters and props (inline SVG, frame-driven).
 * Characters face right by default (`flip` faces them left); feet sit at the bottom of
 * their 400×400 box. Finn is a peachy-orange fox with a cream muzzle and a fluffy tail;
 * Stella is a lilac-white stork with a mint scarf, long pink legs and a long coral beak.
 */

import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, clamp, place, type Placed } from "../../kit";

/** Story-specific pastel colours. */
export const FC = {
  fur: "#F4A273",
  furDark: "#E08A5C",
  furLight: "#FFF1E2",
  sock: "#9C6E66",
  earIn: "#F9C3B8",
  stork: "#E7E1F4",
  storkBelly: "#F6F3FB",
  storkWing: "#D2C8EC",
  storkTip: "#8E86B6",
  beak: "#F59A6C",
  beakDark: "#E27F52",
  legs: "#F3A08A",
  scarf: "#8FD8C2",
  scarfDark: "#6FC4AC",
  plate: "#FFFFFF",
  plateRim: "#9ED2E8",
  soup: "#FFC774",
  soupDark: "#F5AE4E",
  glass: "#E6F6FB",
  glassEdge: "#9FD1E6",
  smoothie: "#E98BB5",
  smoothieTop: "#F5B5D2",
  robot: "#CDEBF3",
  robotDark: "#A6D4E3",
  robotFace: "#6A5A7C",
  led: "#A8F0CE",
  ledPink: "#F7B6CB",
  basket: "#E2B784",
  basketDark: "#C99A64",
  phone: "#6C5C86",
  screen: "#DFF3FA",
};

/** Convert a point in a character's 400×400 space to composition pixels. */
export const toScene = (p: Placed, v: { x: number; y: number }) => {
  const size = p.size ?? 200;
  const vx = p.flip ? 400 - v.x : v.x;
  return { x: p.x - size / 2 + (vx * size) / 400, y: p.y - size + (v.y * size) / 400 };
};

const limb = (x1: number, y1: number, x2: number, y2: number, color: string, w: number) => (
  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={w} strokeLinecap="round" />
);

type Eyes = "open" | "happy" | "wide" | "worried" | "sly" | "sad";

const Eye: React.FC<{ cx: number; cy: number; r: number; kind: Eyes; blink: boolean; brow: string }> = ({ cx, cy, r, kind, blink, brow }) => {
  if (kind === "happy" || blink)
    return <path d={`M ${cx - r} ${cy + 3} Q ${cx} ${cy - r} ${cx + r} ${cy + 3}`} stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />;
  const rr = kind === "wide" ? r * 1.2 : r;
  return (
    <g>
      <circle cx={cx} cy={cy} r={rr + 5} fill="#fff" />
      <circle cx={cx + 2} cy={cy + (kind === "sad" ? 3 : 0)} r={rr} fill={C.ink} />
      <circle cx={cx + 6} cy={cy - 4} r={rr * 0.33} fill="#fff" />
      {kind === "sly" ? <path d={`M ${cx - rr - 6} ${cy - 2} L ${cx + rr + 6} ${cy - 6} L ${cx + rr + 6} ${cy - rr - 10} L ${cx - rr - 6} ${cy - rr - 8} Z`} fill={brow} /> : null}
      {kind === "worried" || kind === "sad" ? (
        <path d={`M ${cx - rr - 4} ${cy - rr - 8} L ${cx + rr + 2} ${cy - rr - 16}`} stroke={C.ink} strokeWidth={5} strokeLinecap="round" opacity={0.7} />
      ) : null}
    </g>
  );
};

/* ───────────────────────────── Finn the fox ───────────────────────────── */

export type FoxPose = "stand" | "wave" | "phone" | "stir" | "lick" | "hold" | "cheer" | "eat" | "drink";

export type FoxProps = Placed & {
  pose?: FoxPose;
  /** Walk cycle 0..1 strength. */
  walk?: number;
  mouthOpen?: number;
  eyes?: Eyes;
  /** Head rotation in degrees (+ = nose down). */
  headTilt?: number;
  /** Ears droop 0..1. */
  earsDown?: number;
  tongue?: boolean;
  /** A smoothie bottle stuck on his nose: 0 none, 1 on. `bottleTilt` waggles it. */
  noseBottle?: number;
  bottleTilt?: number;
  seed?: number;
};

export const Fox: React.FC<FoxProps> = (props) => {
  const frame = useCurrentFrame();
  const { pose = "stand", walk = 0, mouthOpen = 0, eyes = "open", headTilt = 0, earsDown = 0, tongue, noseBottle = 0, bottleTilt = 0, seed = 0 } = props;
  const f = frame + seed * 9;
  const breathe = 1 + Math.sin(f / 15) * 0.02;
  const blink = (eyes === "open" || eyes === "wide") && (f + 41) % 96 < 4;
  const step = Math.sin(f / 3.2);
  const bounce = walk ? -Math.abs(step) * 16 * walk : 0;
  const cheer = pose === "cheer" ? -Math.abs(Math.sin(f / 5)) * 22 : 0;
  const tailSway = Math.sin(f / 10) * 8 + (pose === "cheer" ? Math.sin(f / 3) * 14 : 0);
  const lick = pose === "lick" ? Math.sin(f / 2.2) : 0;
  const tilt = headTilt + (pose === "lick" ? 24 + lick * 4 : 0) + (pose === "eat" ? 18 : 0);
  const talk = mouthOpen;

  // arms: [shoulder, hand] for back (left) and front (right)
  let backHand = { x: 150, y: 330 };
  let frontHand = { x: 250, y: 330 };
  if (pose === "wave") frontHand = { x: 290 + Math.sin(f / 4) * 14, y: 170 };
  if (pose === "cheer") {
    backHand = { x: 110, y: 170 + Math.sin(f / 4) * 10 };
    frontHand = { x: 290, y: 170 - Math.sin(f / 4) * 10 };
  }
  if (pose === "phone") frontHand = { x: 286, y: 236 };
  if (pose === "stir") frontHand = { x: 300 + Math.cos(f / 4) * 16, y: 270 + Math.sin(f / 4) * 6 };
  if (pose === "hold" || pose === "eat") frontHand = { x: 292, y: 280 };
  if (pose === "drink") {
    frontHand = { x: 300, y: 214 };
    backHand = { x: 270, y: 232 };
  }

  const legA = walk ? step * 14 * walk : 0;

  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `0px ${bounce + cheer}px` }}>
          {/* tail */}
          <g style={{ rotate: `${tailSway}deg`, transformOrigin: "140px 320px" }}>
            <path d="M 150 330 Q 50 350 26 250 Q 18 176 78 150 Q 70 230 156 290 Z" fill={FC.fur} />
            <path d="M 78 150 Q 34 166 26 226 Q 50 214 66 196 Q 64 172 78 150 Z" fill={FC.furLight} />
          </g>
          {/* legs */}
          <rect x={158 - legA} y={330} width={36} height={58} rx={16} fill={FC.furDark} />
          <rect x={210 + legA} y={330} width={36} height={58} rx={16} fill={FC.furDark} />
          <ellipse cx={176 - legA} cy={388} rx={24} ry={12} fill={FC.sock} />
          <ellipse cx={232 + legA} cy={388} rx={24} ry={12} fill={FC.sock} />
          {/* back arm */}
          {limb(166, 246, backHand.x, backHand.y, FC.furDark, 26)}
          <circle cx={backHand.x} cy={backHand.y} r={16} fill={FC.sock} />
          {/* body */}
          <g style={{ scale: `1 ${breathe}`, transformOrigin: "200px 360px" }}>
            <ellipse cx={200} cy={282} rx={72} ry={80} fill={FC.fur} />
            <ellipse cx={214} cy={300} rx={44} ry={58} fill={FC.furLight} />
          </g>
          {/* head */}
          <g style={{ rotate: `${tilt}deg`, transformOrigin: "206px 214px" }}>
            {/* ears */}
            <g style={{ rotate: `${-earsDown * 50}deg`, transformOrigin: "160px 110px" }}>
              <path d="M 136 124 L 146 26 L 200 96 Z" fill={FC.furDark} />
              <path d="M 150 110 L 154 52 L 186 98 Z" fill={FC.earIn} />
            </g>
            <g style={{ rotate: `${earsDown * 50}deg`, transformOrigin: "250px 104px" }}>
              <path d="M 210 92 L 256 20 L 276 116 Z" fill={FC.fur} />
              <path d="M 226 94 L 254 46 L 264 106 Z" fill={FC.earIn} />
            </g>
            <circle cx={206} cy={160} r={80} fill={FC.fur} />
            {/* white cheeks + muzzle */}
            <path d="M 136 190 Q 170 236 230 226 Q 300 220 334 192 Q 320 160 262 156 Q 220 160 200 186 Q 170 196 136 190 Z" fill={FC.furLight} />
            <path d="M 244 150 Q 312 160 336 186 L 262 182 Z" fill={FC.fur} />
            <circle cx={334} cy={186} r={14} fill={C.ink} />
            <circle cx={330} cy={181} r={4} fill="#fff" opacity={0.7} />
            <Eye cx={214} cy={142} r={13} kind={eyes} blink={blink} brow={FC.fur} />
            <Eye cx={262} cy={138} r={13} kind={eyes} blink={blink} brow={FC.fur} />
            <circle cx={186} cy={186} r={14} fill={C.pinkDark} opacity={0.35} />
            {/* mouth */}
            {talk > 0.15 || tongue ? (
              <g>
                <ellipse cx={290} cy={212} rx={18} ry={6 + Math.max(talk, tongue ? 0.6 : 0) * 12} fill={C.ink} />
                {tongue ? <ellipse cx={298} cy={228 + lick * 6} rx={13} ry={18} fill={C.pinkDark} /> : null}
              </g>
            ) : (
              <path d={eyes === "sad" ? "M 274 220 Q 292 208 310 220" : "M 270 208 Q 290 224 312 206"} stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
            )}
            {noseBottle > 0 ? (
              <g style={{ translate: "334px 186px", rotate: `${62 + bottleTilt}deg`, opacity: noseBottle }}>
                {/* bottle: its mouth over the nose, body pointing up-right */}
                <rect x={-14} y={-76} width={28} height={70} rx={10} fill={FC.glass} opacity={0.85} stroke={FC.glassEdge} strokeWidth={4} />
                <rect x={-30} y={-176} width={60} height={110} rx={22} fill={FC.glass} stroke={FC.glassEdge} strokeWidth={4} />
                <rect x={-24} y={-172} width={48} height={70} rx={18} fill={FC.smoothie} />
                <rect x={-18} y={-14} width={36} height={26} rx={9} fill={FC.glass} opacity={0.75} stroke={FC.glassEdge} strokeWidth={4} />
              </g>
            ) : null}
          </g>
          {/* front arm */}
          {limb(236, 246, frontHand.x, frontHand.y, FC.fur, 28)}
          <circle cx={frontHand.x} cy={frontHand.y} r={17} fill={FC.sock} />
          {pose === "phone" ? (
            <g style={{ translate: `${frontHand.x + 4}px ${frontHand.y - 40}px`, rotate: "-8deg" }}>
              <rect x={-24} y={-44} width={48} height={84} rx={10} fill={FC.phone} />
              <rect x={-18} y={-36} width={36} height={64} rx={6} fill={FC.screen} />
              <circle cx={0} cy={-6} r={10} fill={FC.storkWing} />
            </g>
          ) : null}
          {pose === "stir" ? (
            <g style={{ translate: `${frontHand.x}px ${frontHand.y}px`, rotate: "20deg" }}>
              <rect x={-6} y={-10} width={12} height={110} rx={6} fill="#D9B48A" />
              <ellipse cx={0} cy={104} rx={18} ry={12} fill="#D9B48A" />
            </g>
          ) : null}
        </g>
      </svg>
    </div>
  );
};

/* ───────────────────────────── Stella the stork ───────────────────────────── */

export type StorkPose = "stand" | "wave" | "hold" | "peck" | "sip" | "cheer" | "phone" | "clap";

export type StorkProps = Placed & {
  pose?: StorkPose;
  walk?: number;
  /** Neck bend in degrees (+ = beak down). Added to the pose's own bend. */
  neck?: number;
  mouthOpen?: number;
  eyes?: Eyes;
  /** Holding a bouquet. */
  flowers?: boolean;
  seed?: number;
};

/** Neck pivot and beak tip, in the stork's 400×400 space. */
const NECK = { x: 236, y: 206 };
const TIP = { x: 398, y: 98 };

/** Where the beak tip is in composition pixels for a given total neck bend. */
export const storkBeakTip = (p: Placed, neckDeg: number) => {
  const a = (neckDeg * Math.PI) / 180;
  const dx = TIP.x - NECK.x;
  const dy = TIP.y - NECK.y;
  return toScene(p, { x: NECK.x + dx * Math.cos(a) - dy * Math.sin(a), y: NECK.y + dx * Math.sin(a) + dy * Math.cos(a) });
};

export const Stork: React.FC<StorkProps> = (props) => {
  const frame = useCurrentFrame();
  const { pose = "stand", walk = 0, neck = 0, mouthOpen = 0, eyes = "open", flowers, seed = 0 } = props;
  const f = frame + seed * 13;
  const breathe = 1 + Math.sin(f / 16) * 0.02;
  const blink = (eyes === "open" || eyes === "wide") && (f + 23) % 104 < 4;
  const step = Math.sin(f / 3.6);
  const bob = walk ? -Math.abs(step) * 12 * walk : 0;
  const cheer = pose === "cheer" ? -Math.abs(Math.sin(f / 5)) * 20 : 0;
  const peckBob = pose === "peck" ? Math.max(0, Math.sin(f / 2.4)) * 6 : 0;
  const sipBob = pose === "sip" ? Math.sin(f / 3) * 2 : 0;
  const bend = neck + peckBob + sipBob;
  const flap = Math.sin(f / 3);
  let wing = 0;
  if (pose === "wave") wing = -60 + flap * 14;
  if (pose === "cheer") wing = -80 + flap * 22;
  if (pose === "clap") wing = -30 + Math.abs(flap) * -30;
  if (pose === "hold" || pose === "phone") wing = -28;
  const legSwing = walk ? step * 12 * walk : 0;

  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `0px ${bob + cheer}px` }}>
          {/* legs */}
          <g style={{ rotate: `${legSwing}deg`, transformOrigin: "184px 270px" }}>
            {limb(184, 266, 182, 388, FC.legs, 10)}
            <path d="M 160 392 L 182 386 L 204 392" stroke={FC.legs} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <g style={{ rotate: `${-legSwing}deg`, transformOrigin: "212px 270px" }}>
            {limb(212, 266, 216, 388, FC.legs, 10)}
            <path d="M 194 392 L 216 386 L 238 392" stroke={FC.legs} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          {/* tail feathers */}
          <path d="M 110 214 L 36 236 Q 30 252 52 254 L 46 272 Q 62 280 80 264 L 122 246 Z" fill={FC.storkTip} />
          {/* body */}
          <g style={{ scale: `1 ${breathe}`, transformOrigin: "180px 280px" }}>
            <ellipse cx={180} cy={222} rx={92} ry={64} fill={FC.stork} />
            <ellipse cx={214} cy={242} rx={50} ry={38} fill={FC.storkBelly} />
          </g>
          {/* neck + head */}
          <g style={{ rotate: `${bend}deg`, transformOrigin: `${NECK.x}px ${NECK.y}px` }}>
            <path d={`M ${NECK.x - 8} ${NECK.y + 10} Q 252 150 266 96`} stroke={FC.stork} strokeWidth={36} fill="none" strokeLinecap="round" />
            {/* scarf */}
            <ellipse cx={240} cy={176} rx={30} ry={17} fill={FC.scarf} style={{ rotate: "-20deg", transformOrigin: "240px 176px" }} />
            <path d="M 226 182 L 206 222 L 226 220 L 236 188 Z" fill={FC.scarfDark} />
            <circle cx={274} cy={86} r={42} fill={FC.stork} />
            {/* tiny crest */}
            <path d="M 250 52 Q 244 30 262 40 Q 262 24 276 40" stroke={FC.storkTip} strokeWidth={7} fill="none" strokeLinecap="round" />
            <Eye cx={286} cy={76} r={11} kind={eyes} blink={blink} brow={FC.stork} />
            <circle cx={268} cy={104} r={11} fill={C.pinkDark} opacity={0.35} />
            {/* beak: lower jaw opens */}
            <g style={{ rotate: `${mouthOpen * 16}deg`, transformOrigin: "304px 98px" }}>
              <path d={`M 304 94 L ${TIP.x} ${TIP.y + 2} Q 350 112 304 108 Z`} fill={FC.beakDark} />
            </g>
            <path d={`M 302 74 Q 360 82 ${TIP.x} ${TIP.y} L 304 98 Z`} fill={FC.beak} />
          </g>
          {/* wing */}
          <g style={{ rotate: `${wing}deg`, transformOrigin: "200px 196px" }}>
            <path d="M 204 190 Q 150 176 100 206 Q 84 236 110 248 Q 170 252 214 222 Z" fill={FC.storkWing} />
            <path d="M 100 206 Q 84 236 110 248 Q 116 230 128 214 Z" fill={FC.storkTip} />
            {flowers ? (
              <g style={{ translate: "212px 196px", rotate: `${-wing}deg` }}>
                <path d="M -6 0 L -18 -60 M 0 0 L 0 -66 M 6 0 L 18 -58" stroke="#8FCFA0" strokeWidth={6} strokeLinecap="round" />
                <circle cx={-18} cy={-64} r={14} fill="#F7A8C4" />
                <circle cx={0} cy={-72} r={15} fill="#FFD86B" />
                <circle cx={18} cy={-62} r={14} fill="#C9B6F0" />
                <path d="M -16 -6 L 16 -6 L 8 18 L -8 18 Z" fill={FC.scarf} />
              </g>
            ) : null}
            {pose === "phone" ? (
              <g style={{ translate: "224px 190px", rotate: `${-wing - 6}deg` }}>
                <rect x={-22} y={-78} width={46} height={80} rx={10} fill={FC.phone} />
                <rect x={-16} y={-70} width={34} height={60} rx={6} fill={FC.screen} />
              </g>
            ) : null}
          </g>
        </g>
      </svg>
    </div>
  );
};

/* ───────────────────────────── Props ───────────────────────────── */

/** A trendy, very flat plate seen slightly from above. Centre-bottom at (x, y), width w. `soup` 0..1. */
export const FlatPlate: React.FC<{ x: number; y: number; w?: number; soup?: number; ripple?: boolean }> = ({ x, y, w = 200, soup = 0, ripple }) => {
  const frame = useCurrentFrame();
  const wob = ripple ? Math.sin(frame / 3) * 0.04 : 0;
  return (
    <div style={place({ x, y: y + w * 0.06, size: w })}>
      <svg viewBox="0 0 100 100" width="100%" height="100%" style={{ overflow: "visible" }}>
        <ellipse cx={50} cy={82} rx={50} ry={12} fill={FC.plateRim} />
        <ellipse cx={50} cy={80} rx={48} ry={11} fill={FC.plate} />
        <ellipse cx={50} cy={80} rx={40} ry={8} fill="none" stroke={FC.plateRim} strokeWidth={1.4} strokeDasharray="3 4" />
        {soup > 0 ? <ellipse cx={50} cy={80} rx={36 * soup * (1 + wob)} ry={6.4 * soup} fill={FC.soup} /> : null}
        {soup > 0.4 ? <ellipse cx={40} cy={78.5} rx={8 * soup} ry={1.6} fill="#fff" opacity={0.6} /> : null}
      </svg>
    </div>
  );
};

/** A tall, skinny glass bottle. Centre-bottom at (x, y), height h. `level` 0..1 of smoothie. */
export const TallBottle: React.FC<{ x: number; y: number; h?: number; level?: number; rotate?: number }> = ({ x, y, h = 260, level = 0.85, rotate = 0 }) => {
  const top = 98 - level * 78;
  return (
    <div style={place({ x, y, size: h, rotate })}>
      <svg viewBox="0 0 100 100" width="100%" height="100%" style={{ overflow: "visible" }}>
        <defs>
          <clipPath id={`bottle-${Math.round(x)}-${Math.round(h)}`}>
            <path d="M 44 2 L 56 2 L 56 30 Q 66 36 66 46 L 66 94 Q 66 100 60 100 L 40 100 Q 34 100 34 94 L 34 46 Q 34 36 44 30 Z" />
          </clipPath>
        </defs>
        <path d="M 44 2 L 56 2 L 56 30 Q 66 36 66 46 L 66 94 Q 66 100 60 100 L 40 100 Q 34 100 34 94 L 34 46 Q 34 36 44 30 Z" fill={FC.glass} opacity={0.8} />
        <g clipPath={`url(#bottle-${Math.round(x)}-${Math.round(h)})`}>
          <rect x={30} y={top} width={40} height={110} fill={FC.smoothie} />
          <rect x={30} y={top} width={40} height={2.4} fill={FC.smoothieTop} />
        </g>
        <path d="M 39 48 L 39 90" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" opacity={0.8} />
        <path d="M 44 2 L 56 2 L 56 30 Q 66 36 66 46 L 66 94 Q 66 100 60 100 L 40 100 Q 34 100 34 94 L 34 46 Q 34 36 44 30 Z" fill="none" stroke={FC.glassEdge} strokeWidth={1.6} />
        <rect x={42.5} y={0} width={15} height={4} rx={2} fill={FC.glassEdge} />
      </svg>
    </div>
  );
};

/** A tall jar (Stella's picnic drink) and a wide bowl (Finn's), centre-bottom at (x, y). */
export const PicnicJar: React.FC<{ x: number; y: number; h?: number; pop?: number }> = ({ x, y, h = 200, pop = 1 }) => (
  <div style={place({ x, y, size: h * interpolate(pop, [0, 0.7, 1], [0, 1.15, 1], clamp) })}>
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <rect x={34} y={10} width={32} height={88} rx={10} fill={FC.glass} />
      <rect x={37} y={30} width={26} height={65} rx={8} fill="#FFC774" />
      <rect x={31} y={4} width={38} height={10} rx={4} fill={FC.scarf} />
      <path d="M 40 36 L 40 88" stroke="#fff" strokeWidth={2.4} opacity={0.7} strokeLinecap="round" />
    </svg>
  </div>
);

export const PicnicBowl: React.FC<{ x: number; y: number; w?: number; pop?: number }> = ({ x, y, w = 200, pop = 1 }) => (
  <div style={place({ x, y: y + w * 0.36, size: w * interpolate(pop, [0, 0.7, 1], [0, 1.15, 1], clamp) })}>
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <ellipse cx={50} cy={50} rx={46} ry={10} fill="#F6B3A9" />
      <path d="M 4 50 Q 10 66 50 66 Q 90 66 96 50 Z" fill="#F6B3A9" />
      <ellipse cx={50} cy={50} rx={40} ry={7} fill={FC.soup} />
      <path d="M 30 48 Q 34 44 38 48 M 56 47 Q 60 43 64 47" stroke="#fff" strokeWidth={1.6} fill="none" opacity={0.7} />
    </svg>
  </div>
);

/** A little delivery robot carrying a picnic basket. */
export const Robot: React.FC<Placed & { rolling?: boolean; love?: boolean; basket?: boolean; seed?: number }> = (props) => {
  const frame = useCurrentFrame();
  const { rolling, love, basket = true, seed = 0 } = props;
  const f = frame + seed * 5;
  const bob = rolling ? Math.sin(f / 2.5) * 3 : Math.sin(f / 16) * 2;
  const spin = rolling ? f * 14 : 0;
  const flash = (f + 10) % 40 < 20;
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        {[120, 200, 280].map((cx) => (
          <g key={cx} style={{ translate: `${cx}px 362px`, rotate: `${spin}deg` }}>
            <circle r={30} fill={C.ink} opacity={0.82} />
            <circle r={12} fill={FC.robotDark} />
            <rect x={-3} y={-26} width={6} height={12} fill={FC.robotDark} />
          </g>
        ))}
        <g style={{ translate: `0px ${bob}px` }}>
          <line x1={120} y1={190} x2={120} y2={92} stroke={FC.robotDark} strokeWidth={7} strokeLinecap="round" />
          <path d={`M 122 94 Q 156 ${100 + Math.sin(f / 4) * 8} 180 ${106 + Math.sin(f / 4 + 1) * 6} L 122 128 Z`} fill="#F6B3A9" />
          <rect x={74} y={192} width={256} height={148} rx={44} fill={FC.robot} />
          <rect x={74} y={304} width={256} height={36} rx={18} fill={FC.robotDark} />
          <rect x={222} y={214} width={90} height={76} rx={24} fill={FC.robotFace} />
          {love
            ? [246, 290].map((cx) => (
                <path key={cx} d={`M ${cx} 264 C ${cx - 15} 252, ${cx - 13} 236, ${cx} 244 C ${cx + 13} 236, ${cx + 15} 252, ${cx} 264 Z`} fill={FC.ledPink} />
              ))
            : [248, 290].map((cx) => <rect key={cx} x={cx - 8} y={236} width={16} height={24} rx={8} fill={FC.led} />)}
          <path d="M 254 276 Q 268 284 282 276" stroke={FC.led} strokeWidth={4} fill="none" strokeLinecap="round" />
          {[108, 146, 184].map((cx, i) => (
            <circle key={cx} cx={cx} cy={242} r={10} fill={flash === (i % 2 === 0) ? FC.led : FC.robotDark} />
          ))}
          {basket ? (
            <g>
              <path d="M 150 176 Q 202 100 254 176" stroke={FC.basketDark} strokeWidth={10} fill="none" />
              <path d="M 130 170 L 274 170 L 262 200 L 142 200 Z" fill={FC.basket} />
              <path d="M 140 178 L 266 178 M 146 190 L 260 190" stroke={FC.basketDark} strokeWidth={4} />
              <path d="M 134 170 L 160 154 L 186 170 L 212 154 L 238 170 L 264 154 L 270 170 Z" fill="#F7B6CB" />
            </g>
          ) : null}
        </g>
      </svg>
    </div>
  );
};

/** A cooking pot on a little camping stove. Centre-bottom at (x, y). */
export const Stove: React.FC<{ x: number; y: number; size?: number; steam?: boolean }> = ({ x, y, size = 260, steam = true }) => {
  const frame = useCurrentFrame();
  return (
    <div style={place({ x, y, size })}>
      <svg viewBox="0 0 100 100" width="100%" height="100%" style={{ overflow: "visible" }}>
        <rect x={14} y={62} width={72} height={38} rx={6} fill="#B9C7E8" />
        <rect x={20} y={70} width={14} height={8} rx={3} fill="#8E9CC4" />
        <rect x={10} y={56} width={80} height={8} rx={4} fill="#8E9CC4" />
        <path d="M 22 30 L 78 30 L 74 56 L 26 56 Z" fill="#F6B3A9" />
        <rect x={18} y={26} width={64} height={8} rx={4} fill="#E596AE" />
        <ellipse cx={50} cy={28} rx={26} ry={3} fill={FC.soup} />
        {steam
          ? [36, 50, 64].map((sx, i) => {
              const t = ((frame + i * 13) % 40) / 40;
              return (
                <path
                  key={sx}
                  d={`M ${sx} ${22 - t * 20} q 5 -5 0 -10 q -5 -5 0 -10`}
                  stroke="#fff"
                  strokeWidth={3}
                  fill="none"
                  strokeLinecap="round"
                  opacity={0.9 * (1 - t)}
                />
              );
            })
          : null}
      </svg>
    </div>
  );
};
