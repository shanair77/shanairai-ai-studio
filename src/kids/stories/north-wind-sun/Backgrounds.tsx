/**
 * The city park: a soft pastel skyline far away, round trees that bend in the wind, a
 * winding path, lamp posts, a lemonade kiosk with solar panels on its roof and a solar
 * charging bench. `wind` (0..1) bends the trees and hurries the clouds; `sunny` (0..1) warms
 * the sky. 1920×1080; feet line at GROUND_Y.
 */

import React from "react";
import { AbsoluteFill, interpolateColors, useCurrentFrame } from "remotion";
import { C, Cloud, Skyline, useT } from "../../kit";

export const GROUND_Y = 880;

const P = {
  skyWindy: "#C7D3EE",
  skySunny: "#FFE7D2",
  skyMid: "#D9E8F6",
  hedge: "#A9DCB8",
  grass: "#C6EBC0",
  grassDark: "#B2E0AC",
  path: "#F6E7CE",
  pathEdge: "#EBD4B0",
  trunk: "#D9B99B",
  leaf: "#A8DDB5",
  leafDark: "#8FCFA0",
  lamp: "#9C8DB0",
  kiosk: "#F8C8DC",
  kioskDark: "#EFA3C0",
  awning1: "#FFF8EE",
  awning2: "#A8E0CF",
  panel: "#8E9FD0",
  panelLit: "#BDF0FF",
  bench: "#E2BC8E",
  benchDark: "#C99D6E",
};

const wrap = (v: number, w: number) => ((v % w) + w) % w;

export const ParkTree: React.FC<{ x: number; y?: number; s?: number; wind?: number; seed?: number }> = ({ x, y = GROUND_Y - 70, s = 1, wind = 0, seed = 0 }) => {
  const frame = useCurrentFrame();
  const sway = Math.sin((frame + seed * 23) / 20) * 1.5 + wind * (14 + Math.sin((frame + seed * 7) / 3) * 5);
  return (
    <g style={{ translate: `${x}px ${y}px`, scale: `${s}` }}>
      <path d="M -26 0 L -16 -200 L 16 -200 L 26 0 Z" fill={P.trunk} />
      <g style={{ rotate: `${sway}deg`, transformOrigin: "0px 0px" }}>
        <circle cx={-70} cy={-250} r={90} fill={P.leafDark} />
        <circle cx={70} cy={-260} r={96} fill={P.leafDark} />
        <circle cx={0} cy={-330} r={118} fill={P.leaf} />
        <circle cx={-30} cy={-370} r={20} fill={C.pinkDark} opacity={0.8} />
        <circle cx={50} cy={-300} r={18} fill={C.pinkDark} opacity={0.8} />
      </g>
    </g>
  );
};

const Lamp: React.FC<{ x: number }> = ({ x }) => (
  <g style={{ translate: `${x}px ${GROUND_Y - 40}px` }}>
    <rect x={-7} y={-300} width={14} height={300} rx={7} fill={P.lamp} />
    <path d="M -26 -300 L 26 -300 L 18 -340 L -18 -340 Z" fill={P.lamp} />
    <circle cx={0} cy={-318} r={14} fill={C.butter} />
  </g>
);

/** Lemonade kiosk; its roof carries three solar panels that light up (`panels` 0..3). Left edge at x. */
export const Kiosk: React.FC<{ x: number; panels?: number }> = ({ x, panels = 0 }) => {
  const frame = useCurrentFrame();
  const t = useT();
  const y = GROUND_Y - 40;
  return (
    <g style={{ translate: `${x}px ${y}px` }}>
      <rect x={0} y={-260} width={300} height={260} rx={14} fill={P.kiosk} />
      <rect x={30} y={-210} width={240} height={110} rx={10} fill={C.cream} />
      <rect x={0} y={-100} width={300} height={24} fill={P.kioskDark} />
      {Array.from({ length: 6 }).map((_, i) => (
        <path key={i} d={`M ${i * 50} -260 L ${i * 50 + 50} -260 L ${i * 50 + 50} -232 Q ${i * 50 + 25} -212 ${i * 50} -232 Z`} fill={i % 2 ? P.awning2 : P.awning1} />
      ))}
      {/* roof + solar panels */}
      <path d="M -20 -260 L 320 -260 L 280 -310 L 20 -310 Z" fill={P.kioskDark} />
      {[0, 1, 2].map((i) => {
        const lit = Math.max(0, Math.min(1, panels - i));
        return (
          <g key={i} style={{ translate: `${40 + i * 80}px -380px` }}>
            <rect x={0} y={0} width={70} height={60} rx={6} fill={lit > 0.5 ? P.panelLit : P.panel} style={{ rotate: "-8deg" }} />
            <path d="M 23 0 L 23 60 M 47 0 L 47 60 M 0 30 L 70 30" stroke="#fff" strokeWidth={3} opacity={0.6} style={{ rotate: "-8deg" }} />
            <rect x={30} y={58} width={10} height={20} fill={P.lamp} />
            {lit > 0.5 ? <circle cx={56} cy={10} r={8 + Math.sin((frame + i * 9) / 4) * 4} fill="#fff" opacity={0.85} /> : null}
          </g>
        );
      })}
      <text x={150} y={-142} textAnchor="middle" fontSize={44} fontWeight={700} fill={P.kioskDark} fontFamily="Fredoka">
        {t({ en: "Lemonade", es: "Limonada" })}
      </text>
      <circle cx={70} cy={-60} r={16} fill={C.butterDark} />
      <circle cx={110} cy={-56} r={16} fill={C.butter} />
    </g>
  );
};

