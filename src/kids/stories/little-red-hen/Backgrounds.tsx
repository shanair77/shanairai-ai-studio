/**
 * Backgrounds and set pieces for The Little Red Hen (1920×1080, feet line at GROUND_Y).
 *  - `Rooftop`: the Hen's sunny rooftop garden above the city: stair hut with a solar panel,
 *    a low brick parapet, terracotta tiles, string lights and a raised wheat bed.
 *  - `Lounge`: the friends' cozy living room downstairs: sofa, TV with the game, window.
 *  - `Street`: a city street with the little mill (a windmill on its roof).
 *  - `Stack`: the rooftop with the lounge right below it, for "tilt down the building" moves.
 */

import React from "react";
import { AbsoluteFill, interpolate, interpolateColors, useCurrentFrame } from "remotion";
import { C, Cloud, Skyline, Sky, clamp, useT, type Localized } from "../../kit";
import { Hen, RC } from "./Characters";

export const GROUND_Y = 880;
export const BED = { x0: 840, x1: 1480, top: 772 };

const R = {
  sky: "#BFE3F7",
  skyDusk: "#F5C7B8",
  parapet: "#E7A98C",
  parapetCap: "#F3C9AE",
  floor: "#EFC9A2",
  floorDark: "#E0B68C",
  hut: "#9FC9E8",
  hutDark: "#7FB2DA",
  door: "#F2A65A",
  doorDark: "#D9873C",
  inside: "#6E5A82",
  pot: "#E58B66",
  potDark: "#CC714D",
  leaf: "#7CCB88",
  tomato: "#F06A5A",
  bulbs: ["#FFE07A", "#F9A8C8", "#A8E3F2", "#C9F0A8"],
  wall: "#CDB9EC",
  wallLow: "#B9A2E2",
  ceiling: "#A88FD8",
  woodFloor: "#DDA978",
  woodLine: "#C99260",
  rug: "#F4A9B8",
  rugIn: "#F7C6CF",
  sofa: "#5FB3C9",
  sofaDark: "#4A9BB2",
  sofaLight: "#86CADB",
  tv: "#4B3D5E",
  tvScreen: "#7FD0F0",
  window: "#BFE3F7",
  frame: "#F7F1FF",
  lamp: "#FFD86B",
};

const wrap = (v: number, w: number) => ((v % w) + w) % w;

/* ───────────────────────────── Rooftop ───────────────────────────── */

export const StairHut: React.FC<{ doorOpen?: number }> = ({ doorOpen = 0 }) => (
  <g>
    <rect x={40} y={400} width={330} height={400} rx={12} fill={R.hut} />
    <rect x={40} y={400} width={330} height={34} rx={10} fill={R.hutDark} />
    {/* solar panel on the roof */}
    <g style={{ translate: "205px 400px" }}>
      <path d="M -130 -10 L 130 -10 L 110 -86 L -110 -86 Z" fill={RC.panel} />
      {[-66, 0, 66].map((x) => (
        <line key={x} x1={x} y1={-10} x2={x * 0.85} y2={-86} stroke={RC.panelLine} strokeWidth={4} />
      ))}
      <line x1={-120} y1={-48} x2={120} y2={-48} stroke={RC.panelLine} strokeWidth={4} />
    </g>
    {/* door */}
    <rect x={140} y={560} width={130} height={240} rx={14} fill={R.inside} />
    <g style={{ scale: `${1 - doorOpen * 0.8} 1`, transformOrigin: "140px 0px" }}>
      <rect x={140} y={560} width={130} height={240} rx={14} fill={R.door} />
      <rect x={160} y={584} width={90} height={80} rx={10} fill={R.doorDark} opacity={0.5} />
      <circle cx={250} cy={690} r={9} fill={C.butterDark} />
    </g>
    <rect x={124} y={796} width={162} height={14} rx={7} fill={R.hutDark} />
  </g>
);

