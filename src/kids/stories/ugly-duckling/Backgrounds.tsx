/** The Ugly Duckling: the city park pond through the seasons, and the boathouse. 1920×1080 space. */

import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Flower, Sky, Skyline } from "../../kit";

export type Season = "spring" | "summer" | "autumn" | "winter";

export const WATER_Y = 760;
export const BANK_Y = 900;

export const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    {children}
  </svg>
);

const LOOKS: Record<Season, { sky: string; sun: string; ground: string; tree: string; tree2: string; water: string }> = {
  spring: { sky: "#BFE6FA", sun: "#FFE27A", ground: "#9ED98A", tree: "#F4A9C0", tree2: "#8FD07A", water: "#63BFE0" },
  summer: { sky: "#A9DDF8", sun: "#FFD84A", ground: "#8CCF72", tree: "#57A84E", tree2: "#6FBF6A", water: "#4FB3DA" },
  autumn: { sky: "#FBD3B0", sun: "#FF9F4B", ground: "#D8C272", tree: "#E8793A", tree2: "#F2B33D", water: "#5C9FC4" },
  winter: { sky: "#B9C6EA", sun: "#FFF3C4", ground: "#F4F7FF", tree: "#E6EDFC", tree2: "#D3DDF6", water: "#CFE8F7" },
};

const Tree: React.FC<{ x: number; y: number; s: number; leaf: string }> = ({ x, y, s, leaf }) => (
  <g>
    <rect x={x - 16 * s} y={y - 120 * s} width={32 * s} height={130 * s} fill="#8E5E3E" />
    <circle cx={x} cy={y - 170 * s} r={90 * s} fill={leaf} />
    <circle cx={x - 62 * s} cy={y - 120 * s} r={60 * s} fill={leaf} />
    <circle cx={x + 62 * s} cy={y - 120 * s} r={60 * s} fill={leaf} />
  </g>
);

/** Falling snow or leaves. */
export const Falling: React.FC<{ kind: "snow" | "leaf" }> = ({ kind }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Frame>
        {Array.from({ length: kind === "snow" ? 70 : 26 }).map((_, i) => {
          const y = ((i * 137 + f * (kind === "snow" ? 2.6 : 3.4) * (1 + (i % 3) * 0.3)) % 1140) - 40;
          const x = (i * 263) % 1920 + Math.sin(f / 18 + i) * 40;
          return kind === "snow" ? (
            <circle key={i} cx={x} cy={y} r={6 + (i % 3) * 3} fill="#FFFFFF" />
          ) : (
            <ellipse key={i} cx={x} cy={y} rx={17} ry={10} fill={["#E8793A", "#F2B33D", "#C9502E"][i % 3]} transform={`rotate(${f * 3 + i * 40} ${x} ${y})`} />
          );
        })}
      </Frame>
    </AbsoluteFill>
  );
};

/** The park pond with the city behind. The water fills y 640–900; the near bank is below. */
export const Pond: React.FC<{ season?: Season; children?: React.ReactNode }> = ({ season = "spring", children }) => {
  const f = useCurrentFrame();
  const l = LOOKS[season];
  return (
    <AbsoluteFill>
      <Frame>
        <Sky color={l.sky} sunColor={l.sun} sunX={1660} sunY={170} />
        <g opacity={0.75}>
          <Skyline groundY={640} />
        </g>
        <rect y={580} width={1920} height={500} fill={l.ground} />
        {[80, 330, 1580, 1840].map((x, i) => (
          <Tree key={x} x={x} y={650} s={1.05 + (i % 2) * 0.25} leaf={i % 2 ? l.tree : l.tree2} />
        ))}
        <ellipse cx={960} cy={770} rx={1150} ry={150} fill={l.water} />
        {[260, 640, 1100, 1500].map((x, i) => (
          <path key={x} d={`M ${x + Math.sin(f / 20 + i) * 30} ${690 + (i % 2) * 130} h 130`} stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" opacity={0.6} />
        ))}
        {season === "spring" || season === "summer"
          ? [120, 420, 900, 1400, 1800].map((x, i) => <Flower key={x} x={x} y={980 + (i % 2) * 40} color={["#F27BA6", "#B07AD8", "#FFD84A"][i % 3]} />)
          : null}
        {[40, 90, 1850, 1800].map((x, i) => (
          <g key={x}>
            <path d={`M ${x} 900 q ${Math.sin(f / 16 + i) * 12} -80 0 -150`} stroke={season === "winter" ? "#A99BC0" : "#3C8A4E"} strokeWidth={12} fill="none" strokeLinecap="round" />
            <ellipse cx={x} cy={748} rx={14} ry={34} fill="#8E5E3E" />
          </g>
        ))}
      </Frame>
      {season === "winter" ? <Falling kind="snow" /> : null}
      {season === "autumn" ? <Falling kind="leaf" /> : null}
      {children}
    </AbsoluteFill>
  );
};

