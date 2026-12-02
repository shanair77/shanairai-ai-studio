/**
 * Hansel and Gretel — flat pastel characters and props (inline SVG, frame-driven).
 *
 * Hansel and Gretel are little hedgehog siblings (Hansel: blue scarf and a bread satchel;
 * Gretel: pink pinafore, a bow in her quills and a smart watch). Dad is a bigger hedgehog
 * woodcutter in a green checked shirt and a lavender beanie. Granny Gumdrop is a round,
 * grumpy-but-harmless badger in a candy-striped apron and big round glasses. Characters face
 * the camera; their feet sit at the bottom of a 400×400 box (`place()`).
 */

import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, clamp, place, useT, type Localized, type Placed } from "../../kit";

export const HC = {
  quill: "#C9A68E",
  quillDark: "#B08C74",
  quillTip: "#E3C8B2",
  face: "#FBE6D3",
  skin: "#EBC3A6",
  snout: "#FFF3E8",
  hanselScarf: "#8EC1EE",
  hanselScarfDark: "#73ACE0",
  hanselShirt: "#CFE4F8",
  satchel: "#E2BC8E",
  gretelDress: "#F7A7BE",
  gretelDressDark: "#EE8DAA",
  gretelBlouse: "#FFF4DC",
  bow: "#F48FB1",
  strap: "#B9A8E8",
  screen: "#EFFBFF",
  dadShirt: "#A8D8B4",
  dadCheck: "#86C597",
  beanie: "#C9B6F0",
  beanieDark: "#B09BE6",
  badger: "#C8C0D6",
  badgerDark: "#9E93B4",
  badgerFace: "#FFFFFF",
  apron: "#FFFFFF",
  apronStripe: "#F7A7BE",
  dress: "#B9A8E8",
  glasses: "#7A6690",
  duck: "#FFFFFF",
  duckShade: "#E6EEF5",
  beak: "#FFC27A",
  beakDark: "#F5A85A",
  drone: "#BCD8F5",
  droneDark: "#8FB6E0",
  heart: "#D9A06F",
  heartDark: "#C4865A",
  glow: "#FFF6B8",
  pebble: "#F2F7FF",
  speaker: "#C9B6F0",
  speakerDark: "#A992DE",
  light: "#9FF0E4",
};

const limb = (x1: number, y1: number, x2: number, y2: number, color: string, w: number) => (
  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={w} strokeLinecap="round" />
);

/** Convert a point in a character's 400×400 box to composition pixels. */
export const toScene = (p: Placed, v: { x: number; y: number }) => {
  const size = p.size ?? 200;
  const vx = p.flip ? 400 - v.x : v.x;
  return { x: p.x - size / 2 + (vx * size) / 400, y: p.y - size + (v.y * size) / 400 };
};

type Pt = { x: number; y: number };

/** Spiky quill crown around (cx, cy): from lower-left, over the top, to lower-right. */
const quillPath = (cx: number, cy: number, outer: number, inner: number, n = 15) => {
  const a0 = (-200 * Math.PI) / 180;
  const a1 = (20 * Math.PI) / 180;
  const pts: string[] = [];
  for (let i = 0; i <= n * 2; i++) {
    const a = a0 + ((a1 - a0) * i) / (n * 2);
    const r = i % 2 === 0 ? inner : outer;
    pts.push(`${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`);
  }
  return `M ${cx} ${cy + 40} L ${pts.join(" L ")} Z`;
};

/* ───────────────────────────── Hedgehogs ───────────────────────────── */

export type HogPose = "stand" | "walk" | "wave" | "point" | "hug" | "cheer" | "pocket" | "watch" | "sweep" | "stir" | "tiptoe" | "drop" | "shrug" | "hold";
export type Who = "hansel" | "gretel" | "dad";

export type HogProps = Placed & {
  who: Who;
  pose?: HogPose;
  eyes?: "open" | "happy" | "wide" | "worried" | "closed";
  mouthOpen?: number;
  /** 0..1 smile→little "o" worried mouth. */
  worry?: number;
  /** Look left/right (−1..1): shifts the pupils and snout. */
  look?: number;
  /** In-hand prop. */
  hold?: "broom" | "spoon" | "flashlight" | "pebble" | null;
  /** Dad's flashlight is switched on. */
  beam?: boolean;
  seed?: number;
};

/** Where the right hand (viewer's right) ends up, in the 400 box, for scenes that attach things. */
export const HAND_R: Record<HogPose, Pt> = {
  stand: { x: 290, y: 322 },
  walk: { x: 292, y: 318 },
  wave: { x: 312, y: 150 },
  point: { x: 350, y: 220 },
  hug: { x: 190, y: 300 },
  cheer: { x: 310, y: 150 },
  pocket: { x: 250, y: 330 },
  watch: { x: 290, y: 322 },
  sweep: { x: 300, y: 300 },
  stir: { x: 300, y: 270 },
  tiptoe: { x: 250, y: 200 },
  drop: { x: 330, y: 300 },
  shrug: { x: 320, y: 240 },
  hold: { x: 320, y: 260 },
};

