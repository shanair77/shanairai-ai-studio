/**
 * Cinderella — flat characters (inline SVG, frame-driven). Every character sits in a
 * 400×400 box with its feet at the bottom (see `place()`). Cinderella is a ginger cat,
 * her stepmother and stepsisters are cats, the fairy godmother is a round old owl, the
 * prince is a golden puppy and Nib is a tiny mouse. All our own designs.
 */

import React from "react";
import { useCurrentFrame } from "remotion";
import { C, place, type Placed } from "../../kit";

export const CD = {
  ginger: "#F2A458",
  gingerDark: "#D9822F",
  cream: "#FCE6CC",
  apron: "#FFF4E0",
  workDress: "#5FBFAE",
  gown: "#FFC640",
  gownDark: "#E89B1C",
  coral: "#F26D7D",
  momFur: "#A79FC4",
  momDress: "#8A4F8F",
  momDressDark: "#6C3A72",
  tillyFur: "#8FA9C8",
  tillyDress: "#F27BA6",
  dotFur: "#E6C39B",
  dotSpot: "#B9825A",
  dotDress: "#7FC46A",
  owl: "#B98A62",
  owlDark: "#96694A",
  owlBelly: "#F1DEC0",
  shawl: "#9C7BD0",
  pup: "#EDB45E",
  pupDark: "#C4863A",
  tunic: "#3FA27A",
  tunicDark: "#2F805F",
  mouse: "#B8AFC0",
  glass: "#BFEBFF",
  glassDark: "#6FC2E8",
  pumpkin: "#F6892E",
  pumpkinDark: "#D66A17",
  leaf: "#5DAE6A",
  wood: "#C68C5C",
  woodDark: "#9C6A42",
  device: "#5E4B6E",
  screen: "#DDF2FB",
  royal: "#6E74C9",
};

export type Eyes = "open" | "happy" | "closed" | "wide" | "sad" | "smug";
export type ArmPose = "down" | "wave" | "cheer" | "hold" | "reach" | "point" | "sweep";

const Eye: React.FC<{ cx: number; cy: number; r: number; kind: Eyes; blink: boolean }> = ({ cx, cy, r, kind, blink }) => {
  if (kind === "happy") return <path d={`M ${cx - r} ${cy + 4} Q ${cx} ${cy - r * 1.1} ${cx + r} ${cy + 4}`} stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />;
  if (kind === "closed" || blink) return <path d={`M ${cx - r} ${cy} Q ${cx} ${cy + r * 0.9} ${cx + r} ${cy}`} stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />;
  const rr = kind === "wide" ? r * 1.2 : r;
  return (
    <g>
      <circle cx={cx} cy={cy} r={rr + 5} fill="#fff" />
      <circle cx={cx} cy={cy + (kind === "sad" ? 3 : 0)} r={rr} fill={C.ink} />
      <circle cx={cx + rr * 0.35} cy={cy - rr * 0.35} r={rr * 0.35} fill="#fff" />
      {kind === "sad" ? <path d={cx < 200 ? `M ${cx - r - 6} ${cy - r - 4} L ${cx + r + 2} ${cy - r - 18}` : `M ${cx - r - 2} ${cy - r - 18} L ${cx + r + 6} ${cy - r - 4}`} stroke={C.ink} strokeWidth={6} strokeLinecap="round" /> : null}
      {kind === "smug" ? <path d={`M ${cx - r - 6} ${cy - 4} L ${cx + r + 6} ${cy - 4}`} stroke={C.ink} strokeWidth={8} strokeLinecap="round" /> : null}
    </g>
  );
};

const Mouth: React.FC<{ x: number; y: number; open: number; frown?: boolean }> = ({ x, y, open, frown }) =>
  open > 0.1 ? (
    <ellipse cx={x} cy={y + open * 6} rx={12 + open * 6} ry={4 + open * 16} fill={C.ink} />
  ) : frown ? (
    <path d={`M ${x - 16} ${y + 10} Q ${x} ${y - 6} ${x + 16} ${y + 10}`} stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
  ) : (
    <path d={`M ${x - 18} ${y - 2} Q ${x - 9} ${y + 12} ${x} ${y} Q ${x + 9} ${y + 12} ${x + 18} ${y - 2}`} stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
  );

