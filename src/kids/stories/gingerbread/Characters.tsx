/**
 * The Gingerbread Man: flat characters (inline SVG, frame-driven), each in a 400×400 box with
 * feet at the bottom (see `place()`). Baker Mabel is a sheep, Pig rides a scooter, plus a
 * delivery robot and a fox. All our own designs.
 */

import React from "react";
import { useCurrentFrame } from "remotion";
import { C, place, type Placed } from "../../kit";

export type Eyes = "open" | "happy" | "wide" | "closed" | "sad";
export type Pose = "down" | "wave" | "cheer" | "hold";

const Eye: React.FC<{ cx: number; cy: number; r: number; kind: Eyes; blink: boolean }> = ({ cx, cy, r, kind, blink }) => {
  if (kind === "happy") return <path d={`M ${cx - r} ${cy + 4} Q ${cx} ${cy - r * 1.1} ${cx + r} ${cy + 4}`} stroke={C.ink} strokeWidth={7} fill="none" strokeLinecap="round" />;
  if (kind === "closed" || blink) return <path d={`M ${cx - r} ${cy} Q ${cx} ${cy + r * 0.9} ${cx + r} ${cy}`} stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />;
  const rr = kind === "wide" ? r * 1.25 : r;
  return (
    <g>
      <circle cx={cx} cy={cy} r={rr + 6} fill="#fff" />
      <circle cx={cx} cy={cy + (kind === "sad" ? 3 : 0)} r={rr} fill={C.ink} />
      <circle cx={cx + rr * 0.35} cy={cy - rr * 0.35} r={rr * 0.35} fill="#fff" />
      {kind === "sad" ? <path d={cx < 200 ? `M ${cx - r - 6} ${cy - r - 6} L ${cx + r + 2} ${cy - r - 20}` : `M ${cx - r - 2} ${cy - r - 20} L ${cx + r + 6} ${cy - r - 6}`} stroke={C.ink} strokeWidth={6} strokeLinecap="round" /> : null}
    </g>
  );
};

const Mouth: React.FC<{ x: number; y: number; open: number; sad?: boolean }> = ({ x, y, open, sad }) =>
  open > 0.1 ? (
    <ellipse cx={x} cy={y + open * 6} rx={12 + open * 8} ry={4 + open * 18} fill={C.ink} />
  ) : (
    <path d={sad ? `M ${x - 20} ${y + 12} Q ${x} ${y - 6} ${x + 20} ${y + 12}` : `M ${x - 22} ${y - 2} Q ${x} ${y + 20} ${x + 22} ${y - 2}`} stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />
  );

type Common = Placed & { pose?: Pose; eyes?: Eyes; mouthOpen?: number; run?: number; seed?: number };

const useLife = (seed: number, eyes: Eyes) => {
  const f = useCurrentFrame() + seed * 23;
  return { f, blink: (eyes === "open" || eyes === "wide" || eyes === "sad") && (f + 31) % 96 < 4, breathe: 1 + Math.sin(f / 14) * 0.02 };
};

const COOKIE = "#C8813F";
const COOKIE_DARK = "#9C5C27";
const ICING = "#FFF8EE";

