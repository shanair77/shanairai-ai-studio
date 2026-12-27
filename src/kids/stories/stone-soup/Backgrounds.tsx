/** Stone Soup: Maple Street, the pot and the food, all flat shapes in 1920×1080 scene space. */

import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, Sky, place, useT, type Placed } from "../../kit";

export const GROUND_Y = 900;

export const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    {children}
  </svg>
);

const MapleTree: React.FC<{ x: number; s?: number }> = ({ x, s = 1 }) => {
  const frame = useCurrentFrame();
  return (
    <g style={{ translate: `${x}px 0px` }}>
      <rect x={-18} y={850 - 260 * s} width={36} height={270 * s} rx={14} fill="#9C6A42" />
      <g style={{ rotate: `${Math.sin(frame / 20 + x) * 1.5}deg`, transformOrigin: `0px ${850 - 240 * s}px` }}>
        <circle cx={-60 * s} cy={850 - 300 * s} r={80 * s} fill="#E9823F" />
        <circle cx={60 * s} cy={850 - 310 * s} r={84 * s} fill="#F29B45" />
        <circle cx={0} cy={850 - 380 * s} r={96 * s} fill="#F6B04F" />
      </g>
    </g>
  );
};

const LeafFall: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: 9 }).map((_, i) => {
        const u = ((frame + i * 37) % 260) / 260;
        const x = ((i * 233) % 1900) + Math.sin(u * 9 + i) * 50;
        return <ellipse key={i} cx={x} cy={180 + u * 720} rx={16} ry={10} fill={i % 2 ? "#E9823F" : "#F6B04F"} style={{ rotate: `${frame * 2 + i * 40}deg`, transformOrigin: `${x}px ${180 + u * 720}px` }} />;
      })}
    </g>
  );
};

export type HouseSpec = { x: number; wall: string; roof: string; door: string; open?: number };

/** A house whose door swings open (0 → 1) to show a warm hallway. */
export const House: React.FC<HouseSpec> = ({ x, wall, roof, door, open = 0 }) => (
  <g style={{ translate: `${x}px 0px` }}>
    <rect x={-240} y={380} width={480} height={480} rx={18} fill={wall} />
    <path d="M -280 400 L 0 190 L 280 400 Z" fill={roof} stroke={roof} strokeWidth={24} strokeLinejoin="round" />
    <circle cx={0} cy={330} r={38} fill="#FFE9A8" stroke="#fff" strokeWidth={10} />
    {[-168, 168].map((wx) => (
      <g key={wx}>
        <rect x={wx - 48} y={470} width={96} height={110} rx={18} fill="#FFE9A8" stroke="#fff" strokeWidth={10} />
        <path d={`M ${wx} 470 L ${wx} 580 M ${wx - 48} 525 L ${wx + 48} 525`} stroke="#fff" strokeWidth={7} />
      </g>
    ))}
    <rect x={-104} y={520} width={208} height={340} rx={30} fill="#FFE3B0" />
    <rect x={-104} y={520} width={208 * (1 - open * 0.9)} height={340} rx={24} fill={door} />
    {open < 0.5 ? <circle cx={62} cy={710} r={13} fill="#FFD84A" /> : null}
    <rect x={120} y={650} width={30} height={46} rx={10} fill="#5E4B6E" />
    <circle cx={135} cy={664} r={7} fill="#BFEBFF" />
    <rect x={-130} y={856} width={260} height={22} rx={10} fill="#C9B9A6" />
  </g>
);

