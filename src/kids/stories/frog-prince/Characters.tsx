/**
 * The Frog Prince: flat characters (inline SVG, frame-driven), each in a 400×400 box with feet
 * at the bottom (see `place()`). Poppy is a panda princess, her dad a panda king, Fergus a
 * round little frog who turns back into a lion-cub prince. All our own designs.
 */

import React from "react";
import { useCurrentFrame } from "remotion";
import { C, place, type Placed } from "../../kit";

export type Eyes = "open" | "happy" | "closed" | "wide" | "sad";
export type Pose = "down" | "wave" | "cheer" | "hold" | "reach";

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

const Mouth: React.FC<{ x: number; y: number; open: number; w?: number }> = ({ x, y, open, w = 18 }) =>
  open > 0.1 ? (
    <ellipse cx={x} cy={y + open * 6} rx={w * 0.7 + open * 6} ry={4 + open * 16} fill={C.ink} />
  ) : (
    <path d={`M ${x - w} ${y - 2} Q ${x} ${y + 16} ${x + w} ${y - 2}`} stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
  );

const hands = (pose: Pose, f: number) => {
  let l = { x: 112, y: 312 };
  let r = { x: 288, y: 312 };
  if (pose === "wave") r = { x: 336, y: 180 + Math.sin(f / 4) * 16 };
  if (pose === "cheer") {
    l = { x: 66, y: 170 + Math.sin(f / 6) * 10 };
    r = { x: 334, y: 170 - Math.sin(f / 6) * 10 };
  }
  if (pose === "hold") {
    l = { x: 162, y: 292 };
    r = { x: 238, y: 292 };
  }
  if (pose === "reach") r = { x: 356, y: 256 };
  return { l, r };
};

const Arm: React.FC<{ from: { x: number; y: number }; to: { x: number; y: number }; color: string; hand: string }> = ({ from, to, color, hand }) => (
  <g>
    <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={color} strokeWidth={30} strokeLinecap="round" />
    <circle cx={to.x} cy={to.y} r={20} fill={hand} />
  </g>
);

export const Crown: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <g>
    <path d={`M ${x - w / 2} ${y} L ${x - w / 2 - 6} ${y - w * 0.5} L ${x - w * 0.2} ${y - w * 0.22} L ${x} ${y - w * 0.62} L ${x + w * 0.2} ${y - w * 0.22} L ${x + w / 2 + 6} ${y - w * 0.5} L ${x + w / 2} ${y} Z`} fill="#FFC93F" stroke="#D89C1E" strokeWidth={6} strokeLinejoin="round" />
    <circle cx={x} cy={y - w * 0.18} r={w * 0.08} fill="#E8557A" />
  </g>
);

export type PersonProps = Placed & {
  pose?: Pose;
  eyes?: Eyes;
  mouthOpen?: number;
  walk?: number;
  headTilt?: number;
  seed?: number;
};

type Kind = "poppy" | "king" | "prince";