export const Hog: React.FC<HogProps> = (props) => {
  const frame = useCurrentFrame();
  const { who, pose = "stand", eyes = "open", mouthOpen = 0, worry = 0, look = 0, hold = null, beam, seed = 0 } = props;
  const f = frame + seed * 11;
  const breathe = 1 + Math.sin(f / 13) * 0.02;
  const blinking = (eyes === "open" || eyes === "wide" || eyes === "worried") && (f + 37) % 100 < 4;
  const walking = pose === "walk" || pose === "tiptoe";
  const step = walking ? Math.sin(f / (pose === "tiptoe" ? 7 : 5)) : 0;
  const bobY = walking ? -Math.abs(step) * (pose === "tiptoe" ? 6 : 10) : 0;
  const tiptoe = pose === "tiptoe" ? -10 : 0;

  const shirt = who === "hansel" ? HC.hanselShirt : who === "gretel" ? HC.gretelBlouse : HC.dadShirt;
  const sleeve = who === "dad" ? HC.dadShirt : HC.skin;

  const swing = walking ? step * 14 : Math.sin(f / 13) * 3;
  let L: Pt = { x: 112, y: 322 + swing };
  let R: Pt = { ...HAND_R[pose], y: HAND_R[pose].y - (pose === "stand" || pose === "walk" || pose === "watch" ? swing : 0) };
  let lFront = false;
  let rFront = false;
  if (pose === "wave") R = { x: 312 + Math.sin(f / 4) * 14, y: 150 };
  if (pose === "hug") {
    L = { x: 210, y: 292 };
    lFront = rFront = true;
  }
  if (pose === "cheer") L = { x: 90, y: 150 + Math.sin(f / 5) * 10 };
  if (pose === "pocket") {
    L = { x: 150, y: 330 };
    lFront = rFront = true;
  }
  if (pose === "watch") {
    L = { x: 208, y: 250 };
    lFront = true;
  }
  if (pose === "sweep") {
    L = { x: 150 + Math.sin(f / 6) * 20, y: 300 };
    R = { x: 250 + Math.sin(f / 6) * 20, y: 300 };
    lFront = rFront = true;
  }
  if (pose === "stir") {
    R = { x: 290 + Math.cos(f / 5) * 18, y: 270 + Math.sin(f / 5) * 8 };
    rFront = true;
  }
  if (pose === "tiptoe") {
    L = { x: 150, y: 200 };
    R = { x: 200, y: 210 };
    lFront = rFront = true;
  }
  if (pose === "drop") R = { x: 330, y: 300 + Math.max(0, Math.sin(f / 6)) * 10 };
  if (pose === "shrug") L = { x: 80, y: 240 };
  if (pose === "hold") rFront = true;

  const eye = (cx: number, cy: number) => {
    const dx = look * 6;
    if (eyes === "closed") return <path d={`M ${cx - 11} ${cy} Q ${cx} ${cy + 8} ${cx + 11} ${cy}`} stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />;
    if (eyes === "happy" || blinking)
      return <path d={`M ${cx - 11} ${cy + 3} Q ${cx} ${cy - 9} ${cx + 11} ${cy + 3}`} stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />;
    const r = eyes === "wide" ? 14 : 11;
    return (
      <g>
        {eyes === "worried" ? (
          <path d={cx < 200 ? `M ${cx - 14} ${cy - 18} L ${cx + 10} ${cy - 28}` : `M ${cx - 10} ${cy - 28} L ${cx + 14} ${cy - 18}`} stroke={C.ink} strokeWidth={5} strokeLinecap="round" />
        ) : null}
        <circle cx={cx + dx} cy={cy} r={r} fill={C.ink} />
        <circle cx={cx + dx + 4} cy={cy - 4} r={4} fill="#fff" />
      </g>
    );
  };

  const arm = (from: Pt, to: Pt, watch: boolean) => (
    <g>
      {limb(from.x, from.y, to.x, to.y, sleeve, 24)}
      {who === "dad" ? limb(from.x + (to.x - from.x) * 0.85, from.y + (to.y - from.y) * 0.85, to.x, to.y, HC.skin, 20) : null}
      {watch ? (
        <g>
          <circle cx={from.x + (to.x - from.x) * 0.76} cy={from.y + (to.y - from.y) * 0.76} r={12} fill={HC.strap} />
          <circle cx={from.x + (to.x - from.x) * 0.76} cy={from.y + (to.y - from.y) * 0.76} r={7} fill={HC.screen} />
        </g>
      ) : null}
      <circle cx={to.x} cy={to.y} r={14} fill={HC.skin} />
    </g>
  );

  const SH_L = { x: 140, y: 262 };
  const SH_R = { x: 260, y: 262 };
  const hasWatch = who === "gretel";

  const heldProp = () => {
    if (!hold) return null;
    if (hold === "broom") {
      const mid = { x: (L.x + R.x) / 2, y: (L.y + R.y) / 2 };
      return (
        <g>
          <line x1={mid.x + 40} y1={mid.y - 120} x2={mid.x - 20} y2={392} stroke={HC.satchel} strokeWidth={12} strokeLinecap="round" />
          <path d={`M ${mid.x - 70} 400 L ${mid.x + 30} 400 L ${mid.x - 2} 360 L ${mid.x - 38} 360 Z`} fill={C.butterDark} />
        </g>
      );
    }
    if (hold === "spoon")
      return (
        <g>
          <line x1={R.x} y1={R.y} x2={R.x + 40} y2={R.y - 110} stroke={HC.satchel} strokeWidth={10} strokeLinecap="round" />
          <ellipse cx={R.x + 42} cy={R.y - 116} rx={12} ry={16} fill={HC.satchel} />
        </g>
      );
    if (hold === "pebble")
      return (
        <g>
          <circle cx={R.x} cy={R.y - 10} r={22} fill={HC.glow} opacity={0.5 + Math.sin(f / 5) * 0.2} />
          <circle cx={R.x} cy={R.y - 10} r={11} fill={HC.pebble} />
        </g>
      );
    // flashlight
    return (
      <g>
        <rect x={R.x - 10} y={R.y - 50} width={20} height={56} rx={6} fill={C.ink} opacity={0.8} />
        <rect x={R.x - 15} y={R.y - 62} width={30} height={18} rx={6} fill={C.butterDark} />
        {beam ? <circle cx={R.x} cy={R.y - 62} r={14 + Math.sin(f / 4) * 3} fill={HC.glow} opacity={0.9} /> : null}
      </g>
    );
  };

  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `0px ${bobY + tiptoe}px` }}>
          {/* quills */}
          <path d={quillPath(200, 222, 168, 128, 16)} fill={HC.quillDark} />
          <path d={quillPath(200, 214, 146, 110, 13)} fill={HC.quill} />
          {who === "gretel" ? (
            <g style={{ translate: "268px 96px", rotate: `${Math.sin(f / 20) * 4}deg` }}>
              <path d="M 0 0 L -38 -22 L -38 22 Z" fill={HC.bow} />
              <path d="M 0 0 L 38 -22 L 38 22 Z" fill={HC.bow} />
              <circle r={11} fill={C.pinkDark} />
            </g>
          ) : null}
          {/* legs */}
          {limb(176, 340, 172 + (walking ? step * 10 : 0), 380 - (walking ? Math.max(0, step) * 14 : 0), HC.skin, 26)}
          {limb(224, 340, 228 - (walking ? step * 10 : 0), 380 - (walking ? Math.max(0, -step) * 14 : 0), HC.skin, 26)}
          <ellipse cx={170 + (walking ? step * 10 : 0)} cy={390 - (walking ? Math.max(0, step) * 14 : 0)} rx={24} ry={11} fill={HC.quillDark} />
          <ellipse cx={230 - (walking ? step * 10 : 0)} cy={390 - (walking ? Math.max(0, -step) * 14 : 0)} rx={24} ry={11} fill={HC.quillDark} />
          {/* back arms */}
          {!lFront ? arm(SH_L, L, hasWatch) : null}
          {!rFront ? arm(SH_R, R, false) : null}
          {/* body */}
          <g style={{ scale: `1 ${breathe}`, transformOrigin: "200px 370px" }}>
            <ellipse cx={200} cy={304} rx={88} ry={74} fill={shirt} />
            {who === "gretel" ? (
              <g>
                <path d="M 142 262 Q 200 252 258 262 L 290 370 Q 200 392 110 370 Z" fill={HC.gretelDress} />
                <path d="M 112 362 Q 200 384 288 362" stroke={HC.gretelDressDark} strokeWidth={10} fill="none" />
                {/* pocket with a glowing pebble peeking out */}
                <path d="M 220 316 L 262 316 L 258 346 Q 241 354 224 346 Z" fill={HC.gretelDressDark} />
                <circle cx={240} cy={312} r={8} fill={HC.pebble} />
              </g>
            ) : null}
            {who === "hansel" ? (
              <g>
                <line x1={150} y1={250} x2={262} y2={350} stroke={HC.satchel} strokeWidth={12} strokeLinecap="round" />
                <rect x={238} y={322} width={58} height={46} rx={12} fill={HC.satchel} />
                <path d="M 238 334 L 296 334" stroke="#C99D6E" strokeWidth={6} />
              </g>
            ) : null}
            {who === "dad" ? (
              <g opacity={0.8}>
                {[160, 200, 240].map((x) => (
                  <line key={x} x1={x} y1={236} x2={x} y2={376} stroke={HC.dadCheck} strokeWidth={8} />
                ))}
                {[280, 320, 356].map((y) => (
                  <line key={y} x1={116} y1={y} x2={284} y2={y} stroke={HC.dadCheck} strokeWidth={8} />
                ))}
              </g>
            ) : null}
          </g>
          {/* head */}
          <circle cx={145} cy={128} r={20} fill={HC.quillDark} />
          <circle cx={255} cy={128} r={20} fill={HC.quillDark} />
          <circle cx={145} cy={128} r={10} fill={C.pink} />
          <circle cx={255} cy={128} r={10} fill={C.pink} />
          <circle cx={200} cy={190} r={80} fill={HC.face} />
          {who === "dad" ? (
            <g>
              <path d="M 118 160 Q 120 86 200 84 Q 280 86 282 160 Z" fill={HC.beanie} />
              <rect x={114} y={146} width={172} height={28} rx={14} fill={HC.beanieDark} />
              <circle cx={200} cy={80} r={18} fill={HC.beanieDark} />
            </g>
          ) : null}
          <ellipse cx={200 + look * 6} cy={226} rx={34} ry={26} fill={HC.snout} />
          {eye(170, 192)}
          {eye(230, 192)}
          {who === "dad" ? (
            <g>
              <path d="M 152 172 L 184 168" stroke={C.ink} strokeWidth={7} strokeLinecap="round" />
              <path d="M 216 168 L 248 172" stroke={C.ink} strokeWidth={7} strokeLinecap="round" />
            </g>
          ) : null}
          <circle cx={148} cy={222} r={14} fill={C.pink} opacity={0.65} />
          <circle cx={252} cy={222} r={14} fill={C.pink} opacity={0.65} />
          <ellipse cx={200 + look * 8} cy={214} rx={12} ry={9} fill={C.ink} />
          {mouthOpen > 0.05 ? (
            <ellipse cx={200 + look * 6} cy={240} rx={10} ry={5 + mouthOpen * 9} fill={C.ink} />
          ) : worry > 0.5 ? (
            <ellipse cx={200 + look * 6} cy={242} rx={7} ry={8} fill={C.ink} />
          ) : (
            <path d={`M ${188 + look * 6} 236 Q ${200 + look * 6} 248 ${212 + look * 6} 236`} stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
          )}
          {/* scarf */}
          {who === "hansel" ? (
            <g>
              <ellipse cx={200} cy={262} rx={70} ry={18} fill={HC.hanselScarf} />
              <path d={`M 236 268 L 254 ${318 + Math.sin(f / 10) * 4} L 228 ${322 + Math.sin(f / 10) * 4} L 220 272 Z`} fill={HC.hanselScarfDark} />
            </g>
          ) : null}
          {/* front arms */}
          {lFront ? arm(SH_L, L, hasWatch) : null}
          {rFront ? arm(SH_R, R, false) : null}
          {heldProp()}
        </g>
      </svg>
    </div>
  );
};

