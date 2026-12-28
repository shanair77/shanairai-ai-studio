/** The Elves and the Shoemaker: Mo's little sneaker shop, in 1920×1080 scene space. */

import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { place } from "../../kit";

export const FLOOR_Y = 925;
export const BENCH_Y = 700;
export const BENCH_X = 1150;

export const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    {children}
  </svg>
);

export type Time = "evening" | "night" | "morning";

const SKY: Record<Time, string> = { evening: "#F2A77E", night: "#3D4590", morning: "#9FD8F5" };

/** The shop room: wallpaper, window (sky follows `time`), shelf, wall clock and wooden floor. */
export const Shop: React.FC<{ time?: Time; clock?: boolean; children?: React.ReactNode }> = ({ time = "morning", clock = true, children }) => {
  const frame = useCurrentFrame();
  const night = time === "night";
  return (
    <AbsoluteFill>
      <Frame>
        <rect width={1920} height={1080} fill={night ? "#8E86C4" : "#BFE3D4"} />
        {Array.from({ length: 11 }).map((_, i) => (
          <rect key={i} x={i * 190} y={0} width={80} height={860} fill={night ? "#857DBB" : "#B0DBC9"} />
        ))}
        <rect x={120} y={130} width={440} height={400} rx={36} fill={SKY[time]} />
        {night ? (
          <g>
            <circle cx={430} cy={240} r={56} fill="#FFE9A8" />
            <circle cx={454} cy={222} r={48} fill={SKY.night} />
            {[[200, 210], [300, 300], [230, 420], [480, 390], [350, 190]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={7} fill="#fff" opacity={0.6 + Math.sin(frame / 8 + i * 2) * 0.4} />
            ))}
          </g>
        ) : (
          <g>
            <circle cx={440} cy={time === "evening" ? 430 : 240} r={58} fill={time === "evening" ? "#FFD84A" : "#FFE27A"} />
            <ellipse cx={250 + Math.sin(frame / 60) * 30} cy={250} rx={80} ry={30} fill="#fff" />
          </g>
        )}
        <rect x={120} y={450} width={440} height={80} fill={night ? "#4E5AA6" : "#7FC98F"} />
        <rect x={120} y={130} width={440} height={400} rx={36} fill="none" stroke="#fff" strokeWidth={22} />
        <path d="M 340 130 L 340 530 M 120 330 L 560 330" stroke="#fff" strokeWidth={12} />
        <rect x={1180} y={330} width={620} height={30} rx={14} fill="#9C6A42" />
        {clock ? (
          <g>
            <circle cx={820} cy={210} r={90} fill="#E8557A" />
            <circle cx={820} cy={210} r={72} fill="#fff" />
            <path d="M 820 210 L 820 155" stroke="#3E3560" strokeWidth={10} strokeLinecap="round" />
            <path d={`M 820 210 L ${820 + Math.sin(Math.floor(frame / 15) * 0.52) * 56} ${210 - Math.cos(Math.floor(frame / 15) * 0.52) * 56}`} stroke="#E8557A" strokeWidth={7} strokeLinecap="round" />
            <circle cx={820} cy={210} r={10} fill="#3E3560" />
          </g>
        ) : null}
        <rect x={0} y={840} width={1920} height={240} fill={night ? "#8C6A72" : "#D49B6A"} />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={0} y={880 + i * 68} width={1920} height={6} fill={night ? "#7A5A64" : "#BE8456"} />
        ))}
      </Frame>
      {children}
    </AbsoluteFill>
  );
};

/** The workbench. Things on it stand at y = BENCH_Y. */
export const Bench: React.FC<{ x?: number; w?: number }> = ({ x = BENCH_X, w = 900 }) => (
  <Frame>
    <rect x={x - w / 2 + 50} y={BENCH_Y + 30} width={46} height={200} rx={12} fill="#7E5236" />
    <rect x={x + w / 2 - 96} y={BENCH_Y + 30} width={46} height={200} rx={12} fill="#7E5236" />
    <rect x={x - w / 2} y={BENCH_Y} width={w} height={60} rx={22} fill="#C9824E" />
    <rect x={x - w / 2} y={BENCH_Y + 38} width={w} height={22} rx={11} fill="#9C6A42" />
  </Frame>
);

/** A roll of cloth on the bench. */
export const Cloth: React.FC<{ x: number; y?: number; size?: number; color?: string }> = ({ x, y = BENCH_Y, size = 220, color = "#E8557A" }) => (
  <div style={place({ x, y, size })}>
    <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
      <rect x={50} y={260} width={290} height={140} rx={60} fill={color} />
      <ellipse cx={110} cy={330} rx={56} ry={70} fill="#fff" opacity={0.35} />
      <path d="M 110 300 Q 140 330 110 356 Q 90 340 110 326" stroke="#3E3560" strokeWidth={10} fill="none" strokeLinecap="round" />
    </svg>
  </div>
);

