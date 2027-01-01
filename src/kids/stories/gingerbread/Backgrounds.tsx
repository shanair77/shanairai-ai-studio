/** The Gingerbread Man: bakery, food-truck street, river and the delivery drone, all flat shapes. */

import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, Sky, useT, type Localized } from "../../kit";

export const GROUND_Y = 900;

export const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    {children}
  </svg>
);

const wrap = (v: number, w: number) => ((v % w) + w) % w;

/** Inside the bakery: tiled wall, window, shelves, a big oven and wooden floor. */
export const Kitchen: React.FC<{ oven?: number; glow?: number; children?: React.ReactNode }> = ({ oven = 0, glow = 0, children }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Frame>
        <rect width={1920} height={1080} fill="#FFD98A" />
        {Array.from({ length: 13 }).map((_, i) => (
          <rect key={i} x={i * 160} y={0} width={80} height={870} fill="#FFCF6E" />
        ))}
        <rect x={90} y={150} width={420} height={330} rx={30} fill="#fff" />
        <rect x={112} y={172} width={376} height={286} rx={18} fill="#9AD4F2" />
        <circle cx={400} cy={250} r={48} fill="#FFE066" />
        <ellipse cx={230} cy={470} rx={200} ry={80} fill="#8FCB6B" />
        <path d="M 300 172 L 300 458 M 112 315 L 488 315" stroke="#fff" strokeWidth={16} />
        <rect x={650} y={330} width={430} height={26} rx={13} fill="#9C6A42" />
        {[700, 810, 920, 1020].map((x, i) => (
          <g key={x}>
            <rect x={x - 38} y={238} width={76} height={92} rx={18} fill={["#BFE6FA", "#F8C8DC", "#C8F0E4", "#D9CCF2"][i]} />
            <rect x={x - 30} y={222} width={60} height={20} rx={8} fill="#C96F2E" />
          </g>
        ))}
        <rect x={1370} y={340} width={470} height={540} rx={40} fill="#4DB9B0" />
        <rect x={1420} y={380} width={370} height={60} rx={20} fill="#2F805F" />
        {[1470, 1560, 1650, 1740].map((x) => (
          <circle key={x} cx={x} cy={410} r={17} fill="#FFF1B8" />
        ))}
        <rect x={1430} y={490} width={350} height={290} rx={30} fill="#3E3560" />
        <rect x={1450} y={510} width={310} height={250} rx={20} fill="#F6A13F" opacity={0.35 + glow * 0.65} />
        <g style={{ translate: `0px ${oven * 250}px` }} opacity={1 - oven}>
          <rect x={1430} y={490} width={350} height={290} rx={30} fill="#33948C" />
          <rect x={1480} y={550} width={250} height={170} rx={20} fill="#F6C343" opacity={0.4 + glow * (0.4 + Math.sin(f / 4) * 0.2)} />
          <rect x={1500} y={516} width={210} height={20} rx={10} fill="#FFF8EE" />
        </g>
        {oven > 0.5 ? <rect x={1410} y={790} width={390} height={40} rx={18} fill="#33948C" /> : null}
        <rect x={0} y={870} width={1920} height={210} fill="#C99872" />
        {[940, 1010].map((y) => (
          <rect key={y} x={0} y={y} width={1920} height={6} fill="#A9774F" />
        ))}
      </Frame>
      {children}
    </AbsoluteFill>
  );
};

/** Smart speaker with pulsing rings when it talks. */
export const Speaker: React.FC<{ x: number; y: number; on: boolean }> = ({ x, y, on }) => {
  const f = useCurrentFrame();
  return (
    <Frame>
      {on ? [0, 1, 2].map((i) => <circle key={i} cx={x} cy={y} r={70 + ((f * 3 + i * 30) % 90)} fill="none" stroke="#2E6FB0" strokeWidth={9} opacity={1 - ((f * 3 + i * 30) % 90) / 90} />) : null}
      <rect x={x - 84} y={y + 58} width={168} height={20} rx={10} fill="#9C6A42" />
      <rect x={x - 52} y={y - 62} width={104} height={124} rx={48} fill="#3E3560" />
      <ellipse cx={x} cy={y - 34} rx={32} ry={10} fill={on ? "#7EF0E0" : "#7A6BC0"} />
    </Frame>
  );
};

const House: React.FC<{ x: number }> = ({ x }) => (
  <g style={{ translate: `${x}px 0px` }}>
    <rect x={-270} y={350} width={540} height={520} rx={20} fill="#FFD86A" />
    <path d="M -320 370 L 0 150 L 320 370 Z" fill="#D2446F" stroke="#D2446F" strokeWidth={24} strokeLinejoin="round" />
    <rect x={-220} y={400} width={440} height={70} rx={24} fill="#FFF8EE" />
    {Array.from({ length: 7 }).map((_, i) => (
      <path key={i} d={`M ${-245 + i * 70} 500 h 70 v 20 q -35 34 -70 0 Z`} fill={i % 2 ? "#FFF8EE" : "#4DB9B0"} />
    ))}
    <rect x={-220} y={570} width={180} height={150} rx={20} fill="#BFE6FA" stroke="#fff" strokeWidth={10} />
    <ellipse cx={-130} cy={690} rx={56} ry={22} fill="#C8813F" />
    <rect x={50} y={560} width={170} height={310} rx={30} fill="#9C6A42" />
    <circle cx={190} cy={724} r={12} fill="#FFD84A" />
  </g>
);