/* ───────────────────────────── Granny Gumdrop (badger) ───────────────────────────── */

export type GrannyPose = "stand" | "point" | "tablet" | "yawn" | "sit" | "hug";

export const Granny: React.FC<
  Placed & {
    pose?: GrannyPose;
    mood?: "grumpy" | "sleepy" | "asleep" | "happy";
    mouthOpen?: number;
    /** Head tilt in degrees (dozing). */
    tilt?: number;
    seed?: number;
  }
> = (props) => {
  const frame = useCurrentFrame();
  const { pose = "stand", mood = "grumpy", mouthOpen = 0, tilt = 0, seed = 0 } = props;
  const f = frame + seed * 7;
  const breathe = 1 + Math.sin(f / (mood === "asleep" ? 22 : 13)) * (mood === "asleep" ? 0.035 : 0.018);
  const blinking = (mood === "grumpy" || mood === "happy") && (f + 23) % 110 < 4;
  const sit = pose === "sit";
  let L: Pt = { x: 106, y: 320 };
  let R: Pt = { x: 294, y: 320 };
  if (pose === "point") R = { x: 356, y: 200 + Math.sin(f / 4) * 8 };
  if (pose === "tablet") {
    L = { x: 170, y: 262 };
    R = { x: 230, y: 262 };
  }
  if (pose === "yawn") {
    L = { x: 92, y: 120 };
    R = { x: 308, y: 120 };
  }
  if (pose === "sit") {
    L = { x: 150, y: 312 };
    R = { x: 250, y: 312 };
  }
  if (pose === "hug") {
    L = { x: 230, y: 290 };
    R = { x: 170, y: 290 };
  }
  const eye = (cx: number) => {
    const cy = 168;
    if (mood === "asleep" || blinking) return <path d={`M ${cx - 11} ${cy} Q ${cx} ${cy + 8} ${cx + 11} ${cy}`} stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />;
    if (mood === "sleepy") return <path d={`M ${cx - 12} ${cy + 2} L ${cx + 12} ${cy + 2}`} stroke={C.ink} strokeWidth={6} strokeLinecap="round" />;
    if (mood === "happy") return <path d={`M ${cx - 11} ${cy + 3} Q ${cx} ${cy - 9} ${cx + 11} ${cy + 3}`} stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />;
    return (
      <g>
        <circle cx={cx} cy={cy} r={10} fill={C.ink} />
        <circle cx={cx + 3} cy={cy - 3} r={3.5} fill="#fff" />
      </g>
    );
  };
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        {/* legs */}
        {sit ? null : (
          <>
            {limb(166, 350, 164, 384, HC.badgerDark, 30)}
            {limb(234, 350, 236, 384, HC.badgerDark, 30)}
            <ellipse cx={160} cy={392} rx={26} ry={11} fill={HC.badgerDark} />
            <ellipse cx={240} cy={392} rx={26} ry={11} fill={HC.badgerDark} />
          </>
        )}
        {/* body */}
        <g style={{ scale: `1 ${breathe}`, transformOrigin: "200px 380px" }}>
          <ellipse cx={200} cy={290} rx={112} ry={96} fill={HC.dress} />
          <path d="M 140 236 Q 200 226 260 236 L 276 360 Q 200 380 124 360 Z" fill={HC.apron} />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={140 + i * 26 - (i > 2 ? 2 : 0)} y={240} width={12} height={124} fill={HC.apronStripe} opacity={0.75} />
          ))}
          <path d="M 150 300 Q 200 314 250 300" stroke={HC.apronStripe} strokeWidth={10} fill="none" />
        </g>
        {/* arms */}
        {limb(124, 250, L.x, L.y, HC.dress, 28)}
        {limb(276, 250, R.x, R.y, HC.dress, 28)}
        <circle cx={L.x} cy={L.y} r={16} fill={HC.badgerDark} />
        <circle cx={R.x} cy={R.y} r={16} fill={HC.badgerDark} />
        {/* head */}
        <g style={{ rotate: `${tilt}deg`, transformOrigin: "200px 240px" }}>
          <circle cx={130} cy={104} r={22} fill={HC.badgerDark} />
          <circle cx={270} cy={104} r={22} fill={HC.badgerDark} />
          <circle cx={200} cy={168} r={84} fill={HC.badger} />
          <path d="M 200 84 Q 232 140 226 200 Q 214 248 200 250 Q 186 248 174 200 Q 168 140 200 84 Z" fill={HC.badgerFace} />
          <ellipse cx={144} cy={210} rx={32} ry={28} fill={HC.badgerFace} />
          <ellipse cx={256} cy={210} rx={32} ry={28} fill={HC.badgerFace} />
          {/* a pink gumdrop hair clip */}
          <path d="M 236 92 q 18 -40 36 0 z" fill={HC.apronStripe} />
          {eye(166)}
          {eye(234)}
          <circle cx={166} cy={168} r={26} fill="none" stroke={HC.glasses} strokeWidth={6} />
          <circle cx={234} cy={168} r={26} fill="none" stroke={HC.glasses} strokeWidth={6} />
          <path d="M 192 168 L 208 168" stroke={HC.glasses} strokeWidth={6} />
          {mood === "grumpy" ? (
            <>
              <path d="M 142 132 L 186 142" stroke={C.ink} strokeWidth={7} strokeLinecap="round" />
              <path d="M 214 142 L 258 132" stroke={C.ink} strokeWidth={7} strokeLinecap="round" />
            </>
          ) : null}
          <circle cx={140} cy={214} r={14} fill={C.pink} opacity={0.6} />
          <circle cx={260} cy={214} r={14} fill={C.pink} opacity={0.6} />
          <ellipse cx={200} cy={206} rx={14} ry={10} fill={C.ink} />
          {mouthOpen > 0.05 ? (
            <ellipse cx={200} cy={232} rx={12 + mouthOpen * 4} ry={5 + mouthOpen * 14} fill={C.ink} />
          ) : mood === "grumpy" ? (
            <path d="M 186 236 Q 200 226 214 236" stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
          ) : (
            <path d="M 186 230 Q 200 242 214 230" stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
          )}
        </g>
      </svg>
    </div>
  );
};

