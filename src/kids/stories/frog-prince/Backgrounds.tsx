/** The Frog Prince: the castle garden, the pond and the supper room, in 1920×1080 scene space. */

import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Flower, Sky, place } from "../../kit";

export const GROUND_Y = 890;
export const POND_X = 1300;
export const WATER_Y = 862;

const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    {children}
  </svg>
);

const Castle: React.FC = () => (
  <g>
    <rect x={200} y={430} width={420} height={300} fill="#F4C9D9" />
    {[200, 270, 340, 410, 480, 550].map((x) => (
      <rect key={x} x={x} y={400} width={45} height={40} fill="#F4C9D9" />
    ))}
    {[130, 600].map((x) => (
      <g key={x}>
        <rect x={x} y={340} width={120} height={390} fill="#EAB0C8" />
        <path d={`M ${x - 24} 350 L ${x + 60} 190 L ${x + 144} 350 Z`} fill="#8F6BC8" />
        <path d={`M ${x + 60} 190 L ${x + 60} 140 L ${x + 110} 156 L ${x + 60} 172 Z`} fill="#E8659A" />
        <rect x={x + 38} y={400} width={44} height={70} rx={22} fill="#FFE9A8" />
      </g>
    ))}
    <path d="M 360 730 L 360 600 Q 410 530 460 600 L 460 730 Z" fill="#8E5E3E" />
  </g>
);

/** Garden with the castle behind and (optionally) the pond on the right. */
export const Garden: React.FC<{ pond?: boolean; evening?: boolean; children?: React.ReactNode }> = ({ pond = true, evening, children }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Frame>
        <Sky color={evening ? "#F9C6B0" : "#BFE6FA"} sunColor={evening ? "#FF9F6B" : "#FFE27A"} sunY={evening ? 360 : 180} />
        <ellipse cx={1500} cy={830} rx={800} ry={200} fill="#B8E3A8" />
        <Castle />
        <rect x={0} y={720} width={1920} height={360} fill="#9ED98A" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
          <circle key={i} cx={i * 180} cy={728} r={46} fill="#6FBF6A" />
        ))}
        {pond ? (
          <g>
            <ellipse cx={POND_X} cy={878} rx={470} ry={112} fill="#7E9B62" />
            <ellipse cx={POND_X} cy={872} rx={440} ry={94} fill="#57B7DF" />
            {[0, 1, 2].map((i) => (
              <ellipse key={i} cx={POND_X - 180 + i * 180 + Math.sin(frame / 20 + i * 2) * 14} cy={842 + i * 26} rx={60} ry={6} fill="#BFEBFF" />
            ))}
            <g>
              <ellipse cx={1620} cy={896} rx={70} ry={22} fill="#4E9A3A" />
              <circle cx={1632} cy={886} r={16} fill="#F27BA6" />
              <circle cx={1632} cy={886} r={6} fill="#FFD84A" />
            </g>
            {[900, 930, 1720].map((x, i) => (
              <g key={x} style={{ rotate: `${Math.sin(frame / 18 + i) * 4}deg`, transformOrigin: `${x}px 880px` }}>
                <rect x={x - 4} y={760} width={8} height={130} rx={4} fill="#4E9A3A" />
                <rect x={x - 11} y={744} width={22} height={54} rx={11} fill="#9C6A42" />
              </g>
            ))}
          </g>
        ) : null}
        {([[90, 960], [320, 1010], [620, 975], [1830, 1010]] as const).map(([x, y], i) => (
          <Flower key={i} x={x} y={y} color={["#F27BA6", "#B07AD8", "#FFD84A"][i % 3]} />
        ))}
      </Frame>
      {children}
    </AbsoluteFill>
  );
};

/** Water in front of whatever is in the pond at x, so it looks half under. */
export const WaterFront: React.FC<{ x: number; y?: number; w?: number }> = ({ x, y = WATER_Y, w = 190 }) => (
  <Frame>
    <ellipse cx={x} cy={y + 34} rx={w} ry={40} fill="#57B7DF" />
    <path d={`M ${x - w} ${y + 30} Q ${x} ${y - 6} ${x + w} ${y + 30}`} stroke="#BFEBFF" strokeWidth={9} fill="none" strokeLinecap="round" />
  </Frame>
);

/** Hides whatever dips below the water line, so a diving frog never shows under the pond. */
export const Submerged: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ clipPath: `inset(0 0 ${1080 - WATER_Y - 44}px 0)` }}>{children}</AbsoluteFill>
);

