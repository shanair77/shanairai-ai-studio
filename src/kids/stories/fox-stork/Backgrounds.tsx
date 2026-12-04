/**
 * Backgrounds for The Fox and the Stork, 1920×1080, feet line at GROUND_Y.
 *  - `Wood`: Finn's cozy woodland garden at dusk — round autumn trees, his hill-house with a
 *    round door, a dinner table and twinkly string lights.
 *  - `Pond`: Stella's house on stilts by a lily pond, with reeds and cattails; evening or day.
 */

import React from "react";
import { AbsoluteFill, interpolate, interpolateColors, useCurrentFrame } from "remotion";
import { C, Cloud, clamp } from "../../kit";

export const GROUND_Y = 890;

const W = {
  sky: "#FFE0CC",
  skyDusk: "#E8CDEB",
  sun: "#FFC98F",
  hillFar: "#F3CFC0",
  hillMid: "#E9D7A8",
  ground: "#C9E7B0",
  groundDark: "#B5DC98",
  trunk: "#C89E80",
  treeA: "#F7B58A",
  treeB: "#FFD580",
  treeC: "#A9DDB4",
  treeD: "#F4A3A0",
  house: "#A8D9A0",
  houseDark: "#8FC987",
  door: "#F4A6A0",
  doorDark: "#E08A86",
  window: "#FFF0B8",
  cloth: "#F7C7D8",
  clothDark: "#EFA9C2",
  table: "#D9AE86",
  tableDark: "#BF8F66",
  bulbs: ["#FFE07A", "#F9A8C8", "#A8E3F2", "#C9F0A8"],
  pond: "#9FD8EE",
  pondDark: "#84C9E4",
  pondSky: "#D8E8FA",
  pondSkyDusk: "#D9C9F0",
  reed: "#93CD9C",
  cattail: "#C9926E",
  lily: "#9DD7A2",
  lilyFlower: "#F9B9D2",
  stilt: "#C49B7C",
  hut: "#F8D7B6",
  hutRoof: "#D9B07E",
  hutRoofDark: "#C69A68",
};

/** A round, pastel autumn tree; base at (x, y). */
export const RoundTree: React.FC<{ x: number; y?: number; r?: number; color: string; seed?: number }> = ({ x, y = GROUND_Y - 10, r = 120, color, seed = 0 }) => {
  const frame = useCurrentFrame();
  const sway = Math.sin((frame + seed * 31) / 24) * 1.6;
  return (
    <g style={{ translate: `${x}px ${y}px` }}>
      <rect x={-16} y={-r * 2.1} width={32} height={r * 2.1} rx={12} fill={W.trunk} />
      <g style={{ rotate: `${sway}deg`, transformOrigin: `0px ${-r * 1.4}px` }}>
        <circle cx={0} cy={-r * 2.2} r={r} fill={color} />
        <circle cx={-r * 0.55} cy={-r * 1.8} r={r * 0.6} fill={color} />
        <circle cx={r * 0.6} cy={-r * 1.85} r={r * 0.62} fill={color} />
        <circle cx={-r * 0.3} cy={-r * 2.5} r={r * 0.22} fill="#fff" opacity={0.25} />
      </g>
    </g>
  );
};

/** String lights between two points; `on` 0..1 lights them up one by one. */
export const StringLights: React.FC<{ x1: number; x2: number; y: number; sag?: number; on?: number }> = ({ x1, x2, y, sag = 70, on = 1 }) => {
  const frame = useCurrentFrame();
  const n = 13;
  return (
    <g>
      <path d={`M ${x1} ${y} Q ${(x1 + x2) / 2} ${y + sag * 2} ${x2} ${y}`} stroke={C.ink} strokeWidth={3} fill="none" opacity={0.5} />
      {Array.from({ length: n }).map((_, i) => {
        const t = (i + 0.5) / n;
        const bx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
        const by = (1 - t) * (1 - t) * y + 2 * (1 - t) * t * (y + sag * 2) + t * t * y;
        const lit = on * n > i;
        const tw = 0.75 + 0.25 * Math.sin(frame / 6 + i * 1.7);
        return (
          <g key={i}>
            {lit ? <circle cx={bx} cy={by + 14} r={22} fill={W.bulbs[i % 4]} opacity={0.35 * tw} /> : null}
            <ellipse cx={bx} cy={by + 14} rx={9} ry={12} fill={lit ? W.bulbs[i % 4] : "#E9E1EF"} />
            <rect x={bx - 5} y={by} width={10} height={6} rx={2} fill={C.ink} opacity={0.6} />
          </g>
        );
      })}
    </g>
  );
};