/* ───────────────────────────── Friendly animals ───────────────────────────── */

/** White duck, side view facing right. `swim` hides the feet; feet/waterline at the box bottom. */
export const Duck: React.FC<Placed & { swim?: boolean; mouthOpen?: number; seed?: number }> = (props) => {
  const frame = useCurrentFrame();
  const { swim, mouthOpen = 0, seed = 0 } = props;
  const f = frame + seed * 9;
  const bob = Math.sin(f / 10) * 5;
  const blink = (f + 13) % 90 < 4;
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `0px ${bob}px` }}>
          {!swim ? (
            <>
              {limb(180, 340, 176, 388, HC.beakDark, 12)}
              {limb(230, 340, 234, 388, HC.beakDark, 12)}
            </>
          ) : null}
          <path d="M 40 250 Q 30 200 70 210 Q 120 220 140 240 L 330 240 Q 360 290 320 340 Q 200 380 90 340 Q 50 320 40 250 Z" fill={HC.duck} />
          <path d="M 120 270 Q 200 250 260 290 Q 200 320 130 300 Z" fill={HC.duckShade} />
          <path d="M 300 250 Q 290 180 300 140" stroke={HC.duck} strokeWidth={60} fill="none" strokeLinecap="round" />
          <circle cx={308} cy={120} r={56} fill={HC.duck} />
          <path d={`M 350 120 Q 400 116 404 ${130} Q 396 ${140 + mouthOpen * 10} 352 ${142}`} fill={HC.beak} />
          {mouthOpen > 0.05 ? <path d={`M 352 142 Q 392 ${146 + mouthOpen * 16} 398 ${140 + mouthOpen * 10}`} fill={HC.beakDark} /> : null}
          {blink ? <path d="M 314 106 Q 324 114 334 106" stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" /> : <circle cx={324} cy={106} r={9} fill={C.ink} />}
          <circle cx={312} cy={136} r={12} fill={C.pink} opacity={0.6} />
          {swim ? <path d="M 20 340 Q 200 360 380 340" stroke="#E4F6FC" strokeWidth={10} fill="none" strokeLinecap="round" /> : null}
        </g>
      </svg>
    </div>
  );
};

