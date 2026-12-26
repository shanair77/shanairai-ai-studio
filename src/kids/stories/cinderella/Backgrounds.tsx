/** Cinderella — backgrounds and props, all flat shapes in 1920×1080 scene space. */

import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, Sky, place, useT, type Placed } from "../../kit";
import { CD } from "./Characters";

export const GROUND_Y = 900;

const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
    {children}
  </svg>
);

const Dim: React.FC<{ amount: number }> = ({ amount }) => (amount > 0 ? <AbsoluteFill style={{ backgroundColor: "#3B3577", opacity: amount }} /> : null);

const Lantern: React.FC<{ x: number; y: number; color: string; seed: number }> = ({ x, y, color, seed }) => {
  const frame = useCurrentFrame();
  return (
    <g style={{ rotate: `${Math.sin(frame / 18 + seed) * 5}deg`, transformOrigin: `${x}px 0px` }}>
      <line x1={x} y1={0} x2={x} y2={y} stroke={C.ink} strokeWidth={4} />
      <circle cx={x} cy={y + 44} r={74} fill="#FFF1B8" opacity={0.3 + Math.sin(frame / 8 + seed) * 0.08} />
      <ellipse cx={x} cy={y + 44} rx={40} ry={48} fill={color} />
      <rect x={x - 22} y={y - 8} width={44} height={14} rx={6} fill={CD.woodDark} />
      <rect x={x - 22} y={y + 84} width={44} height={14} rx={6} fill={CD.woodDark} />
    </g>
  );
};

const Window: React.FC<{ x: number; y: number; w: number; h: number; sky: string; moon?: boolean }> = ({ x, y, w, h, sky, moon }) => (
  <g>
    <path d={`M ${x} ${y + h} L ${x} ${y + w / 2} A ${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2} L ${x + w} ${y + h} Z`} fill={sky} stroke={C.cream} strokeWidth={22} />
    {moon ? <circle cx={x + w * 0.68} cy={y + w * 0.38} r={w * 0.14} fill="#FFF1B8" /> : <circle cx={x + w * 0.66} cy={y + w * 0.4} r={w * 0.15} fill={C.sun} />}
    <path d={`M ${x + w / 2} ${y} L ${x + w / 2} ${y + h} M ${x} ${y + h * 0.62} L ${x + w} ${y + h * 0.62}`} stroke={C.cream} strokeWidth={12} />
    <rect x={x - 26} y={y + h} width={w + 52} height={26} rx={13} fill={CD.wood} />
  </g>
);

/** The family kitchen. */
export const Kitchen: React.FC<{ evening?: number; children?: React.ReactNode }> = ({ evening = 0, children }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Frame>
        <rect width={1920} height={1080} fill="#F9D9B8" />
        {Array.from({ length: 13 }).map((_, i) => (
          <rect key={i} x={i * 160} y={0} width={70} height={800} fill="#F5CBA4" opacity={0.6} />
        ))}
        <Window x={750} y={130} w={400} h={460} sky={evening > 0.5 ? "#5C5AA8" : C.sky} moon={evening > 0.5} />
        {/* stove with a bubbling pot */}
        <rect x={60} y={560} width={300} height={260} rx={24} fill="#8FB8C9" />
        <rect x={100} y={650} width={220} height={130} rx={18} fill="#5E4B6E" />
        <ellipse cx={210} cy={560} rx={90} ry={22} fill="#6D8E9F" />
        <path d="M 130 470 L 290 470 L 274 556 L 146 556 Z" fill={CD.coral} />
        {[0, 1, 2].map((i) => {
          const u = ((frame + i * 24) % 72) / 72;
          return <circle key={i} cx={180 + i * 32 + Math.sin(u * 6) * 10} cy={450 - u * 130} r={16 + u * 16} fill="#fff" opacity={0.8 * (1 - u)} />;
        })}
        {/* shelf */}
        <rect x={1440} y={330} width={400} height={24} rx={12} fill={CD.wood} />
        {[1500, 1610, 1720].map((x, i) => (
          <g key={x}>
            <rect x={x - 36} y={246} width={72} height={84} rx={16} fill={["#7FC46A", "#F6C343", "#8FA9C8"][i]} />
            <rect x={x - 28} y={232} width={56} height={18} rx={8} fill={CD.woodDark} />
          </g>
        ))}
        <rect x={0} y={800} width={1920} height={280} fill="#C98E63" />
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={i} x1={i * 240} y1={800} x2={i * 240 - 90} y2={1080} stroke="#B07A52" strokeWidth={6} />
        ))}
        <rect x={0} y={790} width={1920} height={18} fill="#B07A52" />
      </Frame>
      {children}
      <Dim amount={evening * 0.18} />
    </AbsoluteFill>
  );
};

