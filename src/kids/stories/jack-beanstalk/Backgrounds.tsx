/**
 * Backgrounds for Jack and the Beanstalk, 1920×1080, feet line at GROUND_Y.
 *  - `Farm`: Jack's tiny farm — rolling hills, a cottage with a little solar panel, a fence;
 *    day or night, with an optional beanstalk growing beside the cottage.
 *  - `Lane`: the country lane to the market, with a signpost and round trees.
 *  - `SkyClimb`: the beanstalk rising through the sky; `scroll` slides the clouds past.
 *  - `CloudTop`: the giant's castle on the clouds (exterior).
 *  - `GiantHall`: inside the castle — huge stone wall, arched window, a giant table.
 */

import React from "react";
import { AbsoluteFill, interpolate, interpolateColors, useCurrentFrame } from "remotion";
import { C, Cloud, clamp } from "../../kit";
import { JC } from "./Characters";

export const GROUND_Y = 890;

const B = {
  sky: "#BFE3F7",
  skyNight: "#6E6AA8",
  skyHigh: "#A9D6F5",
  sun: "#FFE18A",
  moon: "#FFF4C8",
  hillFar: "#CFEBC1",
  hillMid: "#B2DFA6",
  ground: "#A8DA92",
  groundDark: "#93CE7E",
  path: "#F1D9AE",
  cottage: "#FFE3C4",
  cottageDark: "#F2C9A0",
  roof: "#E98A84",
  roofDark: "#D8716C",
  door: "#9FC6E8",
  window: "#FFF0B8",
  windowNight: "#FFD772",
  solar: "#5D6FA8",
  solarLine: "#9FB3E8",
  fence: "#E9C9A4",
  tree: "#9DD7A2",
  treeB: "#F5C0A0",
  trunk: "#C99E7E",
  wall: "#D9D1EE",
  wallDark: "#C6BCE4",
  floor: "#E8D3B8",
  floorDark: "#D9BE9C",
  table: "#D8A97E",
  tableDark: "#BF8C60",
  cloth: "#F8C4D6",
  castle: "#E6DDF7",
  castleDark: "#CBBFEA",
  castleRoof: "#9FB2E6",
};

const wrap = (v: number, w: number) => ((v % w) + w) % w;

const CURL = 2.65 / 1210;

/**
 * A point `s` pixels up the magic beanstalk (base at x, baseY). `bend` 0..1 curls the stalk over
 * to the right, so a point high up sweeps down in an arc (used to lower the giant gently).
 */
export const stalkPoint = (x: number, baseY: number, h: number, s: number, bend: number, wiggle: number, seed: number, sway: number) => {
  const steps = 30;
  let px = x;
  let py = baseY;
  for (let i = 0; i < steps; i++) {
    const mid = ((i + 0.5) / steps) * s;
    const th = bend * CURL * mid;
    px += Math.sin(th) * (s / steps);
    py -= Math.cos(th) * (s / steps);
  }
  const t = h > 0 ? s / h : 0;
  return { x: px + Math.sin(t * 7 + seed) * wiggle * Math.min(1, t * 3) + sway * t, y: py };
};

export const stalkSway = (frame: number, seed: number) => Math.sin((frame + seed * 19) / 30) * 16;

