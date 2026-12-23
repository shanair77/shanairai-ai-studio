/**
 * Sleeping Beauty (Briar Rose) — flat characters (inline SVG, frame-driven).
 * Every character sits in a 400×400 box with its feet at the bottom (see `place()`).
 * Briar Rose and her parents are deer, the good fairies are little round sprites, grumpy
 * Fairy Bramble is an old plum sprite with a grey bun, Prince Oliver is an otter and the
 * cook is a bear. All our own designs.
 */

import React from "react";
import { useCurrentFrame } from "remotion";
import { C, place, type Placed } from "../../kit";

export const SB = {
  deer: "#D9A073",
  deerDark: "#B97F55",
  deerLight: "#F8E3CC",
  rose: "#F0608C",
  roseDark: "#D2446F",
  dress: "#62C9B4",
  dressDark: "#42A893",
  kingRobe: "#7E86D8",
  queenRobe: "#A97FCB",
  gold: "#FFC93F",
  goldDark: "#E8A320",
  otter: "#A8785A",
  otterDark: "#8A5F45",
  otterLight: "#F3DCC2",
  tunic: "#5AA6E8",
  tunicDark: "#3E86C8",
  bear: "#C9966B",
  plum: "#8E5A9E",
  plumDark: "#6E407E",
  hair: "#D6D4E0",
  skinPink: "#FFD9C9",
  pinkFairy: "#F58AB4",
  blueFairy: "#6DB6F2",
  greenFairy: "#77CF7C",
  wing: "#DFF3FF",
  stone: "#E3D7EE",
  stoneDark: "#C3B0DA",
  roof: "#E5779C",
  hedge: "#4FA86A",
  hedgeDark: "#3C8A55",
  wood: "#C68C5C",
  woodDark: "#9C6A42",
  screen: "#DDF2FB",
  device: "#5E4B6E",
};

export type Eyes = "open" | "happy" | "closed" | "wide" | "grumpy";

const Eye: React.FC<{ cx: number; cy: number; r: number; kind: Eyes; blink: boolean }> = ({ cx, cy, r, kind, blink }) => {
  if (kind === "happy") return <path d={`M ${cx - r} ${cy + 4} Q ${cx} ${cy - r * 1.1} ${cx + r} ${cy + 4}`} stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />;
  if (kind === "closed" || blink) return <path d={`M ${cx - r} ${cy} Q ${cx} ${cy + r * 0.9} ${cx + r} ${cy}`} stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />;
  const rr = kind === "wide" ? r * 1.2 : r;
  return (
    <g>
      <circle cx={cx} cy={cy} r={rr + 5} fill="#fff" />
      <circle cx={cx} cy={cy} r={rr} fill={C.ink} />
      <circle cx={cx + rr * 0.35} cy={cy - rr * 0.35} r={rr * 0.35} fill="#fff" />
      {kind === "grumpy" ? <path d={cx < 200 ? `M ${cx - r - 8} ${cy - r - 18} L ${cx + r + 8} ${cy - r - 2}` : `M ${cx - r - 8} ${cy - r - 2} L ${cx + r + 8} ${cy - r - 18}`} stroke={C.ink} strokeWidth={9} strokeLinecap="round" /> : null}
    </g>
  );
};

const Mouth: React.FC<{ x: number; y: number; open: number; frown?: boolean }> = ({ x, y, open, frown }) =>
  open > 0.1 ? (
    <ellipse cx={x} cy={y + open * 6} rx={13 + open * 6} ry={5 + open * 17} fill={C.ink} />
  ) : frown ? (
    <path d={`M ${x - 18} ${y + 10} Q ${x} ${y - 6} ${x + 18} ${y + 10}`} stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
  ) : (
    <path d={`M ${x - 18} ${y} Q ${x} ${y + 16} ${x + 18} ${y}`} stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
  );

export const Crown: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g style={{ translate: `${x}px ${y}px`, scale: `${s}` }}>
    <path d="M -34 0 L -40 -40 L -18 -20 L 0 -48 L 18 -20 L 40 -40 L 34 0 Z" fill={SB.gold} stroke={SB.goldDark} strokeWidth={5} strokeLinejoin="round" />
    <circle cx={0} cy={-12} r={7} fill={SB.rose} />
  </g>
);

