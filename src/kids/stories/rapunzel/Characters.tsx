/**
 * Rapunzel: flat characters (inline SVG, frame-driven) in 400×400 boxes with feet at the bottom
 * (see `place()`). Rapunzel is a little cream pony with a long golden braid and a teal dress,
 * Mrs. Thistle an old goose in a sun hat, Kit a young koala. All our own designs.
 */

import React from "react";
import { useCurrentFrame } from "remotion";
import { C, place, type Placed } from "../../kit";

export type Eyes = "open" | "happy" | "wide" | "sad";
export type Pose = "down" | "wave" | "cheer" | "hold" | "reach";

export type PersonProps = Placed & {
  pose?: Pose;
  eyes?: Eyes;
  mouthOpen?: number;
  walk?: number;
  headTilt?: number;
  seed?: number;
};

const Eye: React.FC<{ cx: number; cy: number; r: number; kind: Eyes; blink: boolean }> = ({ cx, cy, r, kind, blink }) => {
  if (kind === "happy") return <path d={`M ${cx - r} ${cy + 4} Q ${cx} ${cy - r * 1.1} ${cx + r} ${cy + 4}`} stroke={C.ink} strokeWidth={7} fill="none" strokeLinecap="round" />;
  if (blink) return <path d={`M ${cx - r} ${cy} Q ${cx} ${cy + r * 0.9} ${cx + r} ${cy}`} stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />;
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
    l = { x: 162, y: 296 };
    r = { x: 238, y: 296 };
  }
  if (pose === "reach") r = { x: 362, y: 256 };
  return { l, r };
};

const Arm: React.FC<{ from: { x: number; y: number }; to: { x: number; y: number }; color: string; hand: string }> = ({ from, to, color, hand }) => (
  <g>
    <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={color} strokeWidth={30} strokeLinecap="round" />
    <circle cx={to.x} cy={to.y} r={20} fill={hand} />
  </g>
);

const useLife = ({ pose = "down", eyes = "open", walk = 0, seed = 0 }: PersonProps) => {
  const f = useCurrentFrame() + seed * 19;
  const step = Math.sin(f / 3);
  return {
    f,
    step,
    blink: eyes !== "happy" && (f + 31) % 96 < 4,
    breathe: 1 + Math.sin(f / 14) * 0.022,
    lift: (walk ? -Math.abs(step) * 16 * walk : 0) + (pose === "cheer" ? -Math.abs(Math.sin(f / 5)) * 22 : 0),
  };
};

export const GOLD = "#FFC93F";
export const GOLD_DARK = "#E5A21B";

/** Rapunzel. `tail={false}` hides the short braid tip when the long braid is drawn separately. */
export const Pony: React.FC<PersonProps & { tail?: boolean }> = (props) => {
  const { pose = "down", eyes = "open", mouthOpen = 0, walk = 0, headTilt = 0, tail = true } = props;
  const { f, step, blink, breathe, lift } = useLife(props);
  const { l, r } = hands(pose, f);
  const fur = "#FBE3C4";
  const hoof = "#A9714B";
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `0px ${lift}px` }}>
          {[164, 236].map((x, i) => (
            <ellipse key={x} cx={x + (i ? 1 : -1) * step * 10 * walk} cy={386} rx={34} ry={16} fill={hoof} />
          ))}
          <g style={{ scale: `1 ${breathe}`, transformOrigin: "200px 390px" }}>
            <path d="M 150 214 Q 200 196 250 214 L 306 374 Q 200 404 94 374 Z" fill="#2FA79A" />
            <path d="M 110 342 Q 200 372 290 342" stroke="#FFF3B8" strokeWidth={12} fill="none" />
            <rect x={158} y={262} width={84} height={18} rx={9} fill="#1F7F75" />
          </g>
          <g style={{ rotate: `${headTilt + Math.sin(f / 22) * 1.5}deg`, transformOrigin: "200px 220px" }}>
            <path d="M 116 100 Q 70 170 98 250 Q 130 236 134 190 Z" fill={GOLD} />
            <path d="M 284 100 Q 330 170 302 250 Q 270 236 266 190 Z" fill={GOLD} />
            <path d="M 112 92 L 108 14 L 172 66 Z" fill={fur} />
            <path d="M 288 92 L 292 14 L 228 66 Z" fill={fur} />
            <path d="M 124 74 L 120 40 L 150 64 Z" fill="#F4A9B8" />
            <path d="M 276 74 L 280 40 L 250 64 Z" fill="#F4A9B8" />
            <ellipse cx={200} cy={144} rx={92} ry={86} fill={fur} />
            <ellipse cx={200} cy={194} rx={60} ry={42} fill="#FFF3E4" />
            <path d="M 112 112 Q 130 46 206 48 Q 276 50 290 112 Q 246 92 222 70 Q 206 118 112 112 Z" fill={GOLD} />
            <circle cx={250} cy={66} r={17} fill="#E8659A" />
            <circle cx={250} cy={66} r={7} fill="#FFF3B8" />
            <Eye cx={164} cy={136} r={15} kind={eyes} blink={blink} />
            <Eye cx={236} cy={136} r={15} kind={eyes} blink={blink} />
            <ellipse cx={180} cy={182} rx={6} ry={8} fill={hoof} />
            <ellipse cx={220} cy={182} rx={6} ry={8} fill={hoof} />
            <Mouth x={200} y={206} open={mouthOpen} />
            <circle cx={128} cy={180} r={14} fill="#F27BA6" opacity={0.55} />
            <circle cx={272} cy={180} r={14} fill="#F27BA6" opacity={0.55} />
          </g>
          {tail ? (
            <g style={{ rotate: `${Math.sin(f / 16) * 3}deg`, transformOrigin: "128px 200px" }}>
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <ellipse key={i} cx={112 - i * 8 + (i % 2) * 10} cy={220 + i * 26} rx={24 - i} ry={20} fill={i % 2 ? GOLD_DARK : GOLD} />
              ))}
              <circle cx={74} cy={372} r={14} fill="#E8659A" />
            </g>
          ) : null}
          <Arm from={{ x: 160, y: 244 }} to={l} color="#1F7F75" hand={fur} />
          <Arm from={{ x: 240, y: 244 }} to={r} color="#1F7F75" hand={fur} />
        </g>
      </svg>
    </div>
  );
};