/** A little round songbird. `mode`: hop/peck on the ground, or fly (flapping). Faces right unless flipped. */
export const Bird: React.FC<Placed & { color?: string; mode?: "peck" | "fly" | "sit"; seed?: number; mouthOpen?: number }> = (props) => {
  const frame = useCurrentFrame();
  const { color = C.blue, mode = "sit", seed = 0, mouthOpen = 0 } = props;
  const f = frame + seed * 13;
  const peck = mode === "peck" ? Math.max(0, Math.sin(f / 4)) * 22 : 0;
  const flap = mode === "fly" ? Math.sin(f / 2.2) : 0.2;
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ rotate: `${peck}deg`, transformOrigin: "200px 380px" }}>
          {mode !== "fly" ? (
            <>
              {limb(180, 330, 176, 392, HC.beakDark, 10)}
              {limb(220, 330, 224, 392, HC.beakDark, 10)}
            </>
          ) : null}
          <path d="M 90 250 L 30 220 L 50 280 Z" fill={color} />
          <ellipse cx={190} cy={260} rx={120} ry={100} fill={color} />
          <ellipse cx={210} cy={290} rx={70} ry={55} fill="#fff" opacity={0.6} />
          <path d={`M 160 240 Q 120 ${240 - flap * 120} 60 ${230 - flap * 140} Q 120 280 190 270 Z`} fill={color} stroke="#fff" strokeOpacity={0.4} strokeWidth={6} />
          <circle cx={250} cy={220} r={14} fill={C.ink} />
          <circle cx={255} cy={215} r={5} fill="#fff" />
          <path d={`M 300 236 L 350 ${248} L 300 ${262}`} fill={HC.beak} />
          {mouthOpen > 0.05 ? <path d={`M 300 250 L 344 ${262 + mouthOpen * 14} L 300 ${266}`} fill={HC.beakDark} /> : null}
          <circle cx={236} cy={262} r={12} fill={C.pink} opacity={0.7} />
        </g>
      </svg>
    </div>
  );
};