const arms = (pose: ArmPose, f: number) => {
  let l = { x: 118, y: 308 };
  let r = { x: 282, y: 308 };
  if (pose === "wave") r = { x: 326, y: 176 + Math.sin(f / 4) * 16 };
  if (pose === "cheer") {
    l = { x: 80, y: 162 + Math.sin(f / 6) * 10 };
    r = { x: 320, y: 162 - Math.sin(f / 6) * 10 };
  }
  if (pose === "hold") {
    l = { x: 164, y: 296 };
    r = { x: 236, y: 296 };
  }
  if (pose === "reach") r = { x: 344, y: 262 };
  if (pose === "point") r = { x: 350, y: 232 };
  if (pose === "sweep") {
    l = { x: 250 + Math.sin(f / 5) * 22, y: 270 };
    r = { x: 296 + Math.sin(f / 5) * 26, y: 300 };
  }
  return { l, r };
};

const Arm: React.FC<{ from: { x: number; y: number }; to: { x: number; y: number }; color: string; hand: string }> = ({ from, to, color, hand }) => (
  <g>
    <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={color} strokeWidth={26} strokeLinecap="round" />
    <circle cx={to.x} cy={to.y} r={17} fill={hand} />
  </g>
);

export type CatWho = "cinder" | "mother" | "tilly" | "dot";

export type CatProps = Placed & {
  who?: CatWho;
  /** Cinderella's golden ball gown and glass slippers. */
  gown?: boolean;
  pose?: ArmPose;
  eyes?: Eyes;
  mouthOpen?: number;
  frown?: boolean;
  walk?: number;
  headTilt?: number;
  seed?: number;
};

