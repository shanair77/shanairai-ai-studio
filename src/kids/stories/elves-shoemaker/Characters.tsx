/**
 * The Elves and the Shoemaker: flat characters (inline SVG, frame-driven), each in a 400×400
 * box with feet at the bottom (see `place()`). Mo is a mole with round glasses, Tilly and Tock
 * are two tiny elves, Bea is a bunny who loves to run. All our own designs.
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
  let l = { x: 104, y: 312 };
  let r = { x: 296, y: 312 };
  if (pose === "wave") r = { x: 342, y: 182 + Math.sin(f / 4) * 16 };
  if (pose === "cheer") {
    l = { x: 58, y: 172 + Math.sin(f / 6) * 10 };
    r = { x: 342, y: 172 - Math.sin(f / 6) * 10 };
  }
  if (pose === "hold") {
    l = { x: 158, y: 298 };
    r = { x: 242, y: 298 };
  }
  if (pose === "reach") r = { x: 364, y: 258 };
  return { l, r };
};

const Arm: React.FC<{ from: { x: number; y: number }; to: { x: number; y: number }; color: string; hand: string }> = ({ from, to, color, hand }) => (
  <g>
    <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={color} strokeWidth={30} strokeLinecap="round" />
    <circle cx={to.x} cy={to.y} r={21} fill={hand} />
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

const useLife = ({ pose = "down", eyes = "open", walk = 0, seed = 0 }: PersonProps) => {
  const frame = useCurrentFrame();
  const f = frame + seed * 19;
  const step = Math.sin(f / 3);
  return {
    f,
    step,
    breathe: 1 + Math.sin(f / 14) * 0.022,
    blink: (eyes === "open" || eyes === "wide" || eyes === "sad") && (f + 31) % 96 < 4,
    lift: (walk ? -Math.abs(step) * 16 * walk : 0) + (pose === "cheer" ? -Math.abs(Math.sin(f / 5)) * 26 : 0),
  };
};

/** Mo, the shoemaker: a soft brown mole with round glasses and a yellow apron. */
export const Mo: React.FC<PersonProps> = (props) => {
  const { pose = "down", eyes = "open", mouthOpen = 0, walk = 0, headTilt = 0 } = props;
  const { f, step, breathe, blink, lift } = useLife(props);
  const { l, r } = hands(pose, f);
  const fur = "#A9836E";
  const dark = "#7C5B4A";
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `0px ${lift}px` }}>
          {[158, 242].map((x, i) => (
            <ellipse key={x} cx={x + (i ? 1 : -1) * step * 10 * walk} cy={388} rx={40} ry={16} fill="#F2A7B5" />
          ))}
          <g style={{ scale: `1 ${breathe}`, transformOrigin: "200px 390px" }}>
            <ellipse cx={200} cy={292} rx={104} ry={96} fill={fur} />
            <path d="M 148 250 L 252 250 L 266 366 Q 200 390 134 366 Z" fill="#F2B63C" />
            <rect x={164} y={306} width={72} height={40} rx={14} fill="#D9952A" />
          </g>
          <g style={{ rotate: `${headTilt + Math.sin(f / 22) * 1.5}deg`, transformOrigin: "200px 230px" }}>
            <circle cx={112} cy={92} r={24} fill={dark} />
            <circle cx={288} cy={92} r={24} fill={dark} />
            <ellipse cx={200} cy={152} rx={112} ry={96} fill={fur} />
            <ellipse cx={200} cy={196} rx={62} ry={40} fill="#E8D2C2" />
            <Eye cx={156} cy={134} r={15} kind={eyes} blink={blink} />
            <Eye cx={244} cy={134} r={15} kind={eyes} blink={blink} />
            {[156, 244].map((x) => (
              <circle key={x} cx={x} cy={134} r={36} fill="none" stroke="#3F7FC0" strokeWidth={9} />
            ))}
            <path d="M 192 132 Q 200 122 208 132" stroke="#3F7FC0" strokeWidth={9} fill="none" />
            <ellipse cx={200} cy={180} rx={27} ry={20} fill="#F2849C" />
            <circle cx={192} cy={172} r={6} fill="#fff" opacity={0.7} />
            <Mouth x={200} y={212} open={mouthOpen} />
            <path d="M 148 196 L 96 188 M 148 210 L 100 218 M 252 196 L 304 188 M 252 210 L 300 218" stroke={C.ink} strokeWidth={4} strokeLinecap="round" />
            <path d="M 176 60 Q 190 34 204 56 Q 216 34 228 62" stroke={dark} strokeWidth={12} fill="none" strokeLinecap="round" />
          </g>
          <Arm from={{ x: 138, y: 254 }} to={l} color={dark} hand="#F2A7B5" />
          <Arm from={{ x: 262, y: 254 }} to={r} color={dark} hand="#F2A7B5" />
        </g>
      </svg>
    </div>
  );
};

