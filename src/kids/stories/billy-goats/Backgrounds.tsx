/** The stream, the wooden bridge, the toll gate and the meadow picnic bits. */

import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, Flower, Sky, useT } from "../../kit";
import { BG } from "./Characters";

/** Where everyone's feet go on the banks and the bridge deck. */
export const FEET = 750;
export const GATE_X = 1400;

const Rock: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g>
    <ellipse cx={x} cy={y} rx={r} ry={r * 0.62} fill={BG.rock} />
    <ellipse cx={x - r * 0.25} cy={y - r * 0.2} rx={r * 0.4} ry={r * 0.2} fill="#fff" opacity={0.4} />
  </g>
);

/**
 * The whole world: rocky hill (left), stream and bridge (middle), juicy meadow (right).
 * `under` is drawn in the water behind the bridge rail; `wobble` shakes the deck.
 */
export const StreamWorld: React.FC<{ under?: React.ReactNode; wobble?: number; children?: React.ReactNode }> = ({ under, wobble = 0, children }) => {
  const frame = useCurrentFrame();
  const shake = Math.sin(frame * 1.9) * 9 * wobble;
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute" }}>
        <Sky />
        <path d="M -100 760 Q 160 330 620 760 Z" fill="#D9C9B4" />
        <path d="M 1200 760 Q 1700 420 2100 760 Z" fill={C.grassDark} />
        <rect x={0} y={750} width={1920} height={330} fill={BG.water} />
        {Array.from({ length: 16 }).map((_, i) => (
          <rect key={i} x={((i * 263 + frame * 2) % 2100) - 100} y={800 + ((i * 71) % 250)} width={90} height={10} rx={5} fill="#fff" opacity={0.6} />
        ))}
      </svg>
      {under}
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        {/* left bank: nibbled, stony */}
        <path d="M -60 750 L 470 750 Q 520 900 440 1100 L -60 1100 Z" fill="#DCC7A6" />
        <rect x={-60} y={736} width={540} height={30} rx={15} fill="#CBB98A" />
        <Rock x={90} y={890} r={80} />
        <Rock x={300} y={1000} r={60} />
        <Rock x={60} y={730} r={44} />
        {[180, 250, 390].map((x) => (
          <path key={x} d={`M ${x} 738 l 6 -18 l 6 18 l 8 -12 l 4 12 Z`} fill="#A9B97A" />
        ))}
        {/* right bank: juicy meadow */}
        <path d="M 1450 750 L 1980 750 L 1980 1100 L 1500 1100 Q 1400 900 1450 750 Z" fill={C.grass} />
        <rect x={1440} y={732} width={540} height={36} rx={18} fill={C.grassDark} />
        {Array.from({ length: 14 }).map((_, i) => (
          <path key={i} d={`M ${1470 + i * 36} 740 q 4 -40 ${10 + Math.sin(frame / 14 + i) * 5} -46 q -2 24 8 46 Z`} fill={BG.troll} />
        ))}
        {[1540, 1680, 1830].map((x, i) => (
          <Flower key={x} x={x} y={820 + (i % 2) * 60} color={[C.pinkDark, C.butterDark, C.lavenderDark][i]} />
        ))}
        {/* bridge */}
        <g style={{ translate: `0px ${shake}px` }}>
          {[560, 960, 1360].map((x) => (
            <rect key={x} x={x - 22} y={760} width={44} height={220} rx={12} fill={BG.woodDark} />
          ))}
          {[480, 720, 960, 1200, 1440].map((x) => (
            <rect key={x} x={x - 12} y={650} width={24} height={110} rx={10} fill={BG.woodDark} />
          ))}
          <rect x={460} y={652} width={1000} height={20} rx={10} fill={BG.woodDark} />
          {Array.from({ length: 16 }).map((_, i) => (
            <rect key={i} x={440 + i * 65} y={746} width={61} height={40} rx={10} fill={i % 2 ? BG.wood : "#C99562"} />
          ))}
        </g>
      </svg>
      <div style={{ position: "absolute", inset: 0, translate: `0px ${shake}px` }}>{children}</div>
    </AbsoluteFill>
  );
};

