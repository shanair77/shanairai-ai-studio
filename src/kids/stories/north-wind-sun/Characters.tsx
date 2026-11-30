/**
 * The North Wind and the Sun — flat pastel characters and props (inline SVG, frame-driven).
 * Rosie is a little red panda in a mint hoodie with a smart watch; she faces the camera and
 * her feet sit at the bottom of her 400×400 box (`place()`). The North Wind is a puffy
 * periwinkle cloud with big cheeks; the Sun is a round, rosy-cheeked sun. Rosie's e-scooter,
 * kites, flying hats, the watch pop-up and wind gusts live here too.
 */

import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, clamp, place, useT, type Localized, type Placed } from "../../kit";

/** Story-specific pastel colours. */
export const NC = {
  fur: "#F4B38A",
  furDark: "#E2976E",
  leg: "#9C7383",
  face: "#FFF6EC",
  tear: "#D98C70",
  hoodie: "#A8E0CF",
  hoodieDark: "#86CBB7",
  tee: "#FFE7A3",
  teeDark: "#F6D27A",
  strap: "#B9A8E8",
  screen: "#EFFBFF",
  wind: "#D6E0F7",
  windMid: "#C1CFF0",
  windDark: "#A3B6E4",
  cheek: "#F5BED3",
  sun: "#FFE08A",
  sunDark: "#FFC95E",
  sunGlow: "#FFF3C4",
  scooter: "#F7A7BE",
  scooterDark: "#E88AA6",
  wheel: "#7F6E92",
  gust: "#FFFFFF",
  lemon: "#FFF1A6",
  kite1: "#F7A7BE",
  kite2: "#A8D8F0",
  kite3: "#C9B6F0",
  kite4: "#FFD98A",
  bunny: "#E3DAF4",
  bunnyDark: "#C9BDE8",
  hat: "#FFCFA8",
  hatBand: "#EFA3C0",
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

/* ───────────────────────────── Rosie the red panda ───────────────────────────── */

export type RosiePose = "stand" | "ride" | "hug" | "wave" | "watch" | "unzip" | "sip" | "cheer" | "kite";
export type Hoodie = "on" | "hood" | "zipped" | "off";

export type RosieProps = Placed & {
  pose?: RosiePose;
  hoodie?: Hoodie;
  eyes?: "open" | "happy" | "wide" | "squint";
  mouthOpen?: number;
  /** 0..1 cold shiver. */
  shiver?: number;
  /** Sitting (legs dangle). */
  sit?: boolean;
  /** Hand position for the "unzip" pose, 0 (collar) → 1 (hem). */
  zip?: number;
  /** Tail and body bob, e.g. while riding. */
  bob?: number;
  seed?: number;
};

/** Ringed tail: hangs out behind her, then curls up at the tip. [cx, cy, r] */
const TAIL: [number, number, number][] = [
  [254, 330, 28],
  [282, 346, 28],
  [312, 350, 27],
  [340, 340, 26],
  [360, 318, 24],
  [370, 292, 22],
  [372, 268, 19],
];

const SH_L = { x: 152, y: 238 };
const SH_R = { x: 248, y: 238 };

export const Rosie: React.FC<RosieProps> = (props) => {
  const frame = useCurrentFrame();
  const { pose = "stand", hoodie = "on", eyes = "open", mouthOpen = 0, shiver = 0, sit, zip = 0, bob = 0, seed = 0 } = props;
  const f = frame + seed * 9;
  const breathe = 1 + Math.sin(f / 13) * 0.018;
  const blinking = (eyes === "open" || eyes === "wide") && (f + 41) % 96 < 4;
  const jitter = shiver ? Math.sin(f * 2.1) * 4 * shiver : 0;
  const bobY = bob ? -Math.abs(Math.sin(f / 6)) * 8 * bob : 0;
  const tailSway = Math.sin(f / 16) * 6 + jitter;
  const sleeve = hoodie === "off" ? NC.leg : NC.hoodie;

  const swing = Math.sin(f / 13) * 4;
  let L = { x: 128, y: 318 + swing };
  let R = { x: 272, y: 318 - swing };
  let lFront = false;
  let rFront = false;
  if (pose === "ride") {
    L = { x: 305, y: 224 };
    R = { x: 317, y: 214 };
  } else if (pose === "hug") {
    L = { x: 236, y: 290 };
    R = { x: 164, y: 282 };
    lFront = rFront = true;
  } else if (pose === "wave") {
    R = { x: 300 + Math.sin(f / 4) * 14, y: 136 };
  } else if (pose === "watch") {
    L = { x: 204, y: 214 };
    lFront = true;
  } else if (pose === "unzip") {
    R = { x: 204, y: 232 + zip * 96 };
    rFront = true;
  } else if (pose === "sip") {
    R = { x: 226, y: 198 };
    rFront = true;
  } else if (pose === "cheer") {
    L = { x: 104, y: 150 + Math.sin(f / 5) * 10 };
    R = { x: 296, y: 150 - Math.sin(f / 5) * 10 };
  } else if (pose === "kite") {
    R = { x: 296, y: 160 + Math.sin(f / 9) * 6 };
  }

  const eye = (cx: number, cy: number) => {
    if (eyes === "happy" || blinking)
      return <path d={`M ${cx - 11} ${cy + 3} Q ${cx} ${cy - 9} ${cx + 11} ${cy + 3}`} stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />;
    if (eyes === "squint") return <path d={`M ${cx - 12} ${cy} L ${cx + 12} ${cy}`} stroke={C.ink} strokeWidth={6} strokeLinecap="round" />;
    const r = eyes === "wide" ? 14 : 11;
    return (
      <g>
        <circle cx={cx} cy={cy} r={r} fill={C.ink} />
        <circle cx={cx + 4} cy={cy - 4} r={4} fill="#fff" />
      </g>
    );
  };

  const arm = (from: { x: number; y: number }, to: { x: number; y: number }, watch: boolean) => (
    <g>
      {limb(from.x, from.y, to.x, to.y, sleeve, 26)}
      {hoodie !== "off" ? limb(from.x + (to.x - from.x) * 0.86, from.y + (to.y - from.y) * 0.86, to.x, to.y, NC.leg, 22) : null}
      {watch ? (
        <g>
          <circle cx={from.x + (to.x - from.x) * 0.78} cy={from.y + (to.y - from.y) * 0.78} r={13} fill={NC.strap} />
          <circle cx={from.x + (to.x - from.x) * 0.78} cy={from.y + (to.y - from.y) * 0.78} r={8} fill={NC.screen} />
        </g>
      ) : null}
      <circle cx={to.x} cy={to.y} r={15} fill={NC.leg} />
    </g>
  );

  const torso = "M 150 226 Q 200 210 250 226 L 268 336 Q 200 350 132 336 Z";
  const legTop = sit ? 330 : 330;
  const legBot = sit ? 372 : 386;

  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `${jitter}px ${bobY}px` }}>
          {/* tail */}
          <g style={{ rotate: `${tailSway}deg`, transformOrigin: "236px 326px" }}>
            {TAIL.map(([cx, cy, r], i) => (
              <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? NC.furDark : NC.fur} />
            ))}
          </g>
          {/* legs */}
          {limb(178, legTop, 176, legBot, NC.leg, 26)}
          {limb(222, legTop, 224, legBot, NC.leg, 26)}
          <ellipse cx={172} cy={legBot + 4} rx={22} ry={11} fill={NC.leg} />
          <ellipse cx={228} cy={legBot + 4} rx={22} ry={11} fill={NC.leg} />
          {/* back arms */}
          {!lFront ? arm(SH_L, L, true) : null}
          {!rFront ? arm(SH_R, R, false) : null}
          {/* hood down: collar behind the head */}
          {hoodie === "on" ? <ellipse cx={200} cy={222} rx={74} ry={24} fill={NC.hoodieDark} /> : null}
          {/* torso */}
          <g style={{ scale: `1 ${breathe}`, transformOrigin: "200px 340px" }}>
            <path d={torso} fill={hoodie === "off" ? NC.tee : NC.hoodie} />
            {hoodie === "off" ? (
              <g>
                <path d="M 178 222 Q 200 238 222 222" stroke={NC.teeDark} strokeWidth={8} fill="none" strokeLinecap="round" />
                <circle cx={200} cy={278} r={20} fill={C.pink} />
                <path d="M 190 278 L 198 286 L 212 270" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                {/* hoodie tied round the waist */}
                <rect x={130} y={314} width={140} height={28} rx={12} fill={NC.hoodie} />
                <ellipse cx={186} cy={350} rx={13} ry={30} fill={NC.hoodieDark} style={{ rotate: "14deg", transformOrigin: "186px 330px" }} />
                <ellipse cx={214} cy={350} rx={13} ry={30} fill={NC.hoodie} style={{ rotate: "-14deg", transformOrigin: "214px 330px" }} />
                <circle cx={200} cy={326} r={14} fill={NC.hoodieDark} />
              </g>
            ) : (
              <g>
                <rect x={164} y={290} width={72} height={34} rx={12} fill={NC.hoodieDark} />
                <line x1={200} y1={226} x2={200} y2={340} stroke={NC.hoodieDark} strokeWidth={4} />
                {hoodie === "on" ? (
                  <g>
                    {limb(186, 228, 184, 262, "#fff", 5)}
                    {limb(214, 228, 216, 262, "#fff", 5)}
                  </g>
                ) : null}
              </g>
            )}
          </g>
          {/* ears */}
          <circle cx={138} cy={84} r={30} fill={NC.fur} />
          <circle cx={262} cy={84} r={30} fill={NC.fur} />
          <circle cx={140} cy={88} r={17} fill={NC.face} />
          <circle cx={260} cy={88} r={17} fill={NC.face} />
          {/* hood back */}
          {hoodie === "hood" || hoodie === "zipped" ? <ellipse cx={200} cy={136} rx={98} ry={102} fill={NC.hoodie} /> : null}
          {/* head */}
          <circle cx={200} cy={142} r={76} fill={NC.fur} />
          <ellipse cx={170} cy={118} rx={18} ry={11} fill={NC.face} />
          <ellipse cx={230} cy={118} rx={18} ry={11} fill={NC.face} />
          <ellipse cx={200} cy={172} rx={42} ry={30} fill={NC.face} />
          <path d="M 166 150 Q 160 170 166 188" stroke={NC.tear} strokeWidth={9} fill="none" strokeLinecap="round" />
          <path d="M 234 150 Q 240 170 234 188" stroke={NC.tear} strokeWidth={9} fill="none" strokeLinecap="round" />
          {eye(172, 140)}
          {eye(228, 140)}
          <circle cx={150} cy={168} r={11} fill={C.pinkDark} opacity={0.35} />
          <circle cx={250} cy={168} r={11} fill={C.pinkDark} opacity={0.35} />
          <ellipse cx={200} cy={160} rx={10} ry={7} fill={C.ink} />
          {mouthOpen > 0.15 ? (
            <ellipse cx={200} cy={184} rx={10} ry={4 + mouthOpen * 9} fill={C.ink} />
          ) : (
            <path d="M 186 178 Q 200 192 214 178" stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
          )}
          {/* hood rim around the face */}
          {hoodie === "hood" || hoodie === "zipped" ? (
            <path
              fillRule="evenodd"
              d="M 102 136 A 98 102 0 1 0 298 136 A 98 102 0 1 0 102 136 Z M 126 142 A 74 80 0 1 1 274 142 A 74 80 0 1 1 126 142 Z"
              fill={NC.hoodie}
            />
          ) : null}
          {/* collar zipped up to the nose */}
          {hoodie === "zipped" ? (
            <g>
              <path d="M 132 236 L 132 186 Q 132 164 160 164 L 240 164 Q 268 164 268 186 L 268 236 Z" fill={NC.hoodie} />
              <line x1={200} y1={166} x2={200} y2={236} stroke={NC.hoodieDark} strokeWidth={4} />
              <rect x={194} y={168} width={12} height={20} rx={4} fill={NC.strap} />
            </g>
          ) : null}
          {/* front arms */}
          {lFront ? arm(SH_L, L, true) : null}
          {rFront ? arm(SH_R, R, false) : null}
          {pose === "sip" ? (
            <g>
              <path d="M 210 150 L 242 150 L 238 204 L 214 204 Z" fill={NC.lemon} stroke="#fff" strokeWidth={4} />
              <line x1={232} y1={152} x2={212} y2={120} stroke={C.pinkDark} strokeWidth={5} strokeLinecap="round" />
              <circle cx={244} cy={150} r={11} fill={C.butterDark} />
            </g>
          ) : null}
          {pose === "unzip" ? <rect x={R.x - 6} y={R.y - 14} width={12} height={20} rx={4} fill={NC.strap} /> : null}
        </g>
      </svg>
    </div>
  );
};