export const Pot: React.FC<{ x: number; y?: number; s?: number; tomatoes?: boolean }> = ({ x, y = GROUND_Y, s = 1, tomatoes = true }) => {
  const frame = useCurrentFrame();
  const sway = Math.sin((frame + x) / 20) * 2;
  return (
    <g style={{ translate: `${x}px ${y}px`, scale: `${s}` }}>
      <g style={{ rotate: `${sway}deg`, transformOrigin: "0px -80px" }}>
        <path d="M 0 -80 L 0 -200" stroke={R.leaf} strokeWidth={8} />
        <ellipse cx={-30} cy={-160} rx={34} ry={18} fill={R.leaf} />
        <ellipse cx={32} cy={-190} rx={34} ry={18} fill={R.leaf} />
        <ellipse cx={-26} cy={-216} rx={28} ry={16} fill={R.leaf} />
        {tomatoes ? (
          <g>
            <circle cx={22} cy={-140} r={16} fill={R.tomato} />
            <circle cx={-14} cy={-118} r={14} fill={R.tomato} />
            <circle cx={30} cy={-224} r={13} fill={R.tomato} />
          </g>
        ) : null}
      </g>
      <path d="M -56 -90 L 56 -90 L 44 0 L -44 0 Z" fill={R.pot} />
      <rect x={-62} y={-100} width={124} height={22} rx={8} fill={R.potDark} />
    </g>
  );
};

/** The raised wheat bed. `grow` 0 bare soil → 1 tall golden wheat; `cut` 0..1 snips stalks left → right. */
export const WheatBed: React.FC<{ grow?: number; cut?: number; sprouts?: number; front?: boolean }> = ({ grow = 0, cut = 0, sprouts = 0 }) => {
  const frame = useCurrentFrame();
  const n = 15;
  const w = BED.x1 - BED.x0;
  const g = Math.max(grow, sprouts * 0.12);
  const color = interpolateColors(grow, [0, 0.55, 0.85, 1], [RC.wheatGreen, RC.wheatGreen, RC.wheatGold, RC.wheatGold]);
  const stalkColor = interpolateColors(grow, [0, 0.6, 1], [RC.wheatGreen, "#B7C05A", RC.stalk]);
  return (
    <g>
      <rect x={BED.x0 - 20} y={BED.top - 14} width={w + 40} height={28} rx={10} fill={RC.soil} />
      {g > 0
        ? Array.from({ length: n }).map((_, i) => {
            const x = BED.x0 + 30 + (i * (w - 60)) / (n - 1);
            const isCut = i / n < cut;
            const hRaw = (200 + ((i * 37) % 60)) * g;
            const h = isCut ? 22 : hRaw;
            const sway = Math.sin((frame + i * 13) / 16) * (6 + g * 6);
            const top = { x: x + (isCut ? 0 : sway), y: BED.top - h };
            const ear = isCut ? 0 : interpolate(grow, [0.45, 0.8], [0, 1], clamp);
            return (
              <g key={i}>
                <path d={`M ${x} ${BED.top} Q ${x} ${BED.top - h * 0.5} ${top.x} ${top.y}`} stroke={stalkColor} strokeWidth={7} fill="none" strokeLinecap="round" />
                {!isCut && g < 0.45 ? (
                  <g>
                    <ellipse cx={top.x - 10} cy={top.y + 10} rx={12} ry={5} fill={RC.wheatGreen} style={{ rotate: "-30deg", transformOrigin: `${top.x - 10}px ${top.y + 10}px` }} />
                    <ellipse cx={top.x + 10} cy={top.y + 14} rx={12} ry={5} fill={RC.wheatGreen} style={{ rotate: "30deg", transformOrigin: `${top.x + 10}px ${top.y + 14}px` }} />
                  </g>
                ) : null}
                {ear > 0
                  ? Array.from({ length: 5 }).map((__, k) => (
                      <g key={k}>
                        <ellipse cx={top.x - 8} cy={top.y + 6 + k * 13} rx={7 * ear} ry={11 * ear} fill={color} style={{ rotate: "-28deg", transformOrigin: `${top.x - 8}px ${top.y + 6 + k * 13}px` }} />
                        <ellipse cx={top.x + 8} cy={top.y + 6 + k * 13} rx={7 * ear} ry={11 * ear} fill={color} style={{ rotate: "28deg", transformOrigin: `${top.x + 8}px ${top.y + 6 + k * 13}px` }} />
                      </g>
                    ))
                  : null}
                {ear > 0 ? <ellipse cx={top.x} cy={top.y - 2} rx={6 * ear} ry={12 * ear} fill={color} /> : null}
              </g>
            );
          })
        : null}
      {/* front planks */}
      <rect x={BED.x0 - 30} y={BED.top} width={w + 60} height={74} rx={10} fill={RC.wood} />
      <line x1={BED.x0 - 30} y1={BED.top + 37} x2={BED.x1 + 30} y2={BED.top + 37} stroke={RC.woodDark} strokeWidth={5} />
    </g>
  );
};