export const RoseBloom: React.FC<{ x: number; y: number; r: number; color?: string }> = ({ x, y, r, color = SB.rose }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={color} />
    <path d={`M ${x - r * 0.5} ${y} a ${r * 0.5} ${r * 0.5} 0 1 1 ${r * 0.5} ${r * 0.5} a ${r * 0.28} ${r * 0.28} 0 1 1 0 ${-r * 0.55}`} stroke={SB.roseDark} strokeWidth={r * 0.16} fill="none" strokeLinecap="round" />
  </g>
);

export type ArmPose = "down" | "wave" | "cheer" | "hold" | "reach" | "stretch" | "cover";

const arms = (pose: ArmPose, f: number) => {
  let l = { x: 126, y: 312 };
  let r = { x: 274, y: 312 };
  if (pose === "wave") r = { x: 318, y: 184 + Math.sin(f / 4) * 14 };
  if (pose === "cheer" || pose === "stretch") {
    l = { x: 86, y: 160 + Math.sin(f / 6) * 10 };
    r = { x: 314, y: 160 - Math.sin(f / 6) * 10 };
  }
  if (pose === "hold") {
    l = { x: 168, y: 292 };
    r = { x: 232, y: 292 };
  }
  if (pose === "reach") r = { x: 336, y: 262 };
  if (pose === "cover") l = { x: 182, y: 216 };
  return { l, r };
};

const Arm: React.FC<{ from: { x: number; y: number }; to: { x: number; y: number }; color: string; hand: string }> = ({ from, to, color, hand }) => (
  <g>
    <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={color} strokeWidth={26} strokeLinecap="round" />
    <circle cx={to.x} cy={to.y} r={16} fill={hand} />
  </g>
);

export type DeerProps = Placed & {
  who?: "rose" | "king" | "queen";
  pose?: ArmPose;
  eyes?: Eyes;
  mouthOpen?: number;
  walk?: number;
  headTilt?: number;
  seed?: number;
  children?: React.ReactNode;
};

/** Briar Rose and her parents. */
export const Deer: React.FC<DeerProps> = (props) => {
  const frame = useCurrentFrame();
  const { who = "rose", pose = "down", eyes = "open", mouthOpen = 0, walk = 0, headTilt = 0, seed = 0, children } = props;
  const f = frame + seed * 19;
  const breathe = 1 + Math.sin(f / (eyes === "closed" ? 24 : 14)) * 0.022;
  const blink = (eyes === "open" || eyes === "wide") && (f + 31) % 96 < 4;
  const step = Math.sin(f / 3);
  const bounce = walk ? -Math.abs(step) * 14 * walk : 0;
  const hop = pose === "cheer" ? -Math.abs(Math.sin(f / 5)) * 22 : 0;
  const robe = who === "rose" ? SB.dress : who === "king" ? SB.kingRobe : SB.queenRobe;
  const robeDark = who === "rose" ? SB.dressDark : SB.plumDark;
  const { l, r } = arms(pose, f);
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `0px ${bounce + hop}px` }}>
          <ellipse cx={166 - step * 10 * walk} cy={390} rx={24} ry={12} fill={SB.deerDark} />
          <ellipse cx={234 + step * 10 * walk} cy={390} rx={24} ry={12} fill={SB.deerDark} />
          <g style={{ scale: `1 ${breathe}`, transformOrigin: "200px 390px" }}>
            <path d="M 152 218 L 248 218 L 300 380 Q 200 402 100 380 Z" fill={robe} />
            <path d="M 112 356 Q 200 376 288 356" stroke={who === "rose" ? "#fff" : SB.gold} strokeWidth={12} fill="none" strokeLinecap="round" />
            <rect x={160} y={258} width={80} height={16} rx={8} fill={who === "rose" ? robeDark : SB.gold} />
            {who === "rose" ? [130, 200, 270].map((x) => <RoseBloom key={x} x={x} y={x === 200 ? 334 : 326} r={13} />) : null}
          </g>
          <g style={{ rotate: `${headTilt + Math.sin(f / 22) * 1.5}deg`, transformOrigin: "200px 220px" }}>
            {who === "king" ? (
              <g stroke={SB.deerDark} strokeWidth={14} strokeLinecap="round" fill="none">
                <path d="M 150 72 Q 130 30 100 24 M 134 44 L 138 8" />
                <path d="M 250 72 Q 270 30 300 24 M 266 44 L 262 8" />
              </g>
            ) : null}
            <ellipse cx={104} cy={116} rx={54} ry={25} fill={SB.deer} style={{ rotate: `${22 + Math.sin(f / 9) * 3}deg`, transformOrigin: "150px 120px" }} />
            <ellipse cx={296} cy={116} rx={54} ry={25} fill={SB.deer} style={{ rotate: `${-22 - Math.sin(f / 9) * 3}deg`, transformOrigin: "250px 120px" }} />
            <ellipse cx={98} cy={116} rx={30} ry={12} fill={C.pinkDark} opacity={0.7} style={{ rotate: "22deg", transformOrigin: "150px 120px" }} />
            <ellipse cx={302} cy={116} rx={30} ry={12} fill={C.pinkDark} opacity={0.7} style={{ rotate: "-22deg", transformOrigin: "250px 120px" }} />
            <circle cx={200} cy={146} r={86} fill={SB.deer} />
            <ellipse cx={200} cy={184} rx={52} ry={38} fill={SB.deerLight} />
            <Eye cx={164} cy={132} r={15} kind={eyes} blink={blink} />
            <Eye cx={236} cy={132} r={15} kind={eyes} blink={blink} />
            <ellipse cx={200} cy={168} rx={15} ry={10} fill={C.ink} />
            <Mouth x={200} y={190} open={mouthOpen} />
            <circle cx={136} cy={172} r={14} fill={C.pinkDark} opacity={0.45} />
            <circle cx={264} cy={172} r={14} fill={C.pinkDark} opacity={0.45} />
            {who === "rose" ? (
              <g>
                <RoseBloom x={146} y={74} r={22} />
                <RoseBloom x={186} y={60} r={18} color="#FF9BBE" />
                <circle cx={220} cy={70} r={6} fill={C.cream} />
                <circle cx={240} cy={82} r={6} fill={C.cream} />
              </g>
            ) : (
              <Crown x={200} y={70} s={who === "king" ? 1.1 : 0.9} />
            )}
          </g>
          <Arm from={{ x: 160, y: 238 }} to={l} color={SB.deer} hand={SB.deerDark} />
          <Arm from={{ x: 240, y: 238 }} to={r} color={SB.deer} hand={SB.deerDark} />
          {children}
        </g>
      </svg>
    </div>
  );
};