/* ───────────────────────────── E-scooter ───────────────────────────── */

export type ScooterProps = Placed & { moving?: boolean; charge?: number; plugged?: boolean };

export const Scooter: React.FC<ScooterProps> = (props) => {
  const frame = useCurrentFrame();
  const { moving, charge, plugged } = props;
  const spin = moving ? frame * 14 : 0;
  const wheel = (cx: number) => (
    <g>
      <circle cx={cx} cy={372} r={22} fill={NC.wheel} />
      <circle cx={cx} cy={372} r={9} fill={C.cream} />
      <line x1={cx - 14} y1={372} x2={cx + 14} y2={372} stroke={C.cream} strokeWidth={4} style={{ rotate: `${spin}deg`, transformOrigin: `${cx}px 372px` }} />
    </g>
  );
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <line x1={314} y1={352} x2={298} y2={170} stroke={NC.scooterDark} strokeWidth={14} strokeLinecap="round" />
        <line x1={270} y1={168} x2={328} y2={172} stroke={NC.wheel} strokeWidth={12} strokeLinecap="round" />
        <circle cx={303} cy={206} r={9} fill={C.butter} />
        <rect x={78} y={342} width={252} height={20} rx={10} fill={NC.scooter} />
        <path d="M 80 352 Q 70 352 70 340" stroke={NC.scooterDark} strokeWidth={8} fill="none" strokeLinecap="round" />
        {wheel(98)}
        {wheel(316)}
        {charge !== undefined ? (
          <g>
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={150 + i * 26} y={346} width={20} height={12} rx={3} fill={charge > i / 4 + 0.05 ? "#9BE7B8" : "#fff"} opacity={0.95} />
            ))}
          </g>
        ) : null}
        {plugged ? <path d="M 80 356 Q 40 360 20 390" stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} /> : null}
      </svg>
    </div>
  );
};