/** Outside Mabel's little yellow bakery. */
export const BakeryOutside: React.FC<{ houseX?: number; children?: React.ReactNode }> = ({ houseX = 420, children }) => (
  <AbsoluteFill>
    <Frame>
      <Sky />
      <ellipse cx={1500} cy={930} rx={800} ry={280} fill="#9DD6AA" />
      <ellipse cx={200} cy={940} rx={700} ry={220} fill="#BDE6C4" />
      <House x={houseX} />
      <rect x={0} y={860} width={1920} height={220} fill="#8FCB6B" />
      <path d={`M ${houseX + 40} 868 L ${houseX + 230} 868 L ${houseX + 900} 1080 L ${houseX + 200} 1080 Z`} fill="#E9C7A2" />
    </Frame>
    {children}
  </AbsoluteFill>
);

const Truck: React.FC<{ x: number; color: string; kind: "noodle" | "taco"; label: Localized }> = ({ x, color, kind, label }) => {
  const t = useT();
  return (
    <g style={{ translate: `${x}px 0px` }}>
      <rect x={0} y={430} width={440} height={350} rx={34} fill={color} />
      <path d="M 440 540 L 530 540 Q 580 550 590 640 L 590 780 L 440 780 Z" fill={color} />
      <rect x={462} y={562} width={90} height={80} rx={16} fill="#BFE6FA" />
      <rect x={60} y={540} width={300} height={130} rx={18} fill="#FFF8EE" />
      {Array.from({ length: 6 }).map((_, i) => (
        <path key={i} d={`M ${45 + i * 55} 525 h 55 v 14 q -27 28 -55 0 Z`} fill={i % 2 ? "#FFF8EE" : "#D2446F"} />
      ))}
      <rect x={40} y={450} width={340} height={62} rx={20} fill="#3E3560" />
      <text x={210} y={494} textAnchor="middle" fontSize={44} fontWeight={700} fill="#FFF1B8">
        {t(label)}
      </text>
      {kind === "noodle" ? (
        <g>
          <path d="M 150 600 h 120 q -10 60 -60 60 q -50 0 -60 -60 Z" fill="#E5533D" />
          <path d="M 170 596 q 10 -36 0 -20 M 210 596 q 16 -30 0 -40 M 250 596 q 10 -30 -4 -34" stroke="#F6C343" strokeWidth={10} fill="none" />
        </g>
      ) : (
        <g>
          <path d="M 140 650 a 70 66 0 0 1 140 0 Z" fill="#F6C343" />
          <path d="M 156 622 q 20 -30 40 -8 q 24 -30 46 -2 q 20 -14 24 16" stroke="#3FA27A" strokeWidth={16} fill="none" strokeLinecap="round" />
        </g>
      )}
      {[100, 500].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy={784} r={56} fill="#3E3560" />
          <circle cx={cx} cy={784} r={22} fill="#BFC9DC" />
        </g>
      ))}
    </g>
  );
};

/** Food Truck Street; `scroll` is how far (px) the street has gone by. */
export const Street: React.FC<{ scroll?: number; children?: React.ReactNode }> = ({ scroll = 0, children }) => {
  const span = 2800;
  const at = (x0: number) => wrap(x0 - scroll + 700, span) - 700;
  return (
    <AbsoluteFill>
      <Frame>
        <Sky color="#BFE6FA" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const x = wrap(i * 360 - scroll * 0.35 + 360, 2520) - 360;
          return <rect key={i} x={x} y={330 + (i % 3) * 70} width={250} height={520} rx={16} fill={["#D9CCF2", "#FFD8C2", "#C8F0E4", "#F8C8DC"][i % 4]} />;
        })}
        <Truck x={at(200)} color="#4DB9B0" kind="noodle" label={{ en: "NOODLES", es: "FIDEOS" }} />
        <Truck x={at(1150)} color="#F29B45" kind="taco" label={{ en: "TACOS", es: "TACOS" }} />
        <Truck x={at(2100)} color="#B07AD8" kind="noodle" label={{ en: "NOODLES", es: "FIDEOS" }} />
        <rect x={0} y={838} width={1920} height={242} fill="#A9A4B8" />
        <rect x={0} y={838} width={1920} height={24} fill="#FFF8EE" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={wrap(i * 400 - scroll, 2400) - 300} y={975} width={180} height={18} rx={9} fill="#FFF8EE" />
        ))}
      </Frame>
      {children}
    </AbsoluteFill>
  );
};

export const WATER_Y = 830;