/** The magic beanstalk: base at (x, baseY), grows to `topY` as `grow` goes 0→1. */
export const Beanstalk: React.FC<{ x: number; baseY: number; topY: number; grow?: number; bend?: number; width?: number; seed?: number; wiggle?: number }> = ({
  x,
  baseY,
  topY,
  grow = 1,
  bend = 0,
  width = 46,
  seed = 0,
  wiggle = 50,
}) => {
  const frame = useCurrentFrame();
  const h = (baseY - topY) * grow;
  if (h <= 2) return null;
  const sway = stalkSway(frame, seed);
  const n = Math.max(2, Math.ceil(h / 150));
  const pts = Array.from({ length: n + 1 }).map((_, i) => stalkPoint(x, baseY, h, (h * i) / n, bend, wiggle, seed, sway));
  const d = pts.reduce((acc, p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`), "");
  return (
    <g>
      <path d={d} stroke={JC.stalkDark} strokeWidth={width + 14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} stroke={JC.stalk} strokeWidth={width} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {pts.slice(1).map((p, i) => {
        const side = i % 2 ? 1 : -1;
        const flutter = Math.sin((frame + i * 13) / 14) * 8;
        return (
          <g key={i} style={{ translate: `${p.x}px ${p.y + 40}px`, rotate: `${side * (34 + flutter)}deg` }}>
            <path d={`M 0 0 Q ${side * 70} -60 ${side * 140} -10 Q ${side * 70} 30 0 0 Z`} fill={JC.leaf} />
            <path d={`M 0 0 Q ${side * 70} -14 ${side * 128} -10`} stroke={JC.stalkDark} strokeWidth={4} fill="none" />
          </g>
        );
      })}
      {/* curly tendril at the tip */}
      <path d={`M ${pts[n].x} ${pts[n].y} q 30 -40 0 -60 q -30 -10 -20 20`} stroke={JC.stalk} strokeWidth={10} fill="none" strokeLinecap="round" />
    </g>
  );
};

const Tree: React.FC<{ x: number; r: number; color: string; seed?: number }> = ({ x, r, color, seed = 0 }) => {
  const frame = useCurrentFrame();
  const sway = Math.sin((frame + seed * 31) / 26) * 1.5;
  return (
    <g style={{ translate: `${x}px ${GROUND_Y - 6}px` }}>
      <rect x={-14} y={-r * 2} width={28} height={r * 2} rx={10} fill={B.trunk} />
      <g style={{ rotate: `${sway}deg`, transformOrigin: `0px ${-r * 1.4}px` }}>
        <circle cx={0} cy={-r * 2.1} r={r} fill={color} />
        <circle cx={-r * 0.6} cy={-r * 1.7} r={r * 0.6} fill={color} />
        <circle cx={r * 0.6} cy={-r * 1.75} r={r * 0.62} fill={color} />
      </g>
    </g>
  );
};

const Fence: React.FC<{ x1: number; x2: number }> = ({ x1, x2 }) => (
  <g>
    <rect x={x1} y={GROUND_Y - 80} width={x2 - x1} height={14} rx={6} fill={B.fence} />
    <rect x={x1} y={GROUND_Y - 44} width={x2 - x1} height={14} rx={6} fill={B.fence} />
    {Array.from({ length: Math.floor((x2 - x1) / 70) + 1 }).map((_, i) => (
      <path key={i} d={`M ${x1 + i * 70 - 12} ${GROUND_Y} L ${x1 + i * 70 - 12} ${GROUND_Y - 100} L ${x1 + i * 70} ${GROUND_Y - 116} L ${x1 + i * 70 + 12} ${GROUND_Y - 100} L ${x1 + i * 70 + 12} ${GROUND_Y} Z`} fill={B.fence} />
    ))}
  </g>
);

/** The cottage, door at (x, GROUND_Y); windows glow warmer at night. */
export const Cottage: React.FC<{ x: number; night?: number }> = ({ x, night = 0 }) => {
  const frame = useCurrentFrame();
  const win = interpolateColors(night, [0, 1], [B.window, B.windowNight]);
  return (
    <g style={{ translate: `${x}px 0px` }}>
      <rect x={-260} y={GROUND_Y - 330} width={520} height={330} rx={20} fill={B.cottage} />
      <rect x={-260} y={GROUND_Y - 40} width={520} height={40} fill={B.cottageDark} />
      <path d={`M -300 ${GROUND_Y - 310} L 0 ${GROUND_Y - 560} L 300 ${GROUND_Y - 310} Z`} fill={B.roof} />
      <path d={`M -300 ${GROUND_Y - 310} L 300 ${GROUND_Y - 310} L 290 ${GROUND_Y - 290} L -290 ${GROUND_Y - 290} Z`} fill={B.roofDark} />
      {/* chimney with a puff */}
      <rect x={150} y={GROUND_Y - 520} width={56} height={120} rx={8} fill={B.roofDark} />
      <circle cx={178 + Math.sin(frame / 20) * 10} cy={GROUND_Y - 560 - ((frame * 0.8) % 80)} r={22} fill="#fff" opacity={0.7 - ((frame * 0.8) % 80) / 120} />
      {/* little solar panel on the roof */}
      <g style={{ translate: `-150px ${GROUND_Y - 420}px`, rotate: "-40deg" }}>
        <rect x={-60} y={-30} width={120} height={60} rx={6} fill={B.solar} />
        <path d="M -20 -30 V 30 M 20 -30 V 30 M -60 0 H 60" stroke={B.solarLine} strokeWidth={4} />
      </g>
      {/* door */}
      <path d={`M -60 ${GROUND_Y} L -60 ${GROUND_Y - 170} Q -60 ${GROUND_Y - 220} 0 ${GROUND_Y - 220} Q 60 ${GROUND_Y - 220} 60 ${GROUND_Y - 170} L 60 ${GROUND_Y} Z`} fill={B.door} />
      <circle cx={34} cy={GROUND_Y - 100} r={8} fill={C.butterDark} />
      {/* windows */}
      {[-180, 180].map((wx) => (
        <g key={wx}>
          <rect x={wx - 60} y={GROUND_Y - 260} width={120} height={110} rx={16} fill={win} />
          <path d={`M ${wx} ${GROUND_Y - 260} V ${GROUND_Y - 150} M ${wx - 60} ${GROUND_Y - 205} H ${wx + 60}`} stroke={B.cottageDark} strokeWidth={8} />
          <rect x={wx - 70} y={GROUND_Y - 150} width={140} height={22} rx={8} fill={C.pinkDark} />
          {[-40, 0, 40].map((fx) => (
            <circle key={fx} cx={wx + fx} cy={GROUND_Y - 156} r={12} fill={fx ? C.lavenderDark : C.butterDark} />
          ))}
        </g>
      ))}
    </g>
  );
};

/** Jack's farm. `night` 0..1, a beanstalk beside the cottage, and optional extras on top. */
export const Farm: React.FC<{
  night?: number;
  cottageX?: number | null;
  stalk?: { x: number; grow: number; bend?: number } | null;
  children?: React.ReactNode;
  scenery?: React.ReactNode;
}> = ({ night = 0, cottageX = 1380, stalk = null, children, scenery }) => {
  const frame = useCurrentFrame();
  const sky = interpolateColors(night, [0, 1], [B.sky, B.skyNight]);
  const hill = interpolateColors(night, [0, 1], [B.hillFar, "#8E9CC8"]);
  const hill2 = interpolateColors(night, [0, 1], [B.hillMid, "#7E92BE"]);
  const ground = interpolateColors(night, [0, 1], [B.ground, "#7FA59A"]);
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute" }}>
        <rect width={1920} height={1080} fill={sky} />
        {night > 0
          ? Array.from({ length: 30 }).map((_, i) => (
              <circle key={i} cx={(i * 397) % 1920} cy={60 + ((i * 173) % 420)} r={4 + (i % 3)} fill="#FFF6C8" opacity={night * (0.5 + 0.5 * Math.sin(frame / 8 + i))} />
            ))
          : null}
        <circle cx={300} cy={interpolate(night, [0, 1], [180, 200])} r={92} fill={interpolateColors(night, [0, 1], [B.sun, B.moon])} />
        {night > 0.5 ? <circle cx={336} cy={176} r={80} fill={sky} /> : null}
        <Cloud x={wrap(500 + frame * 0.5, 2300) - 200} y={170} s={0.9} color={interpolateColors(night, [0, 1], ["#FFFFFF", "#9C98CC"])} />
        <Cloud x={wrap(1500 + frame * 0.3, 2300) - 200} y={250} s={0.7} color={interpolateColors(night, [0, 1], ["#FFFFFF", "#9C98CC"])} />
        <ellipse cx={420} cy={GROUND_Y + 60} rx={900} ry={300} fill={hill} />
        <ellipse cx={1600} cy={GROUND_Y + 80} rx={820} ry={250} fill={hill2} />
        {stalk ? <Beanstalk x={stalk.x} baseY={GROUND_Y + 20} topY={-300} grow={stalk.grow} bend={stalk.bend} width={54} /> : null}
        <Tree x={110} r={110} color={B.tree} />
        <Tree x={1840} r={120} color={B.treeB} seed={2} />
        {cottageX !== null ? <Cottage x={cottageX} night={night} /> : null}
        <rect x={0} y={GROUND_Y} width={1920} height={190} fill={ground} />
        <Fence x1={180} x2={760} />
        {scenery}
        {[
          [260, 960, C.pink],
          [620, 1010, C.lavender],
          [980, 980, C.butter],
          [1220, 1040, C.pink],
          [1700, 990, C.lavender],
        ].map(([x, y, c], i) => (
          <g key={i} style={{ translate: `${x}px ${y}px` }}>
            {[0, 72, 144, 216, 288].map((a) => (
              <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 11} cy={Math.sin((a * Math.PI) / 180) * 11} r={9} fill={c as string} />
            ))}
            <circle r={7} fill={C.butterDark} />
          </g>
        ))}
      </svg>
      {children}
    </AbsoluteFill>
  );
};

/** The country lane to the market. */
export const Lane: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute" }}>
        <rect width={1920} height={1080} fill={B.sky} />
        <circle cx={1640} cy={180} r={92} fill={B.sun} />
        <Cloud x={wrap(300 + frame * 0.5, 2300) - 200} y={190} s={1} />
        <Cloud x={wrap(1200 + frame * 0.35, 2300) - 200} y={120} s={0.7} />
        <ellipse cx={600} cy={GROUND_Y + 40} rx={1000} ry={280} fill={B.hillFar} />
        <ellipse cx={1700} cy={GROUND_Y + 70} rx={700} ry={230} fill={B.hillMid} />
        {/* the badger's sunny farm, far away on the hill */}
        <g style={{ translate: "1640px 650px" }}>
          <rect x={-60} y={-60} width={120} height={70} rx={8} fill={C.peach} />
          <path d="M -76 -56 L 0 -110 L 76 -56 Z" fill={B.roof} />
          <rect x={-14} y={-30} width={28} height={40} rx={6} fill={B.door} />
        </g>
        <Tree x={180} r={120} color={B.tree} />
        <Tree x={1180} r={90} color={B.treeB} seed={3} />
        <rect x={0} y={GROUND_Y} width={1920} height={190} fill={B.ground} />
        <path d={`M 0 ${GROUND_Y + 30} Q 960 ${GROUND_Y - 10} 1920 ${GROUND_Y + 30} L 1920 ${GROUND_Y + 110} Q 960 ${GROUND_Y + 70} 0 ${GROUND_Y + 110} Z`} fill={B.path} />
        {/* signpost */}
        <g style={{ translate: "1460px 0px" }}>
          <rect x={-10} y={GROUND_Y - 260} width={20} height={260} rx={8} fill={B.trunk} />
          <path d={`M -10 ${GROUND_Y - 250} H 130 L 160 ${GROUND_Y - 225} L 130 ${GROUND_Y - 200} H -10 Z`} fill={C.butter} />
        </g>
      </svg>
      {children}
    </AbsoluteFill>
  );
};

/** The sky the beanstalk climbs through; `scroll` (px) moves the world down as Jack climbs. */
export const SkyClimb: React.FC<{ scroll: number; stalkX?: number; children?: React.ReactNode }> = ({ scroll, stalkX = 960, children }) => {
  const frame = useCurrentFrame();
  const sky = interpolateColors(scroll, [0, 3000], [B.sky, "#D7CFF5"]);
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute" }}>
        <rect width={1920} height={1080} fill={sky} />
        {/* clouds at fixed heights in the world, sliding down as we climb */}
        {Array.from({ length: 10 }).map((_, i) => {
          const wy = 700 - i * 420;
          const y = wy + scroll * 0.6;
          if (y < -200 || y > 1300) return null;
          return <Cloud key={i} x={(i % 2 ? 400 : 1500) + Math.sin(frame / 40 + i) * 30} y={y} s={1.2 + (i % 3) * 0.3} />;
        })}
        {/* the ground falls away below */}
        <g style={{ translate: `0px ${scroll}px` }}>
          <ellipse cx={960} cy={GROUND_Y + 300} rx={1400} ry={360} fill={B.hillMid} />
        </g>
        <g style={{ translate: `0px ${scroll % 600}px` }}>
          <Beanstalk x={stalkX} baseY={1700} topY={-700} width={62} seed={3} wiggle={0} />
        </g>
        {Array.from({ length: 6 }).map((_, i) => {
          const y = 200 - i * 700 + scroll * 1.2;
          if (y < -300 || y > 1300) return null;
          return <Cloud key={`f${i}`} x={i % 2 ? 260 : 1700} y={y} s={1.8} />;
        })}
      </svg>
      {children}
    </AbsoluteFill>
  );
};

/** On top of the clouds: the giant's castle. */
export const CloudTop: React.FC<{ children?: React.ReactNode; castleScale?: number }> = ({ children, castleScale = 1 }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute" }}>
        <rect width={1920} height={1080} fill="#D7CFF5" />
        <rect y={500} width={1920} height={580} fill="#E9E3FA" />
        <circle cx={1700} cy={150} r={80} fill={B.sun} />
        <g style={{ translate: "1100px 900px", scale: `${castleScale}`, transformOrigin: "0px 0px" }}>
          {[-420, 420].map((tx) => (
            <g key={tx}>
              <rect x={tx - 110} y={-760} width={220} height={760} rx={16} fill={B.castleDark} />
              <path d={`M ${tx - 140} -760 L ${tx} -980 L ${tx + 140} -760 Z`} fill={B.castleRoof} />
              <path d={`M ${tx} -980 V -1060`} stroke={C.ink} strokeWidth={6} />
              <path d={`M ${tx} -1060 L ${tx + 70} -1040 L ${tx} -1020 Z`} fill={C.pinkDark} style={{ scale: `${1 + Math.sin(frame / 6) * 0.1} 1`, transformOrigin: `${tx}px -1040px` }} />
              <rect x={tx - 36} y={-600} width={72} height={110} rx={36} fill={B.window} />
            </g>
          ))}
          <rect x={-330} y={-560} width={660} height={560} fill={B.castle} />
          {Array.from({ length: 7 }).map((_, i) => (
            <rect key={i} x={-330 + i * 100} y={-620} width={60} height={70} rx={6} fill={B.castle} />
          ))}
          <path d="M -130 0 L -130 -250 Q -130 -380 0 -380 Q 130 -380 130 -250 L 130 0 Z" fill={B.door} />
          <rect x={-200} y={-470} width={90} height={110} rx={45} fill={B.window} />
          <rect x={110} y={-470} width={90} height={110} rx={45} fill={B.window} />
        </g>
        {/* fluffy cloud floor */}
        {Array.from({ length: 9 }).map((_, i) => (
          <circle key={i} cx={i * 240 + Math.sin(frame / 30 + i) * 10} cy={GROUND_Y + 60} r={150} fill="#FFFFFF" />
        ))}
        <rect y={GROUND_Y + 60} width={1920} height={200} fill="#FFFFFF" />
      </svg>
      {children}
    </AbsoluteFill>
  );
};

/** Inside the giant's castle. `tableTop` is the giant table's top edge (feet line for Jack on it). */
export const GiantHall: React.FC<{
  tableTop?: number;
  tableX?: number;
  window?: boolean;
  /** Drawn between the wall and the table (e.g. the giant sitting behind it). */
  /** Table length in px (from tableX - 200). */
  tableW?: number;
  behind?: React.ReactNode;
  children?: React.ReactNode;
  night?: number;
}> = ({ tableTop = 700, tableX = 1000, tableW = 1500, window = true, behind, children, night = 0 }) => {
  const frame = useCurrentFrame();
  const wall = interpolateColors(night, [0, 1], [B.wall, "#B7AEDA"]);
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute" }}>
        <rect width={1920} height={1080} fill={wall} />
        {Array.from({ length: 8 }).map((_, r) =>
          Array.from({ length: 6 }).map((__, k) => (
            <rect key={`${r}-${k}`} x={k * 360 + (r % 2 ? 180 : 0) - 160} y={r * 130 + 10} width={340} height={116} rx={20} fill={B.wallDark} opacity={0.45} />
          )),
        )}
        {window ? (
          <g>
            <path d="M 160 640 L 160 260 Q 160 80 360 80 Q 560 80 560 260 L 560 640 Z" fill={interpolateColors(night, [0, 1], ["#BFE3F7", "#6E6AA8"])} />
            <Cloud x={wrap(260 + frame * 0.8, 500) + 110} y={300} s={0.8} />
            <Cloud x={wrap(80 + frame * 0.5, 500) + 110} y={480} s={0.6} />
            <path d="M 160 640 L 160 260 Q 160 80 360 80 Q 560 80 560 260 L 560 640 Z" fill="none" stroke={B.castleDark} strokeWidth={26} />
            <path d="M 360 80 V 640 M 160 360 H 560" stroke={B.castleDark} strokeWidth={14} />
          </g>
        ) : null}
        <rect x={0} y={GROUND_Y} width={1920} height={190} fill={B.floor} />
        {Array.from({ length: 7 }).map((_, i) => (
          <line key={i} x1={i * 320} y1={GROUND_Y} x2={i * 320 - 80} y2={1080} stroke={B.floorDark} strokeWidth={6} />
        ))}
      </svg>
      {behind}
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute" }}>
        {/* the giant table */}
        {tableTop < GROUND_Y ? (
          <g>
            <rect x={tableX - 120} y={tableTop + 40} width={80} height={GROUND_Y - tableTop - 30} rx={20} fill={B.tableDark} />
            <rect x={tableX - 200 + tableW - 200} y={tableTop + 40} width={80} height={GROUND_Y - tableTop - 30} rx={20} fill={B.tableDark} />
            <rect x={tableX - 200} y={tableTop} width={tableW} height={56} rx={18} fill={B.table} />
            <path
              d={`M ${tableX - 200} ${tableTop + 40} H ${tableX - 200 + tableW} V ${tableTop + 120} ${Array.from({ length: Math.round(tableW / 150) })
                .map((_, i, all) => {
                  const seg = tableW / all.length;
                  const xr = tableX - 200 + tableW - i * seg;
                  return `Q ${xr - seg / 2} ${tableTop + 160} ${xr - seg} ${tableTop + 120}`;
                })
                .join(" ")} Z`}
              fill={B.cloth}
            />
          </g>
        ) : null}
      </svg>
      {children}
    </AbsoluteFill>
  );
};

/** Big pastel "Zzz" for a sleeping giant. */
export const Zzz: React.FC<{ x: number; y: number; on: boolean }> = ({ x, y, on }) => {
  const frame = useCurrentFrame();
  if (!on) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 300, height: 300 }}>
      {[0, 1, 2].map((i) => {
        const t = ((frame + i * 20) % 60) / 60;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: i * 50 + t * 40,
              top: 200 - i * 60 - t * 50,
              fontSize: 60 + i * 20,
              fontWeight: 700,
              color: C.lavenderDark,
              opacity: interpolate(t, [0, 0.2, 0.8, 1], [0, 1, 1, 0], clamp),
            }}
          >
            Z
          </div>
        );
      })}
    </div>
  );
};