/** Droplets flying up; `t` runs 0 → 1. */
export const Splash: React.FC<{ x: number; y?: number; t: number }> = ({ x, y = WATER_Y, t }) =>
  t <= 0 || t >= 1 ? null : (
    <Frame>
      {Array.from({ length: 14 }).map((_, i) => {
        const a = Math.PI * (1.1 + (i / 13) * 0.8);
        const d = 260 * t;
        return <circle key={i} cx={x + Math.cos(a) * d * 1.3} cy={y + Math.sin(a) * d + 220 * t * t} r={22 * (1 - t * 0.6)} fill="#BFEBFF" />;
      })}
      <ellipse cx={x} cy={y + 14} rx={60 + 220 * t} ry={14 + 40 * t} stroke="#fff" strokeWidth={8 * (1 - t)} fill="none" />
    </Frame>
  );

export const DOOR_X = 1640;

/** The castle supper room, with a door on the right that opens (0 → 1). */
export const Hall: React.FC<{ open?: number; knock?: number; children?: React.ReactNode }> = ({ open = 0, knock = 0, children }) => {
  const frame = useCurrentFrame();
  const shake = knock ? Math.sin(frame * 2) * 6 * knock : 0;
  return (
    <AbsoluteFill>
      <Frame>
        <rect width={1920} height={1080} fill="#F7D9A8" />
        {Array.from({ length: 11 }).map((_, i) => (
          <rect key={i} x={i * 190} y={0} width={80} height={820} fill="#F2CC90" />
        ))}
        <rect x={0} y={820} width={1920} height={260} fill="#B9815A" />
        {[320, 940].map((x) => (
          <g key={x}>
            <path d={`M ${x - 130} 500 L ${x - 130} 250 Q ${x} 90 ${x + 130} 250 L ${x + 130} 500 Z`} fill="#6E74C9" stroke="#fff" strokeWidth={16} />
            <circle cx={x + 40} cy={250} r={34} fill="#FFE9A8" />
            <circle cx={x - 60} cy={330} r={7} fill="#fff" opacity={0.5 + Math.sin(frame / 8) * 0.5} />
            <path d={`M ${x} 130 L ${x} 500`} stroke="#fff" strokeWidth={10} />
          </g>
        ))}
        <rect x={DOOR_X - 150} y={310} width={300} height={520} rx={130} fill="#3E3560" />
        <g style={{ translate: `${shake}px 0px` }}>
          <rect x={DOOR_X - 136} y={324} width={272 * (1 - open * 0.86)} height={506} rx={118 * (1 - open * 0.8)} fill="#9C5A3C" />
          {open < 0.4 ? <circle cx={DOOR_X + 78} cy={610} r={18} fill="#FFC93F" /> : null}
        </g>
      </Frame>
      {children}
    </AbsoluteFill>
  );
};

export const Table: React.FC<{ y?: number }> = ({ y = 790 }) => (
  <Frame>
    <rect x={150} y={y + 40} width={46} height={1080 - y - 40} fill="#8E5E3E" />
    <rect x={1240} y={y + 40} width={46} height={1080 - y - 40} fill="#8E5E3E" />
    <rect x={90} y={y} width={1260} height={64} rx={30} fill="#FFF8EE" />
    <rect x={90} y={y + 44} width={1260} height={20} rx={10} fill="#E8659A" />
  </Frame>
);

export const Noodles: React.FC<{ x: number; y: number; size?: number }> = ({ x, y, size = 170 }) => (
  <div style={place({ x, y, size })}>
    <svg viewBox="0 0 100 100" width="100%" height="100%" style={{ overflow: "visible" }}>
      <path d="M 18 66 Q 30 40 42 62 Q 52 36 62 62 Q 74 42 84 66" stroke="#FFD84A" strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d="M 10 66 L 90 66 Q 86 100 50 100 Q 14 100 10 66 Z" fill="#4F8FD0" />
    </svg>
  </div>
);

export const Cushion: React.FC<{ x: number; y: number; size?: number }> = ({ x, y, size = 260 }) => (
  <div style={place({ x, y: y + size * 0.6, size })}>
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <rect x={6} y={20} width={88} height={24} rx={12} fill="#B07AD8" />
      <circle cx={8} cy={32} r={6} fill="#FFC93F" />
      <circle cx={92} cy={32} r={6} fill="#FFC93F" />
    </svg>
  </div>
);
