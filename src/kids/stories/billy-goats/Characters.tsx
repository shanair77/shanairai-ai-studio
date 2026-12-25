/**
 * The Three Billy Goats Gruff — flat characters (inline SVG, frame-driven), feet at the
 * bottom of a 400×400 box (see `place()`). Goats face right (`flip` faces them left);
 * Grumbo the troll faces the viewer: mossy, round and grumpy, never scary.
 */

import React from "react";
import { useCurrentFrame } from "remotion";
import { C, place, type Placed } from "../../kit";

export const BG = {
  troll: "#7FB9A6",
  trollDark: "#5F9C8A",
  trollLight: "#B5DDCF",
  hair: "#E98A4E",
  vest: "#8C7CC4",
  horn: "#E8C987",
  hoof: "#6E5A66",
  muzzle: "#FFE4D6",
  helmet: ["#F0507A", "#4FA8E0", "#F5B52E"],
  wheel: "#5E4B6E",
  wood: "#D7A46E",
  woodDark: "#A9774A",
  water: "#8FCDEB",
  waterDark: "#6DB6DD",
  rock: "#C3B7C9",
  rockDark: "#A596AE",
};

export type Eyes = "open" | "happy" | "wide" | "sad";
export type GoatKind = "little" | "middle" | "big";

const COATS: Record<GoatKind, { fur: string; dark: string; scarf: string; helmet: string }> = {
  little: { fur: "#FFFFFF", dark: "#E4DDEA", scarf: BG.helmet[0], helmet: BG.helmet[0] },
  middle: { fur: "#E5B988", dark: "#C9976A", scarf: BG.helmet[1], helmet: BG.helmet[1] },
  big: { fur: "#B9ADC9", dark: "#998BAE", scarf: BG.helmet[2], helmet: BG.helmet[2] },
};

const Eye: React.FC<{ x: number; y: number; r: number; kind: Eyes; blink: boolean }> = ({ x, y, r, kind, blink }) => {
  if (kind === "happy") return <path d={`M ${x - r} ${y + 4} Q ${x} ${y - r * 1.2} ${x + r} ${y + 4}`} stroke={C.ink} strokeWidth={7} fill="none" strokeLinecap="round" />;
  if (blink) return <path d={`M ${x - r} ${y} L ${x + r} ${y}`} stroke={C.ink} strokeWidth={7} strokeLinecap="round" />;
  const rr = kind === "wide" ? r * 1.25 : r;
  return (
    <g>
      <circle cx={x} cy={y} r={rr + 6} fill="#fff" />
      <circle cx={x + 2} cy={y} r={rr} fill={C.ink} />
      <circle cx={x + 2 + rr * 0.35} cy={y - rr * 0.35} r={rr * 0.34} fill="#fff" />
      {kind === "sad" ? <path d={`M ${x - rr - 2} ${y - rr - 8} L ${x + rr + 2} ${y - rr - 18}`} stroke={C.ink} strokeWidth={6} strokeLinecap="round" /> : null}
    </g>
  );
};

type GoatProps = Placed & {
  kind: GoatKind;
  eyes?: Eyes;
  talk?: number;
  /** 0..1 amount of walking bounce. */
  walk?: number;
  scooter?: boolean;
  helmet?: boolean;
  seed?: number;
};