/** Grumbo's toll gate: `open` 0 (down) → 1 (up). `lamp` colours the little speaker. */
export const TollGate: React.FC<{ open?: number; lamp?: "off" | "no" | "yes"; pop?: number; sign?: "magic" | "friends" }> = ({ open = 0, lamp = "off", pop = 1, sign = "magic" }) => {
  const frame = useCurrentFrame();
  const t = useT();
  if (pop <= 0) return null;
  const fill = lamp === "no" ? "#F0507A" : lamp === "yes" ? "#4FC27E" : "#FFE171";
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      <g style={{ scale: `${pop}`, transformOrigin: `${GATE_X}px ${FEET}px` }}>
        <g style={{ rotate: `${open * 78}deg`, transformOrigin: `${GATE_X}px 650px` }}>
          <rect x={GATE_X - 250} y={636} width={260} height={28} rx={14} fill="#fff" />
          {[0, 1, 2].map((i) => (
            <rect key={i} x={GATE_X - 220 + i * 76} y={636} width={36} height={28} fill="#F0507A" />
          ))}
        </g>
        <rect x={GATE_X - 24} y={560} width={48} height={192} rx={14} fill={BG.wheel} />
        <rect x={GATE_X - 46} y={500} width={92} height={76} rx={24} fill="#8C7CC4" />
        <circle cx={GATE_X} cy={538} r={23} fill={fill} />
        {lamp === "yes" ? <path d={`M ${GATE_X - 11} 538 l 9 10 l 15 -19`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" /> : null}
        {lamp === "no" ? <path d={`M ${GATE_X - 9} 529 l 18 18 M ${GATE_X + 9} 529 l -18 18`} stroke="#fff" strokeWidth={7} strokeLinecap="round" /> : null}
        {lamp !== "off"
          ? [0, 1].map((i) => {
              const d = (frame * 3 + i * 22) % 44;
              return <path key={i} d={`M ${GATE_X + 58 + d} 510 q 18 28 0 56`} stroke={fill} strokeWidth={8} fill="none" strokeLinecap="round" opacity={1 - d / 44} />;
            })
          : null}
        <rect x={GATE_X - 130} y={360} width={260} height={104} rx={22} fill={C.cream} />
        <rect x={GATE_X - 6} y={462} width={12} height={40} fill={BG.wheel} />
        <text x={GATE_X} y={402} textAnchor="middle" fontSize={34} fontWeight={700} fill={C.ink}>
          {sign === "magic" ? t({ en: "MAGIC", es: "PALABRAS" }) : t({ en: "FRIENDS", es: "AMIGOS" })}
        </text>
        <text x={GATE_X} y={444} textAnchor="middle" fontSize={34} fontWeight={700} fill="#D84A74">
          {sign === "magic" ? t({ en: "WORDS?", es: "¿MÁGICAS?" }) : t({ en: "CROSS FREE!", es: "¡GRATIS!" })}
        </text>
      </g>
    </svg>
  );
};

/** Picnic blanket with cups, a jug and apples. */
export const Picnic: React.FC = () => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute" }}>
    <path d="M 640 840 L 1320 840 L 1420 940 L 540 940 Z" fill="#F0849E" />
    {[760, 920, 1080, 1220].map((x) => (
      <path key={x} d={`M ${x} 840 L ${x + 30} 940`} stroke="#fff" strokeWidth={16} opacity={0.7} />
    ))}
    <path d="M 590 890 L 1370 890" stroke="#fff" strokeWidth={14} opacity={0.7} />
    {[820, 900, 1020].map((x) => (
      <g key={x}>
        <path d={`M ${x - 22} 830 L ${x + 22} 830 L ${x + 15} 884 L ${x - 15} 884 Z`} fill="#FFE171" />
        <rect x={x - 24} y={824} width={48} height={10} rx={5} fill="#fff" />
      </g>
    ))}
    {[1140, 1190, 1165].map((x, i) => (
      <circle key={x} cx={x} cy={i === 2 ? 840 : 872} r={28} fill={i === 1 ? "#8FCF7A" : "#EE6A5A"} />
    ))}
  </svg>
);