/** A baby deer tucked in a cradle. */
export const Cradle: React.FC<Placed & { eyes?: Eyes }> = (props) => {
  const frame = useCurrentFrame();
  const rock = Math.sin(frame / 14) * 5;
  const { eyes = "open" } = props;
  const blink = eyes === "open" && frame % 80 < 4;
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ rotate: `${rock}deg`, transformOrigin: "200px 390px" }}>
          <ellipse cx={120} cy={200} rx={40} ry={18} fill={SB.deer} style={{ rotate: "24deg", transformOrigin: "150px 200px" }} />
          <ellipse cx={280} cy={200} rx={40} ry={18} fill={SB.deer} style={{ rotate: "-24deg", transformOrigin: "250px 200px" }} />
          <circle cx={200} cy={220} r={70} fill={SB.deer} />
          <ellipse cx={200} cy={250} rx={38} ry={28} fill={SB.deerLight} />
          <Eye cx={172} cy={208} r={13} kind={eyes} blink={blink} />
          <Eye cx={228} cy={208} r={13} kind={eyes} blink={blink} />
          <ellipse cx={200} cy={236} rx={10} ry={7} fill={C.ink} />
          <Mouth x={200} y={254} open={0} />
          <RoseBloom x={170} y={160} r={16} />
          <path d="M 70 270 Q 200 250 330 270 L 300 360 Q 200 390 100 360 Z" fill={SB.wood} />
          <path d="M 76 276 Q 200 254 324 276" stroke="#fff" strokeWidth={26} fill="none" strokeLinecap="round" />
          <RoseBloom x={200} y={324} r={24} />
          <path d="M 70 372 Q 200 420 330 372" stroke={SB.woodDark} strokeWidth={18} fill="none" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
};