export type ElfProps = PersonProps & {
  who: "tilly" | "tock";
  /** Wearing Mo's new sneakers and hoodie. */
  dressed?: boolean;
  shiver?: boolean;
};

/** Tilly (pink hat) and Tock (blue hat). Barefoot until Mo sews for them. */
export const Elf: React.FC<ElfProps> = (props) => {
  const { who, dressed, shiver, pose = "down", eyes = "open", mouthOpen = 0, walk = 0, headTilt = 0 } = props;
  const { f, step, breathe, blink, lift } = useLife({ ...props, seed: who === "tilly" ? 1 : 3 });
  const { l, r } = hands(pose, f);
  const hat = who === "tilly" ? "#E8659A" : "#3F8FD0";
  const tunic = who === "tilly" ? "#7CC95A" : "#F2A23C";
  const hoodie = who === "tilly" ? "#9A6BD0" : "#2FA98F";
  const top = dressed ? hoodie : tunic;
  const skin = "#F5C9A0";
  const sx = shiver ? Math.sin(f * 1.6) * 5 : 0;
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `${sx}px ${lift}px` }}>
          {[160, 240].map((x, i) => {
            const cx = x + (i ? 1 : -1) * step * 12 * walk;
            return (
              <g key={x}>
                <line x1={x} y1={330} x2={cx} y2={376} stroke={skin} strokeWidth={26} strokeLinecap="round" />
                {dressed ? (
                  <g>
                    <path d={`M ${cx - 34} 392 Q ${cx - 36} 362 ${cx - 6} 362 Q ${cx + 36} 366 ${cx + 40} 392 Z`} fill={who === "tilly" ? "#FFC93F" : "#E8557A"} />
                    <rect x={cx - 36} y={386} width={78} height={12} rx={6} fill="#fff" />
                  </g>
                ) : (
                  <ellipse cx={cx + (i ? 8 : -8)} cy={386} rx={32} ry={14} fill={skin} />
                )}
              </g>
            );
          })}
          <g style={{ scale: `1 ${breathe}`, transformOrigin: "200px 390px" }}>
            <path d="M 156 224 Q 200 208 244 224 L 282 342 Q 200 366 118 342 Z" fill={top} />
            {dressed ? (
              <g>
                <rect x={158} y={286} width={84} height={34} rx={16} fill="#fff" opacity={0.35} />
                <path d="M 182 228 L 180 266 M 218 228 L 220 266" stroke="#fff" strokeWidth={7} strokeLinecap="round" />
              </g>
            ) : (
              <rect x={138} y={296} width={124} height={18} rx={9} fill="#8E5E3E" />
            )}
          </g>
          <g style={{ rotate: `${headTilt + Math.sin(f / 20) * 2.5}deg`, transformOrigin: "200px 230px" }}>
            <path d="M 118 138 L 52 108 L 118 190 Z" fill={skin} />
            <path d="M 282 138 L 348 108 L 282 190 Z" fill={skin} />
            <ellipse cx={200} cy={156} rx={92} ry={82} fill={skin} />
            <path d="M 104 118 Q 150 -20 280 8 Q 330 24 340 80 Q 304 50 270 60 Q 300 92 296 118 Q 200 74 104 118 Z" fill={hat} />
            <circle cx={340} cy={86} r={22} fill="#FFC93F" />
            <path d="M 120 118 Q 150 98 170 112 Q 190 94 210 108 L 200 90 L 140 92 Z" fill={who === "tilly" ? "#C9632E" : "#6B4A3A"} />
            <Eye cx={166} cy={152} r={16} kind={eyes} blink={blink} />
            <Eye cx={234} cy={152} r={16} kind={eyes} blink={blink} />
            <circle cx={200} cy={180} r={shiver ? 14 : 10} fill={shiver ? "#EE5E78" : "#E8A57E"} />
            <Mouth x={200} y={204} open={mouthOpen} />
            <circle cx={140} cy={188} r={15} fill="#F27BA6" opacity={0.6} />
            <circle cx={260} cy={188} r={15} fill="#F27BA6" opacity={0.6} />
          </g>
          <Arm from={{ x: 162, y: 250 }} to={l} color={top} hand={skin} />
          <Arm from={{ x: 238, y: 250 }} to={r} color={top} hand={skin} />
        </g>
      </svg>
    </div>
  );
};