const Person: React.FC<PersonProps & { kind: Kind }> = (props) => {
  const frame = useCurrentFrame();
  const { kind, pose = "down", eyes = "open", mouthOpen = 0, walk = 0, headTilt = 0, seed = 0 } = props;
  const f = frame + seed * 19;
  const breathe = 1 + Math.sin(f / 14) * 0.022;
  const blink = (eyes === "open" || eyes === "wide" || eyes === "sad") && (f + 31) % 96 < 4;
  const step = Math.sin(f / 3);
  const bounce = walk ? -Math.abs(step) * 16 * walk : 0;
  const hop = pose === "cheer" ? -Math.abs(Math.sin(f / 5)) * 22 : 0;
  const { l, r } = hands(pose, f);
  const panda = kind !== "prince";
  const fur = panda ? "#FFFFFF" : "#FFC36B";
  const dark = panda ? "#4E4660" : "#C9772E";
  const dress = kind === "poppy" ? "#E8659A" : kind === "king" ? "#C8495E" : "#4F8FD0";
  const dressDark = kind === "poppy" ? "#C4477B" : kind === "king" ? "#A2334A" : "#3A70AA";
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `0px ${bounce + hop}px` }}>
          {kind === "prince" ? <path d="M 250 350 Q 360 360 344 264" stroke={fur} strokeWidth={22} fill="none" strokeLinecap="round" /> : null}
          {kind === "prince" ? <circle cx={344} cy={258} r={22} fill={dark} /> : null}
          {[160, 240].map((x, i) => (
            <ellipse key={x} cx={x + (i ? 1 : -1) * step * 10 * walk} cy={388} rx={36} ry={15} fill={dark} />
          ))}
          <g style={{ scale: `1 ${breathe}`, transformOrigin: "200px 390px" }}>
            <path d={kind === "poppy" ? "M 150 214 Q 200 196 250 214 L 310 376 Q 200 406 90 376 Z" : "M 142 214 Q 200 194 258 214 L 290 368 Q 200 398 110 368 Z"} fill={dress} />
            {kind === "poppy" ? (
              <g>
                <path d="M 108 342 Q 200 372 292 342" stroke="#FFD84A" strokeWidth={12} fill="none" />
                <rect x={160} y={262} width={80} height={18} rx={9} fill={dressDark} />
              </g>
            ) : null}
            {kind === "king" ? (
              <g>
                <rect x={178} y={214} width={44} height={166} fill="#FFF8EE" />
                <rect x={130} y={298} width={140} height={20} rx={10} fill="#FFC93F" />
              </g>
            ) : null}
            {kind === "prince" ? <path d="M 154 216 L 252 340" stroke="#FFC93F" strokeWidth={22} /> : null}
          </g>
          <g style={{ rotate: `${headTilt + Math.sin(f / 22) * 1.5}deg`, transformOrigin: "200px 220px" }}>
            {kind === "prince" ? (
              <g>
                {Array.from({ length: 12 }).map((_, i) => (
                  <circle key={i} cx={200 + Math.cos((i * Math.PI) / 6) * 96} cy={148 + Math.sin((i * Math.PI) / 6) * 90} r={36} fill="#E9823F" />
                ))}
              </g>
            ) : null}
            <circle cx={124} cy={76} r={36} fill={panda ? dark : fur} />
            <circle cx={276} cy={76} r={36} fill={panda ? dark : fur} />
            <ellipse cx={200} cy={150} rx={96} ry={84} fill={fur} />
            {panda ? (
              <g>
                <ellipse cx={162} cy={142} rx={30} ry={38} fill={dark} style={{ rotate: "28deg", transformOrigin: "162px 142px" }} />
                <ellipse cx={238} cy={142} rx={30} ry={38} fill={dark} style={{ rotate: "-28deg", transformOrigin: "238px 142px" }} />
              </g>
            ) : (
              <ellipse cx={200} cy={188} rx={52} ry={34} fill="#FFF1E2" />
            )}
            <Eye cx={164} cy={140} r={14} kind={eyes} blink={blink} />
            <Eye cx={236} cy={140} r={14} kind={eyes} blink={blink} />
            {eyes === "happy" || eyes === "closed" || blink ? (
              panda ? (
                <g>
                  {[164, 236].map((cx) => (
                    <path key={cx} d={eyes === "happy" ? `M ${cx - 14} 144 Q ${cx} 124 ${cx + 14} 144` : `M ${cx - 14} 140 Q ${cx} 153 ${cx + 14} 140`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" />
                  ))}
                </g>
              ) : null
            ) : null}
            <ellipse cx={200} cy={175} rx={16} ry={11} fill={C.ink} />
            <Mouth x={200} y={198} open={mouthOpen} />
            {kind === "king" ? <path d="M 200 188 Q 168 184 140 206 Q 178 214 200 196 Q 222 214 260 206 Q 232 184 200 188 Z" fill="#8A8398" /> : null}
            <circle cx={128} cy={184} r={14} fill="#F27BA6" opacity={0.55} />
            <circle cx={272} cy={184} r={14} fill="#F27BA6" opacity={0.55} />
            <Crown x={200} y={78} w={kind === "king" ? 120 : kind === "prince" ? 90 : 76} />
            {kind === "poppy" ? <circle cx={262} cy={86} r={18} fill="#E8659A" /> : null}
          </g>
          <Arm from={{ x: 160, y: 244 }} to={l} color={dressDark} hand={panda ? dark : fur} />
          <Arm from={{ x: 240, y: 244 }} to={r} color={dressDark} hand={panda ? dark : fur} />
        </g>
      </svg>
    </div>
  );
};

export const Poppy: React.FC<PersonProps> = (p) => <Person {...p} kind="poppy" />;
export const King: React.FC<PersonProps> = (p) => <Person {...p} kind="king" />;
export const Prince: React.FC<PersonProps> = (p) => <Person {...p} kind="prince" />;