export const Goat: React.FC<GoatProps> = ({ kind, eyes = "open", talk = 0, walk = 0, scooter, helmet, seed = 0, ...p }) => {
  const frame = useCurrentFrame();
  const k = COATS[kind];
  const blink = (frame + seed * 17 + 40) % 90 < 5;
  const breathe = Math.sin((frame + seed * 9) / 14) * 3;
  const step = Math.sin(frame / 3.2) * walk;
  const lift = scooter ? -46 : 0;
  return (
    <div style={place(p)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `0px ${lift - Math.abs(step) * 10}px` }}>
          {[90, 135, 215, 260].map((x, i) => (
            <g key={x} style={{ rotate: `${scooter ? 0 : step * (i % 2 ? 16 : -16)}deg`, transformOrigin: `${x + 14}px 300px` }}>
              <rect x={x} y={290} width={30} height={104} rx={14} fill={i % 2 ? k.fur : k.dark} />
              <rect x={x - 1} y={376} width={32} height={24} rx={9} fill={BG.hoof} />
            </g>
          ))}
          <g style={{ translate: `0px ${breathe}px` }}>
            <path d="M 70 240 q -50 -30 -30 -66 q 22 18 50 30 Z" fill={k.fur} />
            <ellipse cx={180} cy={260} rx={130} ry={82} fill={k.fur} />
            <ellipse cx={180} cy={295} rx={90} ry={38} fill={k.dark} opacity={0.45} />
            <path d="M 222 250 L 250 150 L 322 180 L 290 280 Z" fill={k.fur} />
            {/* horns */}
            <path d={kind === "big" ? "M 250 92 C 215 20, 150 40, 160 100 C 178 62, 215 62, 232 112 Z" : "M 254 90 Q 225 40 196 46 Q 222 66 234 108 Z"} fill={BG.horn} />
            <path d={kind === "big" ? "M 306 90 C 310 10, 232 0, 224 50 C 250 34, 284 44, 280 96 Z" : "M 300 86 Q 300 36 272 26 Q 280 56 276 92 Z"} fill={BG.horn} />
            {/* ears */}
            <ellipse cx={212} cy={140} rx={44} ry={20} fill={k.dark} style={{ rotate: "-18deg", transformOrigin: "240px 140px" }} />
            <circle cx={284} cy={150} r={78} fill={k.fur} />
            <ellipse cx={338} cy={182} rx={52} ry={40} fill={BG.muzzle} />
            <ellipse cx={372} cy={168} rx={13} ry={10} fill={C.pinkDark} />
            {talk > 0.1 ? <ellipse cx={346} cy={203} rx={18} ry={6 + talk * 18} fill="#8E3F5A" /> : <path d="M 326 198 Q 346 214 366 196" stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />}
            <path d="M 300 214 Q 312 262 330 272 Q 338 244 344 218 Z" fill={k.dark} />
            <Eye x={262} y={138} r={13} kind={eyes} blink={blink} />
            <Eye x={312} y={132} r={13} kind={eyes} blink={blink} />
            <path d="M 226 205 Q 268 238 318 228 L 270 286 Z" fill={k.scarf} />
            {helmet ? (
              <g>
                <path d="M 208 108 Q 214 34 288 40 Q 356 46 358 106 Z" fill={k.helmet} />
                <rect x={204} y={98} width={164} height={18} rx={9} fill={k.helmet} />
                <path d="M 240 60 Q 270 42 310 52" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7} />
              </g>
            ) : null}
          </g>
        </g>
        {scooter ? (
          <g>
            <rect x={50} y={354} width={300} height={22} rx={11} fill={k.helmet} />
            <path d="M 344 362 L 386 226" stroke={BG.wheel} strokeWidth={14} strokeLinecap="round" />
            <rect x={360} y={214} width={56} height={18} rx={9} fill={k.helmet} />
            {[70, 340].map((x) => (
              <g key={x} style={{ rotate: `${walk ? frame * 24 : 0}deg`, transformOrigin: `${x}px 378px` }}>
                <circle cx={x} cy={378} r={24} fill={BG.wheel} />
                <rect x={x - 3} y={362} width={6} height={32} rx={3} fill="#fff" />
              </g>
            ))}
          </g>
        ) : null}
      </svg>
    </div>
  );
};

export type Mood = "grumpy" | "surprised" | "sad" | "happy";