/** A plump floor cushion for lazy stepsisters. */
export const Cushion: React.FC<{ x: number; y: number; color: string }> = ({ x, y, color }) => (
  <svg width={420} height={130} viewBox="0 0 420 130" style={{ position: "absolute", left: x - 210, top: y - 80 }}>
    <ellipse cx={210} cy={70} rx={200} ry={58} fill={color} />
    <ellipse cx={210} cy={56} rx={170} ry={34} fill="#fff" opacity={0.3} />
    <circle cx={14} cy={76} r={13} fill="#F6C343" />
    <circle cx={406} cy={76} r={13} fill="#F6C343" />
  </svg>
);

const Palace: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const frame = useCurrentFrame();
  return (
    <g style={{ translate: `${x}px ${y}px`, scale: `${s}` }}>
      {[-260, 260].map((dx) => (
        <g key={dx}>
          <rect x={dx - 70} y={-420} width={140} height={420} fill="#E9DDF6" />
          <path d={`M ${dx - 92} -416 L ${dx} -600 L ${dx + 92} -416 Z`} fill={CD.coral} />
        </g>
      ))}
      <rect x={-220} y={-300} width={440} height={300} fill="#F4ECFF" />
      <path d="M -130 -296 L 0 -500 L 130 -296 Z" fill={CD.royal} />
      <path d="M -60 0 L -60 -110 A 60 60 0 0 1 60 -110 L 60 0 Z" fill="#F6C343" />
      {[-260, -140, 0, 140, 260].map((wx, i) => (
        <path key={wx} d={`M ${wx - 26} -190 L ${wx - 26} -240 A 26 26 0 0 1 ${wx + 26} -240 L ${wx + 26} -190 Z`} fill={(i + Math.floor(frame / 24)) % 3 === 0 ? "#FFF1B8" : "#F9C95A"} />
      ))}
    </g>
  );
};

const Stars: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: 40 }).map((_, i) => (
        <circle key={i} cx={(i * 397) % 1920} cy={(i * 173) % 520} r={3 + (i % 3)} fill="#FFF6D0" opacity={0.5 + Math.sin(frame / 10 + i) * 0.45} />
      ))}
    </g>
  );
};

/** The garden path at dusk, with the palace far away on a hill. */
export const Garden: React.FC<{ night?: boolean; palace?: boolean; children?: React.ReactNode }> = ({ night, palace = true, children }) => (
  <AbsoluteFill>
    <Frame>
      <rect width={1920} height={1080} fill={night ? "#4B4A94" : "#F6B8A0"} />
      {night ? (
        <>
          <Stars />
          <circle cx={240} cy={170} r={80} fill="#FFF1B8" />
        </>
      ) : (
        <circle cx={260} cy={460} r={100} fill="#FFD98A" />
      )}
      <ellipse cx={1520} cy={860} rx={720} ry={260} fill={night ? "#3E7A6A" : "#9CCB84"} />
      {palace ? <Palace x={1580} y={640} s={0.6} /> : null}
      <rect x={0} y={820} width={1920} height={260} fill={night ? "#4C9170" : "#86BF72"} />
      <path d="M 820 1080 Q 1000 900 1560 824 L 1640 830 Q 1240 940 1200 1080 Z" fill="#E8C9A0" />
      {[90, 240, 420, 1750, 1860].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy={830 + (i % 2) * 20} r={70} fill={night ? "#35695A" : "#63A862"} />
          <circle cx={x - 20} cy={806 + (i % 2) * 20} r={13} fill={CD.coral} />
          <circle cx={x + 28} cy={832 + (i % 2) * 20} r={13} fill="#FFF1B8" />
        </g>
      ))}
    </Frame>
    {children}
  </AbsoluteFill>
);