/** A solar-powered garden sprinkler on a pole; `on` sprays water arcs. */
export const Sprinkler: React.FC<{ x: number; on?: number }> = ({ x, on = 0 }) => {
  const frame = useCurrentFrame();
  const y = BED.top;
  const rot = Math.sin(frame / 10) * 18 - 6;
  return (
    <g style={{ translate: `${x}px ${y}px` }}>
      <rect x={-6} y={-150} width={12} height={150} fill={RC.metalDark} />
      <g style={{ translate: "0px -150px", rotate: "-18deg" }}>
        <rect x={-50} y={-44} width={100} height={36} rx={4} fill={RC.panel} />
        <line x1={-16} y1={-44} x2={-16} y2={-8} stroke={RC.panelLine} strokeWidth={3} />
        <line x1={18} y1={-44} x2={18} y2={-8} stroke={RC.panelLine} strokeWidth={3} />
        <circle cx={60} cy={-36} r={7} fill={on > 0 ? "#8FF0B0" : RC.metal} />
      </g>
      <g style={{ translate: "0px -100px", rotate: `${rot}deg` }}>
        <rect x={-6} y={-6} width={60} height={12} rx={6} fill={RC.metal} />
        {on > 0
          ? Array.from({ length: 7 }).map((_, i) => {
              const t = ((frame * 2 + i * 9) % 60) / 60;
              return <circle key={i} cx={54 + t * 260} cy={-30 - Math.sin(t * Math.PI) * 120 + t * 90} r={8} fill="#7CC7F0" opacity={on * (1 - t * 0.6)} />;
            })
          : null}
      </g>
    </g>
  );
};

export const StringLights: React.FC<{ glow?: number }> = ({ glow = 0.4 }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      <path d="M 370 440 Q 1100 560 1880 420" stroke={C.ink} strokeWidth={3} fill="none" opacity={0.6} />
      {Array.from({ length: 16 }).map((_, i) => {
        const t = (i + 0.5) / 16;
        const x = (1 - t) * (1 - t) * 370 + 2 * (1 - t) * t * 1100 + t * t * 1880;
        const y = (1 - t) * (1 - t) * 440 + 2 * (1 - t) * t * 560 + t * t * 420;
        const tw = 0.6 + Math.sin((frame + i * 17) / 9) * 0.3;
        return <circle key={i} cx={x} cy={y + 12} r={10} fill={R.bulbs[i % 4]} opacity={0.5 + glow * tw * 0.5} />;
      })}
    </g>
  );
};