/** Our gingerbread man: raisin eyes, three candy buttons, icing cuffs and a swirl. */
export const Ginger: React.FC<Common & { soft?: boolean }> = (props) => {
  const { pose = "down", eyes = "open", mouthOpen = 0, run = 0, seed = 1 } = props;
  const { f, blink, breathe } = useLife(seed, eyes);
  const s = Math.sin(f / 2.6);
  const bounce = run ? -Math.abs(s) * 30 : 0;
  const arm = (side: -1 | 1) => {
    if (run) return { x: 200 + side * 130, y: 228 + side * s * 55 };
    if (pose === "cheer") return { x: 200 + side * 128, y: 140 + Math.sin(f / 5) * 12 * side };
    if (pose === "wave" && side === 1) return { x: 338, y: 152 + Math.sin(f / 4) * 20 };
    if (pose === "hold") return { x: 200 + side * 50, y: 260 };
    return { x: 200 + side * 132, y: 262 };
  };
  const leg = (side: -1 | 1) => (run ? { x: 200 + side * 54 + side * s * 40, y: 366 - Math.max(0, side * s) * 50 } : { x: 200 + side * 70, y: 368 });
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `0px ${bounce}px`, rotate: `${run * 8}deg`, transformOrigin: "200px 380px" }}>
          {([-1, 1] as const).map((side) => (
            <g key={side}>
              <line x1={200 + side * 34} y1={280} x2={leg(side).x} y2={leg(side).y} stroke={COOKIE} strokeWidth={62} strokeLinecap="round" />
              <path d={`M ${leg(side).x - 26} ${leg(side).y - 2} q 13 -16 26 0 q 13 16 26 0`} stroke={ICING} strokeWidth={9} fill="none" strokeLinecap="round" />
              <line x1={200 + side * 44} y1={222} x2={arm(side).x} y2={arm(side).y} stroke={COOKIE} strokeWidth={50} strokeLinecap="round" />
              <circle cx={arm(side).x - side * 14} cy={arm(side).y} r={13} fill="none" stroke={ICING} strokeWidth={8} />
            </g>
          ))}
          <g style={{ scale: `1 ${breathe}`, transformOrigin: "200px 300px" }}>
            <ellipse cx={200} cy={254} rx={78} ry={76} fill={COOKIE} />
          </g>
          {[222, 262, 300].map((y, i) => (
            <circle key={y} cx={200} cy={y} r={16} fill={["#E5533D", "#3FA27A", "#4F8FD0"][i]} />
          ))}
          <circle cx={200} cy={118} r={100} fill={COOKIE} />
          <path d="M 150 40 q 12 22 26 4 q 12 -18 26 2 q 14 22 30 2 q 10 -12 18 -6" stroke={ICING} strokeWidth={10} fill="none" strokeLinecap="round" />
          <Eye cx={164} cy={108} r={16} kind={eyes} blink={blink} />
          <Eye cx={236} cy={108} r={16} kind={eyes} blink={blink} />
          <circle cx={136} cy={146} r={15} fill="#F27BA6" opacity={0.8} />
          <circle cx={264} cy={146} r={15} fill="#F27BA6" opacity={0.8} />
          <Mouth x={200} y={154} open={mouthOpen} sad={eyes === "sad"} />
          <circle cx={120} cy={90} r={5} fill={COOKIE_DARK} />
          <circle cx={282} cy={96} r={6} fill={COOKIE_DARK} />
        </g>
      </svg>
    </div>
  );
};

const Arms: React.FC<{ pose: Pose; f: number; color: string; hand: string; y?: number; run?: number }> = ({ pose, f, color, hand, y = 250, run = 0 }) => {
  const at = (side: -1 | 1) => {
    if (run) return { x: 200 + side * 104, y: y + 20 + Math.sin(f / 3) * 50 * side };
    if (pose === "cheer") return { x: 200 + side * 140, y: y - 80 + Math.sin(f / 5) * 10 * side };
    if (pose === "wave" && side === 1) return { x: 346, y: y - 80 + Math.sin(f / 4) * 18 };
    if (pose === "hold") return { x: 200 + side * 44, y: y + 56 };
    return { x: 200 + side * 104, y: y + 64 };
  };
  return (
    <g>
      {([-1, 1] as const).map((side) => (
        <g key={side}>
          <line x1={200 + side * 44} y1={y} x2={at(side).x} y2={at(side).y} stroke={color} strokeWidth={32} strokeLinecap="round" />
          <circle cx={at(side).x} cy={at(side).y} r={20} fill={hand} />
        </g>
      ))}
    </g>
  );
};