/** Cinderella and her stepfamily. */
export const Cat: React.FC<CatProps> = (props) => {
  const frame = useCurrentFrame();
  const { who = "cinder", gown = false, pose = "down", eyes = "open", mouthOpen = 0, frown, walk = 0, headTilt = 0, seed = 0 } = props;
  const f = frame + seed * 19;
  const breathe = 1 + Math.sin(f / 14) * 0.022;
  const blink = (eyes === "open" || eyes === "wide" || eyes === "sad") && (f + 31) % 96 < 4;
  const step = Math.sin(f / 3);
  const bounce = walk ? -Math.abs(step) * 14 * walk : 0;
  const hop = pose === "cheer" ? -Math.abs(Math.sin(f / 5)) * 22 : 0;
  const fur = who === "cinder" ? CD.ginger : who === "mother" ? CD.momFur : who === "tilly" ? CD.tillyFur : CD.dotFur;
  const dress = who === "mother" ? CD.momDress : who === "tilly" ? CD.tillyDress : who === "dot" ? CD.dotDress : gown ? CD.gown : CD.workDress;
  const { l, r } = arms(pose, f);
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `0px ${bounce + hop}px` }}>
          <path d={`M 250 350 Q 370 370 356 ${262 + Math.sin(f / 10) * 18}`} stroke={fur} strokeWidth={30} fill="none" strokeLinecap="round" />
          {gown ? (
            [164, 236].map((x, i) => <ellipse key={x} cx={x + (i ? 1 : -1) * step * 10 * walk} cy={390} rx={28} ry={13} fill={CD.glass} stroke={CD.glassDark} strokeWidth={6} />)
          ) : (
            [164, 236].map((x, i) => <ellipse key={x} cx={x + (i ? 1 : -1) * step * 10 * walk} cy={388} rx={26} ry={13} fill={fur} />)
          )}
          <g style={{ scale: `1 ${breathe}`, transformOrigin: "200px 390px" }}>
            <path d={gown ? "M 156 214 L 244 214 L 334 376 Q 200 408 66 376 Z" : "M 154 216 L 246 216 L 292 376 Q 200 396 108 376 Z"} fill={dress} />
            {gown ? (
              <g>
                <path d="M 106 312 Q 200 348 294 312 M 82 352 Q 200 392 318 352" stroke={CD.gownDark} strokeWidth={10} fill="none" strokeLinecap="round" />
                <rect x={156} y={252} width={88} height={18} rx={9} fill={CD.coral} />
                {[140, 200, 262].map((x, i) => (
                  <circle key={x} cx={x} cy={332 + (i % 2) * 26} r={8} fill="#fff" opacity={0.6 + Math.sin(f / 4 + i * 2) * 0.4} />
                ))}
              </g>
            ) : who === "cinder" ? (
              <g>
                <path d="M 170 262 L 230 262 L 252 368 Q 200 380 148 368 Z" fill={CD.apron} />
                <rect x={158} y={254} width={84} height={14} rx={7} fill={CD.apron} />
                <rect x={180} y={300} width={40} height={30} rx={8} fill="#F3DDB8" />
                <rect x={232} y={336} width={30} height={26} rx={5} fill={CD.coral} style={{ rotate: "10deg", transformOrigin: "246px 348px" }} />
              </g>
            ) : (
              <g>
                <path d="M 122 356 Q 200 378 278 356" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" />
                <rect x={160} y={256} width={80} height={14} rx={7} fill="#fff" />
              </g>
            )}
          </g>
          <g style={{ rotate: `${headTilt + Math.sin(f / 22) * 1.5}deg`, transformOrigin: "200px 220px" }}>
            {who === "mother" ? <circle cx={200} cy={56} r={34} fill={CD.momDressDark} /> : null}
            <path d="M 122 124 L 112 34 L 186 76 Z" fill={fur} strokeLinejoin="round" stroke={fur} strokeWidth={14} />
            <path d="M 278 124 L 288 34 L 214 76 Z" fill={fur} strokeLinejoin="round" stroke={fur} strokeWidth={14} />
            <path d="M 132 98 L 128 56 L 166 78 Z M 268 98 L 272 56 L 234 78 Z" fill={C.pinkDark} />
            <ellipse cx={200} cy={146} rx={92} ry={80} fill={fur} />
            {who === "cinder" ? <path d="M 200 70 L 200 96 M 176 74 L 182 94 M 224 74 L 218 94" stroke={CD.gingerDark} strokeWidth={9} strokeLinecap="round" /> : null}
            {who === "dot" ? <path d="M 232 82 Q 292 100 286 150 Q 250 140 232 82 Z" fill={CD.dotSpot} /> : null}
            <ellipse cx={200} cy={184} rx={48} ry={32} fill={CD.cream} />
            <Eye cx={164} cy={136} r={15} kind={eyes} blink={blink} />
            <Eye cx={236} cy={136} r={15} kind={eyes} blink={blink} />
            <path d="M 188 166 L 212 166 L 200 180 Z" fill={CD.coral} stroke={CD.coral} strokeWidth={5} strokeLinejoin="round" />
            <Mouth x={200} y={192} open={mouthOpen} frown={frown} />
            <path d="M 142 182 L 76 170 M 142 194 L 78 202 M 258 182 L 324 170 M 258 194 L 322 202" stroke={C.ink} strokeWidth={3} strokeLinecap="round" opacity={0.6} />
            <circle cx={134} cy={176} r={13} fill={C.pinkDark} opacity={0.5} />
            <circle cx={266} cy={176} r={13} fill={C.pinkDark} opacity={0.5} />
            {who === "mother" ? (
              <g fill="none" stroke={C.ink} strokeWidth={5}>
                <circle cx={164} cy={136} r={28} />
                <circle cx={236} cy={136} r={28} />
                <path d="M 192 136 L 208 136" />
              </g>
            ) : null}
            {who === "tilly" || who === "dot" ? (
              <g style={{ translate: who === "tilly" ? "-46px 0px" : "46px 0px" }}>
                <path d="M 200 74 L 162 50 L 164 98 Z M 200 74 L 238 50 L 236 98 Z" fill={who === "tilly" ? CD.shawl : CD.coral} strokeLinejoin="round" stroke={who === "tilly" ? CD.shawl : CD.coral} strokeWidth={10} />
                <circle cx={200} cy={74} r={13} fill="#fff" />
              </g>
            ) : null}
            {who === "cinder" && gown ? (
              <g style={{ translate: "136px 86px" }}>
                {[0, 72, 144, 216, 288].map((a) => (
                  <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 17} cy={Math.sin((a * Math.PI) / 180) * 17} r={14} fill={CD.coral} />
                ))}
                <circle r={11} fill="#FFF1B8" />
              </g>
            ) : null}
          </g>
          <Arm from={{ x: 164, y: 240 }} to={l} color={dress} hand={fur} />
          <Arm from={{ x: 236, y: 240 }} to={r} color={dress} hand={fur} />
          {pose === "sweep" ? (
            <g style={{ translate: `${Math.sin(f / 5) * 26}px 0px` }}>
              <line x1={232} y1={232} x2={330} y2={356} stroke={CD.woodDark} strokeWidth={13} strokeLinecap="round" />
              <path d="M 312 346 L 348 336 L 386 390 L 318 398 Z" fill="#F4CF5E" />
              <path d="M 334 358 L 344 390 M 348 354 L 366 388" stroke={CD.woodDark} strokeWidth={4} />
            </g>
          ) : null}
        </g>
      </svg>
    </div>
  );
};