/** Mrs. Thistle: a plump old goose with round glasses, a shawl and a sun hat. */
export const Goose: React.FC<PersonProps> = (props) => {
  const { pose = "down", eyes = "open", mouthOpen = 0, walk = 0, headTilt = 0 } = props;
  const { f, step, blink, breathe, lift } = useLife(props);
  const { l, r } = hands(pose, f);
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `0px ${lift}px` }}>
          {[164, 236].map((x, i) => (
            <path key={x} d={`M ${x} 346 L ${x} 382 M ${x - 30} 390 L ${x} 376 L ${x + 30} 390`} stroke="#F09A32" strokeWidth={14} fill="none" strokeLinecap="round" style={{ translate: `${(i ? 1 : -1) * step * 10 * walk}px 0px` }} />
          ))}
          <g style={{ scale: `1 ${breathe}`, transformOrigin: "200px 360px" }}>
            <ellipse cx={200} cy={280} rx={100} ry={82} fill="#FFFFFF" />
            <path d="M 126 224 Q 200 200 274 224 L 200 322 Z" fill="#9A67B5" />
          </g>
          <g style={{ rotate: `${headTilt + Math.sin(f / 22) * 1.5}deg`, transformOrigin: "200px 230px" }}>
            <rect x={166} y={130} width={68} height={100} rx={34} fill="#FFFFFF" />
            <circle cx={200} cy={130} r={72} fill="#FFFFFF" />
            <Eye cx={170} cy={116} r={11} kind={eyes} blink={blink} />
            <Eye cx={230} cy={116} r={11} kind={eyes} blink={blink} />
            {[170, 230].map((cx) => (
              <circle key={cx} cx={cx} cy={116} r={27} fill="none" stroke="#8A5E3E" strokeWidth={6} />
            ))}
            <line x1={197} y1={112} x2={203} y2={112} stroke="#8A5E3E" strokeWidth={6} />
            <path d={`M 160 154 Q 200 138 240 154 Q 224 ${178 - mouthOpen * 6} 200 ${180 - mouthOpen * 6} Q 176 ${178 - mouthOpen * 6} 160 154 Z`} fill="#F09A32" />
            {mouthOpen > 0.1 ? <ellipse cx={200} cy={182} rx={22} ry={4 + mouthOpen * 14} fill="#D8702A" /> : null}
            <circle cx={146} cy={156} r={12} fill="#F27BA6" opacity={0.5} />
            <circle cx={254} cy={156} r={12} fill="#F27BA6" opacity={0.5} />
            <ellipse cx={200} cy={66} rx={110} ry={22} fill="#E9C46A" />
            <path d="M 144 66 Q 148 8 200 8 Q 252 8 256 66 Z" fill="#E9C46A" />
            <rect x={146} y={46} width={108} height={18} rx={6} fill="#4E9A3A" />
            <circle cx={246} cy={50} r={16} fill="#B07AD8" />
          </g>
          <Arm from={{ x: 140, y: 260 }} to={l} color="#E4E0EE" hand="#FFFFFF" />
          <Arm from={{ x: 260, y: 260 }} to={r} color="#E4E0EE" hand="#FFFFFF" />
        </g>
      </svg>
    </div>
  );
};