/** Fergus: a round green frog with big eyes. `pose="cheer"` lifts his arms. */
export const Frog: React.FC<Omit<PersonProps, "walk">> = (props) => {
  const frame = useCurrentFrame();
  const { pose = "down", eyes = "open", mouthOpen = 0, headTilt = 0, seed = 0 } = props;
  const f = frame + seed * 19;
  const blink = (eyes === "open" || eyes === "wide" || eyes === "sad") && (f + 11) % 88 < 4;
  const puff = 1 + Math.sin(f / 9) * 0.03;
  const arm = (side: -1 | 1) => {
    const up = pose === "cheer" || (pose === "wave" && side === 1);
    const x = 200 + side * (up ? 178 : 108);
    const y = up ? 196 + Math.sin(f / 4) * 14 * side : 368;
    return (
      <g key={side}>
        <line x1={200 + side * 110} y1={292} x2={x} y2={y} stroke="#4E9A3A" strokeWidth={34} strokeLinecap="round" />
        <circle cx={x} cy={y} r={25} fill="#7CC95A" />
      </g>
    );
  };
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <ellipse cx={82} cy={368} rx={70} ry={30} fill="#4E9A3A" />
        <ellipse cx={318} cy={368} rx={70} ry={30} fill="#4E9A3A" />
        <g style={{ scale: `${puff} ${2 - puff}`, transformOrigin: "200px 390px", rotate: `${headTilt}deg` }}>
          <ellipse cx={200} cy={278} rx={140} ry={112} fill="#7CC95A" />
          <circle cx={128} cy={162} r={60} fill="#7CC95A" />
          <circle cx={272} cy={162} r={60} fill="#7CC95A" />
          <ellipse cx={200} cy={326} rx={92} ry={58} fill="#E3F5C4" />
          <Eye cx={128} cy={158} r={24} kind={eyes} blink={blink} />
          <Eye cx={272} cy={158} r={24} kind={eyes} blink={blink} />
          <Mouth x={200} y={252} open={mouthOpen} w={50} />
          <circle cx={108} cy={248} r={20} fill="#F27BA6" opacity={0.55} />
          <circle cx={292} cy={248} r={20} fill="#F27BA6" opacity={0.55} />
        </g>
        {arm(-1)}
        {arm(1)}
      </svg>
    </div>
  );
};

/** The robot helper: round, on one wheel, with a light on its antenna. */
export const Robot: React.FC<Placed & { sad?: boolean }> = (props) => {
  const frame = useCurrentFrame();
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <circle cx={200} cy={362} r={38} fill="#4E4660" />
        <circle cx={200} cy={362} r={14} fill="#C9C3DE" />
        <rect x={120} y={214} width={160} height={132} rx={56} fill="#9FD3E8" />
        <circle cx={200} cy={276} r={24} fill="#FFC93F" />
        <line x1={200} y1={70} x2={200} y2={34} stroke="#4E4660" strokeWidth={10} />
        <circle cx={200} cy={30} r={18} fill={Math.floor(frame / 12) % 2 ? "#E8557A" : "#FFC93F"} />
        <rect x={104} y={68} width={192} height={146} rx={60} fill="#E6E2F2" />
        <rect x={130} y={96} width={140} height={90} rx={38} fill="#3E3560" />
        {[170, 230].map((x) => (
          <ellipse key={x} cx={x} cy={props.sad ? 146 : 138} rx={15} ry={props.sad ? 8 : 19} fill="#8FF0FF" />
        ))}
        <line x1={128} y1={258} x2={74} y2={props.sad ? 318 : 292} stroke="#8A8398" strokeWidth={22} strokeLinecap="round" />
        <line x1={272} y1={258} x2={326} y2={props.sad ? 318 : 250} stroke="#8A8398" strokeWidth={22} strokeLinecap="round" />
      </svg>
    </div>
  );
};

/** The golden ball, centred on (x, y). */
export const Ball: React.FC<{ x: number; y: number; size?: number; rot?: number }> = ({ x, y, size = 100, rot = 0 }) => (
  <div style={place({ x, y: y + size / 2, size })}>
    <svg viewBox="0 0 100 100" width="100%" height="100%" style={{ rotate: `${rot}deg` }}>
      <circle cx={50} cy={50} r={46} fill="#FFC93F" />
      <path d="M 8 52 Q 50 76 92 52" stroke="#E5A21B" strokeWidth={8} fill="none" />
      <circle cx={34} cy={30} r={12} fill="#FFF3B8" />
    </svg>
  </div>
);

/** Poppy's kick scooter: deck at the bottom of its box, handle on the left (the way it rides). */
export const Scooter: React.FC<{ x: number; y: number; size?: number; spin?: number }> = ({ x, y, size = 360, spin = 0 }) => (
  <div style={place({ x, y, size })}>
    <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
      <line x1={50} y1={366} x2={80} y2={220} stroke="#4F8FD0" strokeWidth={22} strokeLinecap="round" />
      <line x1={46} y1={220} x2={120} y2={216} stroke="#3E3560" strokeWidth={22} strokeLinecap="round" />
      <rect x={50} y={352} width={310} height={28} rx={14} fill="#B07AD8" />
      {[62, 342].map((cx) => (
        <g key={cx} style={{ rotate: `${-spin}deg`, transformOrigin: `${cx}px 382px` }}>
          <circle cx={cx} cy={382} r={34} fill="#3E3560" />
          <rect x={cx - 24} y={377} width={48} height={10} rx={5} fill="#C9C3DE" />
        </g>
      ))}
    </svg>
  </div>
);