/** Baker Mabel, a woolly sheep with a chef's hat and apron. */
export const Mabel: React.FC<Common> = (props) => {
  const { pose = "down", eyes = "open", mouthOpen = 0, run = 0, seed = 2 } = props;
  const { f, blink, breathe } = useLife(seed, eyes);
  const s = Math.sin(f / 3);
  const wool = "#FFF6EA";
  const face = "#C9A28B";
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `0px ${run ? -Math.abs(s) * 18 : 0}px`, rotate: `${run * 6}deg`, transformOrigin: "200px 390px" }}>
          {([-1, 1] as const).map((side) => (
            <ellipse key={side} cx={200 + side * 42 + side * s * 20 * run} cy={386} rx={34} ry={16} fill="#6E4F42" />
          ))}
          <g style={{ scale: `1 ${breathe}`, transformOrigin: "200px 390px" }}>
            <path d="M 148 214 Q 200 196 252 214 L 290 368 Q 200 402 110 368 Z" fill="#7A6BC0" />
            <path d="M 162 252 L 238 252 L 256 372 Q 200 388 144 372 Z" fill="#F27BA6" />
            <rect x={180} y={300} width={40} height={30} rx={8} fill="#D45886" />
          </g>
          <g style={{ rotate: `${Math.sin(f / 22) * 2}deg`, transformOrigin: "200px 220px" }}>
            {[[118, 112], [134, 72], [282, 112], [266, 72], [200, 62], [120, 160], [280, 160]].map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r={38} fill={wool} />
            ))}
            <ellipse cx={106} cy={148} rx={38} ry={17} fill={face} style={{ rotate: "22deg", transformOrigin: "106px 148px" }} />
            <ellipse cx={294} cy={148} rx={38} ry={17} fill={face} style={{ rotate: "-22deg", transformOrigin: "294px 148px" }} />
            <ellipse cx={200} cy={146} rx={80} ry={84} fill={face} />
            <circle cx={170} cy={74} r={28} fill={wool} />
            <circle cx={230} cy={74} r={28} fill={wool} />
            <rect x={156} y={20} width={88} height={52} rx={8} fill="#fff" />
            <circle cx={160} cy={18} r={30} fill="#fff" />
            <circle cx={200} cy={2} r={36} fill="#fff" />
            <circle cx={240} cy={18} r={30} fill="#fff" />
            <rect x={156} y={56} width={88} height={10} fill="#D9CCF2" />
            <Eye cx={170} cy={136} r={14} kind={eyes} blink={blink} />
            <Eye cx={230} cy={136} r={14} kind={eyes} blink={blink} />
            <ellipse cx={200} cy={174} rx={16} ry={10} fill="#6E4F42" />
            <Mouth x={200} y={194} open={mouthOpen} />
            <circle cx={144} cy={178} r={13} fill="#F27BA6" opacity={0.6} />
            <circle cx={256} cy={178} r={13} fill="#F27BA6" opacity={0.6} />
          </g>
          <Arms pose={pose} f={f} color="#5E50A0" hand={face} run={run} />
        </g>
      </svg>
    </div>
  );
};