export const Rooftop: React.FC<{
  dusk?: number;
  doorOpen?: number;
  lights?: number;
  spring?: boolean;
  children?: React.ReactNode;
  /** Art drawn into the background svg after the parapet (wheat bed, oven…). */
  set?: React.ReactNode;
}> = ({ dusk = 0, doorOpen = 0, lights = 0.4, spring, children, set }) => (
  <AbsoluteFill>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute" }}>
      <Sky color={interpolateColors(dusk, [0, 1], [R.sky, R.skyDusk])} sunColor={interpolateColors(dusk, [0, 1], [C.sun, "#FFC98F"])} sunX={1640} sunY={interpolate(dusk, [0, 1], [170, 420])} />
      <g style={{ translate: "0px 232px", scale: "0.6" }}>
        <Skyline />
        <g style={{ translate: "1920px 0px" }}>
          <Skyline />
        </g>
      </g>
      <rect x={0} y={690} width={1920} height={100} fill={R.parapet} />
      <rect x={0} y={680} width={1920} height={20} rx={6} fill={R.parapetCap} />
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={i} x1={i * 170 + 60} y1={700} x2={i * 170 + 60} y2={790} stroke={R.parapetCap} strokeWidth={4} opacity={0.6} />
      ))}
      <rect x={0} y={780} width={1920} height={300} fill={R.floor} />
      {Array.from({ length: 13 }).map((_, i) => (
        <line key={i} x1={i * 160 - 100} y1={780} x2={i * 200 - 300} y2={1080} stroke={R.floorDark} strokeWidth={4} />
      ))}
      <line x1={0} y1={860} x2={1920} y2={860} stroke={R.floorDark} strokeWidth={4} />
      <line x1={0} y1={960} x2={1920} y2={960} stroke={R.floorDark} strokeWidth={4} />
      <StairHut doorOpen={doorOpen} />
      <StringLights glow={lights} />
      <Pot x={1720} y={800} s={0.8} />
      <Pot x={1850} y={810} s={0.7} tomatoes={!spring} />
      {spring
        ? [520, 600, 1560, 1650].map((x, i) => (
            <g key={x} style={{ translate: `${x}px ${790}px` }}>
              <line x1={0} y1={0} x2={0} y2={-40} stroke={R.leaf} strokeWidth={6} />
              {[0, 72, 144, 216, 288].map((a) => (
                <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 12} cy={-46 + Math.sin((a * Math.PI) / 180) * 12} r={10} fill={[C.pinkDark, R.lamp, C.lavenderDark, R.tomato][i]} />
              ))}
              <circle cx={0} cy={-46} r={8} fill={C.butterDark} />
            </g>
          ))
        : null}
      {set}
    </svg>
    {children}
  </AbsoluteFill>
);

/* ───────────────────────────── Lounge (downstairs) ───────────────────────────── */

export const SofaBack: React.FC = () => (
  <g>
    <rect x={520} y={520} width={880} height={230} rx={60} fill={R.sofaDark} />
    <rect x={560} y={550} width={260} height={170} rx={40} fill={R.sofa} />
    <rect x={830} y={550} width={260} height={170} rx={40} fill={R.sofa} />
    <rect x={1100} y={550} width={260} height={170} rx={40} fill={R.sofa} />
  </g>
);

export const SofaFront: React.FC = () => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}>
    <rect x={540} y={718} width={840} height={110} rx={34} fill={R.sofaLight} />
    <rect x={470} y={600} width={110} height={250} rx={50} fill={R.sofaDark} />
    <rect x={1340} y={600} width={110} height={250} rx={50} fill={R.sofaDark} />
    <rect x={540} y={826} width={30} height={40} rx={8} fill={R.tv} />
    <rect x={1350} y={826} width={30} height={40} rx={8} fill={R.tv} />
  </svg>
);