/** The fairy godmother: a round old owl in a lavender shawl, with a star wand. */
export const Owl: React.FC<Placed & { eyes?: Eyes; mouthOpen?: number; flying?: boolean; casting?: boolean }> = (props) => {
  const frame = useCurrentFrame();
  const { eyes = "open", mouthOpen = 0, flying = false, casting = false } = props;
  const blink = eyes === "open" && frame % 84 < 4;
  const float = flying ? Math.sin(frame / 9) * 14 : 0;
  const flap = flying ? Math.sin(frame / 2.6) * 30 : Math.sin(frame / 20) * 4;
  const wand = casting ? -18 + Math.sin(frame / 4) * 26 : Math.sin(frame / 16) * 6;
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `0px ${float}px` }}>
          <path d="M 160 372 L 150 394 M 178 374 L 178 396 M 222 374 L 222 396 M 240 372 L 250 394" stroke="#F0A030" strokeWidth={14} strokeLinecap="round" />
          <ellipse cx={104} cy={256} rx={42} ry={86} fill={CD.owlDark} style={{ rotate: `${18 + flap}deg`, transformOrigin: "130px 196px" }} />
          <ellipse cx={200} cy={234} rx={118} ry={146} fill={CD.owl} />
          <path d="M 122 98 L 108 42 L 170 90 Z M 278 98 L 292 42 L 230 90 Z" fill={CD.owl} stroke={CD.owl} strokeWidth={12} strokeLinejoin="round" />
          <ellipse cx={200} cy={302} rx={74} ry={68} fill={CD.owlBelly} />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${166 + i * 24} ${318 + (i % 2) * 20} q 10 12 20 0`} stroke={CD.owlDark} strokeWidth={5} fill="none" strokeLinecap="round" />
          ))}
          <circle cx={156} cy={160} r={56} fill={CD.owlBelly} />
          <circle cx={244} cy={160} r={56} fill={CD.owlBelly} />
          <Eye cx={160} cy={160} r={21} kind={eyes} blink={blink} />
          <Eye cx={240} cy={160} r={21} kind={eyes} blink={blink} />
          <g fill="none" stroke="#C9971F" strokeWidth={7}>
            <circle cx={156} cy={160} r={42} />
            <circle cx={244} cy={160} r={42} />
          </g>
          <path d="M 184 192 L 216 192 L 200 216 Z" fill="#F0A030" stroke="#F0A030" strokeWidth={8} strokeLinejoin="round" />
          {mouthOpen > 0.1 ? <path d={`M 188 218 L 212 218 L 200 ${222 + mouthOpen * 30} Z`} fill={C.ink} /> : null}
          <path d="M 92 222 Q 200 268 308 222 Q 298 276 200 290 Q 102 276 92 222 Z" fill={CD.shawl} />
          <circle cx={200} cy={270} r={15} fill="#FFC93F" />
          <g style={{ rotate: `${wand}deg`, transformOrigin: "306px 258px" }}>
            <line x1={306} y1={258} x2={372} y2={160} stroke={CD.woodDark} strokeWidth={11} strokeLinecap="round" />
            <path d="M 376 108 L 390 138 L 422 142 L 398 164 L 405 196 L 376 180 L 347 196 L 354 164 L 330 142 L 362 138 Z" fill="#FFD84A" />
          </g>
          <ellipse cx={306} cy={260} rx={26} ry={34} fill={CD.owlDark} />
        </g>
      </svg>
    </div>
  );
};

/** Prince Theo, a friendly golden puppy. */
export const Pup: React.FC<Placed & { pose?: ArmPose; eyes?: Eyes; mouthOpen?: number; walk?: number }> = (props) => {
  const frame = useCurrentFrame();
  const { pose = "down", eyes = "open", mouthOpen = 0, walk = 0 } = props;
  const f = frame + 7;
  const blink = (eyes === "open" || eyes === "wide") && (f + 41) % 100 < 4;
  const step = Math.sin(f / 3);
  const bounce = walk ? -Math.abs(step) * 14 * walk : 0;
  const { l, r } = arms(pose, f);
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `0px ${bounce}px` }}>
          <path d="M 250 340 Q 320 330 326 270" stroke={CD.pup} strokeWidth={30} fill="none" strokeLinecap="round" style={{ rotate: `${Math.sin(f / 3) * 6}deg`, transformOrigin: "250px 340px" }} />
          <ellipse cx={164 - step * 10 * walk} cy={388} rx={30} ry={13} fill={CD.pupDark} />
          <ellipse cx={236 + step * 10 * walk} cy={388} rx={30} ry={13} fill={CD.pupDark} />
          <g style={{ scale: `1 ${1 + Math.sin(f / 14) * 0.02}`, transformOrigin: "200px 390px" }}>
            <path d="M 148 220 Q 200 200 252 220 L 274 366 Q 200 388 126 366 Z" fill={CD.tunic} />
            <rect x={136} y={304} width={128} height={18} rx={9} fill="#FFC93F" />
            <circle cx={200} cy={256} r={10} fill="#FFC93F" />
          </g>
          <g style={{ rotate: `${Math.sin(f / 20) * 2}deg`, transformOrigin: "200px 220px" }}>
            <circle cx={200} cy={148} r={86} fill={CD.pup} />
            <ellipse cx={108} cy={152} rx={32} ry={70} fill={CD.pupDark} style={{ rotate: "18deg", transformOrigin: "128px 100px" }} />
            <ellipse cx={292} cy={152} rx={32} ry={70} fill={CD.pupDark} style={{ rotate: "-18deg", transformOrigin: "272px 100px" }} />
            <ellipse cx={200} cy={188} rx={56} ry={40} fill={CD.cream} />
            <Eye cx={166} cy={136} r={15} kind={eyes} blink={blink} />
            <Eye cx={234} cy={136} r={15} kind={eyes} blink={blink} />
            <ellipse cx={200} cy={170} rx={20} ry={14} fill={C.ink} />
            <Mouth x={200} y={196} open={mouthOpen} />
            <g style={{ translate: "200px 70px" }}>
              <path d="M -34 0 L -40 -40 L -18 -20 L 0 -48 L 18 -20 L 40 -40 L 34 0 Z" fill="#FFD84A" stroke="#E8A320" strokeWidth={5} strokeLinejoin="round" />
              <circle cy={-12} r={7} fill={CD.coral} />
            </g>
          </g>
          <Arm from={{ x: 162, y: 244 }} to={l} color={CD.tunicDark} hand={CD.pup} />
          <Arm from={{ x: 238, y: 244 }} to={r} color={CD.tunicDark} hand={CD.pup} />
        </g>
      </svg>
    </div>
  );
};

/** Nib, Cinderella's tiny mouse friend. */
export const Mouse: React.FC<Placed & { eyes?: Eyes; run?: boolean }> = (props) => {
  const frame = useCurrentFrame();
  const { eyes = "open", run = false } = props;
  const blink = eyes === "open" && (frame + 13) % 70 < 4;
  const hop = run ? -Math.abs(Math.sin(frame / 3)) * 40 : -Math.abs(Math.sin(frame / 16)) * 10;
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `0px ${hop}px` }}>
          <path d={`M 270 360 Q 380 380 370 ${270 + Math.sin(frame / 7) * 20}`} stroke={C.pinkDark} strokeWidth={18} fill="none" strokeLinecap="round" />
          <circle cx={90} cy={130} r={66} fill={CD.mouse} />
          <circle cx={310} cy={130} r={66} fill={CD.mouse} />
          <circle cx={90} cy={130} r={38} fill={C.pinkDark} />
          <circle cx={310} cy={130} r={38} fill={C.pinkDark} />
          <ellipse cx={200} cy={318} rx={90} ry={76} fill={CD.mouse} />
          <circle cx={200} cy={212} r={102} fill={CD.mouse} />
          <Eye cx={162} cy={196} r={20} kind={eyes} blink={blink} />
          <Eye cx={238} cy={196} r={20} kind={eyes} blink={blink} />
          <circle cx={200} cy={240} r={17} fill={CD.coral} />
          <Mouth x={200} y={268} open={0} />
          <path d="M 130 300 Q 200 330 270 300" stroke="#F6C343" strokeWidth={20} fill="none" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
};
