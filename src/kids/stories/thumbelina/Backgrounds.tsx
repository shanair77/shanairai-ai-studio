/** Thumbelina: flower garden, Grandma's windowsill, the pond, Mr. Mole's burrow and the sky. 1920×1080 space. */

import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Flower, Sky, Skyline } from "../../kit";

export const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    {children}
  </svg>
);

/** A giant garden flower (she is tiny, so flowers tower over her). */
export const Bloom: React.FC<{ x: number; y: number; h: number; petal: string; r?: number; phase?: number }> = ({ x, y, h, petal, r = 90, phase = 0 }) => {
  const f = useCurrentFrame();
  const sway = Math.sin(f / 26 + phase) * 10;
  const cx = x + sway;
  const cy = y - h;
  return (
    <g>
      <path d={`M ${x} ${y} Q ${x - 30} ${y - h / 2} ${cx} ${cy}`} stroke="#4E9B52" strokeWidth={22} fill="none" />
      <ellipse cx={x + 42} cy={y - h * 0.35} rx={58} ry={24} fill="#5FB060" transform={`rotate(-30 ${x + 42} ${y - h * 0.35})`} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={i} cx={cx + Math.cos((i / 6) * Math.PI * 2) * r * 0.75} cy={cy + Math.sin((i / 6) * Math.PI * 2) * r * 0.75} r={r * 0.55} fill={petal} />
      ))}
      <circle cx={cx} cy={cy} r={r * 0.48} fill="#FFC93F" />
    </g>
  );
};

export const Garden: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill>
    <Frame>
      <Sky color="#BFE6FA" sunX={1700} sunY={150} />
      <rect y={650} width={1920} height={430} fill="#8CCF72" />
      <Bloom x={120} y={760} h={400} petal="#E0668C" />
      <Bloom x={420} y={700} h={250} petal="#8E5BD0" r={70} phase={2} />
      <Bloom x={1500} y={700} h={270} petal="#F2913D" r={75} phase={4} />
      <Bloom x={1810} y={770} h={430} petal="#F27BA6" phase={1} />
      <rect y={880} width={1920} height={200} fill="#B9815A" />
      <path d="M 0 880 Q 480 860 960 880 T 1920 880 L 1920 900 L 0 900 Z" fill="#A36F4A" />
    </Frame>
    {children}
  </AbsoluteFill>
);

/** Grandma's windowsill table, seen close up: everything is Thumbelina-sized. */
export const Windowsill: React.FC<{ night?: boolean; children?: React.ReactNode }> = ({ night, children }) => (
  <AbsoluteFill>
    <Frame>
      <rect width={1920} height={1080} fill={night ? "#7C6FB0" : "#FBD9B8"} />
      <rect x={520} y={80} width={880} height={560} rx={30} fill={night ? "#2C2F6B" : "#BFE6FA"} />
      {night ? (
        <g>
          <circle cx={1220} cy={220} r={70} fill="#FFF3C4" />
          {[[640, 170], [780, 320], [930, 150], [1100, 380], [1330, 470], [700, 500]].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r={7} fill="#FFFFFF" />
          ))}
        </g>
      ) : (
        <circle cx={1230} cy={230} r={80} fill="#FFD84A" />
      )}
      <path d="M 960 80 L 960 640 M 520 360 L 1400 360" stroke="#FFF8EE" strokeWidth={22} />
      <rect x={520} y={80} width={880} height={560} rx={30} fill="none" stroke="#FFF8EE" strokeWidth={36} />
      <path d="M 520 80 Q 420 380 470 660 L 360 660 L 360 80 Z M 1400 80 Q 1500 380 1450 660 L 1560 660 L 1560 80 Z" fill="#E0668C" />
      <rect y={840} width={1920} height={240} fill="#D29A6A" />
      <rect y={840} width={1920} height={26} fill="#B97E50" />
    </Frame>
    {children}
  </AbsoluteFill>
);

export const LilyPad: React.FC<{ x: number; y: number; w: number; stem?: number }> = ({ x, y, w, stem = 0 }) => (
  <g>
    {stem > 0 ? <path d={`M ${x} ${y} Q ${x - 40} ${y + 90} ${x} ${y + stem}`} stroke="#3F8F55" strokeWidth={20} fill="none" strokeLinecap="round" /> : null}
    <ellipse cx={x} cy={y} rx={w / 2} ry={w / 9} fill="#4FA862" />
    <path d={`M ${x} ${y} L ${x + w / 2} ${y - w / 18} L ${x + w / 2} ${y + w / 18} Z`} fill="#63BFE0" />
    <ellipse cx={x - w / 8} cy={y - w / 36} rx={w / 5} ry={w / 30} fill="#6FC480" />
  </g>
);