/** Maple Street at sunset (`evening` 0 → 1 turns it to dusk). */
export const Street: React.FC<{ evening?: number; houses?: HouseSpec[] | null; lights?: boolean; scroll?: number; children?: React.ReactNode }> = ({ evening = 0, houses, lights = false, scroll = 0, children }) => {
  const frame = useCurrentFrame();
  const row = houses === undefined ? [
    { x: 300, wall: "#F5B9A8", roof: "#C8595E", door: "#6E74C9" },
    { x: 960, wall: "#A9D3E8", roof: "#4F7DB0", door: "#E9925A" },
    { x: 1620, wall: "#CBE3A6", roof: "#5E9A62", door: "#B07AD8" },
  ] : houses;
  return (
    <AbsoluteFill>
      <Frame>
        <Sky color={evening > 0.5 ? "#8E86C9" : "#FFD3B0"} sunColor={evening > 0.5 ? "#FFF1B8" : "#FFB866"} sunX={1780} sunY={150} />
        <g style={{ translate: `${-((scroll % 660))}px 0px` }}>
          <MapleTree x={630} />
          <MapleTree x={1290} s={0.9} />
          <MapleTree x={1950} />
          {row ? row.map((h) => <House key={h.x} {...h} />) : null}
          {row && scroll ? row.map((h) => <House key={h.x + 1980} {...h} x={h.x + 1980} />) : null}
        </g>
        <rect x={0} y={860} width={1920} height={220} fill="#C9B6C9" />
        <rect x={0} y={860} width={1920} height={24} fill="#E2D3E0" />
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1={i * 200 - (scroll % 200)} y1={884} x2={i * 200 - 70 - (scroll % 200)} y2={1080} stroke="#B7A2B9" strokeWidth={5} />
        ))}
        <LeafFall />
      </Frame>
      {evening > 0 ? <AbsoluteFill style={{ backgroundColor: "#3B3577", opacity: evening * 0.16 }} /> : null}
      {lights ? (
        <Frame>
          <path d="M 0 60 Q 480 220 960 80 Q 1440 220 1920 60" stroke={C.ink} strokeWidth={5} fill="none" />
          {Array.from({ length: 15 }).map((_, i) => {
            const x = 70 + i * 128;
            const u = (x % 960) / 960;
            const y = (x < 960 ? 60 + u * 20 : 80 - u * 20) + 4 * u * (1 - u) * 130 + 12;
            return <circle key={i} cx={x} cy={y} r={20} fill={["#FFD84A", "#F27BA6", "#7FE0C8"][i % 3]} opacity={0.75 + Math.sin(frame / 6 + i * 2) * 0.25} />;
          })}
        </Frame>
      ) : null}
      {children}
    </AbsoluteFill>
  );
};

/** The smooth round stone. */
export const Stone: React.FC<{ x: number; y: number; size: number }> = ({ x, y, size }) => (
  <div style={place({ x, y, size })}>
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <ellipse cx={50} cy={72} rx={40} ry={27} fill="#8C8A99" />
      <ellipse cx={38} cy={62} rx={14} ry={7} fill="#D5D3DE" />
    </svg>
  </div>
);

/** The big pot on its little solar stove. `soup` 0 = water, 1 = golden soup. Feet at (x, y). */
export const Pot: React.FC<{ x: number; y: number; size?: number; soup?: number; boil?: number; bits?: number }> = ({ x, y, size = 420, soup = 0, boil = 1, bits = 0 }) => {
  const frame = useCurrentFrame();
  const colors = ["#FF9A3C", "#E9C46A", "#E8503A", "#FFD84A", "#6FB34E", "#FF9A3C", "#E9C46A"];
  return (
    <>
    <div style={place({ x, y, size })}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        {/* solar panel */}
        <path d="M -70 396 L -30 320 L 60 320 L 40 396 Z" fill="#3F5F9E" stroke="#BFD4F0" strokeWidth={6} />
        <path d="M -50 358 L 50 358 M 4 320 L -16 396" stroke="#BFD4F0" strokeWidth={4} />
        <path d="M 20 372 Q 60 400 110 380" stroke={C.ink} strokeWidth={8} fill="none" />
        <rect x={80} y={350} width={240} height={48} rx={18} fill="#F26D7D" />
        <ellipse cx={200} cy={352} rx={96} ry={10} fill="#FFB03C" opacity={0.7 + Math.sin(frame / 4) * 0.3} />
        <path d="M 62 176 L 338 176 Q 344 350 200 352 Q 56 350 62 176 Z" fill="#5E6B8C" />
        <path d="M 62 232 Q 30 232 40 268 Q 50 288 74 276 M 338 232 Q 370 232 360 268 Q 350 288 326 276" stroke="#4A5573" strokeWidth={16} fill="none" strokeLinecap="round" />
        <ellipse cx={200} cy={176} rx={146} ry={38} fill="#8794B5" />
        <ellipse cx={200} cy={176} rx={124} ry={28} fill="#9FD4F0" />
        <ellipse cx={200} cy={176} rx={124} ry={28} fill="#F2A93B" opacity={soup} />
        {colors.slice(0, bits).map((c, i) => (
          <circle key={i} cx={110 + i * 30} cy={176 + Math.sin(frame / 7 + i * 2) * 6 + (i % 2 ? 6 : -6)} r={13} fill={c} stroke="#fff" strokeWidth={3} />
        ))}
      </svg>
    </div>
    {/* steam sits outside the outlined box, so it stays soft and white */}
    <svg viewBox="0 0 400 400" style={{ position: "absolute", left: x - size / 2, top: y - size, width: size, height: size, overflow: "visible" }}>
        {boil > 0
          ? [0, 1, 2, 3].map((i) => {
              const u = ((frame + i * 21) % 84) / 84;
              return <circle key={i} cx={130 + i * 46 + Math.sin(u * 7 + i) * 14} cy={150 - u * 170} r={14 + u * 24} fill="#fff" opacity={0.75 * (1 - u) * boil} />;
            })
          : null}
    </svg>
    </>
  );
};