/** A small flying fairy. `old` is grumpy Bramble. Feet `y` is the bottom of her skirt. */
export const Fairy: React.FC<Placed & { color: string; eyes?: Eyes; mouthOpen?: number; old?: boolean; frown?: boolean; wand?: boolean; seed?: number }> = (props) => {
  const frame = useCurrentFrame();
  const { color, eyes = "open", mouthOpen = 0, old, frown, wand = true, seed = 0 } = props;
  const f = frame + seed * 23;
  const float = Math.sin(f / 9) * 14;
  const flap = 1 + Math.sin(f / 2) * 0.16;
  const blink = eyes === "open" && (f + 11) % 88 < 4;
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `0px ${float}px` }}>
          <g style={{ scale: `${flap} 1`, transformOrigin: "200px 240px" }}>
            <ellipse cx={92} cy={200} rx={76} ry={48} fill={SB.wing} style={{ rotate: "30deg", transformOrigin: "92px 200px" }} />
            <ellipse cx={308} cy={200} rx={76} ry={48} fill={SB.wing} style={{ rotate: "-30deg", transformOrigin: "308px 200px" }} />
            <ellipse cx={112} cy={272} rx={50} ry={30} fill={SB.wing} style={{ rotate: "-16deg", transformOrigin: "112px 272px" }} />
            <ellipse cx={288} cy={272} rx={50} ry={30} fill={SB.wing} style={{ rotate: "16deg", transformOrigin: "288px 272px" }} />
          </g>
          <path d="M 200 218 L 278 356 Q 200 388 122 356 Z" fill={color} />
          <circle cx={200} cy={172} r={82} fill={SB.skinPink} />
          {old ? (
            <g>
              <path d="M 118 170 Q 112 84 200 86 Q 288 84 282 170 Q 250 108 200 126 Q 150 108 118 170 Z" fill={SB.hair} />
              <circle cx={200} cy={74} r={36} fill={SB.hair} />
              <circle cx={200} cy={106} r={10} fill={color} />
            </g>
          ) : (
            <g>
              <path d="M 118 166 Q 116 82 200 84 Q 284 82 282 166 Q 246 112 200 124 Q 154 112 118 166 Z" fill={color} />
              <circle cx={200} cy={84} r={20} fill={color} />
            </g>
          )}
          <Eye cx={170} cy={178} r={14} kind={eyes} blink={blink} />
          <Eye cx={230} cy={178} r={14} kind={eyes} blink={blink} />
          <Mouth x={200} y={214} open={mouthOpen} frown={frown} />
          <circle cx={142} cy={208} r={13} fill={C.pinkDark} opacity={0.5} />
          <circle cx={258} cy={208} r={13} fill={C.pinkDark} opacity={0.5} />
          <line x1={160} y1={276} x2={124} y2={306} stroke={SB.skinPink} strokeWidth={20} strokeLinecap="round" />
          <line x1={240} y1={276} x2={302} y2={262} stroke={SB.skinPink} strokeWidth={20} strokeLinecap="round" />
          {wand ? (
            <g>
              <line x1={300} y1={264} x2={346} y2={206} stroke={old ? SB.woodDark : SB.gold} strokeWidth={10} strokeLinecap="round" />
              <path d="M 352 168 L 362 190 L 386 194 L 368 210 L 374 234 L 352 222 L 330 234 L 336 210 L 318 194 L 342 190 Z" fill={old ? SB.plumDark : SB.gold} />
            </g>
          ) : null}
        </g>
      </svg>
    </div>
  );
};