export const TV: React.FC<{ mode?: "game" | "paused" | "level"; level?: Localized }> = ({ mode = "game", level }) => {
  const frame = useCurrentFrame();
  const t = useT();
  return (
    <g>
      <rect x={1520} y={700} width={300} height={130} rx={14} fill={RC.woodDark} />
      <rect x={1488} y={380} width={364} height={230} rx={18} fill={R.tv} />
      <rect x={1504} y={396} width={332} height={198} rx={10} fill={R.tvScreen} />
      <rect x={1650} y={610} width={40} height={90} fill={R.tv} />
      {/* the game: a little cartoon kart road */}
      <g opacity={mode === "paused" ? 0.45 : 1}>
        <path d="M 1590 594 L 1650 470 L 1690 470 L 1750 594 Z" fill="#8E86B6" />
        {[0, 1, 2].map((i) => {
          const p = wrap(frame * 0.05 + i / 3, 1);
          const y = 470 + p * 124;
          return <rect key={i} x={1667} y={y} width={6} height={8 + p * 14} fill="#fff" />;
        })}
        <circle cx={1560} cy={440} r={18} fill={R.lamp} />
        <ellipse cx={1792} cy={438} rx={30} ry={12} fill="#fff" />
        <g style={{ translate: `${1670 + Math.sin(frame / 8) * 22}px 560px` }}>
          <rect x={-24} y={-14} width={48} height={24} rx={8} fill={RC.comb} />
          <circle cx={-14} cy={12} r={7} fill={C.ink} />
          <circle cx={14} cy={12} r={7} fill={C.ink} />
        </g>
      </g>
      {mode === "paused" ? (
        <g>
          <rect x={1636} y={450} width={24} height={80} rx={6} fill="#fff" />
          <rect x={1680} y={450} width={24} height={80} rx={6} fill="#fff" />
        </g>
      ) : null}
      {mode === "level" && level ? (
        <text x={1670} y={450} textAnchor="middle" fontSize={44} fontWeight={700} fill={RC.beak} stroke={R.tv} strokeWidth={8} paintOrder="stroke" style={{ fontFamily: "Fredoka" }}>
          {t(level)}
        </text>
      ) : null}
    </g>
  );
};

export const Lounge: React.FC<{ tv?: "game" | "paused" | "level"; level?: Localized; children?: React.ReactNode; front?: React.ReactNode }> = ({ tv = "game", level, children, front }) => (
  <AbsoluteFill>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute" }}>
      <rect width={1920} height={1080} fill={R.wall} />
      <rect y={0} width={1920} height={50} fill={R.ceiling} />
      <rect y={640} width={1920} height={200} fill={R.wallLow} />
      {/* window with the city */}
      <rect x={110} y={170} width={360} height={340} rx={20} fill={R.frame} />
      <rect x={130} y={190} width={320} height={300} rx={12} fill={R.window} />
      <g style={{ translate: "130px 190px" }}>
        <Cloud x={90} y={70} s={0.5} />
        <rect x={20} y={170} width={70} height={130} fill={C.peach} />
        <rect x={100} y={120} width={80} height={180} fill={C.pink} />
        <rect x={190} y={190} width={60} height={110} fill={C.mint} />
        <rect x={258} y={150} width={62} height={150} fill={C.butter} />
      </g>
      <rect x={286} y={190} width={10} height={300} fill={R.frame} />
      {/* lamp */}
      <rect x={378} y={560} width={14} height={260} fill={R.tv} />
      <path d="M 330 560 L 440 560 L 410 480 L 360 480 Z" fill={R.lamp} />
      <rect x={340} y={812} width={90} height={16} rx={8} fill={R.tv} />
      <rect y={820} width={1920} height={260} fill={R.woodFloor} />
      {Array.from({ length: 6 }).map((_, i) => (
        <line key={i} x1={0} y1={860 + i * 44} x2={1920} y2={860 + i * 44} stroke={R.woodLine} strokeWidth={3} />
      ))}
      <ellipse cx={960} cy={930} rx={620} ry={80} fill={R.rug} />
      <ellipse cx={960} cy={930} rx={500} ry={56} fill={R.rugIn} />
      <TV mode={tv} level={level} />
      <SofaBack />
    </svg>
    {children}
    <SofaFront />
    {front}
  </AbsoluteFill>
);