/** Finn's woodland garden. `dusk` 0..1 shifts the sky toward evening. */
export const Wood: React.FC<{ dusk?: number; house?: boolean; lights?: number; children?: React.ReactNode; scenery?: React.ReactNode }> = ({
  dusk = 0.3,
  house = true,
  lights = 0,
  children,
  scenery,
}) => {
  const frame = useCurrentFrame();
  const sky = interpolateColors(dusk, [0, 1], [W.sky, W.skyDusk]);
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute" }}>
        <rect width={1920} height={1080} fill={sky} />
        <circle cx={1560} cy={interpolate(dusk, [0, 1], [230, 420])} r={100} fill={W.sun} opacity={0.9} />
        <Cloud x={((300 + frame * 0.5) % 2300) - 200} y={170} s={0.9} />
        <Cloud x={((1300 + frame * 0.3) % 2300) - 200} y={260} s={0.7} />
        <ellipse cx={500} cy={GROUND_Y + 40} rx={900} ry={260} fill={W.hillFar} />
        <ellipse cx={1600} cy={GROUND_Y + 60} rx={800} ry={220} fill={W.hillMid} />
        <RoundTree x={120} r={130} color={W.treeA} />
        <RoundTree x={1820} r={140} color={W.treeB} seed={2} />
        <RoundTree x={1460} r={100} color={W.treeD} seed={3} />
        {house ? (
          <g>
            {/* Finn's hill-house: a grassy mound with a round door and window */}
            <ellipse cx={420} cy={GROUND_Y} rx={300} ry={250} fill={W.house} />
            <ellipse cx={420} cy={GROUND_Y - 150} rx={210} ry={60} fill={W.houseDark} opacity={0.4} />
            <path d={`M 360 ${GROUND_Y} L 360 ${GROUND_Y - 110} Q 360 ${GROUND_Y - 180} 430 ${GROUND_Y - 180} Q 500 ${GROUND_Y - 180} 500 ${GROUND_Y - 110} L 500 ${GROUND_Y} Z`} fill={W.doorDark} />
            <path d={`M 374 ${GROUND_Y} L 374 ${GROUND_Y - 108} Q 374 ${GROUND_Y - 166} 430 ${GROUND_Y - 166} Q 486 ${GROUND_Y - 166} 486 ${GROUND_Y - 108} L 486 ${GROUND_Y} Z`} fill={W.door} />
            <circle cx={466} cy={GROUND_Y - 70} r={8} fill={C.butterDark} />
            <circle cx={250} cy={GROUND_Y - 150} r={44} fill={W.doorDark} />
            <circle cx={250} cy={GROUND_Y - 150} r={34} fill={W.window} opacity={0.6 + dusk * 0.4} />
            <path d={`M 250 ${GROUND_Y - 184} L 250 ${GROUND_Y - 116} M 216 ${GROUND_Y - 150} L 284 ${GROUND_Y - 150}`} stroke={W.doorDark} strokeWidth={6} />
            {/* chimney with a curl of smoke */}
            <rect x={280} y={GROUND_Y - 290} width={40} height={80} rx={8} fill={W.doorDark} />
            {[0, 1, 2].map((i) => {
              const t = ((frame + i * 20) % 60) / 60;
              return <circle key={i} cx={300 + Math.sin(t * 6) * 10} cy={GROUND_Y - 300 - t * 120} r={14 + t * 16} fill="#fff" opacity={0.6 * (1 - t)} />;
            })}
          </g>
        ) : null}
        <rect x={0} y={GROUND_Y - 20} width={1920} height={1080 - GROUND_Y + 20} fill={W.ground} />
        <rect x={0} y={GROUND_Y - 20} width={1920} height={10} fill={W.groundDark} />
        {[160, 760, 1120, 1700].map((x, i) => (
          <g key={x} style={{ translate: `${x}px ${GROUND_Y + 60 + (i % 2) * 40}px` }}>
            <ellipse cx={-14} cy={0} rx={18} ry={8} fill={W.treeA} style={{ rotate: "30deg" }} />
            <ellipse cx={14} cy={6} rx={16} ry={7} fill={W.treeB} style={{ rotate: "-20deg" }} />
          </g>
        ))}
        {lights > 0 ? <StringLights x1={180} x2={1800} y={300} sag={60} on={lights} /> : null}
        {scenery}
      </svg>
      {children}
    </AbsoluteFill>
  );
};