/** The park path by the old stone bridge; `scroll` slides the scenery. */
export const Path: React.FC<{ scroll?: number; children?: React.ReactNode }> = ({ scroll = 0, children }) => (
  <AbsoluteFill>
    <Frame>
      <Sky color="#A9DDF8" sunColor="#FFD84A" sunX={1700} sunY={150} />
      <g opacity={0.75}>
        <Skyline groundY={660} />
      </g>
      <rect y={600} width={1920} height={480} fill="#8CCF72" />
      <g style={{ translate: `${scroll}px 0px` }}>
        {[-200, 180, 640, 1500, 1880, 2300].map((x, i) => (
          <Tree key={x} x={x} y={700} s={1.1 + (i % 2) * 0.3} leaf={i % 2 ? "#57A84E" : "#6FBF6A"} />
        ))}
        <path d="M 760 800 V 560 Q 1060 400 1360 560 V 800 H 1240 Q 1220 620 1060 610 Q 900 620 880 800 Z" fill="#B9B0CC" />
        {[800, 900, 1000, 1100, 1200, 1280].map((x) => (
          <rect key={x} x={x} y={540 - (1 - Math.abs(x - 1040) / 300) * 66} width={66} height={26} rx={9} fill="#9C92B6" />
        ))}
      </g>
      <rect y={800} width={1920} height={180} fill="#E9D3B0" />
    </Frame>
    {children}
  </AbsoluteFill>
);

/** Inside the boathouse: wooden walls, a snowy window, an oar and a soft rug. */
export const Boathouse: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Frame>
        <rect width={1920} height={1080} fill="#C99A72" />
        {Array.from({ length: 14 }).map((_, i) => (
          <rect key={i} x={i * 140} y={0} width={8} height={860} fill="#B5835C" />
        ))}
        <rect y={860} width={1920} height={220} fill="#8E5E3E" />
        <ellipse cx={900} cy={960} rx={640} ry={96} fill="#E5533D" />
        <ellipse cx={900} cy={960} rx={520} ry={72} fill="#F4A9C0" />
        <rect x={1300} y={170} width={440} height={400} rx={40} fill="#FFF8EE" />
        <rect x={1326} y={196} width={388} height={348} rx={22} fill="#5B6BB0" />
        {Array.from({ length: 24 }).map((_, i) => (
          <circle key={i} cx={1340 + ((i * 83) % 360)} cy={206 + ((i * 59 + f * 2) % 326)} r={6} fill="#fff" />
        ))}
        <path d="M 1520 196 V 544 M 1326 370 H 1714" stroke="#FFF8EE" strokeWidth={16} />
        <path d="M 150 180 L 420 780" stroke="#E0A45E" strokeWidth={26} strokeLinecap="round" />
        <ellipse cx={142} cy={164} rx={44} ry={90} fill="#2E8CC0" transform="rotate(-24 142 164)" />
        <circle cx={620} cy={250} r={100} fill="none" stroke="#FFF8EE" strokeWidth={50} />
        <circle cx={620} cy={250} r={100} fill="none" stroke="#E5533D" strokeWidth={50} strokeDasharray="90 67" />
        <circle cx={960} cy={90} r={260} fill="#FFE27A" opacity={0.25 + Math.sin(f / 15) * 0.04} />
        <path d="M 960 0 V 70" stroke="#3E3560" strokeWidth={8} />
        <path d="M 900 130 Q 960 40 1020 130 Z" fill="#FFD84A" />
      </Frame>
      {children}
    </AbsoluteFill>
  );
};