/** The palace ballroom with swinging lanterns. */
export const Ballroom: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill>
    <Frame>
      <rect width={1920} height={1080} fill="#8C7AC8" />
      {[140, 640, 1140, 1640].map((x) => (
        <Window key={x} x={x - 60} y={220} w={260} h={420} sky="#3F3F86" moon />
      ))}
      <path d="M 0 0 L 1920 0 L 1920 120 Q 1680 230 1440 120 Q 1200 230 960 120 Q 720 230 480 120 Q 240 230 0 120 Z" fill={CD.coral} />
      <rect x={0} y={780} width={1920} height={300} fill="#F4D6C0" />
      {Array.from({ length: 24 }).map((_, i) =>
        i % 2 === 0 ? <path key={i} d={`M ${i * 100 - 200} 1080 L ${i * 62 + 220} 780 L ${i * 62 + 282} 780 L ${i * 100 - 100} 1080 Z`} fill="#E9B9A4" /> : null,
      )}
      {[300, 700, 1220, 1620].map((x, i) => (
        <Lantern key={x} x={x} y={130 + (i % 2) * 60} color={["#F6C343", "#F27BA6", "#7FC46A", "#F6C343"][i]} seed={i * 2} />
      ))}
    </Frame>
    {children}
  </AbsoluteFill>
);

/** The palace front steps under the night sky. */
export const Steps: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill>
    <Frame>
      <rect width={1920} height={1080} fill="#45448C" />
      <Stars />
      <Palace x={330} y={520} s={0.9} />
      <rect x={0} y={880} width={1920} height={200} fill="#4C9170" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={0} y={520 + i * 66} width={520 + i * 130} height={72} rx={14} fill={i % 2 ? "#E3D7EE" : "#F4ECFF"} />
      ))}
    </Frame>
    {children}
  </AbsoluteFill>
);

const HOUSES: [number, string, string][] = [
  [240, "#F9C95A", CD.coral],
  [720, "#8FCFC0", "#7A68B8"],
  [1200, "#F5A9C2", "#4F8FC4"],
  [1680, "#B9A8E6", "#D9822F"],
];

/** A village street. `open` swings open the door of house n. */
export const Street: React.FC<{ scroll?: number; children?: React.ReactNode }> = ({ scroll = 0, children }) => (
  <AbsoluteFill>
    <Frame>
      <Sky />
      {HOUSES.map(([x, wall, roof]) => (
        <g key={x} style={{ translate: `${x - scroll}px 0px` }}>
          <rect x={-190} y={430} width={380} height={380} rx={18} fill={wall} />
          <path d="M -230 446 L 0 250 L 230 446 Z" fill={roof} />
          <rect x={-60} y={610} width={120} height={200} rx={50} fill={CD.woodDark} />
          <circle cx={30} cy={715} r={10} fill="#F6C343" />
          {[-130, 130].map((wx) => (
            <rect key={wx} x={wx - 42} y={520} width={84} height={90} rx={18} fill="#FFF6D0" stroke={C.cream} strokeWidth={10} />
          ))}
        </g>
      ))}
      <rect x={0} y={808} width={1920} height={272} fill="#D8CFC4" />
      <rect x={0} y={808} width={1920} height={20} fill="#BFB4A8" />
      {Array.from({ length: 10 }).map((_, i) => (
        <ellipse key={i} cx={((i * 230 - scroll * 0.6) % 2300 + 2300) % 2300 - 150} cy={930 + (i % 3) * 45} rx={70} ry={20} fill="#C9BEB2" />
      ))}
    </Frame>
    {children}
  </AbsoluteFill>
);

export const Pumpkin: React.FC<Placed> = (props) => (
  <div style={place(props)}>
    <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
      <path d="M 196 122 Q 190 66 236 46" stroke={CD.leaf} strokeWidth={30} fill="none" strokeLinecap="round" />
      <ellipse cx={118} cy={256} rx={100} ry={128} fill={CD.pumpkinDark} />
      <ellipse cx={282} cy={256} rx={100} ry={128} fill={CD.pumpkinDark} />
      <ellipse cx={200} cy={258} rx={112} ry={140} fill={CD.pumpkin} />
      <ellipse cx={162} cy={214} rx={18} ry={50} fill="#fff" opacity={0.3} />
    </svg>
  </div>
);