/** Rooftop on top, lounge right below; `tilt` 0 shows the roof, 1 the lounge. */
export const Stack: React.FC<{ tilt: number; roof: React.ReactNode; lounge: React.ReactNode }> = ({ tilt, roof, lounge }) => (
  <AbsoluteFill style={{ overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 2160, translate: `0px ${-tilt * 1080}px` }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080 }}>{roof}</div>
      <div style={{ position: "absolute", left: 0, top: 1080, width: 1920, height: 1080 }}>{lounge}</div>
      <div style={{ position: "absolute", left: 0, top: 1080, width: 1920, height: 24, background: "#9C86C9" }} />
    </div>
  </AbsoluteFill>
);

/* ───────────────────────────── Street + mill ───────────────────────────── */

export const Mill: React.FC<{ x: number }> = ({ x }) => {
  const frame = useCurrentFrame();
  const t = useT();
  return (
    <g style={{ translate: `${x}px 0px` }}>
      <rect x={-200} y={520} width={400} height={360} rx={14} fill="#F6D7A8" />
      <path d="M -230 530 L 0 400 L 230 530 Z" fill="#E59C6E" />
      <rect x={-60} y={700} width={120} height={180} rx={14} fill={R.door} />
      <rect x={-170} y={620} width={90} height={80} rx={10} fill={R.window} />
      <rect x={80} y={620} width={90} height={80} rx={10} fill={R.window} />
      <rect x={-120} y={540} width={240} height={56} rx={12} fill={C.cream} />
      <text x={0} y={582} textAnchor="middle" fontSize={40} fontWeight={700} fill={RC.henDark} style={{ fontFamily: "Fredoka" }}>
        {t({ en: "MILL", es: "MOLINO" })}
      </text>
      {/* windmill on the roof */}
      <g style={{ translate: "0px 380px" }}>
        <rect x={-14} y={0} width={28} height={60} fill="#C99A6E" />
        <g style={{ rotate: `${frame * 2}deg` }}>
          {[0, 90, 180, 270].map((a) => (
            <rect key={a} x={-14} y={-150} width={28} height={140} rx={8} fill={C.cream} stroke="#C99A6E" strokeWidth={5} style={{ rotate: `${a}deg`, transformOrigin: "0px 0px" }} />
          ))}
          <circle r={16} fill="#C99A6E" />
        </g>
      </g>
    </g>
  );
};

export const Street: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute" }}>
      <Sky color="#C6E6F7" sunX={260} sunY={150} />
      <g style={{ translate: "0px 120px", scale: "0.86" }}>
        <Skyline />
        <g style={{ translate: "1820px 0px" }}>
          <Skyline />
        </g>
      </g>
      <Mill x={1620} />
      <rect x={0} y={880} width={1920} height={200} fill="#D3CBE2" />
      <rect x={0} y={870} width={1920} height={22} fill={C.cream} />
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x={i * 260 + 40} y={970} width={140} height={14} rx={7} fill="#fff" opacity={0.8} />
      ))}
      {[150, 900].map((x) => (
        <g key={x}>
          <rect x={x - 8} y={640} width={16} height={240} fill={C.ink} opacity={0.7} />
          <circle cx={x} cy={630} r={26} fill={C.butter} />
        </g>
      ))}
    </svg>
    {children}
  </AbsoluteFill>
);

/* ───────────────────────────── Set pieces ───────────────────────────── */

export const Table: React.FC<{ x: number; top?: number; w?: number }> = ({ x, top = 770, w = 420 }) => (
  <g>
    <rect x={x - w / 2 + 30} y={top} width={22} height={GROUND_Y - top} fill={RC.woodDark} />
    <rect x={x + w / 2 - 52} y={top} width={22} height={GROUND_Y - top} fill={RC.woodDark} />
    <rect x={x - w / 2} y={top - 10} width={w} height={26} rx={10} fill={RC.wood} />
    <rect x={x - w / 2 + 10} y={top - 18} width={w - 20} height={12} rx={6} fill="#F7E4F0" />
  </g>
);