/** Pig on a little e-scooter (front wheel to the right). */
export const ScooterPig: React.FC<Common> = (props) => {
  const { eyes = "open", mouthOpen = 0, seed = 5 } = props;
  const { f, blink } = useLife(seed, eyes);
  const pink = "#F7A1B5";
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `0px ${Math.sin(f / 3) * 5}px` }}>
          <path d="M 70 360 L 300 360 L 336 172" stroke="#3E3560" strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 300 176 L 368 168" stroke="#3E3560" strokeWidth={18} strokeLinecap="round" />
          {[70, 318].map((x) => (
            <g key={x}>
              <circle cx={x} cy={368} r={36} fill="#3E3560" />
              <circle cx={x} cy={368} r={14} fill="#FFD84A" />
            </g>
          ))}
          <line x1={150} y1={310} x2={150} y2={350} stroke={pink} strokeWidth={36} strokeLinecap="round" />
          <line x1={210} y1={310} x2={214} y2={350} stroke={pink} strokeWidth={36} strokeLinecap="round" />
          <ellipse cx={180} cy={262} rx={80} ry={74} fill="#3FA27A" />
          <line x1={200} y1={240} x2={322} y2={182} stroke="#2F805F" strokeWidth={30} strokeLinecap="round" />
          <circle cx={324} cy={180} r={20} fill={pink} />
          <path d="M 132 90 L 128 30 L 182 66 Z M 268 90 L 276 30 L 222 66 Z" fill={pink} stroke={pink} strokeWidth={14} strokeLinejoin="round" />
          <circle cx={200} cy={134} r={86} fill={pink} />
          <path d="M 118 112 Q 200 20 282 112 Q 200 78 118 112 Z" fill="#F6C343" />
          <Eye cx={172} cy={126} r={14} kind={eyes} blink={blink} />
          <Eye cx={236} cy={126} r={14} kind={eyes} blink={blink} />
          <ellipse cx={206} cy={168} rx={38} ry={27} fill="#E97794" />
          <circle cx={194} cy={168} r={7} fill={C.ink} />
          <circle cx={218} cy={168} r={7} fill={C.ink} />
          <Mouth x={204} y={206} open={mouthOpen} />
        </g>
      </svg>
    </div>
  );
};

/** A six-wheeled delivery robot with a friendly screen face. */
export const Robot: React.FC<Common> = (props) => {
  const { eyes = "open", mouthOpen = 0, seed = 7 } = props;
  const { f, blink } = useLife(seed, eyes);
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <line x1={310} y1={190} x2={330} y2={50} stroke="#3E3560" strokeWidth={9} />
        <path d="M 330 50 L 392 70 L 328 92 Z" fill="#E5533D" />
        <g style={{ translate: `0px ${Math.sin(f / 2.5) * 4}px` }}>
          <rect x={52} y={170} width={296} height={176} rx={54} fill="#EEF4FA" />
          <rect x={52} y={284} width={296} height={34} fill="#4DB9B0" />
          <rect x={112} y={196} width={176} height={86} rx={26} fill="#3E3560" />
          {[158, 242].map((x) => (
            <ellipse key={x} cx={x} cy={232} rx={17} ry={blink || eyes === "closed" ? 3 : 21} fill="#7EF0E0" />
          ))}
          <rect x={180} y={258} width={40} height={6 + mouthOpen * 18} rx={6} fill="#7EF0E0" />
        </g>
        {[100, 200, 300].map((x) => (
          <g key={x}>
            <circle cx={x} cy={362} r={38} fill="#3E3560" />
            <circle cx={x} cy={362} r={13} fill="#BFC9DC" style={{ translate: `${Math.cos(f / 2) * 6}px ${Math.sin(f / 2) * 6}px` }} />
          </g>
        ))}
      </svg>
    </div>
  );
};

const FUR = "#EE8A3E";
const FUR_DARK = "#B85F22";
const CREAM = "#FFF1E2";