/** The self-driving electric pumpkin carriage. Feet `y` is the bottom of its wheels. */
export const Carriage: React.FC<Placed & { rolling?: boolean; children?: React.ReactNode }> = (props) => {
  const frame = useCurrentFrame();
  const { rolling = false, children } = props;
  const spin = rolling ? frame * 14 : 0;
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <path d="M 200 70 Q 196 24 240 10" stroke={CD.leaf} strokeWidth={22} fill="none" strokeLinecap="round" />
        <ellipse cx={104} cy={210} rx={96} ry={128} fill={CD.pumpkinDark} />
        <ellipse cx={296} cy={210} rx={96} ry={128} fill={CD.pumpkinDark} />
        <ellipse cx={200} cy={212} rx={128} ry={146} fill={CD.pumpkin} />
        <ellipse cx={200} cy={180} rx={82} ry={76} fill="#FFF1B8" stroke="#FFC93F" strokeWidth={14} />
        {children}
        <rect x={40} y={292} width={320} height={40} rx={20} fill="#FFC93F" />
        <circle cx={378} cy={260} r={22} fill="#FFF6B0" />
        <path d="M 196 298 L 180 316 L 198 316 L 190 330 L 216 308 L 200 308 L 208 298 Z" fill="#fff" />
        {[96, 304].map((x) => (
          <g key={x} style={{ rotate: `${spin}deg`, transformOrigin: `${x}px 348px` }}>
            <circle cx={x} cy={348} r={52} fill={CD.device} />
            <circle cx={x} cy={348} r={30} fill="#FFC93F" />
            <path d={`M ${x - 30} 348 L ${x + 30} 348 M ${x} 318 L ${x} 378`} stroke={CD.device} strokeWidth={8} />
          </g>
        ))}
      </svg>
    </div>
  );
};

/** One glass slipper, centred on (x, y). */
export const Slipper: React.FC<{ x: number; y: number; size: number; rot?: number; flip?: boolean }> = ({ x, y, size, rot = 0, flip }) => {
  const frame = useCurrentFrame();
  return (
    <svg viewBox="0 0 200 130" width={size} height={size * 0.65} style={{ position: "absolute", left: x - size / 2, top: y - size * 0.325, rotate: `${rot}deg`, scale: flip ? "-1 1" : "1 1", overflow: "visible" }}>
      <path d="M 24 30 Q 60 22 76 60 Q 110 84 168 80 Q 192 84 188 100 Q 182 114 140 112 Q 96 110 66 92 L 50 120 L 36 118 L 38 78 Q 16 60 24 30 Z" fill={CD.glass} stroke={CD.glassDark} strokeWidth={8} strokeLinejoin="round" />
      <path d="M 40 44 Q 48 68 68 78" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d="M 150 30 Q 153 50 172 53 Q 153 56 150 76 Q 147 56 128 53 Q 147 50 150 30 Z" fill="#fff" style={{ scale: `${0.6 + Math.sin(frame / 6) * 0.4}`, transformOrigin: "150px 53px" }} />
    </svg>
  );
};

/** The family tablet with the ball invitation. */
export const Invite: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => {
  const t = useT();
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x - 330, top: y - 250, width: 660, height: 500, borderRadius: 56, background: CD.device, scale: `${s}`, rotate: `${Math.sin(frame / 14) * 2}deg` }}>
      <div style={{ position: "absolute", left: 28, top: 28, right: 28, bottom: 28, borderRadius: 34, background: CD.screen, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: C.ink, textAlign: "center", fontWeight: 700, gap: 8 }}>
        <svg width={150} height={100} viewBox="0 0 100 70">
          <path d="M 6 64 L 4 14 L 28 36 L 50 4 L 72 36 L 96 14 L 94 64 Z" fill="#FFC93F" stroke="#E8A320" strokeWidth={4} strokeLinejoin="round" />
        </svg>
        <div style={{ fontSize: 66, color: "#7A4FA8" }}>{t({ en: "Palace Ball", es: "Baile real" })}</div>
        <div style={{ fontSize: 54 }}>{t({ en: "Tonight!", es: "¡Esta noche!" })}</div>
        <div style={{ fontSize: 48, color: "#D2446F" }}>{t({ en: "Everyone is invited", es: "Todos están invitados" })}</div>
      </div>
    </div>
  );
};