export const PizzaOven: React.FC<{ x: number; glow?: number; inside?: number }> = ({ x, glow = 0, inside = 0 }) => {
  const frame = useCurrentFrame();
  const flicker = glow * (0.75 + Math.sin(frame / 3) * 0.15);
  return (
    <g style={{ translate: `${x}px ${GROUND_Y}px` }}>
      <rect x={-150} y={-150} width={300} height={150} rx={12} fill="#C9A6E0" />
      <rect x={-150} y={-150} width={300} height={24} rx={10} fill="#B38FD0" />
      {/* chimney + smoke */}
      <rect x={40} y={-400} width={40} height={90} fill="#D98B6A" />
      {glow > 0
        ? [0, 1, 2].map((i) => {
            const d = (frame * 1.2 + i * 30) % 90;
            return <circle key={i} cx={60 + Math.sin((frame + i * 40) / 10) * 10} cy={-410 - d * 1.6} r={14 + d / 6} fill="#fff" opacity={interpolate(d, [0, 15, 90], [0, 0.8, 0], clamp)} />;
          })
        : null}
      <path d="M -170 -150 Q -170 -340 0 -340 Q 170 -340 170 -150 Z" fill="#E58B66" />
      <path d="M -130 -150 Q -130 -300 0 -300 Q 130 -300 130 -150 Z" fill="#EE9F7C" opacity={0.6} />
      <path d="M -80 -150 Q -80 -246 0 -246 Q 80 -246 80 -150 Z" fill="#5E3E4E" />
      <path d="M -66 -150 Q -66 -232 0 -232 Q 66 -232 66 -150 Z" fill="#FFB648" opacity={flicker} />
      {inside > 0 ? (
        <g style={{ translate: "0px -166px", scale: `${0.4 * inside}` }}>
          <PizzaTop />
        </g>
      ) : null}
    </g>
  );
};

const PizzaTop: React.FC = () => (
  <g>
    <ellipse rx={120} ry={40} fill={RC.crust} />
    <ellipse rx={100} ry={30} fill={RC.cheese} />
    <circle cx={-40} cy={-4} r={12} fill={RC.sauce} />
    <circle cx={30} cy={6} r={12} fill={RC.sauce} />
  </g>
);

export const Bowl: React.FC<{ x: number; y: number; knead?: number }> = ({ x, y, knead = 0 }) => (
  <g style={{ translate: `${x}px ${y}px` }}>
    <ellipse cx={0} cy={-46} rx={70} ry={30 + knead * 6} fill="#FFF2D6" style={{ scale: `${1 + knead * 0.06} ${1 - knead * 0.08}` }} />
    <path d="M -100 -40 L 100 -40 Q 90 20 0 20 Q -90 20 -100 -40 Z" fill={RC.apron} />
    <rect x={-104} y={-48} width={208} height={16} rx={8} fill={RC.apronDark} />
  </g>
);

export const FlourSack: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const t = useT();
  return (
    <g style={{ translate: `${x}px ${y}px`, scale: `${s}` }}>
      <path d="M -60 0 Q -74 -100 -44 -130 L 44 -130 Q 74 -100 60 0 Z" fill={RC.sack} />
      <path d="M -44 -130 Q 0 -150 44 -130 L 30 -150 Q 0 -160 -30 -150 Z" fill={RC.sackDark} />
      <text x={0} y={-50} textAnchor="middle" fontSize={30} fontWeight={700} fill={RC.wheatGoldDark} style={{ fontFamily: "Fredoka" }}>
        {t({ en: "FLOUR", es: "HARINA" })}
      </text>
    </g>
  );
};