/** Fox standing on the bank (front view). `wet` adds drips. */
export const Fox: React.FC<Common & { wet?: boolean }> = (props) => {
  const { pose = "down", eyes = "open", mouthOpen = 0, run = 0, seed = 9, wet } = props;
  const { f, blink, breathe } = useLife(seed, eyes);
  const s = Math.sin(f / 4);
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `0px ${run ? -Math.abs(s) * 14 : 0}px` }}>
          <g style={{ rotate: `${Math.sin(f / 11) * 6}deg`, transformOrigin: "160px 340px" }}>
            <path d="M 160 344 Q 24 370 40 214" stroke={FUR} strokeWidth={66} fill="none" strokeLinecap="round" />
            <circle cx={40} cy={214} r={34} fill={CREAM} />
          </g>
          {[164, 236].map((x, i) => (
            <ellipse key={x} cx={x + (i ? 1 : -1) * s * 14 * run} cy={388} rx={34} ry={14} fill={FUR_DARK} />
          ))}
          <g style={{ scale: `1 ${breathe}`, transformOrigin: "200px 390px" }}>
            <path d="M 150 214 Q 200 196 250 214 L 282 362 Q 200 398 118 362 Z" fill="#3B6FB0" />
            <ellipse cx={200} cy={312} rx={44} ry={46} fill={CREAM} />
          </g>
          <g style={{ rotate: `${Math.sin(f / 22) * 2}deg`, transformOrigin: "200px 220px" }}>
            <path d="M 112 130 L 96 20 L 192 76 Z M 288 130 L 304 20 L 208 76 Z" fill={FUR} stroke={FUR} strokeWidth={14} strokeLinejoin="round" />
            <path d="M 124 96 L 116 52 L 158 78 Z M 276 96 L 284 52 L 242 78 Z" fill={CREAM} />
            <ellipse cx={200} cy={146} rx={98} ry={82} fill={FUR} />
            <path d="M 104 158 Q 150 150 200 186 Q 250 150 296 158 Q 262 226 200 230 Q 138 226 104 158 Z" fill={CREAM} />
            <Eye cx={162} cy={130} r={15} kind={eyes} blink={blink} />
            <Eye cx={238} cy={130} r={15} kind={eyes} blink={blink} />
            <ellipse cx={200} cy={178} rx={19} ry={13} fill={C.ink} />
            <Mouth x={200} y={200} open={mouthOpen} sad={eyes === "sad"} />
          </g>
          <Arms pose={pose} f={f} color="#2C548A" hand={FUR_DARK} />
          {wet
            ? [90, 150, 262, 318, 210].map((x, i) => (
                <ellipse key={x} cx={x} cy={90 + ((f * 7 + i * 61) % 280)} rx={9} ry={15} fill="#4FB3DA" />
              ))
            : null}
        </g>
      </svg>
    </div>
  );
};

/**
 * Fox swimming, side view facing right, drawn in scene space around the waterline.
 * Perches relative to (x, y): tail tip (-330, -70), back (-70, -110), nose (+300, -170).
 */
export const SwimFox: React.FC<{ x: number; y: number; eyes?: Eyes; mouthOpen?: number; lick?: boolean }> = ({ x, y, eyes = "open", mouthOpen = 0, lick }) => {
  const f = useCurrentFrame();
  const blink = eyes === "open" && (f + 20) % 96 < 4;
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", overflow: "visible", filter: "var(--char-outline, none)" }}>
      <g style={{ translate: `${x}px ${y}px` }}>
        <path d="M -140 0 Q -250 20 -330 -66" stroke={FUR} strokeWidth={70} fill="none" strokeLinecap="round" />
        <circle cx={-330} cy={-66} r={36} fill={CREAM} />
        <ellipse cx={-20} cy={0} rx={190} ry={96} fill={FUR} />
        <path d="M 60 -40 Q 120 -130 160 -150 L 220 -80 Q 180 -10 100 30 Z" fill={FUR} />
        <path d="M 112 -208 L 100 -310 L 180 -236 Z M 180 -222 L 212 -318 L 238 -200 Z" fill={FUR} stroke={FUR} strokeWidth={14} strokeLinejoin="round" />
        <circle cx={170} cy={-160} r={84} fill={FUR} />
        <path d="M 180 -200 Q 260 -190 330 -140 Q 260 -76 160 -96 Q 130 -130 180 -200 Z" fill={FUR} />
        <path d="M 150 -122 Q 240 -124 324 -138 Q 260 -74 166 -92 Z" fill={CREAM} />
        <circle cx={324} cy={-142} r={19} fill={C.ink} />
        <Eye cx={196} cy={-178} r={15} kind={eyes} blink={blink} />
        {mouthOpen > 0.1 ? <ellipse cx={248} cy={-100} rx={26} ry={8 + mouthOpen * 14} fill={C.ink} /> : <path d="M 206 -108 Q 250 -86 292 -114" stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />}
        {lick ? <ellipse cx={262 + Math.sin(f / 4) * 26} cy={-94} rx={20} ry={13} fill="#F27BA6" /> : null}
      </g>
    </svg>
  );
};