/** A big close-up of the smart watch. `ring` shakes it. */
export const Watch: React.FC<{ x: number; y: number; s: number; ring?: boolean; time?: string }> = ({ x, y, s, ring, time = "12:00" }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x - 200, top: y - 260, width: 400, height: 520, scale: `${s}`, rotate: `${ring ? Math.sin(frame * 1.6) * 7 : 0}deg` }}>
      <svg viewBox="0 0 400 520" width={400} height={520} style={{ overflow: "visible" }}>
        <rect x={110} y={0} width={180} height={520} rx={60} fill={CD.coral} />
        <rect x={40} y={110} width={320} height={300} rx={90} fill={CD.device} />
        <rect x={68} y={138} width={264} height={244} rx={66} fill={ring ? "#FFF1B8" : CD.screen} />
        <text x={200} y={290} textAnchor="middle" fontSize={92} fontWeight={700} fill={C.ink}>
          {time}
        </text>
        <path d="M 200 166 q -30 4 -30 38 l -10 16 h 80 l -10 -16 q 0 -34 -30 -38 Z" fill="#E8A320" />
        <circle cx={200} cy={228} r={10} fill="#E8A320" />
      </svg>
    </div>
  );
};

/** Prince Theo's bicycle with a front basket (drawn facing right, wheels at y). */
export const Bicycle: React.FC<{ x: number; y: number; turn: number }> = ({ x, y, turn }) => (
  <svg width={560} height={340} viewBox="0 0 560 340" style={{ position: "absolute", left: x - 280, top: y - 340, overflow: "visible" }}>
    {[110, 430].map((cx) => (
      <g key={cx} style={{ rotate: `${turn}deg`, transformOrigin: `${cx}px 250px` }}>
        <circle cx={cx} cy={250} r={82} fill="none" stroke={CD.device} strokeWidth={18} />
        <path d={`M ${cx - 80} 250 L ${cx + 80} 250 M ${cx} 170 L ${cx} 330`} stroke={CD.device} strokeWidth={6} />
      </g>
    ))}
    <path d="M 110 250 L 210 140 L 370 140 L 270 250 L 110 250 M 210 140 L 270 250 M 370 120 L 430 250" stroke={CD.coral} strokeWidth={18} fill="none" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M 370 120 L 360 70 L 400 60" stroke={CD.device} strokeWidth={14} fill="none" strokeLinecap="round" />
    <rect x={180} y={118} width={70} height={20} rx={10} fill={CD.device} />
    <path d="M 400 96 L 510 96 L 494 180 L 416 180 Z" fill={CD.wood} stroke={CD.woodDark} strokeWidth={8} strokeLinejoin="round" />
    <path d="M 410 124 L 500 124 M 416 152 L 496 152" stroke={CD.woodDark} strokeWidth={6} />
  </svg>
);

export const Bucket: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const frame = useCurrentFrame();
  return (
    <svg width={200} height={260} viewBox="0 0 200 260" style={{ position: "absolute", left: x - 100, top: y - 250, overflow: "visible" }}>
      {[0, 1, 2, 3].map((i) => {
        const u = ((frame + i * 18) % 72) / 72;
        return <circle key={i} cx={60 + i * 28 + Math.sin(u * 7) * 12} cy={120 - u * 130} r={14 + i * 3} fill="#E8F8FF" stroke="#8FCDEB" strokeWidth={4} opacity={1 - u} />;
      })}
      <path d="M 40 130 Q 100 70 160 130" stroke={CD.device} strokeWidth={8} fill="none" />
      <path d="M 30 130 L 170 130 L 150 250 L 50 250 Z" fill="#7FB8DE" />
      <ellipse cx={100} cy={130} rx={70} ry={16} fill="#E8F8FF" />
    </svg>
  );
};