export const Sheaf: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g style={{ translate: `${x}px ${y}px`, scale: `${s}` }}>
    {Array.from({ length: 9 }).map((_, i) => {
      const a = (i - 4) * 6;
      return (
        <g key={i} style={{ rotate: `${a}deg`, transformOrigin: "0px 0px" }}>
          <line x1={0} y1={0} x2={0} y2={-170} stroke={RC.stalk} strokeWidth={6} />
          <ellipse cx={0} cy={-180} rx={9} ry={24} fill={RC.wheatGold} />
        </g>
      );
    })}
    <rect x={-26} y={-80} width={52} height={14} rx={6} fill={RC.comb} />
  </g>
);

/* ───────────────────────────── The Hen's cargo bike ───────────────────────────── */

/** Cargo bike with the Hen pedaling; (x, y) = centre of the bike on the ground. */
export const BikeRide: React.FC<{ x: number; y: number; s?: number; flip?: boolean; load?: "wheat" | "flour" | null; moving?: boolean }> = ({ x, y, s = 1, flip, load, moving = true }) => {
  const frame = useCurrentFrame();
  const W = 440 * s;
  const spin = moving ? frame * 9 : 0;
  const k = W / 440;
  const top = y - 400 * k;
  const dir = flip ? -1 : 1;
  const seatX = x + dir * (142 * k - W / 2);
  const seatY = top + 240 * k;
  const henSize = 300 * k;
  const wheel = (cx: number) => (
    <g style={{ translate: `${cx}px 340px` }}>
      <circle r={52} fill="none" stroke={C.ink} strokeWidth={12} />
      <g style={{ rotate: `${spin}deg` }}>
        <line x1={-48} y1={0} x2={48} y2={0} stroke={RC.metalDark} strokeWidth={5} />
        <line x1={0} y1={-48} x2={0} y2={48} stroke={RC.metalDark} strokeWidth={5} />
      </g>
      <circle r={8} fill={C.ink} />
    </g>
  );
  return (
    <>
      <Hen x={seatX + dir * 30 * k} y={seatY + 30 * k} size={henSize} flip={flip} pose="hold" walk={moving ? 1 : 0} eyes="happy" />
      <div style={{ position: "absolute", left: x - W / 2, top, width: W, height: 400 * k }}>
        <svg viewBox="0 0 440 400" width="100%" height="100%" style={{ overflow: "visible", scale: flip ? "-1 1" : "1 1", filter: "var(--char-outline, none)" }}>
          {wheel(80)}
          {wheel(370)}
          <path d="M 80 340 L 170 340 L 140 250 M 170 340 L 270 260 L 370 340" stroke={RC.comb} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 270 260 L 300 200 L 330 196" stroke={C.ink} strokeWidth={10} fill="none" strokeLinecap="round" />
          <rect x={112} y={238} width={60} height={16} rx={8} fill={C.ink} />
          {/* cargo box */}
          <rect x={280} y={240} width={150} height={80} rx={14} fill={RC.apron} />
          <rect x={280} y={240} width={150} height={16} rx={8} fill={RC.apronDark} />
          {load === "wheat" ? (
            <g>
              {Array.from({ length: 7 }).map((_, i) => (
                <g key={i} style={{ rotate: `${(i - 3) * 8}deg`, transformOrigin: "355px 250px" }}>
                  <line x1={355} y1={250} x2={355} y2={120} stroke={RC.stalk} strokeWidth={6} />
                  <ellipse cx={355} cy={112} rx={9} ry={22} fill={RC.wheatGold} />
                </g>
              ))}
            </g>
          ) : null}
          {load === "flour" ? (
            <g>
              <path d="M 305 246 Q 296 170 322 150 L 388 150 Q 414 170 405 246 Z" fill={RC.sack} />
              <path d="M 322 150 Q 355 136 388 150 L 378 132 Q 355 124 332 132 Z" fill={RC.sackDark} />
            </g>
          ) : null}
        </svg>
      </div>
    </>
  );
};