export type Food = "carrot" | "potato" | "tomato" | "corn" | "peas" | "bread" | "parsley" | "salt" | "bowl";

/** One ingredient, centred on (x, y). */
export const Veg: React.FC<{ kind: Food; x: number; y: number; size?: number; rot?: number }> = ({ kind, x, y, size = 120, rot = 0 }) => (
  <div style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, rotate: `${rot}deg`, filter: "var(--char-outline, none)" }}>
    <svg viewBox="0 0 100 100" width="100%" height="100%" style={{ overflow: "visible" }}>
      {kind === "carrot" ? (
        <g>
          <path d="M 50 34 Q 40 4 26 8 M 50 34 Q 52 2 64 4 M 50 34 Q 66 18 80 20" stroke="#4E9A45" strokeWidth={10} fill="none" strokeLinecap="round" />
          <path d="M 28 36 Q 50 24 72 36 L 52 96 Z" fill="#FF8C2E" stroke="#FF8C2E" strokeWidth={6} strokeLinejoin="round" />
          <path d="M 38 52 L 52 52 M 46 68 L 62 66" stroke="#D96B12" strokeWidth={4} strokeLinecap="round" />
        </g>
      ) : null}
      {kind === "potato" ? (
        <g>
          <ellipse cx={50} cy={56} rx={42} ry={30} fill="#D9A862" />
          <circle cx={36} cy={50} r={4} fill="#9C6A35" />
          <circle cx={60} cy={66} r={4} fill="#9C6A35" />
          <circle cx={68} cy={46} r={4} fill="#9C6A35" />
        </g>
      ) : null}
      {kind === "tomato" ? (
        <g>
          <circle cx={50} cy={58} r={36} fill="#E8503A" />
          <path d="M 50 26 L 38 14 L 44 30 L 26 32 L 46 38 L 56 38 L 74 30 L 56 28 L 62 14 Z" fill="#4E9A45" />
          <circle cx={38} cy={48} r={8} fill="#fff" opacity={0.6} />
        </g>
      ) : null}
      {kind === "corn" ? (
        <g>
          <ellipse cx={50} cy={46} rx={20} ry={40} fill="#FFD232" />
          <path d="M 40 20 L 60 20 M 34 36 L 66 36 M 34 52 L 66 52 M 50 8 L 50 70" stroke="#D9A31A" strokeWidth={3} />
          <path d="M 50 96 Q 12 80 24 42 Q 40 64 50 96 Q 88 80 76 42 Q 60 64 50 96 Z" fill="#7FC46A" />
        </g>
      ) : null}
      {kind === "peas" ? (
        <g>
          <path d="M 8 50 Q 50 96 92 50 Q 50 66 8 50 Z" fill="#4E9A45" />
          {[28, 50, 72].map((cx) => (
            <circle key={cx} cx={cx} cy={56} r={13} fill="#8FD35A" />
          ))}
        </g>
      ) : null}
      {kind === "bread" ? (
        <g>
          <path d="M 6 78 Q 0 30 50 28 Q 100 30 94 78 Z" fill="#D99A4E" stroke="#B57A32" strokeWidth={5} strokeLinejoin="round" />
          <path d="M 28 40 L 38 56 M 48 36 L 58 54 M 68 40 L 76 56" stroke="#FFE3B0" strokeWidth={7} strokeLinecap="round" />
        </g>
      ) : null}
      {kind === "parsley" ? (
        <g>
          <path d="M 50 96 L 50 50 M 50 70 L 30 46 M 50 64 L 70 42" stroke="#4E9A45" strokeWidth={7} strokeLinecap="round" />
          <circle cx={28} cy={38} r={15} fill="#6FB34E" />
          <circle cx={52} cy={30} r={18} fill="#7FC46A" />
          <circle cx={74} cy={36} r={14} fill="#6FB34E" />
        </g>
      ) : null}
      {kind === "salt" ? (
        <g>
          <rect x={28} y={34} width={44} height={56} rx={12} fill="#fff" stroke="#8794B5" strokeWidth={5} />
          <rect x={30} y={18} width={40} height={18} rx={8} fill="#8794B5" />
          <rect x={38} y={56} width={24} height={14} rx={5} fill="#BCD8F5" />
        </g>
      ) : null}
      {kind === "bowl" ? (
        <g>
          <ellipse cx={50} cy={48} rx={44} ry={12} fill="#F2A93B" stroke="#fff" strokeWidth={6} />
          <path d="M 6 50 Q 10 92 50 92 Q 90 92 94 50 Q 50 68 6 50 Z" fill="#F26D7D" />
        </g>
      ) : null}
    </svg>
  </div>
);