/** Kit: a round young koala in a red jumper. */
export const Koala: React.FC<PersonProps> = (props) => {
  const { pose = "down", eyes = "open", mouthOpen = 0, walk = 0, headTilt = 0 } = props;
  const { f, step, blink, breathe, lift } = useLife(props);
  const { l, r } = hands(pose, f);
  const fur = "#AFAAC0";
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `0px ${lift}px` }}>
          {[160, 240].map((x, i) => (
            <ellipse key={x} cx={x + (i ? 1 : -1) * step * 10 * walk} cy={386} rx={38} ry={17} fill="#6F6987" />
          ))}
          <g style={{ scale: `1 ${breathe}`, transformOrigin: "200px 390px" }}>
            <ellipse cx={200} cy={298} rx={84} ry={90} fill="#E5533D" />
            <rect x={140} y={286} width={120} height={20} rx={10} fill="#FFD84A" />
          </g>
          <g style={{ rotate: `${headTilt + Math.sin(f / 22) * 1.5}deg`, transformOrigin: "200px 220px" }}>
            {[96, 304].map((cx) => (
              <g key={cx}>
                <circle cx={cx} cy={94} r={62} fill={fur} />
                <circle cx={cx} cy={94} r={36} fill="#F6D3DD" />
              </g>
            ))}
            <ellipse cx={200} cy={146} rx={104} ry={88} fill={fur} />
            <Eye cx={156} cy={134} r={14} kind={eyes} blink={blink} />
            <Eye cx={244} cy={134} r={14} kind={eyes} blink={blink} />
            <ellipse cx={200} cy={162} rx={24} ry={34} fill="#4E4660" />
            <Mouth x={200} y={210} open={mouthOpen} />
            <circle cx={128} cy={180} r={14} fill="#F27BA6" opacity={0.55} />
            <circle cx={272} cy={180} r={14} fill="#F27BA6" opacity={0.55} />
          </g>
          <Arm from={{ x: 148, y: 260 }} to={l} color="#C23F2D" hand={fur} />
          <Arm from={{ x: 252, y: 260 }} to={r} color="#C23F2D" hand={fur} />
        </g>
      </svg>
    </div>
  );
};

/** Kit's bicycle, facing left, with a book basket on the front. */
export const Bike: React.FC<Placed & { spin?: number }> = (props) => {
  const { spin = 0 } = props;
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        {[60, 340].map((cx) => (
          <g key={cx} style={{ rotate: `${-spin}deg`, transformOrigin: `${cx}px 330px` }}>
            <circle cx={cx} cy={330} r={66} fill="none" stroke="#3E3560" strokeWidth={16} />
            <path d={`M ${cx - 60} 330 H ${cx + 60} M ${cx} 270 V 390`} stroke="#8A8398" strokeWidth={6} />
          </g>
        ))}
        <path d="M 60 330 L 120 220 L 290 250 L 340 330 M 120 220 L 200 330 L 290 250 M 200 330 L 340 330" stroke="#2E8CC0" strokeWidth={16} fill="none" strokeLinejoin="round" />
        <path d="M 120 220 L 110 170 L 70 170 M 290 250 L 290 228 M 266 224 H 320" stroke="#3E3560" strokeWidth={14} fill="none" strokeLinecap="round" />
        <g>
          <rect x={22} y={180} width={26} height={56} rx={4} fill="#E8659A" />
          <rect x={50} y={170} width={26} height={66} rx={4} fill="#4E9A3A" />
          <rect x={78} y={188} width={26} height={48} rx={4} fill="#FFD84A" />
          <path d="M 8 214 H 122 L 108 272 H 22 Z" fill="#B9815A" />
        </g>
      </svg>
    </div>
  );
};

export const Bluebird: React.FC<{ x: number; y: number; size?: number; flip?: boolean; seed?: number }> = ({ x, y, size = 130, flip, seed = 0 }) => {
  const f = useCurrentFrame() + seed * 23;
  return (
    <div style={place({ x, y: y + Math.sin(f / 9) * 10, size, flip })}>
      <svg viewBox="0 0 100 100" width="100%" height="100%" style={{ overflow: "visible" }}>
        <path d="M 74 62 L 100 50 L 94 76 Z" fill="#2E6FB0" />
        <ellipse cx={52} cy={62} rx={30} ry={24} fill="#4FA3E0" />
        <circle cx={34} cy={44} r={22} fill="#4FA3E0" />
        <path d="M 14 42 L 0 48 L 15 54 Z" fill="#F09A32" />
        <circle cx={29} cy={40} r={5} fill={C.ink} />
        <ellipse cx={58} cy={60} rx={18} ry={11} fill="#2E6FB0" style={{ rotate: `${Math.sin(f / 3) * 22}deg`, transformOrigin: "44px 58px" }} />
        <path d="M 44 84 V 96 M 60 84 V 96" stroke="#F09A32" strokeWidth={4} />
      </svg>
    </div>
  );
};