/** Rosie standing on her scooter, hands on the handlebar. `x, y` = scooter wheels on the ground. */
export const RosieRide: React.FC<Omit<RosieProps, "pose"> & { moving?: boolean; charge?: number }> = ({ moving, charge, ...p }) => {
  const k = (p.size ?? 300) / 300;
  return (
    <>
      <Scooter x={p.x + 10 * k} y={p.y} size={320 * k} moving={moving} charge={charge} />
      <Rosie {...p} y={p.y - 46 * k} pose="ride" bob={moving ? 1 : 0} />
    </>
  );
};

/* ───────────────────────────── The North Wind ───────────────────────────── */

export type WindMood = "proud" | "happy" | "tired" | "gentle" | "blow";

export type WindProps = Placed & {
  mood?: WindMood;
  /** 0..1: cheeks puffed and mouth pursed. */
  blow?: number;
  /** 0..1: chest-out inhale. */
  puff?: number;
  mouthOpen?: number;
  seed?: number;
};

export const NorthWind: React.FC<WindProps> = (props) => {
  const frame = useCurrentFrame();
  const { mood = "proud", blow = 0, puff = 0, mouthOpen = 0, seed = 0 } = props;
  const f = frame + seed * 13;
  const wobble = Math.sin(f / 10) * 0.03;
  const tired = mood === "tired";
  const s = (1 + puff * 0.14 + wobble) * (tired ? 0.86 : 1);
  const blinking = !tired && (f + 23) % 110 < 4;
  const cheek = 22 + blow * 26;
  const happy = mood === "happy" || mood === "gentle";
  const eye = (cx: number, cy: number) => {
    if (happy || blinking) return <path d={`M ${cx - 14} ${cy + 4} Q ${cx} ${cy - 10} ${cx + 14} ${cy + 4}`} stroke={C.ink} strokeWidth={7} fill="none" strokeLinecap="round" />;
    return (
      <g>
        <circle cx={cx} cy={cy} r={13} fill={C.ink} />
        <circle cx={cx + 4} cy={cy - 4} r={4.5} fill="#fff" />
        {tired ? <path d={`M ${cx - 16} ${cy - 2} A 16 16 0 0 1 ${cx + 16} ${cy - 2} Z`} fill={NC.windMid} /> : null}
      </g>
    );
  };
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ scale: `${s}`, transformOrigin: "200px 300px" }}>
          {/* swirly wisps of hair */}
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M ${150 + i * 50} 110 q ${-10 + Math.sin((f + i * 20) / 8) * 10} -40 ${20} -60 q 26 -14 30 10`}
              stroke={NC.windDark}
              strokeWidth={10}
              fill="none"
              strokeLinecap="round"
            />
          ))}
          <ellipse cx={200} cy={300} rx={176} ry={72} fill={NC.windMid} />
          <circle cx={108} cy={258} r={82} fill={NC.wind} />
          <circle cx={292} cy={258} r={82} fill={NC.wind} />
          <circle cx={200} cy={206} r={110} fill={NC.wind} />
          <ellipse cx={200} cy={294} rx={160} ry={56} fill={NC.wind} />
          {/* face */}
          {eye(162, 214)}
          {eye(238, 214)}
          {mood === "proud" || mood === "blow" ? (
            <g stroke={NC.windDark} strokeWidth={8} strokeLinecap="round">
              <line x1={144} y1={182} x2={176} y2={176} />
              <line x1={224} y1={176} x2={256} y2={182} />
            </g>
          ) : null}
          {tired ? (
            <g stroke={NC.windDark} strokeWidth={7} strokeLinecap="round">
              <line x1={146} y1={186} x2={176} y2={194} />
              <line x1={224} y1={194} x2={254} y2={186} />
            </g>
          ) : null}
          <circle cx={136} cy={266} r={cheek} fill={NC.cheek} opacity={0.75} />
          <circle cx={264} cy={266} r={cheek} fill={NC.cheek} opacity={0.75} />
          {blow > 0.3 ? (
            <ellipse cx={200} cy={274} rx={11 + blow * 6} ry={13 + blow * 7} fill={C.ink} />
          ) : mouthOpen > 0.15 ? (
            <path d={`M 172 262 Q 200 ${270 + mouthOpen * 34} 228 262 Z`} fill={C.ink} />
          ) : tired ? (
            <path d="M 180 278 Q 200 268 220 278" stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />
          ) : (
            <path d="M 174 264 Q 200 290 226 264" stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />
          )}
          {tired ? (
            <path d={`M 300 ${170 + ((f % 40) / 40) * 30} q 12 18 0 28 q -12 -10 0 -28 Z`} fill="#BFE6FA" opacity={1 - (f % 40) / 40} />
          ) : null}
        </g>
      </svg>
    </div>
  );
};

/* ───────────────────────────── The Sun ───────────────────────────── */

export type SunProps = Placed & { eyes?: "open" | "happy"; mouthOpen?: number; glow?: number; seed?: number };

export const SunFace: React.FC<SunProps> = (props) => {
  const frame = useCurrentFrame();
  const { eyes = "happy", mouthOpen = 0, glow = 0.5, seed = 0 } = props;
  const f = frame + seed * 7;
  const blinking = eyes === "open" && (f + 11) % 100 < 4;
  const eye = (cx: number, cy: number) =>
    eyes === "happy" || blinking ? (
      <path d={`M ${cx - 14} ${cy + 4} Q ${cx} ${cy - 10} ${cx + 14} ${cy + 4}`} stroke={C.ink} strokeWidth={7} fill="none" strokeLinecap="round" />
    ) : (
      <g>
        <circle cx={cx} cy={cy} r={13} fill={C.ink} />
        <circle cx={cx + 4} cy={cy - 4} r={4.5} fill="#fff" />
      </g>
    );
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <circle cx={200} cy={200} r={150 + glow * 60 + Math.sin(f / 9) * 6} fill={NC.sunGlow} opacity={0.35 + glow * 0.4} />
        <g style={{ rotate: `${f * 0.4}deg`, transformOrigin: "200px 200px" }}>
          {Array.from({ length: 12 }).map((_, i) => (
            <rect key={i} x={188} y={36 - glow * 10} width={24} height={52} rx={12} fill={NC.sunDark} style={{ rotate: `${i * 30}deg`, transformOrigin: "200px 200px" }} />
          ))}
        </g>
        <circle cx={200} cy={200} r={108} fill={NC.sun} />
        {eye(164, 190)}
        {eye(236, 190)}
        <circle cx={142} cy={232} r={18} fill={NC.cheek} opacity={0.8} />
        <circle cx={258} cy={232} r={18} fill={NC.cheek} opacity={0.8} />
        {mouthOpen > 0.15 ? (
          <path d={`M 170 232 Q 200 ${240 + mouthOpen * 36} 230 232 Z`} fill={C.ink} />
        ) : (
          <path d="M 170 232 Q 200 262 230 232" stroke={C.ink} strokeWidth={7} fill="none" strokeLinecap="round" />
        )}
      </svg>
    </div>
  );
};

/* ───────────────────────────── Park pals, kites, hats ───────────────────────────── */

/** A little bunny neighbour. `hat` false once it has blown away; `kite` raises an arm holding a string. */
export const Bunny: React.FC<Placed & { hat?: boolean; kite?: boolean; eyes?: "open" | "happy" | "wide"; color?: string; seed?: number }> = (props) => {
  const frame = useCurrentFrame();
  const { hat, kite, eyes = "open", color = NC.bunny, seed = 0 } = props;
  const f = frame + seed * 17;
  const blinking = eyes === "open" && (f + 29) % 90 < 4;
  const bob = Math.abs(Math.sin(f / 9)) * 4;
  const eye = (cx: number) =>
    eyes === "happy" || blinking ? (
      <path d={`M ${cx - 10} 152 Q ${cx} 142 ${cx + 10} 152`} stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />
    ) : (
      <circle cx={cx} cy={150} r={eyes === "wide" ? 12 : 9} fill={C.ink} />
    );
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `0px ${-bob}px` }}>
          <ellipse cx={170} cy={40} rx={20} ry={62} fill={color} style={{ rotate: `${-10 + Math.sin(f / 12) * 4}deg`, transformOrigin: "170px 100px" }} />
          <ellipse cx={230} cy={40} rx={20} ry={62} fill={color} style={{ rotate: `${10 - Math.sin(f / 12) * 4}deg`, transformOrigin: "230px 100px" }} />
          <ellipse cx={200} cy={300} rx={84} ry={94} fill={color} />
          <ellipse cx={200} cy={316} rx={52} ry={62} fill="#fff" opacity={0.7} />
          <circle cx={200} cy={160} r={74} fill={color} />
          {eye(174)}
          {eye(226)}
          <ellipse cx={200} cy={172} rx={9} ry={6} fill={C.pinkDark} />
          <circle cx={154} cy={180} r={11} fill={C.pinkDark} opacity={0.3} />
          <circle cx={246} cy={180} r={11} fill={C.pinkDark} opacity={0.3} />
          {limb(250, 260, kite ? 292 : 270, kite ? 168 : 320, color, 24)}
          {limb(150, 260, 130, 320, color, 24)}
          {hat ? (
            <g>
              <ellipse cx={200} cy={100} rx={92} ry={18} fill={NC.hat} />
              <path d="M 146 100 Q 146 50 200 50 Q 254 50 254 100 Z" fill={NC.hat} />
              <rect x={148} y={84} width={104} height={14} fill={NC.hatBand} />
            </g>
          ) : null}
        </g>
        <ellipse cx={164} cy={394} rx={30} ry={10} fill={NC.bunnyDark} />
        <ellipse cx={236} cy={394} rx={30} ry={10} fill={NC.bunnyDark} />
      </svg>
    </div>
  );
};

/** A sun hat tumbling through the air, centred at (x, y). */
export const FlyingHat: React.FC<{ x: number; y: number; size?: number; spin?: number; color?: string }> = ({ x, y, size = 120, spin = 0, color = NC.hat }) => (
  <svg viewBox="-100 -60 200 120" width={size} height={size * 0.6} style={{ position: "absolute", left: x - size / 2, top: y - size * 0.3, rotate: `${spin}deg`, overflow: "visible" }}>
    <ellipse cx={0} cy={20} rx={92} ry={18} fill={color} />
    <path d="M -54 20 Q -54 -30 0 -30 Q 54 -30 54 20 Z" fill={color} />
    <rect x={-52} y={4} width={104} height={14} fill={NC.hatBand} />
  </svg>
);

/** A diamond kite centred at (x, y), with a bow tail that flutters. */
export const Kite: React.FC<{ x: number; y: number; size?: number; color: string; tilt?: number; seed?: number }> = ({ x, y, size = 140, color, tilt = 0, seed = 0 }) => {
  const frame = useCurrentFrame();
  const f = frame + seed * 19;
  const wig = (i: number) => Math.sin(f / 5 + i) * 14;
  return (
    <svg viewBox="-100 -100 200 340" width={size} height={size * 1.7} style={{ position: "absolute", left: x - size / 2, top: y - size / 2, rotate: `${tilt + Math.sin(f / 14) * 6}deg`, overflow: "visible" }}>
      <path d={`M 0 90 Q ${wig(0)} 130 0 160 Q ${wig(1)} 190 0 220`} stroke={C.ink} strokeWidth={3} fill="none" opacity={0.6} />
      {[130, 175, 215].map((ty, i) => (
        <g key={ty} style={{ translate: `${wig(i)}px ${ty}px` }}>
          <path d="M -14 -8 L 0 0 L -14 8 Z M 14 -8 L 0 0 L 14 8 Z" fill={i % 2 ? C.butterDark : C.pinkDark} />
        </g>
      ))}
      <path d="M 0 -90 L 66 0 L 0 90 L -66 0 Z" fill={color} />
      <path d="M 0 -90 L 0 90 M -66 0 L 66 0" stroke="#fff" strokeWidth={5} opacity={0.7} />
      <path d="M 0 -90 L 66 0 L 0 0 Z" fill="#fff" opacity={0.25} />
    </svg>
  );
};

/* ───────────────────────────── Watch pop-up ───────────────────────────── */

/** Rosie's smart watch, shown big in a pop-up bubble: icon + a short line. Tail tip at (x, y). */
export const WatchPopup: React.FC<{ x: number; y: number; pop: number; icon: "wind" | "sun"; text: Localized }> = ({ x, y, pop, icon, text }) => {
  const frame = useCurrentFrame();
  const t = useT();
  if (pop <= 0) return null;
  const s = interpolate(pop, [0, 0.7, 1], [0, 1.12, 1], clamp);
  return (
    <div style={{ position: "absolute", left: x - 170, top: y - 360, width: 340, height: 360, scale: `${s}`, transformOrigin: "50% 100%" }}>
      <svg viewBox="0 0 340 360" width={340} height={360} style={{ position: "absolute", overflow: "visible" }}>
        <rect x={110} y={0} width={120} height={60} rx={18} fill={NC.strap} />
        <rect x={110} y={250} width={120} height={60} rx={18} fill={NC.strap} />
        <rect x={40} y={30} width={260} height={250} rx={60} fill={NC.strap} />
        <rect x={56} y={46} width={228} height={218} rx={48} fill={NC.screen} />
        <path d="M 160 310 L 180 310 L 170 352 Z" fill={NC.strap} />
        {icon === "wind" ? (
          <g stroke="#7FA6E0" strokeWidth={12} fill="none" strokeLinecap="round" style={{ translate: `${Math.sin(frame / 4) * 6}px 0px` }}>
            <path d="M 96 108 L 210 108 Q 240 108 240 84 Q 240 64 220 64" />
            <path d="M 96 140 L 236 140 Q 262 140 262 162 Q 262 182 242 182" />
          </g>
        ) : (
          <g style={{ translate: "170px 120px", rotate: `${frame * 1.5}deg` }}>
            {Array.from({ length: 8 }).map((_, i) => (
              <rect key={i} x={-6} y={-62} width={12} height={22} rx={6} fill={NC.sunDark} style={{ rotate: `${i * 45}deg`, transformOrigin: "0px 0px" }} />
            ))}
            <circle r={32} fill={NC.sun} />
          </g>
        )}
      </svg>
      <div style={{ position: "absolute", left: 56, top: 196, width: 228, textAlign: "center", fontSize: 34, fontWeight: 700, color: C.ink, lineHeight: 1.05 }}>{t(text)}</div>
    </div>
  );
};

/* ───────────────────────────── Wind gusts & leaves ───────────────────────────── */

/**
 * Full-frame wind streaks flowing from (x, y) in direction `dir`, fanning out over `spread`
 * pixels. `strength` 0..1 sets how many and how fast; `gentle` makes them soft pastel loops.
 */
export const Gust: React.FC<{ x: number; y: number; dir?: 1 | -1; length?: number; spread?: number; strength: number; gentle?: boolean; seed?: number }> = ({
  x,
  y,
  dir = 1,
  length = 1300,
  spread = 420,
  strength,
  gentle,
  seed = 0,
}) => {
  const frame = useCurrentFrame();
  if (strength <= 0) return null;
  const n = Math.max(1, Math.round(3 + strength * 5));
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {Array.from({ length: n }).map((_, i) => {
        const fy = y + ((i / Math.max(1, n - 1)) - 0.5) * spread;
        const len = length * (0.75 + ((i * 37 + seed) % 5) * 0.06);
        const wave = gentle ? 50 : 26;
        const d = `M ${x} ${y} Q ${x + dir * len * 0.25} ${fy - wave} ${x + dir * len * 0.5} ${fy} T ${x + dir * len} ${fy}${gentle ? ` q ${dir * 60} 0 ${dir * 60} -40 q 0 -30 ${-dir * 30} -30` : ""}`;
        const speed = gentle ? 9 : 16 + strength * 22;
        return (
          <path
            key={i}
            d={d}
            stroke={gentle ? (i % 2 ? C.pink : NC.gust) : NC.gust}
            strokeWidth={gentle ? 12 : 10 + strength * 6}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={`${gentle ? 220 : 180 + strength * 120} ${len}`}
            strokeDashoffset={-((frame * speed + i * 140 + seed * 50) % (len + 300)) + 200}
            opacity={(gentle ? 0.85 : 0.9) * Math.min(1, strength * 1.6)}
          />
        );
      })}
    </svg>
  );
};

const LEAF_COLORS = [C.leafDark, C.butterDark, C.pinkDark, C.leaf, "#F2B48C"];

/** Leaves swirling across the frame in the wind. */
export const Leaves: React.FC<{ strength: number; dir?: 1 | -1; count?: number; top?: number; bottom?: number }> = ({ strength, dir = 1, count = 16, top = 200, bottom = 820 }) => {
  const frame = useCurrentFrame();
  if (strength <= 0) return null;
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
      {Array.from({ length: count }).map((_, i) => {
        const speed = (10 + (i % 5) * 4) * strength;
        const travel = (i * 263 + frame * speed) % 2300;
        const x = dir > 0 ? travel - 200 : 2100 - travel;
        const y = top + ((i * 137) % (bottom - top)) + Math.sin((frame + i * 20) / 8) * 40;
        return (
          <g key={i} style={{ translate: `${x}px ${y}px`, rotate: `${frame * (6 + (i % 3) * 3) + i * 40}deg` }} opacity={Math.min(1, strength * 2)}>
            <ellipse cx={0} cy={0} rx={22} ry={11} fill={LEAF_COLORS[i % LEAF_COLORS.length]} />
            <line x1={-20} y1={0} x2={20} y2={0} stroke="#fff" strokeWidth={2} opacity={0.5} />
          </g>
        );
      })}
    </svg>
  );
};