/** Solar charging bench: seat height ~GROUND_Y-100, with a little panel and plug post. Centre at x. */
export const ChargingBench: React.FC<{ x: number; glow?: number }> = ({ x, glow = 0 }) => {
  const frame = useCurrentFrame();
  const y = GROUND_Y - 10;
  return (
    <g style={{ translate: `${x}px ${y}px` }}>
      <rect x={-170} y={-200} width={340} height={26} rx={12} fill={P.bench} />
      <rect x={-170} y={-160} width={340} height={26} rx={12} fill={P.bench} />
      <rect x={-180} y={-110} width={360} height={30} rx={12} fill={P.benchDark} />
      <rect x={-150} y={-90} width={18} height={90} rx={6} fill={P.lamp} />
      <rect x={132} y={-90} width={18} height={90} rx={6} fill={P.lamp} />
      {/* post with panel and plug */}
      <rect x={220} y={-250} width={16} height={250} rx={6} fill={P.lamp} />
      <rect x={180} y={-300} width={100} height={60} rx={6} fill={glow > 0.5 ? P.panelLit : P.panel} style={{ rotate: "-10deg", transformOrigin: "230px -270px" }} />
      <rect x={206} y={-150} width={44} height={56} rx={10} fill={C.cream} />
      <path d="M 232 -140 L 220 -122 L 230 -122 L 224 -104 L 238 -126 L 228 -126 Z" fill={glow > 0.5 ? "#7FD6A0" : P.lamp} />
      {glow > 0.5 ? <circle cx={256} cy={-290} r={8 + Math.sin(frame / 4) * 4} fill="#fff" opacity={0.85} /> : null}
    </g>
  );
};

export type ParkProps = {
  wind?: number;
  sunny?: number;
  kioskX?: number | null;
  panels?: number;
  benchX?: number | null;
  benchGlow?: number;
  trees?: number[];
  /** Hide the distant skyline (e.g. thumbnails). */
  backdrop?: boolean;
  lamps?: boolean;
  children?: React.ReactNode;
};

export const Park: React.FC<ParkProps> = ({ wind = 0, sunny = 0.4, kioskX = null, panels = 0, benchX = null, benchGlow = 0, trees = [220, 1720], backdrop = true, lamps = true, children }) => {
  const frame = useCurrentFrame();
  const sky = interpolateColors(sunny, [0, 0.5, 1], [P.skyWindy, P.skyMid, P.skySunny]);
  const drift = 0.5 + wind * 6;
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute" }}>
        <rect width={1920} height={1080} fill={sky} />
        <Cloud x={wrap(300 + frame * drift, 2300) - 200} y={150} s={1.1} />
        <Cloud x={wrap(1250 + frame * drift * 0.7, 2300) - 200} y={270} s={0.8} />
        <Cloud x={wrap(1900 + frame * drift * 0.9, 2300) - 200} y={110} s={0.9} />
        {backdrop ? (
          <g opacity={0.75} style={{ scale: "1 0.5", transformOrigin: "0px 760px" }}>
            <Skyline groundY={760} />
          </g>
        ) : null}
        <ellipse cx={500} cy={790} rx={900} ry={90} fill={P.hedge} />
        <ellipse cx={1500} cy={800} rx={800} ry={80} fill={P.hedge} />
        <rect x={0} y={780} width={1920} height={300} fill={P.grass} />
        {trees.map((x, i) => (
          <ParkTree key={x} x={x} wind={wind} seed={i} />
        ))}
        {lamps ? (
          <>
            <Lamp x={620} />
            <Lamp x={1320} />
          </>
        ) : null}
        <path d="M 0 900 Q 500 850 960 880 T 1920 870 L 1920 960 Q 1400 990 960 960 T 0 980 Z" fill={P.path} />
        <path d="M 0 900 Q 500 850 960 880 T 1920 870" stroke={P.pathEdge} strokeWidth={8} fill="none" />
        {kioskX !== null ? <Kiosk x={kioskX} panels={panels} /> : null}
        {benchX !== null ? <ChargingBench x={benchX} glow={benchGlow} /> : null}
        {[90, 470, 1080, 1560, 1850].map((x, i) => (
          <g key={x} style={{ translate: `${x}px ${1010 + (i % 2) * 20}px` }}>
            {[0, 72, 144, 216, 288].map((a) => (
              <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 10} cy={Math.sin((a * Math.PI) / 180) * 10} r={8} fill={i % 2 ? C.pink : C.lavender} />
            ))}
            <circle r={6} fill={C.butterDark} />
          </g>
        ))}
      </svg>
      {children}
    </AbsoluteFill>
  );
};