export const Pond: React.FC<{ evening?: boolean; children?: React.ReactNode }> = ({ evening, children }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Frame>
        <Sky color={evening ? "#F7B9A0" : "#BFE6FA"} sunColor={evening ? "#FF9F4B" : "#FFE27A"} sunX={1660} sunY={170} />
        <path d="M 0 520 Q 480 430 960 510 T 1920 490 L 1920 640 L 0 640 Z" fill={evening ? "#7FA860" : "#9ED98A"} />
        <rect y={580} width={1920} height={500} fill={evening ? "#4C8FB8" : "#63BFE0"} />
        {[[180, 660], [560, 960], [1240, 640], [1620, 930], [900, 1030]].map(([x, y], i) => (
          <path key={x} d={`M ${x + Math.sin(f / 20 + i) * 20} ${y} q 60 -14 120 0`} stroke="#E4F7FF" strokeWidth={9} fill="none" strokeLinecap="round" />
        ))}
        <Flower x={300} y={590} color="#F27BA6" />
        <Flower x={1500} y={575} color="#FFF8EE" />
      </Frame>
      {children}
    </AbsoluteFill>
  );
};

/** Mr. Mole's cosy burrow, lantern-lit; `tunnel` is the darker cold passage. */
export const Burrow: React.FC<{ tunnel?: boolean; children?: React.ReactNode }> = ({ tunnel, children }) => {
  const f = useCurrentFrame();
  const glow = 1 + Math.sin(f / 7) * 0.04;
  return (
    <AbsoluteFill>
      <Frame>
        <rect width={1920} height={1080} fill={tunnel ? "#4A3553" : "#8A5A3C"} />
        <path d="M 120 900 Q 100 120 960 100 Q 1820 120 1800 900 Z" fill={tunnel ? "#6B5078" : "#C08A5E"} />
        {[[180, 140], [420, 60], [1500, 80], [1800, 260], [60, 520], [1860, 660]].map(([x, y]) => (
          <ellipse key={x} cx={x} cy={y} rx={60} ry={38} fill={tunnel ? "#3A2942" : "#6E452C"} />
        ))}
        <path d="M 700 0 q 30 130 -20 200 M 1180 0 q -40 100 20 170" stroke="#E8CFB4" strokeWidth={12} fill="none" strokeLinecap="round" />
        <rect y={830} width={1920} height={250} fill={tunnel ? "#382740" : "#6E452C"} />
        <circle cx={tunnel ? 960 : 320} cy={330} r={150 * glow} fill="#FFD84A" opacity={0.28} />
        <path d={`M ${tunnel ? 960 : 320} 100 L ${tunnel ? 960 : 320} 290`} stroke="#3A2942" strokeWidth={8} />
        <rect x={(tunnel ? 960 : 320) - 40} y={290} width={80} height={96} rx={24} fill="#FFE27A" />
      </Frame>
      {children}
    </AbsoluteFill>
  );
};

const Cloud: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g fill="#FFFFFF">
    <ellipse cx={x} cy={y} rx={110 * s} ry={44 * s} />
    <circle cx={x - 40 * s} cy={y - 24 * s} r={46 * s} />
    <circle cx={x + 34 * s} cy={y - 34 * s} r={58 * s} />
  </g>
);

/** High over the city and the pond; `scroll` slides the world past. */
export const SkyRide: React.FC<{ scroll: number; children?: React.ReactNode }> = ({ scroll, children }) => (
  <AbsoluteFill>
    <Frame>
      <Sky color="#9FD6F7" sunX={1700} sunY={160} />
      {[0, 1, 2, 3].map((i) => (
        <Cloud key={i} x={((i * 620 - scroll * 0.6) % 2480 + 2480) % 2480 - 240} y={150 + (i % 2) * 140} s={1 + (i % 2) * 0.3} />
      ))}
      <g transform={`translate(${-scroll * 0.4} 0)`}>
        <Skyline groundY={940} />
        <g transform="translate(1920 0)">
          <Skyline groundY={940} />
        </g>
      </g>
      <rect y={930} width={1920} height={150} fill="#8CCF72" />
      <ellipse cx={1200 - scroll} cy={1000} rx={360} ry={60} fill="#63BFE0" />
    </Frame>
    {children}
  </AbsoluteFill>
);

/** The flower meadow where the tiny people live. */
export const Meadow: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill>
    <Frame>
      <Sky color="#CBE9FF" sunX={1700} sunY={140} />
      <path d="M 0 620 Q 480 480 960 600 T 1920 570 L 1920 1080 L 0 1080 Z" fill="#9ED98A" />
      <Bloom x={180} y={880} h={520} petal="#8E5BD0" r={120} />
      <Bloom x={560} y={760} h={260} petal="#F2913D" r={80} phase={2} />
      <Bloom x={1360} y={760} h={280} petal="#E0668C" r={80} phase={3} />
      <Bloom x={1760} y={900} h={540} petal="#F27BA6" r={120} phase={5} />
      <rect y={900} width={1920} height={180} fill="#7CC266" />
      {[90, 360, 720, 1060, 1500, 1840].map((x, i) => (
        <Flower key={x} x={x} y={990 + (i % 2) * 40} color={["#F27BA6", "#FFF8EE", "#8E5BD0"][i % 3]} />
      ))}
    </Frame>
    {children}
  </AbsoluteFill>
);
