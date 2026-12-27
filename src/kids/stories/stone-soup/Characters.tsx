/**
 * Stone Soup: flat characters (inline SVG, frame-driven), each in a 400×400 box with feet at
 * the bottom (see `place()`). Ollie is a travelling raccoon; the neighbors are a rabbit, a
 * bear, a frog, a turtle, a duck and a fox. All our own designs.
 */

import React from "react";
import { useCurrentFrame } from "remotion";
import { C, place, type Placed } from "../../kit";

export type Eyes = "open" | "happy" | "closed" | "wide" | "sad";
export type Pose = "down" | "wave" | "cheer" | "hold" | "reach" | "stir" | "ring";
export type Species = "raccoon" | "rabbit" | "bear" | "frog" | "turtle" | "duck" | "fox";

type Look = { fur: string; dark: string; belly: string; shirt: string; shirtDark: string };

export const LOOKS: Record<Species, Look> = {
  raccoon: { fur: "#A9A4B8", dark: "#4E4660", belly: "#EDE8F2", shirt: "#3FA27A", shirtDark: "#2F805F" },
  rabbit: { fur: "#EBC9A8", dark: "#C99872", belly: "#FFF1E2", shirt: "#B07AD8", shirtDark: "#8F58B8" },
  bear: { fur: "#B9815A", dark: "#8E5E3E", belly: "#E9C7A2", shirt: "#4F8FD0", shirtDark: "#3A70AA" },
  frog: { fur: "#8FCB6B", dark: "#5FA044", belly: "#E3F5C4", shirt: "#F6C343", shirtDark: "#D89C1E" },
  turtle: { fur: "#B5D88A", dark: "#5E9A62", belly: "#EAF3C8", shirt: "#E9925A", shirtDark: "#C6713C" },
  duck: { fur: "#FFD86A", dark: "#F0962E", belly: "#FFF1B8", shirt: "#F27BA6", shirtDark: "#D45886" },
  fox: { fur: "#F29A55", dark: "#C96F2E", belly: "#FFF1E2", shirt: "#4DB9B0", shirtDark: "#33948C" },
};

const Eye: React.FC<{ cx: number; cy: number; r: number; kind: Eyes; blink: boolean }> = ({ cx, cy, r, kind, blink }) => {
  if (kind === "happy") return <path d={`M ${cx - r} ${cy + 4} Q ${cx} ${cy - r * 1.1} ${cx + r} ${cy + 4}`} stroke={C.ink} strokeWidth={7} fill="none" strokeLinecap="round" />;
  if (kind === "closed" || blink) return <path d={`M ${cx - r} ${cy} Q ${cx} ${cy + r * 0.9} ${cx + r} ${cy}`} stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />;
  const rr = kind === "wide" ? r * 1.2 : r;
  return (
    <g>
      <circle cx={cx} cy={cy} r={rr + 6} fill="#fff" />
      <circle cx={cx} cy={cy + (kind === "sad" ? 3 : 0)} r={rr} fill={C.ink} />
      <circle cx={cx + rr * 0.35} cy={cy - rr * 0.35} r={rr * 0.35} fill="#fff" />
      {kind === "sad" ? <path d={cx < 200 ? `M ${cx - r - 6} ${cy - r - 6} L ${cx + r + 2} ${cy - r - 20}` : `M ${cx - r - 2} ${cy - r - 20} L ${cx + r + 6} ${cy - r - 6}`} stroke={C.ink} strokeWidth={6} strokeLinecap="round" /> : null}
    </g>
  );
};

const Mouth: React.FC<{ x: number; y: number; open: number }> = ({ x, y, open }) =>
  open > 0.1 ? (
    <ellipse cx={x} cy={y + open * 6} rx={12 + open * 6} ry={4 + open * 16} fill={C.ink} />
  ) : (
    <path d={`M ${x - 18} ${y - 2} Q ${x} ${y + 16} ${x + 18} ${y - 2}`} stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
  );