/** Flat cut-out pieces of a shoe. */
export const Pieces: React.FC<{ x: number; y?: number }> = ({ x, y = BENCH_Y }) => (
  <Frame>
    <path d={`M ${x - 170} ${y} Q ${x - 150} ${y - 110} ${x - 40} ${y - 40} L ${x - 30} ${y} Z`} fill="#E8557A" stroke="#3E3560" strokeWidth={6} />
    <path d={`M ${x - 5} ${y} Q ${x + 20} ${y - 90} ${x + 70} ${y - 80} Q ${x + 90} ${y - 30} ${x + 60} ${y} Z`} fill="#FFC93F" stroke="#3E3560" strokeWidth={6} />
    <rect x={x + 100} y={y - 34} width={130} height={34} rx={17} fill="#fff" stroke="#3E3560" strokeWidth={6} />
  </Frame>
);

export const Scissors: React.FC<{ x: number; y: number; open: number }> = ({ x, y, open }) => (
  <Frame>
    {[-1, 1].map((s) => (
      <g key={s} style={{ rotate: `${s * open * 22}deg`, transformOrigin: `${x}px ${y}px` }}>
        <path d={`M ${x} ${y} L ${x + 110} ${y + s * 6}`} stroke="#8A8398" strokeWidth={18} strokeLinecap="round" />
        <path d={`M ${x} ${y} L ${x - 46} ${y - s * 26}`} stroke="#3F8FD0" strokeWidth={16} strokeLinecap="round" />
        <circle cx={x - 68} cy={y - s * 38} r={28} fill="none" stroke="#3F8FD0" strokeWidth={15} />
      </g>
    ))}
  </Frame>
);

/** A stack of shoe boxes to hide behind, bottom-centred on (x, y). */
export const Boxes: React.FC<{ x: number; y?: number; size?: number }> = ({ x, y = FLOOR_Y + 40, size = 420 }) => (
  <div style={place({ x, y, size })}>
    <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
      {([[40, 300, 320, "#F2A23C"], [70, 205, 270, "#3F8FD0"], [50, 110, 290, "#E8659A"]] as const).map(([bx, by, w, c]) => (
        <g key={by}>
          <rect x={bx} y={by} width={w} height={96} rx={12} fill={c} />
          <rect x={bx - 10} y={by} width={w + 20} height={28} rx={10} fill="#FFF8EE" />
          <rect x={bx + w / 2 - 40} y={by + 46} width={80} height={32} rx={8} fill="#FFF8EE" />
        </g>
      ))}
    </svg>
  </div>
);

/** A little 3D printer; `t` (0 → 1) grows the sole it is printing. */
export const Printer: React.FC<{ x: number; y?: number; size?: number; t?: number }> = ({ x, y = BENCH_Y, size = 260, t = 0 }) => {
  const frame = useCurrentFrame();
  const head = 200 + Math.sin(frame / 5) * 80;
  return (
    <div style={place({ x, y, size })}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <rect x={50} y={60} width={34} height={300} rx={14} fill="#6E74C9" />
        <rect x={316} y={60} width={34} height={300} rx={14} fill="#6E74C9" />
        <rect x={40} y={46} width={320} height={40} rx={18} fill="#6E74C9" />
        <rect x={head - 34} y={86} width={68} height={60} rx={16} fill="#E8557A" />
        <path d={`M ${head - 14} 146 L ${head + 14} 146 L ${head} 172 Z`} fill="#3E3560" />
        <rect x={200 - 110 * t} y={320 - 40 * t} width={220 * t} height={40 * t} rx={20 * t} fill="#8FF0C8" />
        <rect x={30} y={322} width={340} height={78} rx={26} fill="#3E3560" />
        <circle cx={90} cy={361} r={18} fill={Math.floor(frame / 10) % 2 ? "#8FF0C8" : "#FFD84A"} />
      </svg>
    </div>
  );
};

/** The shop sign on the wall. */
export const Sign: React.FC<{ x: number; y: number; text: string }> = ({ x, y, text }) => (
  <div style={{ position: "absolute", left: x - 220, top: y - 60, width: 440, padding: "14px 0", textAlign: "center", background: "#FFF8EE", border: "12px solid #9C6A42", borderRadius: 40, fontSize: 58, fontWeight: 700, color: "#D2446F" }}>{text}</div>
);

export const Coin: React.FC<{ x: number; y: number; size?: number }> = ({ x, y, size = 80 }) => (
  <div style={place({ x, y: y + size / 2, size })}>
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <circle cx={50} cy={50} r={44} fill="#FFC93F" stroke="#D89C1E" strokeWidth={8} />
      <path d="M 50 28 L 56 44 L 72 46 L 60 57 L 64 73 L 50 64 L 36 73 L 40 57 L 28 46 L 44 44 Z" fill="#FFF3B8" />
    </svg>
  </div>
);

export const Soup: React.FC<{ x: number; y?: number; size?: number }> = ({ x, y = BENCH_Y, size = 200 }) => {
  const frame = useCurrentFrame();
  return (
    <div style={place({ x, y, size })}>
      <svg viewBox="0 0 100 100" width="100%" height="100%" style={{ overflow: "visible" }}>
        {[34, 50, 66].map((sx, i) => (
          <path key={sx} d={`M ${sx} 56 q ${Math.sin(frame / 8 + i) * 8} -12 0 -24 q ${-Math.sin(frame / 8 + i) * 8} -10 0 -18`} stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />
        ))}
        <path d="M 10 64 L 90 64 Q 86 100 50 100 Q 14 100 10 64 Z" fill="#E8659A" />
        <ellipse cx={50} cy={64} rx={40} ry={8} fill="#F2A23C" />
      </svg>
    </div>
  );
};