/** Ollie's little cargo bike; (x, y) is where the wheels touch the ground. */
export const CargoBike: React.FC<{ x: number; y: number; turn?: number }> = ({ x, y, turn = 0 }) => (
  <div style={place({ x, y, size: 520 })}>
    <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
      {[70, 340].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy={340} r={56} fill="none" stroke="#4E4660" strokeWidth={18} />
          <g style={{ rotate: `${turn}deg`, transformOrigin: `${cx}px 340px` }}>
            <path d={`M ${cx - 48} 340 L ${cx + 48} 340 M ${cx} 292 L ${cx} 388`} stroke="#8C8A99" strokeWidth={8} />
          </g>
          <circle cx={cx} cy={340} r={12} fill="#FFD84A" />
        </g>
      ))}
      <path d="M 70 340 L 130 270 L 190 340 L 340 340 M 130 270 L 120 220 M 190 340 L 200 290" stroke="#F26D7D" strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 92 222 L 140 214" stroke="#4E4660" strokeWidth={18} strokeLinecap="round" />
      <path d="M 196 268 L 356 268 L 340 322 L 212 322 Z" fill="#C68C5C" stroke="#9C6A42" strokeWidth={8} strokeLinejoin="round" />
      <path d="M 222 268 Q 224 200 276 200 Q 328 200 330 268 Z" fill="#5E6B8C" />
      <ellipse cx={276} cy={202} rx={40} ry={9} fill="#8794B5" />
      <line x1={288} y1={204} x2={352} y2={152} stroke="#9C6A42" strokeWidth={12} strokeLinecap="round" />
      <ellipse cx={356} cy={148} rx={16} ry={12} fill="#9C6A42" />
    </svg>
  </div>
);

/** Phone with the neighborhood board post. Centred on (x, y). */
export const Board: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => {
  const t = useT();
  if (s <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x - 340, top: y - 190, width: 680, height: 380, scale: `${s}`, background: "#FFF8EE", border: `18px solid #5E4B6E`, borderRadius: 48, textAlign: "center", overflow: "hidden", boxShadow: "0 14px 0 rgba(30,25,70,0.25)" }}>
      <div style={{ background: "#3FA27A", color: "#fff", fontSize: 40, fontWeight: 700, padding: "12px 0" }}>{t({ en: "Maple Street Board", es: "Tablero del barrio" })}</div>
      <div style={{ fontSize: 66, fontWeight: 700, color: "#D2446F", marginTop: 26, lineHeight: 1.1 }}>{t({ en: "Stone soup tonight!", es: "¡Hoy, sopa de piedra!" })}</div>
      <div style={{ fontSize: 46, fontWeight: 600, color: C.ink, marginTop: 14 }}>{t({ en: "Come and see!", es: "¡Vengan a ver!" })}</div>
    </div>
  );
};

/** A little delivery robot; (x, y) is where its wheels touch the ground. */
export const Robot: React.FC<Placed> = (props) => {
  const frame = useCurrentFrame();
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <line x1={300} y1={170} x2={320} y2={80} stroke="#8C8A99" strokeWidth={10} />
        <circle cx={320} cy={74} r={20} fill="#F26D7D" opacity={0.7 + Math.sin(frame / 4) * 0.3} />
        <rect x={60} y={164} width={280} height={176} rx={60} fill="#fff" />
        <rect x={104} y={204} width={192} height={80} rx={36} fill="#5E4B6E" />
        {[156, 244].map((x) => (
          <ellipse key={x} cx={x} cy={244} rx={17} ry={frame % 70 < 4 ? 3 : 20} fill="#7FE0C8" />
        ))}
        {[110, 200, 290].map((x) => (
          <circle key={x} cx={x} cy={362} r={38} fill="#4E4660" />
        ))}
      </svg>
    </div>
  );
};

/** A long party table; its top edge is at y. */
export const Table: React.FC<{ y: number }> = ({ y }) => (
  <Frame>
    <rect x={150} y={y + 30} width={36} height={150} fill="#9C6A42" />
    <rect x={1734} y={y + 30} width={36} height={150} fill="#9C6A42" />
    <rect x={90} y={y} width={1740} height={64} rx={28} fill="#C68C5C" />
    <rect x={90} y={y} width={1740} height={22} rx={11} fill="#E3AE7C" />
  </Frame>
);
