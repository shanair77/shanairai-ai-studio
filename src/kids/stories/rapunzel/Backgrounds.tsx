/** Rapunzel: the forest tower, the tower room and the town square, in 1920×1080 scene space. */

import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Flower, Sky } from "../../kit";
import { GOLD, GOLD_DARK, Pony, type PersonProps } from "./Characters";

export const GROUND_Y = 890;
export const TOWER_X = 620;
export const SILL_Y = 470;

const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    {children}
  </svg>
);

const Pine: React.FC<{ x: number; y: number; s: number; color?: string }> = ({ x, y, s, color = "#4E9A6A" }) => (
  <g>
    <rect x={x - 14 * s} y={y - 40 * s} width={28 * s} height={60 * s} fill="#8E5E3E" />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M ${x - (110 - i * 22) * s} ${y - (30 + i * 80) * s} L ${x} ${y - (180 + i * 80) * s} L ${x + (110 - i * 22) * s} ${y - (30 + i * 80) * s} Z`} fill={color} />
    ))}
  </g>
);

/** The forest clearing; the tower stands at TOWER_X with its window above SILL_Y. */
export const Forest: React.FC<{ evening?: boolean; tower?: boolean; children?: React.ReactNode }> = ({ evening, tower = true, children }) => (
  <AbsoluteFill>
    <Frame>
      <Sky color={evening ? "#F9C6B0" : "#BFE6FA"} sunColor={evening ? "#FF9F6B" : "#FFE27A"} sunX={1650} sunY={evening ? 340 : 160} />
      {[60, 270, 1060, 1300, 1560, 1820].map((x, i) => (
        <Pine key={x} x={x} y={790} s={1.1 + (i % 3) * 0.25} color={i % 2 ? "#6FBF8A" : "#57A878"} />
      ))}
      <rect x={0} y={760} width={1920} height={320} fill="#9ED98A" />
      {tower ? (
        <g>
          <rect x={TOWER_X - 180} y={190} width={360} height={700} fill="#D9C7E8" />
          {Array.from({ length: 16 }).map((_, i) => (
            <rect key={i} x={TOWER_X - 160 + ((i * 97) % 270)} y={520 + ((i * 61) % 330)} width={56} height={28} rx={10} fill="#C4AFD8" />
          ))}
          <path d={`M ${TOWER_X - 230} 200 L ${TOWER_X} -30 L ${TOWER_X + 230} 200 Z`} fill="#D9702A" />
          <path d={`M ${TOWER_X - 142} 490 L ${TOWER_X - 142} 330 Q ${TOWER_X - 142} 190 ${TOWER_X} 190 Q ${TOWER_X + 142} 190 ${TOWER_X + 142} 330 L ${TOWER_X + 142} 490 Z`} fill="#FFF8EE" />
          <path d={`M ${TOWER_X - 124} 480 L ${TOWER_X - 124} 332 Q ${TOWER_X - 124} 208 ${TOWER_X} 208 Q ${TOWER_X + 124} 208 ${TOWER_X + 124} 332 L ${TOWER_X + 124} 480 Z`} fill="#6E5A8E" />
        </g>
      ) : null}
      {([[90, 960], [330, 1010], [980, 990], [1500, 1015], [1840, 960]] as const).map(([x, y], i) => (
        <Flower key={i} x={x} y={y} color={["#F27BA6", "#B07AD8", "#FFD84A"][i % 3]} />
      ))}
    </Frame>
    {children}
  </AbsoluteFill>
);

/** Rapunzel looking out of the window (only the part inside the arch shows), plus the sill. */
export const AtWindow: React.FC<Omit<PersonProps, "x" | "y" | "size">> = (p) => (
  <AbsoluteFill>
    <div style={{ position: "absolute", left: TOWER_X - 124, top: 208, width: 248, height: 272, overflow: "hidden", borderRadius: "124px 124px 0 0" }}>
      <Pony {...p} x={124} y={336} size={340} tail={false} />
    </div>
    <Frame>
      <rect x={TOWER_X - 166} y={SILL_Y} width={332} height={30} rx={14} fill="#FFF8EE" />
    </Frame>
  </AbsoluteFill>
);

/** A golden braid hanging from (x0, y0) towards (x1, y1); `t` (0 → 1) is how far it has dropped. */
export const Braid: React.FC<{ x0?: number; y0?: number; x1?: number; y1?: number; t: number; sway?: number }> = ({ x0 = TOWER_X + 70, y0 = SILL_Y - 40, x1 = TOWER_X + 170, y1 = 900, t, sway = 1 }) => {
  const frame = useCurrentFrame();
  if (t <= 0) return null;
  const cx = x0 + 110 + Math.sin(frame / 22) * 14 * sway;
  const cy = SILL_Y + 40;
  const at = (u: number) => ({ x: (1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * cx + u * u * x1, y: (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * cy + u * u * y1 });
  const n = 24;
  const shown = Math.max(1, Math.round(n * Math.min(1, t)));
  const end = at(shown / n);
  return (
    <AbsoluteFill style={{ filter: "var(--char-outline, none)" }}>
      <Frame>
        {Array.from({ length: shown }).map((_, i) => {
          const p = at((i + 0.5) / n);
          return <ellipse key={i} cx={p.x + (i % 2 ? 7 : -7)} cy={p.y} rx={24} ry={19} fill={i % 2 ? GOLD_DARK : GOLD} />;
        })}
        <circle cx={end.x} cy={end.y + 12} r={17} fill="#E8659A" />
        <path d={`M ${end.x - 14} ${end.y + 26} L ${end.x} ${end.y + 60} L ${end.x + 14} ${end.y + 26} Z`} fill={GOLD} />
      </Frame>
    </AbsoluteFill>
  );
};

/** The room at the top of the tower: bookshelves, a rug and a big window. */
export const Room: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Frame>
        <rect width={1920} height={1080} fill="#E6D4F2" />
        <rect y={860} width={1920} height={220} fill="#C99A72" />
        <ellipse cx={860} cy={950} rx={620} ry={90} fill="#F4A9C0" />
        <path d="M 1340 690 L 1340 330 Q 1340 130 1560 130 Q 1780 130 1780 330 L 1780 690 Z" fill="#BFE6FA" stroke="#FFF8EE" strokeWidth={26} />
        <circle cx={1660} cy={270} r={55} fill="#FFE27A" />
        <ellipse cx={1470 + Math.sin(frame / 30) * 20} cy={400} rx={90} ry={36} fill="#fff" />
        <path d="M 1340 640 Q 1450 560 1560 640 Q 1680 560 1780 650 L 1780 690 L 1340 690 Z" fill="#57A878" />
        <rect x={1300} y={690} width={520} height={36} rx={14} fill="#FFF8EE" />
        {[330, 560].map((y) => (
          <g key={y}>
            {Array.from({ length: 9 }).map((_, i) => (
              <rect key={i} x={80 + i * 44} y={y - 120 - (i % 3) * 16} width={36} height={120 + (i % 3) * 16} rx={6} fill={["#E8659A", "#4F8FD0", "#FFC93F", "#4E9A3A", "#9A67B5"][(i + y) % 5]} />
            ))}
            <rect x={60} y={y} width={440} height={26} rx={10} fill="#8E5E3E" />
          </g>
        ))}
      </Frame>
      {children}
    </AbsoluteFill>
  );
};

/** The sunny town square with a fountain and a market stall. */
export const Town: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Frame>
        <Sky color="#BFE6FA" sunX={1700} sunY={150} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i}>
            <rect x={i * 330 - 40} y={420 + (i % 2) * 60} width={280} height={400} fill={["#F4C9D9", "#FFE2A8", "#C9E4F4"][i % 3]} />
            <path d={`M ${i * 330 - 60} ${430 + (i % 2) * 60} L ${i * 330 + 100} ${310 + (i % 2) * 60} L ${i * 330 + 260} ${430 + (i % 2) * 60} Z`} fill="#D9702A" />
            <rect x={i * 330 + 20} y={500 + (i % 2) * 60} width={60} height={70} rx={10} fill="#6E74C9" />
            <rect x={i * 330 + 130} y={500 + (i % 2) * 60} width={60} height={70} rx={10} fill="#6E74C9" />
          </g>
        ))}
        <rect y={790} width={1920} height={290} fill="#E9D3B0" />
        <ellipse cx={960} cy={830} rx={300} ry={62} fill="#A99BC0" />
        <ellipse cx={960} cy={815} rx={265} ry={46} fill="#57B7DF" />
        <rect x={935} y={640} width={50} height={170} rx={20} fill="#C4AFD8" />
        <ellipse cx={960} cy={645} rx={90} ry={22} fill="#A99BC0" />
        {Array.from({ length: 14 }).map((_, i) => {
          const u = ((frame + i * 7) % 40) / 40;
          const side = i % 2 ? 1 : -1;
          return <circle key={i} cx={960 + side * u * (100 + (i % 3) * 40)} cy={630 - Math.sin(u * Math.PI) * 130 + u * 170} r={13} fill="#BFEBFF" />;
        })}
      </Frame>
      {children}
    </AbsoluteFill>
  );
};