const hands = (pose: Pose, f: number) => {
  let l = { x: 112, y: 312 };
  let r = { x: 288, y: 312 };
  if (pose === "wave") r = { x: 332, y: 180 + Math.sin(f / 4) * 16 };
  if (pose === "cheer") {
    l = { x: 66, y: 170 + Math.sin(f / 6) * 10 };
    r = { x: 334, y: 170 - Math.sin(f / 6) * 10 };
  }
  if (pose === "hold") {
    l = { x: 160, y: 292 };
    r = { x: 240, y: 292 };
  }
  if (pose === "reach") r = { x: 352, y: 262 };
  if (pose === "ring") r = { x: 362, y: 216 + Math.sin(f / 3) * 6 };
  if (pose === "stir") {
    l = { x: 300 + Math.cos(f / 6) * 24, y: 268 };
    r = { x: 336 + Math.cos(f / 6) * 24, y: 252 };
  }
  return { l, r };
};

const Arm: React.FC<{ from: { x: number; y: number }; to: { x: number; y: number }; color: string; hand: string }> = ({ from, to, color, hand }) => (
  <g>
    <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={color} strokeWidth={30} strokeLinecap="round" />
    <circle cx={to.x} cy={to.y} r={19} fill={hand} />
  </g>
);

export type CritterProps = Placed & {
  species: Species;
  pose?: Pose;
  eyes?: Eyes;
  mouthOpen?: number;
  walk?: number;
  headTilt?: number;
  seed?: number;
};