/** Sparkly butterfly, centre (x, y). */
export const Butterfly: React.FC<{ x: number; y: number; size?: number; seed?: number }> = ({ x, y, size = 80, seed = 0 }) => {
  const frame = useCurrentFrame();
  const flap = 0.35 + Math.abs(Math.sin((frame + seed * 5) / 3)) * 0.65;
  return (
    <svg viewBox="-50 -50 100 100" width={size} height={size} style={{ position: "absolute", left: x - size / 2, top: y - size / 2, overflow: "visible" }}>
      <g style={{ scale: `${flap} 1` }}>
        <ellipse cx={-20} cy={-12} rx={22} ry={18} fill={C.lavenderDark} />
        <ellipse cx={20} cy={-12} rx={22} ry={18} fill={C.lavenderDark} />
        <ellipse cx={-16} cy={14} rx={15} ry={13} fill={C.pinkDark} />
        <ellipse cx={16} cy={14} rx={15} ry={13} fill={C.pinkDark} />
        <circle cx={-20} cy={-14} r={6} fill="#fff" opacity={0.7} />
        <circle cx={20} cy={-14} r={6} fill="#fff" opacity={0.7} />
      </g>
      <rect x={-3} y={-20} width={6} height={42} rx={3} fill={C.ink} />
      <path d="M -2 -20 Q -8 -34 -14 -36 M 2 -20 Q 8 -34 14 -36" stroke={C.ink} strokeWidth={2} fill="none" />
    </svg>
  );
};

/* ───────────────────────────── Props ───────────────────────────── */

/** A glow-in-the-dark pebble on the ground; `glow` 0..1. */
export const Pebble: React.FC<{ x: number; y: number; glow: number; seed?: number }> = ({ x, y, glow, seed = 0 }) => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin((frame + seed * 9) / 8) * 0.12;
  return (
    <svg viewBox="-60 -60 120 120" width={120} height={120} style={{ position: "absolute", left: x - 60, top: y - 60, overflow: "visible" }}>
      {glow > 0 ? <circle r={40 * pulse} fill={HC.glow} opacity={glow * 0.55} /> : null}
      {glow > 0 ? <circle r={24 * pulse} fill={HC.glow} opacity={glow * 0.8} /> : null}
      <ellipse rx={16} ry={11} fill={glow > 0.5 ? "#FFFDF0" : "#E6E9F2"} />
    </svg>
  );
};

/** A breadcrumb; `eaten` 0..1 shrinks it away. */
export const Crumb: React.FC<{ x: number; y: number; eaten?: number }> = ({ x, y, eaten = 0 }) =>
  eaten >= 1 ? null : (
    <svg viewBox="-20 -20 40 40" width={40} height={40} style={{ position: "absolute", left: x - 20, top: y - 20, scale: `${1 - eaten}` }}>
      <path d="M -12 4 Q -14 -8 -2 -10 Q 12 -12 12 0 Q 10 10 -2 10 Q -12 10 -12 4 Z" fill="#E8B77F" />
      <circle cx={-2} cy={-2} r={3} fill="#FBE0B8" />
    </svg>
  );

/** Gingerbread heart with icing; centre (x, y). */
export const GingerHeart: React.FC<{ x: number; y: number; size?: number }> = ({ x, y, size = 120 }) => (
  <svg viewBox="0 0 100 100" width={size} height={size} style={{ position: "absolute", left: x - size / 2, top: y - size / 2, overflow: "visible" }}>
    <path d="M 50 92 C 8 62, 2 30, 24 16 C 38 8, 50 20, 50 28 C 50 20, 62 8, 76 16 C 98 30, 92 62, 50 92 Z" fill={HC.heart} />
    <path d="M 50 82 C 16 58, 12 34, 27 24 C 38 18, 48 26, 50 34 C 52 26, 62 18, 73 24 C 88 34, 84 58, 50 82 Z" fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="6 5" />
    <circle cx={38} cy={44} r={5} fill={C.pinkDark} />
    <circle cx={62} cy={44} r={5} fill={C.blue} />
    <circle cx={50} cy={58} r={5} fill={C.butterDark} />
  </svg>
);