/** Bea, a bunny who loves to run: sweatband and running vest. */
export const Bea: React.FC<PersonProps> = (props) => {
  const { pose = "down", eyes = "open", mouthOpen = 0, walk = 0, headTilt = 0 } = props;
  const { f, step, breathe, blink, lift } = useLife(props);
  const { l, r } = hands(pose, f);
  const fur = "#D9C3E8";
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `0px ${lift}px` }}>
          {[162, 238].map((x, i) => (
            <ellipse key={x} cx={x + (i ? 1 : -1) * step * 24 * walk} cy={388} rx={38} ry={16} fill="#fff" />
          ))}
          <g style={{ scale: `1 ${breathe}`, transformOrigin: "200px 390px" }}>
            <ellipse cx={200} cy={302} rx={82} ry={84} fill={fur} />
            <path d="M 146 252 Q 200 232 254 252 L 262 342 Q 200 362 138 342 Z" fill="#2FA98F" />
          </g>
          <g style={{ rotate: `${headTilt + Math.sin(f / 22) * 1.5}deg`, transformOrigin: "200px 230px" }}>
            {[158, 242].map((x, i) => (
              <g key={x} style={{ rotate: `${(i ? 1 : -1) * (10 + Math.sin(f / 9) * 4)}deg`, transformOrigin: `${x}px 110px` }}>
                <ellipse cx={x} cy={38} rx={28} ry={80} fill={fur} />
                <ellipse cx={x} cy={42} rx={13} ry={58} fill="#F2A7B5" />
              </g>
            ))}
            <ellipse cx={200} cy={164} rx={92} ry={82} fill={fur} />
            <rect x={116} y={100} width={168} height={24} rx={12} fill="#E8557A" />
            <Eye cx={166} cy={154} r={15} kind={eyes} blink={blink} />
            <Eye cx={234} cy={154} r={15} kind={eyes} blink={blink} />
            <ellipse cx={200} cy={186} rx={14} ry={10} fill="#E8659A" />
            <Mouth x={200} y={208} open={mouthOpen} />
          </g>
          <Arm from={{ x: 156, y: 270 }} to={l} color={fur} hand="#fff" />
          <Arm from={{ x: 244, y: 270 }} to={r} color={fur} hand="#fff" />
        </g>
      </svg>
    </div>
  );
};

export type Style = "rainbow" | "red" | "blue" | "stripes" | "tiny" | "tinyBlue";

const SHOE: Record<Style, { body: string; trim: string; sole: string }> = {
  rainbow: { body: "#E8557A", trim: "#FFC93F", sole: "#fff" },
  red: { body: "#E0484E", trim: "#fff", sole: "#fff" },
  blue: { body: "#3F8FD0", trim: "#FFD84A", sole: "#fff" },
  stripes: { body: "#9A6BD0", trim: "#8FF0C8", sole: "#fff" },
  tiny: { body: "#FFC93F", trim: "#E8557A", sole: "#fff" },
  tinyBlue: { body: "#E8557A", trim: "#8FF0C8", sole: "#fff" },
};

/** One sneaker, its sole resting on (x, y), toe to the right. `glow` makes the sole lights blink. */
export const Sneaker: React.FC<{ x: number; y: number; size?: number; kind?: Style; glow?: boolean }> = ({ x, y, size = 200, kind = "rainbow", glow }) => {
  const frame = useCurrentFrame();
  const s = SHOE[kind];
  return (
    <div style={place({ x, y, size })}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <path d="M 40 340 L 46 170 Q 90 140 140 186 L 210 250 Q 340 266 366 316 L 366 348 L 40 348 Z" fill={s.body} />
        <path d="M 46 190 Q 90 164 132 200" stroke={s.trim} strokeWidth={22} fill="none" strokeLinecap="round" />
        {kind === "rainbow" ? (
          <g fill="none" strokeWidth={17} strokeLinecap="round">
            <path d="M 66 316 Q 150 230 250 316" stroke="#FFC93F" />
            <path d="M 92 320 Q 150 262 222 320" stroke="#5FC08A" />
            <path d="M 118 324 Q 150 296 194 324" stroke="#4FA8E8" />
          </g>
        ) : (
          <path d="M 70 270 L 290 300 M 70 306 L 210 322" stroke={s.trim} strokeWidth={20} strokeLinecap="round" />
        )}
        <path d="M 150 204 L 186 180 M 178 230 L 214 208 M 206 254 L 242 236" stroke="#fff" strokeWidth={13} strokeLinecap="round" />
        <rect x={28} y={338} width={352} height={54} rx={27} fill={s.sole} />
        {[80, 150, 220, 290].map((cx, i) => (
          <circle key={cx} cx={cx} cy={365} r={13} fill={glow && Math.floor(frame / 8 + i) % 2 ? "#FFD84A" : "#8FD8F0"} />
        ))}
      </svg>
    </div>
  );
};

/** A pair of sneakers, side by side, centred on x. */
export const Pair: React.FC<{ x: number; y: number; size?: number; kind?: Style; glow?: boolean }> = ({ x, y, size = 200, kind, glow }) => (
  <>
    <Sneaker x={x - size * 0.24} y={y - size * 0.1} size={size} kind={kind} glow={glow} />
    <Sneaker x={x + size * 0.24} y={y} size={size} kind={kind} glow={glow} />
  </>
);