export const Critter: React.FC<CritterProps> = (props) => {
  const frame = useCurrentFrame();
  const { species, pose = "down", eyes = "open", mouthOpen = 0, walk = 0, headTilt = 0, seed = 0 } = props;
  const f = frame + seed * 19;
  const k = LOOKS[species];
  const breathe = 1 + Math.sin(f / 14) * 0.022;
  const blink = (eyes === "open" || eyes === "wide" || eyes === "sad") && (f + 31) % 96 < 4;
  const step = Math.sin(f / 3);
  const bounce = walk ? -Math.abs(step) * 16 * walk : 0;
  const hop = pose === "cheer" ? -Math.abs(Math.sin(f / 5)) * 22 : 0;
  const { l, r } = hands(pose, f);
  const frog = species === "frog";
  const eyeY = frog ? 72 : 138;
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `0px ${bounce + hop}px` }}>
          {species === "raccoon" || species === "fox" ? (
            <g style={{ rotate: `${Math.sin(f / 10) * 5}deg`, transformOrigin: "150px 340px" }}>
              <path d="M 150 344 Q 40 360 44 236" stroke={k.fur} strokeWidth={52} fill="none" strokeLinecap="round" />
              {species === "raccoon" ? <path d="M 150 344 Q 40 360 44 236" stroke={k.dark} strokeWidth={52} fill="none" strokeDasharray="26 34" strokeDashoffset={-30} /> : <circle cx={44} cy={236} r={26} fill="#FFF1E2" />}
            </g>
          ) : null}
          {species === "turtle" ? (
            <g>
              <ellipse cx={200} cy={272} rx={140} ry={112} fill={k.dark} />
              <path d="M 80 250 Q 200 190 320 250 M 110 340 L 130 250 M 290 340 L 270 250" stroke={k.fur} strokeWidth={10} fill="none" />
            </g>
          ) : null}
          {[160, 240].map((x, i) => (
            <ellipse key={x} cx={x + (i ? 1 : -1) * step * 10 * walk} cy={388} rx={34} ry={14} fill={species === "duck" ? k.dark : frog ? k.dark : k.dark} />
          ))}
          <g style={{ scale: `1 ${breathe}`, transformOrigin: "200px 390px" }}>
            <path d="M 148 216 Q 200 196 252 216 L 284 362 Q 200 396 116 362 Z" fill={k.shirt} />
            <ellipse cx={200} cy={314} rx={44} ry={40} fill={k.belly} />
            {species === "raccoon" ? <path d="M 146 216 Q 200 256 254 216 L 248 244 Q 200 274 152 244 Z M 230 246 L 258 312 L 222 300 Z" fill="#F26D7D" /> : null}
          </g>
          <g style={{ rotate: `${headTilt + Math.sin(f / 22) * 1.5}deg`, transformOrigin: "200px 220px" }}>
            {species === "rabbit" ? (
              <g>
                <ellipse cx={158} cy={20} rx={30} ry={86} fill={k.fur} style={{ rotate: `${-8 + Math.sin(f / 17) * 3}deg`, transformOrigin: "158px 100px" }} />
                <ellipse cx={242} cy={20} rx={30} ry={86} fill={k.fur} style={{ rotate: `${8 - Math.sin(f / 19) * 3}deg`, transformOrigin: "242px 100px" }} />
                <ellipse cx={158} cy={26} rx={13} ry={60} fill={C.pinkDark} />
                <ellipse cx={242} cy={26} rx={13} ry={60} fill={C.pinkDark} />
              </g>
            ) : null}
            {species === "bear" ? (
              <g>
                <circle cx={124} cy={78} r={36} fill={k.fur} />
                <circle cx={276} cy={78} r={36} fill={k.fur} />
                <circle cx={124} cy={78} r={18} fill={k.belly} />
                <circle cx={276} cy={78} r={18} fill={k.belly} />
              </g>
            ) : null}
            {species === "raccoon" || species === "fox" ? (
              <g>
                <path d="M 118 122 L 110 38 L 184 80 Z M 282 122 L 290 38 L 216 80 Z" fill={k.fur} stroke={k.fur} strokeWidth={14} strokeLinejoin="round" />
                <path d="M 130 96 L 127 60 L 162 80 Z M 270 96 L 273 60 L 238 80 Z" fill={species === "raccoon" ? k.dark : "#FFF1E2"} />
              </g>
            ) : null}
            <ellipse cx={200} cy={150} rx={species === "frog" ? 112 : 94} ry={species === "frog" ? 76 : 82} fill={k.fur} />
            {frog ? (
              <g>
                <circle cx={148} cy={78} r={44} fill={k.fur} />
                <circle cx={252} cy={78} r={44} fill={k.fur} />
              </g>
            ) : null}
            {species === "raccoon" ? (
              <g>
                <ellipse cx={158} cy={140} rx={46} ry={34} fill={k.dark} style={{ rotate: "-14deg", transformOrigin: "158px 140px" }} />
                <ellipse cx={242} cy={140} rx={46} ry={34} fill={k.dark} style={{ rotate: "14deg", transformOrigin: "242px 140px" }} />
              </g>
            ) : null}
            {species !== "duck" && !frog ? <ellipse cx={200} cy={188} rx={52} ry={34} fill={k.belly} /> : null}
            <Eye cx={frog ? 148 : 164} cy={eyeY} r={16} kind={eyes} blink={blink} />
            <Eye cx={frog ? 252 : 236} cy={eyeY} r={16} kind={eyes} blink={blink} />
            {species === "duck" ? (
              <g>
                <ellipse cx={200} cy={180} rx={58} ry={22} fill={k.dark} />
                {mouthOpen > 0.1 ? <path d={`M 158 190 Q 200 ${200 + mouthOpen * 60} 242 190 Z`} fill="#D9702A" /> : null}
              </g>
            ) : frog ? (
              <Mouth x={200} y={168} open={mouthOpen} />
            ) : (
              <g>
                <ellipse cx={200} cy={172} rx={17} ry={12} fill={species === "rabbit" ? C.pinkDark : C.ink} />
                <Mouth x={200} y={196} open={mouthOpen} />
              </g>
            )}
            <circle cx={132} cy={180} r={14} fill={C.pinkDark} opacity={0.55} />
            <circle cx={268} cy={180} r={14} fill={C.pinkDark} opacity={0.55} />
            {species === "raccoon" ? (
              <g>
                <path d="M 140 80 Q 200 30 260 80 Z" fill="#F6C343" />
                <rect x={128} y={74} width={144} height={16} rx={8} fill="#D89C1E" />
              </g>
            ) : null}
            {species === "turtle" ? <path d="M 168 74 Q 200 46 232 74" stroke={k.dark} strokeWidth={10} fill="none" strokeLinecap="round" /> : null}
          </g>
          <Arm from={{ x: 160, y: 244 }} to={l} color={k.shirtDark} hand={k.fur} />
          <Arm from={{ x: 240, y: 244 }} to={r} color={k.shirtDark} hand={k.fur} />
        </g>
      </svg>
    </div>
  );
};