/** Prince Oliver, a friendly young otter. `holding="remote"` shows the drone controller. */
export const Otter: React.FC<Placed & { pose?: ArmPose; eyes?: Eyes; mouthOpen?: number; walk?: number; holding?: "remote" | null; mum?: boolean }> = (props) => {
  const frame = useCurrentFrame();
  const { pose = "down", eyes = "open", mouthOpen = 0, walk = 0, holding = null } = props;
  const f = frame + 7;
  const blink = (eyes === "open" || eyes === "wide") && (f + 41) % 100 < 4;
  const step = Math.sin(f / 3);
  const bounce = walk ? -Math.abs(step) * 14 * walk : 0;
  const { l, r } = arms(holding ? "hold" : pose, f);
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `0px ${bounce}px` }}>
          <path d={`M 240 345 Q 345 385 372 ${290 + Math.sin(f / 8) * 12}`} stroke={SB.otterDark} strokeWidth={46} fill="none" strokeLinecap="round" />
          <ellipse cx={164 - step * 10 * walk} cy={388} rx={30} ry={13} fill={SB.otterDark} />
          <ellipse cx={236 + step * 10 * walk} cy={388} rx={30} ry={13} fill={SB.otterDark} />
          <g style={{ scale: `1 ${1 + Math.sin(f / 14) * 0.02}`, transformOrigin: "200px 390px" }}>
            <path d="M 148 220 Q 200 200 252 220 L 278 370 Q 200 392 122 370 Z" fill={SB.tunic} />
            <rect x={136} y={306} width={128} height={18} rx={9} fill={SB.gold} />
          </g>
          <g style={{ rotate: `${Math.sin(f / 20) * 2}deg`, transformOrigin: "200px 220px" }}>
            <circle cx={112} cy={110} r={17} fill={SB.otterDark} />
            <circle cx={288} cy={110} r={17} fill={SB.otterDark} />
            <ellipse cx={200} cy={148} rx={96} ry={76} fill={SB.otter} />
            <path d="M 106 160 Q 150 132 200 150 Q 250 132 294 160 Q 270 226 200 226 Q 130 226 106 160 Z" fill={SB.otterLight} />
            <g stroke={SB.otterDark} strokeWidth={5} strokeLinecap="round">
              <path d="M 146 178 L 76 164 M 146 190 L 74 194 M 254 178 L 324 164 M 254 190 L 326 194" />
            </g>
            <Eye cx={164} cy={132} r={14} kind={eyes} blink={blink} />
            <Eye cx={236} cy={132} r={14} kind={eyes} blink={blink} />
            <ellipse cx={200} cy={168} rx={18} ry={12} fill={C.ink} />
            <Mouth x={200} y={192} open={mouthOpen} />
            {props.mum ? <RoseBloom x={270} y={92} r={24} color={SB.gold} /> : <Crown x={200} y={72} s={0.75} />}
          </g>
          <Arm from={{ x: 160, y: 244 }} to={l} color={SB.tunicDark} hand={SB.otterDark} />
          <Arm from={{ x: 240, y: 244 }} to={r} color={SB.tunicDark} hand={SB.otterDark} />
          {holding === "remote" ? (
            <g>
              <rect x={146} y={268} width={108} height={54} rx={20} fill={SB.device} />
              <circle cx={174} cy={294} r={11} fill={SB.gold} />
              <circle cx={226} cy={294} r={11} fill={SB.rose} />
              <line x1={200} y1={268} x2={200} y2={246} stroke={SB.device} strokeWidth={7} strokeLinecap="round" />
            </g>
          ) : null}
        </g>
      </svg>
    </div>
  );
};

/** The royal cook, a bear in a chef's hat. */
export const Cook: React.FC<Placed & { pose?: ArmPose; eyes?: Eyes; mouthOpen?: number }> = (props) => {
  const frame = useCurrentFrame();
  const { pose = "down", eyes = "open", mouthOpen = 0 } = props;
  const blink = eyes === "open" && (frame + 57) % 92 < 4;
  const { l, r } = arms(pose, frame);
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <ellipse cx={160} cy={386} rx={36} ry={15} fill={SB.woodDark} />
        <ellipse cx={240} cy={386} rx={36} ry={15} fill={SB.woodDark} />
        <g style={{ scale: `1 ${1 + Math.sin(frame / (eyes === "closed" ? 24 : 14)) * 0.025}`, transformOrigin: "200px 390px" }}>
          <ellipse cx={200} cy={296} rx={96} ry={90} fill={SB.bear} />
          <path d="M 146 240 Q 200 260 254 240 L 266 366 Q 200 386 134 366 Z" fill="#fff" />
        </g>
        <circle cx={120} cy={106} r={30} fill={SB.bear} />
        <circle cx={280} cy={106} r={30} fill={SB.bear} />
        <circle cx={200} cy={162} r={84} fill={SB.bear} />
        <path d="M 144 96 Q 108 40 160 36 Q 168 -4 206 12 Q 250 -6 250 36 Q 296 46 256 96 Z" fill="#fff" />
        <rect x={146} y={82} width={108} height={22} rx={8} fill="#E8E4F4" />
        <ellipse cx={200} cy={194} rx={46} ry={32} fill={SB.deerLight} />
        <Eye cx={168} cy={150} r={13} kind={eyes} blink={blink} />
        <Eye cx={232} cy={150} r={13} kind={eyes} blink={blink} />
        <ellipse cx={200} cy={180} rx={15} ry={11} fill={C.ink} />
        <Mouth x={200} y={202} open={mouthOpen} />
        <Arm from={{ x: 132, y: 270 }} to={l} color={SB.bear} hand={SB.deerDark} />
        <Arm from={{ x: 268, y: 270 }} to={r} color={SB.bear} hand={SB.deerDark} />
      </svg>
    </div>
  );
};