/** A dinner table with a cloth; top centre at (x, top), `w` wide, legs to the ground. */
export const Table: React.FC<{ x: number; top: number; w?: number; cloth?: string; clothDark?: string }> = ({ x, top, w = 640, cloth = W.cloth, clothDark = W.clothDark }) => {
  const h = GROUND_Y - top;
  return (
    <svg viewBox={`0 0 ${w} ${h + 10}`} width={w} height={h + 10} style={{ position: "absolute", left: x - w / 2, top, overflow: "visible" }}>
      <rect x={40} y={20} width={22} height={h - 20} rx={8} fill={W.tableDark} />
      <rect x={w - 62} y={20} width={22} height={h - 20} rx={8} fill={W.tableDark} />
      <rect x={0} y={0} width={w} height={26} rx={10} fill={W.table} />
      <path d={`M 10 4 L ${w - 10} 4 L ${w - 20} 70 Q ${w * 0.75} 90 ${w / 2} 70 Q ${w * 0.25} 90 20 70 Z`} fill={cloth} />
      {Array.from({ length: Math.floor(w / 80) }).map((_, i) => (
        <circle key={i} cx={50 + i * 80} cy={40} r={8} fill={clothDark} />
      ))}
    </svg>
  );
};

/** Stella's pond. `dusk` 0..1 (0 = sunny day). */
export const Pond: React.FC<{ dusk?: number; hut?: boolean; children?: React.ReactNode; scenery?: React.ReactNode }> = ({ dusk = 0.5, hut = true, children, scenery }) => {
  const frame = useCurrentFrame();
  const sky = interpolateColors(dusk, [0, 1], [W.pondSky, W.pondSkyDusk]);
  const pondTop = GROUND_Y - 150;
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute" }}>
        <rect width={1920} height={1080} fill={sky} />
        <circle cx={300} cy={interpolate(dusk, [0, 1], [190, 360])} r={95} fill={dusk > 0.6 ? "#FFF4C8" : C.sun} />
        <Cloud x={((600 + frame * 0.4) % 2300) - 200} y={150} s={0.9} />
        <Cloud x={((1600 + frame * 0.6) % 2300) - 200} y={250} s={0.7} />
        <ellipse cx={1300} cy={pondTop + 30} rx={1100} ry={200} fill="#CDEBC4" />
        <rect x={0} y={pondTop} width={1920} height={1080 - pondTop} fill={W.ground} />
        {/* the pond, on the right */}
        <ellipse cx={1520} cy={pondTop + 80} rx={560} ry={110} fill={W.pond} />
        <ellipse cx={1520} cy={pondTop + 80} rx={560} ry={110} fill="none" stroke={W.pondDark} strokeWidth={10} />
        {[0, 1, 2].map((i) => {
          const t = ((frame + i * 30) % 90) / 90;
          return <ellipse key={i} cx={1400 + i * 160} cy={pondTop + 80 + i * 10} rx={30 + t * 70} ry={6 + t * 14} fill="none" stroke="#fff" strokeWidth={3} opacity={0.6 * (1 - t)} />;
        })}
        {[
          [1180, pondTop + 70],
          [1750, pondTop + 110],
          [1880, pondTop + 60],
        ].map(([x, y], i) => (
          <g key={i}>
            <path d={`M ${x} ${y} m -40 0 a 40 14 0 1 0 80 0 L ${x} ${y} Z`} fill={W.lily} />
            {i !== 1 ? <circle cx={x + 6} cy={y - 8} r={12} fill={W.lilyFlower} /> : null}
          </g>
        ))}
        {hut ? (
          <g>
            {/* Stella's round hut on stilts over the water */}
            {[1420, 1500, 1580].map((x) => (
              <rect key={x} x={x - 9} y={pondTop - 120} width={18} height={220} rx={6} fill={W.stilt} />
            ))}
            <rect x={1360} y={pondTop - 140} width={280} height={30} rx={12} fill={W.stilt} />
            <rect x={1390} y={pondTop - 320} width={220} height={190} rx={40} fill={W.hut} />
            <path d={`M 1350 ${pondTop - 300} Q 1500 ${pondTop - 460} 1650 ${pondTop - 300} Q 1500 ${pondTop - 330} 1350 ${pondTop - 300} Z`} fill={W.hutRoof} />
            {/* nest-like twig roof rim */}
            {Array.from({ length: 9 }).map((_, i) => (
              <path key={i} d={`M ${1360 + i * 34} ${pondTop - 300} l 30 ${i % 2 ? -10 : 8}`} stroke={W.hutRoofDark} strokeWidth={6} strokeLinecap="round" />
            ))}
            <circle cx={1450} cy={pondTop - 240} r={32} fill={W.window} opacity={0.6 + dusk * 0.4} />
            <path d={`M 1520 ${pondTop - 140} L 1520 ${pondTop - 230} Q 1520 ${pondTop - 262} 1552 ${pondTop - 262} Q 1584 ${pondTop - 262} 1584 ${pondTop - 230} L 1584 ${pondTop - 140} Z`} fill={W.door} />
          </g>
        ) : null}
        {/* reeds and cattails */}
        {[1000, 1040, 1080, 1860, 1900].map((x, i) => {
          const sway = Math.sin((frame + i * 17) / 16) * 4;
          return (
            <g key={x} style={{ translate: `${x}px ${pondTop + 60}px`, rotate: `${sway}deg` }}>
              <path d={`M 0 0 Q -6 -120 ${i % 2 ? 10 : -10} -220`} stroke={W.reed} strokeWidth={10} fill="none" strokeLinecap="round" />
              <rect x={(i % 2 ? 10 : -10) - 10} y={-250} width={20} height={56} rx={10} fill={W.cattail} />
            </g>
          );
        })}
        <rect x={0} y={GROUND_Y - 4} width={1920} height={1080 - GROUND_Y + 4} fill={W.groundDark} opacity={0.5} />
        {scenery}
      </svg>
      {children}
    </AbsoluteFill>
  );
};

/** Little music notes floating up from (x, y) while `on`. */
export const Notes: React.FC<{ x: number; y: number; on: boolean }> = ({ x, y, on }) => {
  const frame = useCurrentFrame();
  if (!on) return null;
  return (
    <>
      {[0, 1, 2].map((i) => {
        const t = ((frame + i * 18) % 54) / 54;
        return (
          <svg
            key={i}
            viewBox="0 0 40 50"
            width={46}
            height={56}
            style={{ position: "absolute", left: x + i * 30 + Math.sin(t * 6) * 16, top: y - t * 160, opacity: interpolate(t, [0, 0.2, 1], [0, 1, 0], clamp) }}
          >
            <path d="M 14 40 L 14 6 L 34 2 L 34 34" stroke={C.ink} strokeWidth={4} fill="none" />
            <circle cx={10} cy={40} r={8} fill={[C.pinkDark, C.lavenderDark, "#7CC7E0"][i]} />
            <circle cx={30} cy={34} r={7} fill={[C.pinkDark, C.lavenderDark, "#7CC7E0"][i]} />
          </svg>
        );
      })}
    </>
  );
};