/** Little delivery drone carrying a heart-shaped parcel. Centre (x, y) is the drone body. */
export const Drone: React.FC<{ x: number; y: number; size?: number; parcel?: boolean }> = ({ x, y, size = 220, parcel = true }) => {
  const frame = useCurrentFrame();
  const spin = Math.abs(Math.sin(frame * 1.3));
  const hover = Math.sin(frame / 8) * 6;
  const k = size / 220;
  return (
    <div style={{ position: "absolute", left: x - size / 2, top: y - 60 * k + hover, width: size, height: size }}>
      <svg viewBox="0 0 220 220" width={size} height={size} style={{ overflow: "visible" }}>
        {[30, 190].map((rx) => (
          <g key={rx}>
            <line x1={110} y1={60} x2={rx} y2={40} stroke={HC.droneDark} strokeWidth={8} strokeLinecap="round" />
            <rect x={rx - 5} y={28} width={10} height={16} rx={4} fill={HC.droneDark} />
            <ellipse cx={rx} cy={26} rx={40 * (0.3 + spin * 0.7)} ry={6} fill="#fff" opacity={0.85} />
          </g>
        ))}
        <rect x={60} y={42} width={100} height={46} rx={22} fill={HC.drone} />
        <circle cx={110} cy={66} r={12} fill={HC.screen} />
        <circle cx={110} cy={66} r={5} fill={frame % 30 < 15 ? "#7FD6A0" : HC.droneDark} />
        {parcel ? (
          <>
            <line x1={110} y1={88} x2={110} y2={120} stroke={C.ink} strokeWidth={3} opacity={0.6} />
            <path d="M 110 206 C 64 176, 58 140, 82 126 C 96 118, 108 130, 110 138 C 112 130, 124 118, 138 126 C 162 140, 156 176, 110 206 Z" fill={HC.heart} />
            <path d="M 110 192 C 76 170, 72 146, 86 138 C 98 132, 106 140, 110 148 C 114 140, 122 132, 134 138 C 148 146, 144 170, 110 192 Z" fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="6 5" />
          </>
        ) : null}
      </svg>
    </div>
  );
};

/** Granny's smart speaker: a soft cylinder with a light ring; `on` 0..1 glows and pulses. Feet at (x, y). */
export const Speaker: React.FC<{ x: number; y: number; size?: number; on?: number }> = ({ x, y, size = 130, on = 0 }) => {
  const frame = useCurrentFrame();
  const pulse = on * (0.6 + Math.abs(Math.sin(frame / 6)) * 0.4);
  return (
    <svg viewBox="0 0 100 130" width={size} height={size * 1.3} style={{ position: "absolute", left: x - size / 2, top: y - size * 1.3, overflow: "visible" }}>
      {on > 0 ? <ellipse cx={50} cy={22} rx={60} ry={30} fill={HC.light} opacity={pulse * 0.35} /> : null}
      <rect x={14} y={20} width={72} height={106} rx={30} fill={HC.speaker} />
      <rect x={22} y={60} width={56} height={56} rx={22} fill={HC.speakerDark} opacity={0.5} />
      {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <circle key={`${r}${c}`} cx={36 + c * 14} cy={74 + r * 14} r={3} fill="#fff" opacity={0.6} />))}
      <ellipse cx={50} cy={22} rx={36} ry={10} fill={on > 0.3 ? HC.light : HC.speakerDark} />
    </svg>
  );
};

/** Floating music notes rising from (x, y). */
export const Notes: React.FC<{ x: number; y: number; strength: number; spread?: number }> = ({ x, y, strength, spread = 260 }) => {
  const frame = useCurrentFrame();
  if (strength <= 0) return null;
  return (
    <>
      {Array.from({ length: 6 }).map((_, i) => {
        const t = ((frame + i * 22) % 130) / 130;
        const nx = x + Math.sin(t * 6 + i) * 40 + (i % 2 ? 1 : -1) * t * spread * 0.4 + (i - 2.5) * 30;
        const ny = y - t * 320;
        const o = strength * interpolate(t, [0, 0.15, 0.8, 1], [0, 1, 1, 0]);
        return (
          <svg key={i} viewBox="0 0 40 50" width={46} height={58} style={{ position: "absolute", left: nx - 23, top: ny - 29, opacity: o, rotate: `${Math.sin(t * 5 + i) * 12}deg` }}>
            <ellipse cx={12} cy={40} rx={10} ry={8} fill={[C.pinkDark, C.lavenderDark, "#7FB8E6"][i % 3]} />
            <rect x={19} y={6} width={5} height={36} fill={[C.pinkDark, C.lavenderDark, "#7FB8E6"][i % 3]} />
            {i % 2 ? <path d="M 24 6 Q 36 12 34 24" stroke={[C.pinkDark, C.lavenderDark, "#7FB8E6"][i % 3]} strokeWidth={5} fill="none" /> : null}
          </svg>
        );
      })}
    </>
  );
};