export const Troll: React.FC<Placed & { mood?: Mood; talk?: number; wave?: boolean; holding?: "jug" | "brush" | null }> = ({ mood = "grumpy", talk = 0, wave, holding = null, ...p }) => {
  const frame = useCurrentFrame();
  const blink = (frame + 23) % 100 < 5;
  const breathe = Math.sin(frame / 15) * 3;
  const droop = mood === "sad" ? 34 : mood === "happy" ? -8 : 0;
  const eyes: Eyes = mood === "happy" ? "happy" : mood === "surprised" ? "wide" : "open";
  const armR = wave ? -120 + Math.sin(frame / 4) * 18 : holding ? -50 : 0;
  return (
    <div style={place(p)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <ellipse cx={150} cy={384} rx={44} ry={18} fill={BG.trollDark} />
        <ellipse cx={250} cy={384} rx={44} ry={18} fill={BG.trollDark} />
        <rect x={130} y={320} width={46} height={66} rx={20} fill={BG.troll} />
        <rect x={224} y={320} width={46} height={66} rx={20} fill={BG.troll} />
        <g style={{ translate: `0px ${breathe}px` }}>
          <rect x={58} y={232} width={44} height={110} rx={22} fill={BG.troll} style={{ rotate: "18deg", transformOrigin: "88px 246px" }} />
          <ellipse cx={200} cy={285} rx={104} ry={78} fill={BG.troll} />
          <path d="M 112 250 Q 130 340 178 352 L 188 240 Z M 288 250 Q 270 340 222 352 L 212 240 Z" fill={BG.vest} />
          <g style={{ rotate: `${armR}deg`, transformOrigin: "312px 250px" }}>
            <rect x={292} y={236} width={44} height={110} rx={22} fill={BG.troll} style={{ rotate: "-14deg", transformOrigin: "312px 250px" }} />
            {holding === "jug" ? (
              <g style={{ translate: "346px 340px", rotate: "50deg" }}>
                <rect x={-30} y={-44} width={60} height={74} rx={16} fill="#FFE171" />
                <path d="M 30 -30 q 30 12 0 40" stroke="#FFF" strokeWidth={10} fill="none" />
                <rect x={-30} y={-44} width={60} height={14} rx={7} fill="#fff" />
              </g>
            ) : null}
          </g>
          {/* ears */}
          {[-1, 1].map((s) => (
            <g key={s} style={{ rotate: `${s * droop}deg`, transformOrigin: `${200 + s * 100}px 140px` }}>
              <path d={`M ${200 + s * 94} 108 Q ${200 + s * 210} 70 ${200 + s * 172} 158 Q ${200 + s * 140} 178 ${200 + s * 98} 166 Z`} fill={BG.troll} />
              <path d={`M ${200 + s * 108} 122 Q ${200 + s * 176} 102 ${200 + s * 156} 150 Q ${200 + s * 130} 158 ${200 + s * 110} 150 Z`} fill={C.pink} />
            </g>
          ))}
          <ellipse cx={200} cy={145} rx={116} ry={106} fill={BG.troll} />
          <path d="M 160 48 Q 150 0 186 16 Q 196 -12 214 18 Q 250 0 242 48 Q 200 30 160 48 Z" fill={BG.hair} />
          <Eye x={158} y={122} r={15} kind={eyes} blink={blink} />
          <Eye x={242} y={122} r={15} kind={eyes} blink={blink} />
          {[-1, 1].map((s) => {
            const tilt = mood === "grumpy" ? s * -16 : mood === "sad" ? s * 16 : 0;
            return <rect key={s} x={200 + s * 44 - 32} y={mood === "surprised" ? 68 : 84} width={64} height={16} rx={8} fill={BG.hair} style={{ rotate: `${tilt}deg`, transformOrigin: `${200 + s * 44}px 92px` }} />;
          })}
          <ellipse cx={200} cy={166} rx={34} ry={28} fill={BG.trollDark} />
          <circle cx={132} cy={176} r={17} fill={C.pinkDark} opacity={0.55} />
          <circle cx={268} cy={176} r={17} fill={C.pinkDark} opacity={0.55} />
          {talk > 0.1 ? (
            <ellipse cx={200} cy={216} rx={32} ry={8 + talk * 24} fill="#7A3550" />
          ) : mood === "happy" ? (
            <path d="M 154 204 Q 200 252 246 204" stroke={C.ink} strokeWidth={8} fill="#fff" strokeLinecap="round" />
          ) : mood === "surprised" ? (
            <circle cx={200} cy={218} r={17} fill="#7A3550" />
          ) : (
            <path d="M 162 226 Q 200 200 238 226" stroke={C.ink} strokeWidth={8} fill="none" strokeLinecap="round" />
          )}
        </g>
      </svg>
    </div>
  );
};