/** The wide blue river: far bank, water; `bank` draws the near grassy bank on the left. */
export const River: React.FC<{ bank?: boolean; scroll?: number; children?: React.ReactNode }> = ({ bank, scroll = 0, children }) => (
  <AbsoluteFill>
    <Frame>
      <Sky color="#BFE6FA" />
      <ellipse cx={wrap(500 - scroll * 0.3, 2600) - 300} cy={660} rx={600} ry={200} fill="#9DD6AA" />
      <ellipse cx={wrap(1800 - scroll * 0.3, 2600) - 300} cy={680} rx={640} ry={180} fill="#8FCB6B" />
      {[0, 1, 2, 3, 4].map((i) => {
        const x = wrap(i * 520 - scroll * 0.3 + 200, 2600) - 300;
        return (
          <g key={i}>
            <rect x={x - 14} y={470} width={28} height={150} fill="#9C6A42" />
            <circle cx={x} cy={440} r={80} fill="#3FA27A" />
          </g>
        );
      })}
      <rect x={0} y={640} width={1920} height={440} fill="#5BB8E8" />
      <rect x={0} y={640} width={1920} height={20} fill="#E9C7A2" />
    </Frame>
    <Waves y={[700, 760]} scroll={scroll} />
    {bank ? (
      <Frame>
        <path d="M 0 720 Q 520 700 900 820 Q 1060 900 1040 1080 L 0 1080 Z" fill="#8FCB6B" />
        <path d="M 900 820 Q 1060 900 1040 1080" stroke="#E9C7A2" strokeWidth={34} fill="none" />
      </Frame>
    ) : null}
    {children}
  </AbsoluteFill>
);

export const Waves: React.FC<{ y: number[]; scroll?: number }> = ({ y, scroll = 0 }) => {
  const f = useCurrentFrame();
  return (
    <Frame>
      {y.map((wy, r) =>
        Array.from({ length: 9 }).map((_, i) => {
          const x = wrap(i * 250 + r * 120 - scroll * 0.8 + Math.sin(f / 12 + i) * 16, 2250) - 150;
          return <path key={`${r}-${i}`} d={`M ${x} ${wy} q 35 -20 70 0 q 35 20 70 0`} stroke="#CDEBF7" strokeWidth={10} fill="none" strokeLinecap="round" />;
        }),
      )}
    </Frame>
  );
};

/** Water in front of a swimmer, hiding everything below the waterline. */
export const FrontWater: React.FC<{ scroll?: number }> = ({ scroll = 0 }) => (
  <>
    <Frame>
      <rect x={0} y={WATER_Y} width={1920} height={1080 - WATER_Y} fill="#4AA9DC" opacity={0.93} />
    </Frame>
    <Waves y={[WATER_Y + 4, 910, 1000]} scroll={scroll} />
  </>
);

/** Delivery drone with a hanging basket; (x, y) is the bottom of the basket. */
export const Drone: React.FC<{ x: number; y: number; part?: "all" | "front" }> = ({ x, y, part = "all" }) => {
  const f = useCurrentFrame();
  const spin = 0.35 + Math.abs(Math.sin(f * 1.7)) * 0.65;
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", overflow: "visible", filter: "var(--char-outline, none)" }}>
      <g style={{ translate: `${x}px ${y}px` }}>
        {part === "all" ? (
          <g>
            <path d="M -130 -110 L -40 -340 M 130 -110 L 40 -340" stroke="#3E3560" strokeWidth={10} />
            <rect x={-200} y={-368} width={400} height={22} rx={11} fill="#3E3560" />
            <ellipse cx={0} cy={-358} rx={96} ry={50} fill="#EEF4FA" />
            <circle cx={0} cy={-354} r={20} fill="#4DB9B0" />
            {[-200, 200].map((px) => (
              <g key={px}>
                <rect x={px - 7} y={-410} width={14} height={52} fill="#3E3560" />
                <ellipse cx={px} cy={-412} rx={110 * spin} ry={13} fill="#BFC9DC" />
              </g>
            ))}
          </g>
        ) : null}
        <path d="M -150 -110 L 150 -110 L 118 0 L -118 0 Z" fill="#C99872" />
        <rect x={-162} y={-126} width={324} height={30} rx={15} fill="#9C6A42" />
        <path d="M -100 -96 L -80 -4 M 0 -96 L 0 -4 M 100 -96 L 80 -4 M -134 -54 L 134 -54" stroke="#9C6A42" strokeWidth={9} />
      </g>
    </svg>
  );
};

export const Muffins: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", overflow: "visible", filter: "var(--char-outline, none)" }}>
    <g style={{ translate: `${x}px ${y}px`, scale: `${s}` }}>
      {[-80, 0, 80].map((mx, i) => (
        <g key={mx}>
          <circle cx={mx} cy={-110 - (i === 1 ? 24 : 0)} r={52} fill="#E9A94F" />
          <circle cx={mx - 18} cy={-128 - (i === 1 ? 24 : 0)} r={9} fill="#5A4AA0" />
          <circle cx={mx + 20} cy={-108 - (i === 1 ? 24 : 0)} r={9} fill="#5A4AA0" />
        </g>
      ))}
      <path d="M -150 -100 L 150 -100 L 118 0 L -118 0 Z" fill="#D2446F" />
      <rect x={-160} y={-112} width={320} height={26} rx={13} fill={C.cream} />
    </g>
  </svg>
);