/** "Z z z" drifting up from (x, y). */
export const Zzz: React.FC<{ x: number; y: number; o: number }> = ({ x, y, o }) => {
  const frame = useCurrentFrame();
  if (o <= 0) return null;
  return (
    <>
      {[0, 1, 2].map((i) => {
        const t = ((frame + i * 25) % 75) / 75;
        return (
          <div key={i} style={{ position: "absolute", left: x + t * 80 + i * 10, top: y - t * 160, fontSize: 44 + i * 12, fontWeight: 700, color: C.lavenderDark, opacity: o * interpolate(t, [0, 0.2, 0.8, 1], [0, 1, 1, 0]) }}>
            z
          </div>
        );
      })}
    </>
  );
};

/** Gretel's smart watch, big, popping up above (x, y): shows a no-signal icon or a map with a home arrow. */
export const WatchPopup: React.FC<{ x: number; y: number; pop: number; icon: "nosignal" | "map"; text: Localized }> = ({ x, y, pop, icon, text }) => {
  const frame = useCurrentFrame();
  const t = useT();
  if (pop <= 0) return null;
  const s = interpolate(pop, [0, 0.7, 1], [0, 1.12, 1], clamp);
  return (
    <div style={{ position: "absolute", left: x - 170, top: y - 360, width: 340, height: 360, scale: `${s}`, transformOrigin: "50% 100%" }}>
      <svg viewBox="0 0 340 360" width={340} height={360} style={{ position: "absolute", overflow: "visible" }}>
        <rect x={110} y={0} width={120} height={60} rx={18} fill={HC.strap} />
        <rect x={110} y={250} width={120} height={60} rx={18} fill={HC.strap} />
        <rect x={40} y={30} width={260} height={250} rx={60} fill={HC.strap} />
        <rect x={56} y={46} width={228} height={218} rx={48} fill={HC.screen} />
        <path d="M 160 310 L 180 310 L 170 352 Z" fill={HC.strap} />
        {icon === "nosignal" ? (
          <g style={{ translate: "170px 124px" }}>
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={-54 + i * 30} y={20 - i * 18} width={20} height={20 + i * 18} rx={6} fill={C.lavender} />
            ))}
            <g style={{ rotate: `${Math.sin(frame / 5) * 6}deg` }}>
              <path d="M -30 -40 L 30 20 M 30 -40 L -30 20" stroke={C.pinkDark} strokeWidth={12} strokeLinecap="round" />
            </g>
          </g>
        ) : (
          <g>
            <rect x={76} y={64} width={188} height={120} rx={22} fill="#D9F2DE" />
            <path d="M 76 150 Q 150 110 264 132" stroke={HC.droneDark} strokeWidth={14} fill="none" opacity={0.7} />
            <path d="M 106 160 Q 150 120 200 110 L 226 96" stroke={C.pinkDark} strokeWidth={6} strokeDasharray="10 8" fill="none" strokeDashoffset={-frame} />
            <circle cx={106} cy={160} r={10} fill={C.pinkDark} />
            <g style={{ translate: `236px ${88 + Math.sin(frame / 6) * 4}px` }}>
              <path d="M -20 0 L 0 -18 L 20 0 L 20 22 L -20 22 Z" fill={C.butterDark} />
              <rect x={-6} y={8} width={12} height={14} fill={HC.strap} />
            </g>
          </g>
        )}
      </svg>
      <div style={{ position: "absolute", left: 56, top: 196, width: 228, textAlign: "center", fontSize: 32, fontWeight: 700, color: C.ink, lineHeight: 1.05 }}>{t(text)}</div>
    </div>
  );
};

/** Granny's tablet with a chore list that unrolls down to the floor. Tablet top-left anchored at (x, y). */
export const ChoreList: React.FC<{ x: number; y: number; unroll: number; floorY: number; items: Localized[]; checked?: number; tick?: number }> = ({ x, y, unroll, floorY, items, checked = 0, tick = 0 }) => {
  const t = useT();
  const full = floorY - (y + 170);
  const len = Math.max(0, full * unroll);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 400 }}>
      <div style={{ position: "absolute", left: 10, top: 150, width: 380, height: len + 40, background: C.cream, borderRadius: 26, boxShadow: "0 8px 0 rgba(94,75,110,0.12)", overflow: "hidden" }}>
        {items.map((it, i) => {
          const rowY = 40 + i * 74;
          if (rowY > len) return null;
          const done = i < checked;
          return (
            <div key={i} style={{ position: "absolute", left: 18, top: rowY, display: "flex", alignItems: "center", gap: 12, fontSize: 30, fontWeight: 600, color: C.ink, whiteSpace: "nowrap", opacity: done ? 0.55 : 1 }}>
              <div style={{ width: 34, height: 34, borderRadius: 10, border: `5px solid ${C.lavenderDark}`, background: done ? C.mint : "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, color: "#4FA67A" }}>
                {done ? "✓" : ""}
              </div>
              <span style={{ textDecoration: done ? "line-through" : "none" }}>{t(it)}</span>
            </div>
          );
        })}
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 40, background: `linear-gradient(rgba(255,248,238,0), ${C.cream})` }} />
      </div>
      <div style={{ position: "absolute", left: 40, top: 0, width: 320, height: 190, background: HC.glasses, borderRadius: 30, padding: 14, boxSizing: "border-box" }}>
        <div style={{ width: "100%", height: "100%", background: HC.screen, borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, fontWeight: 700, color: C.pinkDark, rotate: `${Math.sin(tick / 3) * 1.5}deg` }}>
          {t({ en: "Chores", es: "Tareas" })}
        </div>
      </div>
    </div>
  );
};
