/**
 * The code-drawn scenes of a Postcards from Africa episode: the hook (a strait map, a
 * timeline, footprints, a moonbow, a river, dead trees or penguins), the title page, the traveler's notes, and the next-stop map or the season finale. The title and
 * next-stop maps draw the season's route so far. Everything animates from the local frame.
 */

import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { HAND, MARKER, MoroccoFlag } from "../styletest/shared";
import { REGIONS, regionOf, type Region } from "./regions";
import type { Episode, FlagId, TimelinePoint } from "./types";

export const PAPER = "#efe6d2";
export const INK = "#2a2a3a";
export const RED = "#b0302a";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Paper with a soft vignette and faint grain. */
export const Paper: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: PAPER }}>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(255,255,255,0.35) 0%, rgba(120,90,40,0.18) 100%)" }} />
    <svg width={1080} height={1920} style={{ position: "absolute", opacity: 0.25 }}>
      <filter id="paper-grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={4} />
        <feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.35  0 0 0 0 0.2  0 0 0 0.35 0" />
      </filter>
      <rect width={1080} height={1920} filter="url(#paper-grain)" />
    </svg>
    {children}
  </AbsoluteFill>
);

/** Egypt's flag, simplified: red, white and black bands with the gold eagle. */
const EgyptFlag: React.FC<{ w?: number; border?: string }> = ({ w = 96, border = "transparent" }) => (
  <svg width={w} height={(w * 2) / 3} viewBox="0 0 60 40" style={{ borderRadius: 4, outline: `3px solid ${border}` }}>
    <rect width={60} height={40} fill="#ffffff" />
    <rect width={60} height={13.33} fill="#ce1126" />
    <rect y={26.67} width={60} height={13.33} fill="#000000" />
    <path d="M 30 14.5 L 33 17 L 36.5 16 L 34 20 L 33 25 L 30 23.5 L 27 25 L 26 20 L 23.5 16 L 27 17 Z" fill="#c09300" />
  </svg>
);

/** Tanzania's flag: green and blue triangles split by a black diagonal band edged in yellow. */
const TanzaniaFlag: React.FC<{ w?: number; border?: string }> = ({ w = 96, border = "transparent" }) => (
  <svg width={w} height={(w * 2) / 3} viewBox="0 0 60 40" style={{ borderRadius: 4, outline: `3px solid ${border}` }}>
    <rect width={60} height={40} fill="#1eb53a" />
    <path d="M 60 0 L 60 40 L 0 40 Z" fill="#00a3dd" />
    <line x1={-4} y1={42.7} x2={64} y2={-2.7} stroke="#fcd116" strokeWidth={15} />
    <line x1={-4} y1={42.7} x2={64} y2={-2.7} stroke="#000000" strokeWidth={10} />
  </svg>
);

/** Zambia's flag, simplified: green field, the orange eagle over red, black and orange stripes at the fly. */
const ZambiaFlag: React.FC<{ w?: number; border?: string }> = ({ w = 96, border = "transparent" }) => (
  <svg width={w} height={(w * 2) / 3} viewBox="0 0 60 40" style={{ borderRadius: 4, outline: `3px solid ${border}` }}>
    <rect width={60} height={40} fill="#198a00" />
    <rect x={43.3} y={16} width={5.6} height={24} fill="#de2010" />
    <rect x={48.9} y={16} width={5.6} height={24} fill="#000000" />
    <rect x={54.5} y={16} width={5.5} height={24} fill="#ef7d00" />
    <path d="M 43 8 Q 47 4 51.5 8.5 Q 56 4 60 8 Q 56 9.5 53 11 L 52.5 14 L 50.5 14 L 50 11 Q 47 9.5 43 8 Z" fill="#ef7d00" />
  </svg>
);

/** Zimbabwe's flag, simplified: seven bands with the white triangle, red star and gold bird at the hoist. */
const ZimbabweFlag: React.FC<{ w?: number; border?: string }> = ({ w = 96, border = "transparent" }) => {
  const bands = ["#006400", "#ffd200", "#d40000", "#000000", "#d40000", "#ffd200", "#006400"];
  return (
    <svg width={w} height={(w * 2) / 3} viewBox="0 0 60 40" style={{ borderRadius: 4, outline: `3px solid ${border}` }}>
      {bands.map((c, i) => (
        <rect key={i} y={(i * 40) / 7} width={60} height={40 / 7 + 0.2} fill={c} />
      ))}
      <path d="M 0 0 L 23 20 L 0 40 Z" fill="#ffffff" stroke="#000000" strokeWidth={1.2} />
      <path d="M 9 13.5 L 10.5 17.8 L 15 17.8 L 11.4 20.4 L 12.8 24.8 L 9 22.1 L 5.2 24.8 L 6.6 20.4 L 3 17.8 L 7.5 17.8 Z" fill="#d40000" />
      <path d="M 7.6 17 L 10.4 17 L 10 22 L 8 22 Z" fill="#ffd200" />
    </svg>
  );
};

/** Botswana's flag: light blue with a black band edged in white. */
const BotswanaFlag: React.FC<{ w?: number; border?: string }> = ({ w = 96, border = "transparent" }) => (
  <svg width={w} height={(w * 2) / 3} viewBox="0 0 60 40" style={{ borderRadius: 4, outline: `3px solid ${border}` }}>
    <rect width={60} height={40} fill="#75aadb" />
    <rect y={15} width={60} height={10} fill="#ffffff" />
    <rect y={16.67} width={60} height={6.66} fill="#000000" />
  </svg>
);

/** Namibia's flag: blue and green triangles split by a red diagonal edged in white, with a golden sun. */
const NamibiaFlag: React.FC<{ w?: number; border?: string }> = ({ w = 96, border = "transparent" }) => {
  const rays = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6;
    const b = a + Math.PI / 12;
    const c = a - Math.PI / 12;
    return `M ${12 + Math.cos(a) * 8} ${11 + Math.sin(a) * 8} L ${12 + Math.cos(b) * 4} ${11 + Math.sin(b) * 4} L ${12 + Math.cos(c) * 4} ${11 + Math.sin(c) * 4} Z`;
  }).join(" ");
  return (
    <svg width={w} height={(w * 2) / 3} viewBox="0 0 60 40" style={{ borderRadius: 4, outline: `3px solid ${border}` }}>
      <rect width={60} height={40} fill="#009543" />
      <path d="M 0 0 L 60 0 L 0 40 Z" fill="#003580" />
      <line x1={-4} y1={42.7} x2={64} y2={-2.7} stroke="#ffffff" strokeWidth={15} />
      <line x1={-4} y1={42.7} x2={64} y2={-2.7} stroke="#d21034" strokeWidth={10} />
      <path d={rays} fill="#ffce00" />
      <circle cx={12} cy={11} r={3.6} fill="#ffce00" stroke="#003580" strokeWidth={0.6} />
    </svg>
  );
};

/** South Africa's flag: red and blue fields, a green Y edged in white, and a black triangle edged in gold at the hoist. */
const SouthAfricaFlag: React.FC<{ w?: number; border?: string }> = ({ w = 96, border = "transparent" }) => (
  <svg width={w} height={(w * 2) / 3} viewBox="0 0 60 40" style={{ borderRadius: 4, outline: `3px solid ${border}` }}>
    <rect width={60} height={20} fill="#e03c31" />
    <rect y={20} width={60} height={20} fill="#001489" />
    <path d="M -2 -1.6 L 25 20 L 62 20 M -2 41.6 L 25 20" fill="none" stroke="#ffffff" strokeWidth={13.3} />
    <path d="M -2 -1.6 L 25 20 L 62 20 M -2 41.6 L 25 20" fill="none" stroke="#007749" strokeWidth={8} />
    <path d="M 0 4.6 L 19.3 20 L 0 35.4 Z" fill="#000000" stroke="#ffb81c" strokeWidth={2.6} />
  </svg>
);

/** Colombia's flag: a yellow top half over blue and red bands. */
const ColombiaFlag: React.FC<{ w?: number; border?: string }> = ({ w = 96, border = "transparent" }) => (
  <svg width={w} height={(w * 2) / 3} viewBox="0 0 60 40" style={{ borderRadius: 4, outline: `3px solid ${border}` }}>
    <rect width={60} height={20} fill="#fcd116" />
    <rect y={20} width={60} height={10} fill="#003893" />
    <rect y={30} width={60} height={10} fill="#ce1126" />
  </svg>
);

/** Ecuador's flag: the same yellow-blue-red bands as Colombia's, with a simplified coat of arms in the centre. */
const EcuadorFlag: React.FC<{ w?: number; border?: string }> = ({ w = 96, border = "transparent" }) => (
  <svg width={w} height={(w * 2) / 3} viewBox="0 0 60 40" style={{ borderRadius: 4, outline: `3px solid ${border}` }}>
    <rect width={60} height={20} fill="#ffdd00" />
    <rect y={20} width={60} height={10} fill="#034ea2" />
    <rect y={30} width={60} height={10} fill="#ed1c24" />
    <ellipse cx={30} cy={20} rx={5.5} ry={7} fill="#6fb3e0" stroke="#7a5a2a" strokeWidth={1.4} />
    <path d="M 24.5 13.5 Q 30 10 35.5 13.5 L 33 15 Q 30 13 27 15 Z" fill="#5a4630" />
    <path d="M 26 23 Q 30 20 34 23 L 34 25 L 26 25 Z" fill="#3f8f4a" />
  </svg>
);

/** Peru's civil flag: red, white and red vertical bands. */
const StripeFlag: React.FC<{ w: number; border: string; children: React.ReactNode }> = ({ w, border, children }) => (
  <svg width={w} height={(w * 2) / 3} viewBox="0 0 90 60" style={{ border: `3px solid ${border}`, borderRadius: 4, display: "block" }}>
    {children}
  </svg>
);

const SouthFlag: React.FC<{ country: "bolivia" | "chile" | "argentina" | "brazil"; w: number; border: string }> = ({ country, w, border }) => (
  <StripeFlag w={w} border={border}>
    {country === "bolivia" ? (
      <>
        <rect width={90} height={20} fill="#d52b1e" />
        <rect y={20} width={90} height={20} fill="#f9e300" />
        <rect y={40} width={90} height={20} fill="#007934" />
      </>
    ) : country === "chile" ? (
      <>
        <rect width={90} height={30} fill="#ffffff" />
        <rect y={30} width={90} height={30} fill="#d52b1e" />
        <rect width={30} height={30} fill="#0039a6" />
        <path d="M 15 6 L 17 12.4 L 23.6 12.4 L 18.3 16.3 L 20.3 22.6 L 15 18.7 L 9.7 22.6 L 11.7 16.3 L 6.4 12.4 L 13 12.4 Z" fill="#ffffff" />
      </>
    ) : country === "argentina" ? (
      <>
        <rect width={90} height={60} fill="#74acdf" />
        <rect y={20} width={90} height={20} fill="#ffffff" />
        <circle cx={45} cy={30} r={6} fill="#f6b40e" />
      </>
    ) : (
      <>
        <rect width={90} height={60} fill="#009b3a" />
        <path d="M 45 6 L 82 30 L 45 54 L 8 30 Z" fill="#fedf00" />
        <circle cx={45} cy={30} r={12} fill="#002776" />
        <path d="M 33.5 27 Q 46 24 56.5 33" fill="none" stroke="#ffffff" strokeWidth={2} />
      </>
    )}
  </StripeFlag>
);

const PeruFlag: React.FC<{ w?: number; border?: string }> = ({ w = 96, border = "transparent" }) => (
  <svg width={w} height={(w * 2) / 3} viewBox="0 0 60 40" style={{ borderRadius: 4, outline: `3px solid ${border}` }}>
    <rect width={60} height={40} fill="#ffffff" />
    <rect width={20} height={40} fill="#d91023" />
    <rect x={40} width={20} height={40} fill="#d91023" />
  </svg>
);

const JapanFlag: React.FC<{ w?: number; border?: string }> = ({ w = 96, border = "transparent" }) => (
  <StripeFlag w={w} border={border}>
    <rect width={90} height={60} fill="#ffffff" />
    <circle cx={45} cy={30} r={18} fill="#bc002d" />
  </StripeFlag>
);

const VietnamFlag: React.FC<{ w?: number; border?: string }> = ({ w = 96, border = "transparent" }) => (
  <svg width={w} height={(w * 2) / 3} viewBox="0 0 90 60" style={{ border: `3px solid ${border}` }}>
    <rect width="90" height="60" fill="#da251d" />
    <path d="M45 12 L49.04 24.44 L62.12 24.44 L51.54 32.12 L55.58 44.56 L45 36.88 L34.42 44.56 L38.46 32.12 L27.88 24.44 L40.96 24.44 Z" fill="#ffee00" />
  </svg>
);

const CambodiaFlag: React.FC<{ w?: number; border?: string }> = ({ w = 96, border = "transparent" }) => (
  <svg width={w} height={(w * 2) / 3} viewBox="0 0 90 60" style={{ border: `3px solid ${border}` }}>
    <rect width="90" height="60" fill="#032ea1" />
    <rect y="15" width="90" height="30" fill="#e00025" />
    <path d="M24 42 L66 42 L66 37 L60 37 L60 31 L54 31 L54 26 L49 26 L45 18 L41 26 L36 26 L36 31 L30 31 L30 37 L24 37 Z" fill="#fff" />
  </svg>
);

const ThailandFlag: React.FC<{ w?: number; border?: string }> = ({ w = 96, border = "transparent" }) => (
  <svg width={w} height={(w * 2) / 3} viewBox="0 0 90 60" style={{ border: `3px solid ${border}` }}>
    <rect width="90" height="60" fill="#a51931" />
    <rect y="10" width="90" height="40" fill="#f4f5f8" />
    <rect y="20" width="90" height="20" fill="#2d2a4a" />
  </svg>
);

const IndonesiaFlag: React.FC<{ w?: number; border?: string }> = ({ w = 96, border = "transparent" }) => (
  <svg width={w} height={(w * 2) / 3} viewBox="0 0 90 60" style={{ border: `3px solid ${border}` }}>
    <rect width="90" height="60" fill="#fff" />
    <rect width="90" height="30" fill="#ce1126" />
  </svg>
);

const NepalFlag: React.FC<{ w?: number; border?: string }> = ({ w = 96, border = "transparent" }) => (
  <svg width={w} height={(w * 2) / 3} viewBox="0 0 90 60" style={{ border: `3px solid ${border}` }}>
    <path d="M22 2 L66 30 L42 30 L68 58 L22 58 Z" fill="#dc143c" stroke="#003893" strokeWidth="3.5" strokeLinejoin="round" />
    <path d="M28 20 Q36 28 44 20 Q42 30 36 30 Q30 30 28 20 Z" fill="#fff" />
    <circle cx="36" cy="46" r="6" fill="#fff" />
  </svg>
);

const IndiaFlag: React.FC<{ w?: number; border?: string }> = ({ w = 96, border = "transparent" }) => (
  <svg width={w} height={(w * 2) / 3} viewBox="0 0 90 60" style={{ border: `3px solid ${border}` }}>
    <rect width="90" height="60" fill="#fff" />
    <rect width="90" height="20" fill="#ff9933" />
    <rect y="40" width="90" height="20" fill="#138808" />
    <circle cx="45" cy="30" r="8" fill="none" stroke="#000080" strokeWidth="1.6" />
    <path d="M45 22 V38 M37 30 H53 M39.3 24.3 L50.7 35.7 M50.7 24.3 L39.3 35.7" stroke="#000080" strokeWidth="0.8" />
  </svg>
);

const OneFlag: React.FC<{ country: FlagId; w?: number; border?: string }> = ({ country, w, border }) =>
  country === "india" ? (
    <IndiaFlag w={w} border={border} />
  ) : country === "nepal" ? (
    <NepalFlag w={w} border={border} />
  ) : country === "indonesia" ? (
    <IndonesiaFlag w={w} border={border} />
  ) : country === "cambodia" ? (
    <CambodiaFlag w={w} border={border} />
  ) : country === "thailand" ? (
    <ThailandFlag w={w} border={border} />
  ) : country === "vietnam" ? (
    <VietnamFlag w={w} border={border} />
  ) : country === "japan" ? (
    <JapanFlag w={w} border={border} />
  ) : country === "bolivia" || country === "chile" || country === "argentina" || country === "brazil" ? (
    <SouthFlag country={country} w={w ?? 96} border={border ?? "transparent"} />
  ) : country === "peru" ? (
    <PeruFlag w={w} border={border} />
  ) : country === "ecuador" ? (
    <EcuadorFlag w={w} border={border} />
  ) : country === "colombia" ? (
    <ColombiaFlag w={w} border={border} />
  ) : country === "southafrica" ? (
    <SouthAfricaFlag w={w} border={border} />
  ) : country === "namibia" ? (
    <NamibiaFlag w={w} border={border} />
  ) : country === "botswana" ? (
    <BotswanaFlag w={w} border={border} />
  ) : country === "egypt" ? (
    <EgyptFlag w={w} border={border} />
  ) : country === "tanzania" ? (
    <TanzaniaFlag w={w} border={border} />
  ) : country === "zambia" ? (
    <ZambiaFlag w={w} border={border} />
  ) : country === "zimbabwe" ? (
    <ZimbabweFlag w={w} border={border} />
  ) : (
    <MoroccoFlag w={w} border={border} />
  );

/** One flag, or several side by side for a stop on a border. */
export const Flag: React.FC<{ country: Episode["flag"]; w?: number; border?: string }> = ({ country, w, border }) =>
  Array.isArray(country) ? (
    <div style={{ display: "flex", gap: 12 }}>
      {country.map((c) => (
        <OneFlag key={c} country={c} w={w} border={border} />
      ))}
    </div>
  ) : (
    <OneFlag country={country} w={w} border={border} />
  );

/** 0→1 draw-on progress for a stroke with pathLength={1}. */
const draw = (f: number, start: number, end: number) => interpolate(f, [start, end], [1, 0], { ...clamp, easing: Easing.inOut(Easing.cubic) });

/* ------------------------------------------------------------------ hook: the Strait */
export const HookScene: React.FC = () => {
  const f = useCurrentFrame();
  const europe = "M -20 -20 L 1100 -20 L 1100 700 C 900 720, 720 790, 600 860 C 560 885, 520 900, 470 880 C 330 820, 160 760, -20 780 Z";
  const africa = "M -20 1940 L -20 1190 C 200 1160, 380 1100, 500 1030 C 530 1010, 560 1005, 600 1030 C 720 1110, 880 1150, 1100 1150 L 1100 1940 Z";
  const plane = interpolate(f, [40, 120], [-0.1, 1.1], clamp);
  const px = interpolate(plane, [0, 1], [-60, 1140]);
  const py = 950 + Math.sin(plane * Math.PI * 2) * 18;
  return (
    <Paper>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
        <rect x={0} y={600} width={1080} height={650} fill="#9cc3d8" opacity={interpolate(f, [10, 40], [0, 0.45], clamp)} />
        <path d={europe} fill="#b9c79a" opacity={interpolate(f, [15, 45], [0, 0.75], clamp)} />
        <path d={africa} fill="#e2b874" opacity={interpolate(f, [15, 45], [0, 0.8], clamp)} />
        <path d={europe} fill="none" stroke={INK} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={draw(f, 0, 35)} strokeLinejoin="round" />
        <path d={africa} fill="none" stroke={INK} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={draw(f, 8, 43)} strokeLinejoin="round" />
        <g opacity={interpolate(f, [45, 60], [0, 1], clamp)}>
          <line x1={545} y1={898} x2={548} y2={1010} stroke={RED} strokeWidth={6} strokeLinecap="round" />
          <path d="M 530 915 L 545 893 L 560 915 M 533 993 L 548 1015 L 563 993" fill="none" stroke={RED} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          <text x={590} y={975} fontFamily={MARKER} fontSize={92} fill={RED}>14 km</text>
        </g>
        <text x={90} y={480} fontFamily={HAND} fontSize={84} fill={INK} opacity={interpolate(f, [25, 40], [0, 1], clamp)}>EUROPE</text>
        <text x={92} y={545} fontFamily={HAND} fontSize={48} fill={INK} opacity={interpolate(f, [30, 45], [0, 0.8], clamp)}>Spain</text>
        <text x={90} y={1420} fontFamily={HAND} fontSize={84} fill={INK} opacity={interpolate(f, [30, 45], [0, 1], clamp)}>AFRICA</text>
        <text x={92} y={1485} fontFamily={HAND} fontSize={48} fill={INK} opacity={interpolate(f, [35, 50], [0, 0.8], clamp)}>Morocco</text>
        <text x={640} y={780} fontFamily={HAND} fontSize={38} fill={INK} opacity={interpolate(f, [50, 65], [0, 0.7], clamp)}>Strait of Gibraltar</text>
        {plane > 0 && plane < 1 ? (
          <g>
            <path d={`M -60 950 Q ${px / 2} ${py + 30} ${px} ${py}`} fill="none" stroke={INK} strokeWidth={3} strokeDasharray="10 12" opacity={0.5} />
            <path transform={`translate(${px} ${py}) rotate(${Math.cos(plane * Math.PI * 2) * 12})`} d="M 40 0 L -30 -22 L -14 0 L -30 22 Z M -14 0 L 40 0" fill="#fffbea" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          </g>
        ) : null}
      </svg>
    </Paper>
  );
};

/* ------------------------------------------------------------------ hook: a timeline */
const TimelineIcon: React.FC<{ icon: TimelinePoint["icon"]; x: number; y: number }> = ({ icon, x, y }) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
    {icon === "pyramid" ? (
      <>
        <path d="M -60 0 L 0 -90 L 60 0 Z" fill="#e2b874" />
        <path d="M 0 -90 L 12 0" fill="none" />
      </>
    ) : icon === "crown" ? (
      <path d="M -46 0 L -46 -50 L -24 -26 L 0 -62 L 24 -26 L 46 -50 L 46 0 Z" fill="#e8c35a" />
    ) : (
      <>
        <circle cx={0} cy={-46} r={42} fill="#f3ecd2" />
        <circle cx={-14} cy={-58} r={8} fill="none" />
        <circle cx={14} cy={-34} r={6} fill="none" />
        <path d="M 30 -10 L 52 -2 L 44 8" fill="none" />
      </>
    )}
  </g>
);

export const TimelineScene: React.FC<{ ep: Episode }> = ({ ep }) => {
  const f = useCurrentFrame();
  const tl = ep.timeline;
  if (!tl) return <Paper />;
  const years = tl.points.map((p) => p.year);
  const lo = Math.min(...years) - 120;
  const hi = Math.max(...years) + 60;
  const X0 = 130;
  const X1 = 950;
  const Y = 1000;
  const xOf = (yr: number) => X0 + ((yr - lo) / (hi - lo)) * (X1 - X0);
  return (
    <Paper>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
        <line x1={60} y1={Y} x2={1020} y2={Y} stroke={INK} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={draw(f, 0, 30)} />
        {tl.points.map((p, i) => {
          const x = xOf(p.year);
          const at = 30 + i * 16;
          const o = interpolate(f, [at, at + 10], [0, 1], clamp);
          const pop = interpolate(f, [at, at + 10], [0.6, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
          const anchor = i === 0 ? "start" : i === tl.points.length - 1 ? "end" : "middle";
          const tx = i === 0 ? x - 70 : i === tl.points.length - 1 ? x + 70 : x;
          // Middle points sit on a lower row so neighbouring labels never collide.
          const lift = i === 0 || i === tl.points.length - 1 ? 0 : -150;
          return (
            <g key={p.label} opacity={o}>
              <g transform={`translate(${x} ${Y - 40}) scale(${pop * 1.6})`}>
                <TimelineIcon icon={p.icon} x={0} y={0} />
              </g>
              <circle cx={x} cy={Y} r={20} fill={RED} stroke={INK} strokeWidth={5} />
              <text x={tx} y={Y - 390 - lift} textAnchor={anchor} fontFamily={HAND} fontSize={64} fill={INK}>
                {p.label}
              </text>
              <text x={tx} y={Y - 460 - lift} textAnchor={anchor} fontFamily={MARKER} fontSize={58} fill={RED}>
                {p.sub}
              </text>
            </g>
          );
        })}
        {tl.gaps.map((g, i) => {
          const a = xOf(tl.points[i].year);
          const b = xOf(tl.points[i + 1].year);
          const at = 80 + i * 25;
          const d = `M ${a} ${Y + 60} L ${a} ${Y + 100} L ${b} ${Y + 100} L ${b} ${Y + 60}`;
          return (
            <g key={g}>
              <path d={d} fill="none" stroke={RED} strokeWidth={8} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={draw(f, at, at + 18)} />
              <text x={(a + b) / 2} y={Y + 190 + i * 90} textAnchor="middle" fontFamily={MARKER} fontSize={66} fill={RED} opacity={interpolate(f, [at + 12, at + 22], [0, 1], clamp)}>
                {g}
              </text>
            </g>
          );
        })}
      </svg>
    </Paper>
  );
};

/* ------------------------------------------------------------------ hook: footprints */
/** One footprint pointing up (−y), heel at the origin's bottom; `left` mirrors it. */
const Footprint: React.FC<{ left: boolean }> = ({ left }) => (
  <g transform={left ? "scale(-1 1)" : undefined}>
    <path
      d="M 2 -38 C 15 -37 19 -20 15 -2 C 12 14 13 30 2 34 C -10 36 -13 22 -12 4 C -12 -14 -14 -38 2 -38 Z"
      fill="#7f7362"
      stroke="#5d5345"
      strokeWidth={2}
    />
    <ellipse cx={-6} cy={-48} rx={6.5} ry={7.5} fill="#7f7362" />
    <circle cx={4} cy={-49} r={4.2} fill="#7f7362" />
    <circle cx={11} cy={-45} r={3.6} fill="#7f7362" />
    <circle cx={16} cy={-39} r={3.2} fill="#7f7362" />
    <circle cx={19} cy={-32} r={2.8} fill="#7f7362" />
  </g>
);

/** Two trails of footprints pressed into a patch of ash one step at a time, then dated. */
export const FootprintsScene: React.FC<{ ep: Episode }> = ({ ep }) => {
  const f = useCurrentFrame();
  const STEPS = 9;
  const ash = "M 170 500 C 300 430, 520 470, 700 440 C 840 420, 960 470, 945 610 C 930 800, 990 1000, 950 1180 C 920 1330, 960 1420, 800 1430 C 620 1450, 420 1400, 250 1440 C 120 1450, 140 1300, 150 1150 C 160 980, 90 820, 130 680 C 150 590, 120 540, 170 500 Z";
  const trail = (dx: number, size: number, delay: number) =>
    Array.from({ length: STEPS }, (_, i) => {
      const t = i / (STEPS - 1);
      const y = 1320 - t * 760;
      const x = 540 + dx + Math.sin(t * Math.PI * 1.1) * 70;
      const heading = Math.atan2(Math.cos(t * Math.PI * 1.1) * 70 * Math.PI * 1.1, 780) * (180 / Math.PI);
      const left = i % 2 === 0;
      const side = (left ? -1 : 1) * 24 * size;
      const at = 14 + delay + i * 15;
      const press = interpolate(f, [at, at + 7], [1.35, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
      const o = interpolate(f, [at, at + 5], [0, 0.9], clamp);
      return (
        <g key={`${dx}-${i}`} opacity={o} transform={`translate(${x + side} ${y}) rotate(${heading}) scale(${size * press})`}>
          <Footprint left={left} />
        </g>
      );
    });
  const done = 14 + 6 + STEPS * 15;
  const labels = ep.footprints ?? { date: "", place: "" };
  return (
    <Paper>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
        <path d={ash} fill="#cfc5b4" opacity={interpolate(f, [0, 20], [0, 0.85], clamp)} />
        <path d={ash} fill="none" stroke={INK} strokeWidth={5} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={draw(f, 0, 24)} />
        {trail(-110, 1.45, 0)}
        {trail(120, 1.1, 6)}
      </svg>
      <div style={{ position: "absolute", top: 190, left: 0, right: 0, textAlign: "center" }}>
        <div style={{ fontFamily: MARKER, fontSize: 92, color: RED, opacity: interpolate(f, [done, done + 12], [0, 1], clamp), translate: `0 ${interpolate(f, [done, done + 12], [20, 0], clamp)}px` }}>
          {labels.date}
        </div>
        <div style={{ fontFamily: HAND, fontSize: 64, color: INK, opacity: interpolate(f, [done + 8, done + 20], [0, 1], clamp) }}>{labels.place}</div>
      </div>
    </Paper>
  );
};

/* ------------------------------------------------------------------ hook: a moonbow */
/** Night falls on the page: the moon rises, spray climbs off the falls and a pale rainbow arcs through it. */
export const MoonbowScene: React.FC<{ ep: Episode }> = ({ ep }) => {
  const f = useCurrentFrame();
  const night = interpolate(f, [0, 25], [0, 1], clamp);
  const moonY = interpolate(f, [5, 70], [800, 560], { ...clamp, easing: Easing.out(Easing.cubic) });
  const arc = draw(f, 70, 125);
  const bands = ["#fff7e0", "#e9f0ff", "#f2e6ff", "#e6fff4"];
  const labels: { label: string; place: string; image?: string } = ep.moonbow ?? { label: "", place: "" };
  const done = 130;
  const stars = Array.from({ length: 34 }, (_, i) => ({ x: ((i * 197) % 1040) + 20, y: ((i * 131) % 620) + 160, r: 1.6 + ((i * 7) % 3) }));
  return (
    <Paper>
      <AbsoluteFill style={{ background: "linear-gradient(#141c3c 0%, #23305e 55%, #2e3b5e 100%)", opacity: night * 0.96 }} />
      {labels.image ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 560, bottom: 0, overflow: "hidden", opacity: night }}>
          <Img src={staticFile(labels.image)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 0%", filter: "brightness(0.5) saturate(0.45)" }} />
          <AbsoluteFill style={{ background: "#1c2a66", mixBlendMode: "multiply", opacity: 0.75 }} />
          <AbsoluteFill style={{ background: "linear-gradient(#23305e 0%, rgba(35,48,94,0) 22%)" }} />
        </div>
      ) : null}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
        {stars.map((st, i) => (
          <circle
            key={i}
            cx={st.x}
            cy={st.y}
            r={st.r}
            fill="#fffbe8"
            opacity={interpolate(f, [10 + (i % 9) * 3, 25 + (i % 9) * 3], [0, 0.8], clamp) * (0.6 + 0.4 * Math.sin(f / 9 + i))}
          />
        ))}
        <circle cx={860} cy={moonY} r={78} fill="#fff6d8" opacity={night} />
        <circle cx={860} cy={moonY} r={130} fill="#fff6d8" opacity={night * 0.12} />
        <defs>
          <filter id="moonbow-soft" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="22" />
          </filter>
          <filter id="moonbow-glow" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>
        {/* Spray rising from the gorge. */}
        {Array.from({ length: 9 }, (_, i) => {
          const rise = ((f * 1.6 + i * 60) % 520) / 520;
          return <ellipse key={i} cx={120 + i * 110} cy={1300 - rise * 420} rx={150 + rise * 90} ry={70 + rise * 40} fill="#dfe8ff" filter="url(#moonbow-soft)" opacity={night * 0.3 * (1 - rise)} />;
        })}
        {bands.map((c, i) => (
          <path
            key={c}
            d={`M ${110 + i * 16} 1250 A ${430 - i * 16} ${430 - i * 16} 0 0 1 ${970 - i * 16} 1250`}
            fill="none"
            stroke={c}
            strokeWidth={14}
            strokeLinecap="round"
            opacity={0.6}
            filter="url(#moonbow-glow)"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={arc}
          />
        ))}
      </svg>
      <div style={{ position: "absolute", top: 190, left: 0, right: 0, textAlign: "center" }}>
        <div
          style={{
            fontFamily: MARKER,
            fontSize: 110,
            color: "#fff6d8",
            opacity: interpolate(f, [done, done + 12], [0, 1], clamp),
            translate: `0 ${interpolate(f, [done, done + 12], [20, 0], clamp)}px`,
          }}
        >
          {labels.label}
        </div>
        <div style={{ fontFamily: HAND, fontSize: 64, color: "#dfe8ff", opacity: interpolate(f, [done + 8, done + 20], [0, 1], clamp) }}>{labels.place}</div>
      </div>
    </Paper>
  );
};

/* ------------------------------------------------------------------ hook: a river into the desert */
/** A pen draws a river from rainy highlands down the page; it fans out into a delta and fades into the sand. */
export const RiverScene: React.FC<{ ep: Episode }> = ({ ep }) => {
  const f = useCurrentFrame();
  const labels = ep.river ?? { label: "", place: "", source: "", sink: "" };
  const main = "M 470 470 C 540 580, 400 660, 470 770 C 540 880, 450 940, 540 1010";
  const branches = [
    "M 540 1010 C 470 1100, 360 1180, 250 1260",
    "M 540 1010 C 500 1120, 430 1220, 380 1330",
    "M 540 1010 C 545 1130, 520 1240, 520 1360",
    "M 540 1010 C 590 1120, 640 1220, 670 1340",
    "M 540 1010 C 620 1090, 730 1160, 820 1250",
    "M 540 1010 C 640 1050, 780 1080, 900 1130",
  ];
  const islands = [
    [430, 1150],
    [470, 1250],
    [590, 1180],
    [640, 1280],
    [720, 1170],
    [350, 1230],
    [560, 1300],
  ];
  const sand = interpolate(f, [70, 110], [0, 1], clamp);
  const done = 130;
  return (
    <Paper>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="river-fade" x1="0" y1="1010" x2="0" y2="1380" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#4f8fc9" stopOpacity={1} />
            <stop offset="1" stopColor="#4f8fc9" stopOpacity={0.05} />
          </linearGradient>
        </defs>
        {/* The Kalahari: a wash of sand under the delta. */}
        <ellipse cx={560} cy={1260} rx={470} ry={250} fill="#e2c48e" opacity={sand * 0.7} />
        <text x={760} y={1470} fontFamily={HAND} fontSize={56} fill="#9a6b2f" opacity={sand}>
          {labels.sink}
        </text>
        {/* Rainy highlands where the river rises. */}
        <path d="M 250 470 Q 330 390 410 450 Q 470 380 560 440 Q 640 380 720 470 Z" fill="#9fb07a" opacity={interpolate(f, [0, 15], [0, 0.8], clamp)} />
        {Array.from({ length: 12 }, (_, i) => {
          const fall = ((f * 9 + i * 37) % 90) / 90;
          return <line key={i} x1={280 + i * 38} y1={300 + fall * 120} x2={274 + i * 38} y2={322 + fall * 120} stroke="#4f8fc9" strokeWidth={4} strokeLinecap="round" opacity={interpolate(f, [0, 15], [0, 0.7], clamp) * (1 - fall)} />;
        })}
        <text x={740} y={440} fontFamily={HAND} fontSize={56} fill={INK} opacity={interpolate(f, [5, 20], [0, 1], clamp)}>
          {labels.source}
        </text>
        <path d={main} fill="none" stroke="#4f8fc9" strokeWidth={16} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={draw(f, 10, 60)} />
        {branches.map((d, i) => (
          <path key={i} d={d} fill="none" stroke="url(#river-fade)" strokeWidth={11 - i * 0.6} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={draw(f, 60 + i * 4, 105 + i * 4)} />
        ))}
        {islands.map(([x, y], i) => (
          <ellipse key={i} cx={x} cy={y} rx={22} ry={13} fill="#7fa65a" opacity={interpolate(f, [95 + i * 3, 105 + i * 3], [0, 0.85], clamp)} />
        ))}
      </svg>
      <div style={{ position: "absolute", top: 160, left: 0, right: 0, textAlign: "center" }}>
        <div style={{ fontFamily: MARKER, fontSize: 92, color: RED, opacity: interpolate(f, [done, done + 12], [0, 1], clamp), translate: `0 ${interpolate(f, [done, done + 12], [20, 0], clamp)}px` }}>
          {labels.label}
        </div>
        <div style={{ fontFamily: HAND, fontSize: 64, color: INK, opacity: interpolate(f, [done + 8, done + 20], [0, 1], clamp) }}>{labels.place}</div>
      </div>
    </Paper>
  );
};

/* ------------------------------------------------------------------ hook: dead trees on a clay pan */
/** A pen draws a white clay pan under a red dune, then black, bare trees; an age tag swings onto one. */
export const TreesScene: React.FC<{ ep: Episode }> = ({ ep }) => {
  const f = useCurrentFrame();
  const labels = ep.trees ?? { label: "", place: "", tag: "" };
  const wash = interpolate(f, [0, 25], [0, 1], clamp);
  const trees = [
    { x: 520, base: 1300, s: 1.75, at: 25 },
    { x: 190, base: 1215, s: 0.95, at: 40 },
    { x: 880, base: 1240, s: 1.05, at: 50 },
  ];
  const tree =
    "M 0 0 L -6 -120 L -40 -200 M -6 -120 L 18 -230 L -8 -310 M 18 -230 L 70 -290 M -40 -200 L -90 -235 M -40 -200 L -55 -260 M 70 -290 L 110 -300 M 70 -290 L 80 -340 M -8 -310 L 20 -360";
  const swing = interpolate(f, [95, 130], [-38, 0], { ...clamp, easing: Easing.out(Easing.elastic(1.2)) });
  const tagIn = interpolate(f, [90, 100], [0, 1], clamp);
  const done = 130;
  return (
    <Paper>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
        <rect x={0} y={420} width={1080} height={520} fill="#2f5fb3" opacity={wash * 0.85} />
        <defs>
          <linearGradient id="dune-wash" x1="0" y1="520" x2="1080" y2="1000" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#e88a45" />
            <stop offset="0.55" stopColor="#d36a32" />
            <stop offset="1" stopColor="#9c4a2b" />
          </linearGradient>
        </defs>
        <path d="M -40 1000 Q 200 600 420 520 Q 640 600 760 760 Q 900 700 1120 820 L 1120 1000 Z" fill="url(#dune-wash)" opacity={wash} />
        <path d="M 420 520 Q 560 700 640 1000" fill="none" stroke="#a5532a" strokeWidth={4} opacity={wash * 0.6} />
        <rect x={0} y={990} width={1080} height={420} fill="#f1ece1" opacity={wash} />
        {[[90, 1060, 260, 1110], [300, 1150, 480, 1100], [560, 1180, 760, 1140], [800, 1080, 1000, 1130], [180, 1290, 420, 1330], [620, 1300, 900, 1270]].map(([x1, y1, x2, y2], i) => (
          <path key={i} d={`M ${x1} ${y1} L ${(x1 + x2) / 2} ${y1 + 18} L ${x2} ${y2}`} fill="none" stroke="#c9bca5" strokeWidth={3} opacity={wash} />
        ))}
        {trees.map((t, i) => (
          <g key={i} transform={`translate(${t.x} ${t.base}) scale(${t.s})`}>
            <path d={tree} fill="none" stroke="#1d1a17" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={draw(f, t.at, t.at + 35)} />
          </g>
        ))}
        {/* The age tag, hung from the big tree's branch on a string. */}
        <g transform={`translate(${520 + 70 * 1.75} ${1300 - 290 * 1.75}) rotate(${swing})`} opacity={tagIn}>
          <line x1={0} y1={0} x2={0} y2={60} stroke={INK} strokeWidth={4} />
          <path d="M -140 60 L 140 60 L 140 170 L -140 170 Z" fill="#fbf6ea" stroke={INK} strokeWidth={5} />
          <circle cx={0} cy={78} r={8} fill="none" stroke={INK} strokeWidth={4} />
          <text x={0} y={150} textAnchor="middle" fontFamily={MARKER} fontSize={60} fill={RED}>
            {labels.tag}
          </text>
        </g>
      </svg>
      <div style={{ position: "absolute", top: 180, left: 0, right: 0, textAlign: "center" }}>
        <div style={{ fontFamily: MARKER, fontSize: 100, color: RED, opacity: interpolate(f, [done, done + 12], [0, 1], clamp), translate: `0 ${interpolate(f, [done, done + 12], [20, 0], clamp)}px` }}>
          {labels.label}
        </div>
        <div style={{ fontFamily: HAND, fontSize: 64, color: INK, opacity: interpolate(f, [done + 8, done + 20], [0, 1], clamp) }}>{labels.place}</div>
      </div>
    </Paper>
  );
};

/* ------------------------------------------------------------------ hook: penguins on an African beach */
export const PenguinsScene: React.FC<{ ep: Episode }> = ({ ep }) => {
  const f = useCurrentFrame();
  const labels = ep.penguins ?? { label: "", place: "", image: "" };
  const wash = interpolate(f, [0, 25], [0, 1], clamp);
  // Penguins waddle in from the left one by one: feet position, width and entry frame.
  const birds = [
    { x: 300, y: 1330, w: 175, at: 18 },
    { x: 520, y: 1265, w: 140, at: 34 },
    { x: 720, y: 1340, w: 165, at: 50 },
    { x: 890, y: 1255, w: 125, at: 66 },
  ];
  const walk = 42;
  const h = 1942 / 936;
  const quip = interpolate(f, [walk + 70, walk + 80], [0, 1], clamp);
  const done = 135;
  return (
    <Paper>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
        <rect x={0} y={420} width={1080} height={330} fill="#8fc3e6" opacity={wash * 0.8} />
        <rect x={0} y={740} width={1080} height={260} fill="#2fb0b8" opacity={wash * 0.85} />
        {[[60, 800, 330], [420, 850, 700], [760, 790, 1020], [150, 930, 480], [600, 950, 900]].map(([x1, y, x2], i) => (
          <path key={i} d={`M ${x1} ${y} Q ${(x1 + x2) / 2} ${y - 14} ${x2} ${y}`} fill="none" stroke="#e8f7f6" strokeWidth={4} strokeLinecap="round" opacity={wash * 0.8} />
        ))}
        <path d="M 0 990 Q 270 960 540 985 Q 810 1010 1080 975 L 1080 1410 L 0 1410 Z" fill="#f3e6c8" opacity={wash} />
        <path d="M 0 990 Q 270 960 540 985 Q 810 1010 1080 975" fill="none" stroke="#ffffff" strokeWidth={10} opacity={wash * 0.9} />
        <path d="M 0 990 Q 270 960 540 985 Q 810 1010 1080 975" fill="none" stroke={INK} strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={draw(f, 4, 30)} />
        <line x1={0} y1={742} x2={1080} y2={742} stroke={INK} strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={draw(f, 0, 24)} />
        {/* Granite boulders at both ends of the cove. */}
        {[
          "M -40 1010 Q -50 760 120 700 Q 260 660 300 820 Q 330 960 250 1015 Z",
          "M 180 1030 Q 200 900 300 900 Q 400 905 400 1000 Q 400 1040 330 1045 Z",
          "M 1120 1000 Q 1130 720 960 690 Q 820 680 790 830 Q 770 960 850 1005 Z",
          "M 700 1010 Q 700 930 770 925 Q 850 925 860 990 Q 860 1020 800 1025 Z",
        ].map((d, i) => (
          <g key={i}>
            <path d={d} fill="#b9b0a2" opacity={wash} />
            <path d={d} fill="none" stroke={INK} strokeWidth={5} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={draw(f, 8 + i * 6, 38 + i * 6)} />
          </g>
        ))}
      </svg>
      {birds.map((b, i) => {
        const t = interpolate(f, [b.at, b.at + walk], [0, 1], clamp);
        const x = interpolate(t, [0, 1], [-160 - i * 40, b.x], { easing: Easing.out(Easing.quad) });
        const moving = t > 0 && t < 1;
        const rot = moving ? Math.sin(f * 0.6 + i) * 8 : Math.sin(f * 0.12 + i * 2) * 2;
        const bob = moving ? -Math.abs(Math.sin(f * 0.6 + i)) * 10 : 0;
        return (
          <Img
            key={i}
            src={staticFile(labels.image)}
            style={{
              position: "absolute",
              left: x - b.w / 2,
              top: b.y - b.w * h + bob,
              width: b.w,
              rotate: `${rot}deg`,
              transformOrigin: "50% 100%",
              opacity: f >= b.at ? 1 : 0,
            }}
          />
        );
      })}
      <div style={{ position: "absolute", left: 600, top: 470, fontFamily: MARKER, fontSize: 104, color: RED, rotate: "-8deg", opacity: quip, scale: `${interpolate(quip, [0, 1], [1.4, 1])}` }}>
        Africa?!
      </div>
      <div style={{ position: "absolute", top: 180, left: 0, right: 0, textAlign: "center" }}>
        <div style={{ fontFamily: MARKER, fontSize: 100, color: RED, opacity: interpolate(f, [done, done + 12], [0, 1], clamp), translate: `0 ${interpolate(f, [done, done + 12], [20, 0], clamp)}px` }}>
          {labels.label}
        </div>
        <div style={{ fontFamily: HAND, fontSize: 64, color: INK, opacity: interpolate(f, [done + 8, done + 20], [0, 1], clamp) }}>{labels.place}</div>
      </div>
    </Paper>
  );
};

/* ------------------------------------------------------------------ hook: walls rising against pirates */
/** Side view: a port city on the shore, pirate ships sailing past, stone walls rising block by block in
 *  front of the city, then the ships turning away. */
export const WallsScene: React.FC<{ ep: Episode }> = ({ ep }) => {
  const f = useCurrentFrame();
  const labels = ep.walls ?? { label: "", place: "" };
  const wash = interpolate(f, [0, 25], [0, 1], clamp);
  const shore = 960;
  // Skyline: [x, width, height, colour, dome?]
  const buildings: [number, number, number, string, boolean][] = [
    [90, 120, 120, "#f2c14e", false], [205, 90, 170, "#d9774b", false], [290, 70, 250, "#f6e7c8", true],
    [355, 140, 130, "#5b8bd0", false], [490, 110, 190, "#e8a0b4", false], [595, 80, 300, "#f6e7c8", true],
    [670, 150, 140, "#f2c14e", false], [815, 100, 175, "#d9774b", false], [910, 90, 120, "#7fb08a", false],
  ];
  const segments = 9;
  const ships = [
    { y: 1120, s: 1.25, speed: 2.6, phase: 0, dir: 1 },
    { y: 1260, s: 1.6, speed: -2.1, phase: 820, dir: -1 },
    { y: 1040, s: 0.9, speed: 1.6, phase: 420, dir: 1 },
  ];
  const away = interpolate(f, [140, 185], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const done = 150;
  return (
    <Paper>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
        <rect x={0} y={420} width={1080} height={shore - 420} fill="#9fd0e6" opacity={wash * 0.75} />
        <rect x={0} y={shore} width={1080} height={1410 - shore} fill="#2f8fb0" opacity={wash * 0.85} />
        {[[80, 1080, 330], [430, 1180, 700], [720, 1060, 1000], [150, 1330, 520], [600, 1370, 950]].map(([x1, y, x2], i) => (
          <path key={i} d={`M ${x1} ${y} Q ${(x1 + x2) / 2} ${y - 12} ${x2} ${y}`} fill="none" stroke="#d6eef2" strokeWidth={4} strokeLinecap="round" opacity={wash * 0.7} />
        ))}
        {/* The old town's skyline, drawn in by the pen. */}
        {buildings.map(([x, w, h, c, dome], i) => {
          const top = shore - 40 - h;
          const d = dome
            ? `M ${x} ${shore - 40} L ${x} ${top + 40} Q ${x + w / 2} ${top - 30} ${x + w} ${top + 40} L ${x + w} ${shore - 40}`
            : `M ${x} ${shore - 40} L ${x} ${top} L ${x + w} ${top} L ${x + w} ${shore - 40}`;
          return (
            <g key={i}>
              <path d={`${d} Z`} fill={c} opacity={wash} />
              <path d={d} fill="none" stroke={INK} strokeWidth={4} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={draw(f, 4 + i * 3, 30 + i * 3)} />
              {!dome && h > 150 ? <rect x={x + w / 2 - 14} y={top + 30} width={28} height={36} fill={INK} opacity={wash * 0.5} /> : null}
            </g>
          );
        })}
        <rect x={0} y={shore - 44} width={1080} height={48} fill="#e9d6a8" opacity={wash} />
        {/* The walls, rising segment by segment in front of the city. */}
        {Array.from({ length: segments }, (_, i) => {
          const w = 1080 / segments;
          const x = i * w;
          const h = interpolate(f, [55 + i * 7, 75 + i * 7], [0, 120], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
          const top = shore - h;
          const merlons = [0, 1, 2].map((k) => `M ${x + 10 + k * (w / 3)} ${top} l 0 -22 l ${w / 3 - 20} 0 l 0 22`).join(" ");
          return (
            <g key={i} opacity={h > 1 ? 1 : 0}>
              <rect x={x} y={top} width={w + 1} height={h} fill="#cdb48a" stroke={INK} strokeWidth={4} />
              {h > 40 ? <path d={merlons} fill="#cdb48a" stroke={INK} strokeWidth={4} strokeLinejoin="round" /> : null}
              {h > 60 ? <path d={`M ${x} ${top + 45} L ${x + w} ${top + 45} M ${x} ${top + 85} L ${x + w} ${top + 85} M ${x + w / 2} ${top} L ${x + w / 2} ${top + 45} M ${x + w / 4} ${top + 45} L ${x + w / 4} ${top + 85}`} stroke="#a88f66" strokeWidth={3} /> : null}
            </g>
          );
        })}
        {/* Pirate ships sailing past, then turning away once the walls are up. */}
        {ships.map((sh, i) => {
          const x = ((((sh.phase + f * sh.speed * 4) % 1400) + 1400) % 1400) - 160;
          const bob = Math.sin(f * 0.12 + i) * 6;
          const leave = away * 260 * (i % 2 ? -1 : 1);
          return (
            <g key={i} transform={`translate(${x + leave} ${sh.y + bob}) scale(${sh.s * sh.dir} ${sh.s})`} opacity={wash * (1 - away * 0.8)}>
              <path d="M -60 0 L 60 0 L 45 22 L -45 22 Z" fill="#6b4a2e" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
              <line x1={0} y1={0} x2={0} y2={-95} stroke={INK} strokeWidth={4} />
              <path d="M 4 -88 Q 40 -60 4 -30 Z M -4 -80 Q -42 -55 -4 -12 Z" fill="#f6efe0" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
              <path d="M 0 -95 L 24 -100 L 0 -110 Z" fill="#1d1a17" />
            </g>
          );
        })}
      </svg>
      <div style={{ position: "absolute", top: 180, left: 0, right: 0, textAlign: "center" }}>
        <div style={{ fontFamily: MARKER, fontSize: 100, color: RED, opacity: interpolate(f, [done, done + 12], [0, 1], clamp), translate: `0 ${interpolate(f, [done, done + 12], [20, 0], clamp)}px` }}>
          {labels.label}
        </div>
        <div style={{ fontFamily: HAND, fontSize: 64, color: INK, opacity: interpolate(f, [done + 8, done + 20], [0, 1], clamp) }}>{labels.place}</div>
      </div>
    </Paper>
  );
};

/* ------------------------------------------------------------------ hook: a sea lion naps on a bench */
/** A harbour-front bench is drawn in; a sea lion humps its way in from the right, hops up onto the seat,
 *  sprawls out and falls asleep, with a few floating "z"s. */
export const BenchScene: React.FC<{ ep: Episode }> = ({ ep }) => {
  const f = useCurrentFrame();
  const labels = ep.bench ?? { label: "", place: "" };
  const wash = interpolate(f, [0, 25], [0, 1], clamp);
  const seat = 1180;
  const ground = 1330;
  const slide = interpolate(f, [42, 92], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  const hop = interpolate(f, [92, 106], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const x = interpolate(slide, [0, 1], [1360, 640]) + interpolate(hop, [0, 1], [0, -100]);
  const y = interpolate(hop, [0, 1], [ground, seat]) - Math.sin(hop * Math.PI) * 90 - (slide > 0 && slide < 1 ? Math.abs(Math.sin(f * 0.5)) * 14 : 0);
  const tilt = hop > 0 && hop < 1 ? interpolate(hop, [0, 0.5, 1], [0, -14, 0]) : slide < 1 ? Math.sin(f * 0.5) * 3 : 0;
  const breathe = f > 110 ? 1 + Math.sin(f * 0.16) * 0.015 : 1;
  const asleep = f > 112;
  const done = 135;
  return (
    <Paper>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
        <rect x={0} y={420} width={1080} height={400} fill="#9fd0e6" opacity={wash * 0.7} />
        <rect x={0} y={820} width={1080} height={180} fill="#2f9fb8" opacity={wash * 0.8} />
        {[[60, 880, 360], [460, 930, 780], [760, 870, 1040], [180, 965, 560]].map(([x1, yy, x2], i) => (
          <path key={i} d={`M ${x1} ${yy} Q ${(x1 + x2) / 2} ${yy - 12} ${x2} ${yy}`} fill="none" stroke="#e0f3f5" strokeWidth={4} strokeLinecap="round" opacity={wash * 0.75} />
        ))}
        {/* Promenade, sea wall and railing. */}
        <rect x={0} y={1000} width={1080} height={410} fill="#efdcb4" opacity={wash} />
        <line x1={0} y1={1000} x2={1080} y2={1000} stroke={INK} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={draw(f, 0, 22)} />
        <path d={Array.from({ length: 12 }, (_, i) => `M ${i * 95 + 20} 1000 L ${i * 95 + 20} 930`).join(" ") + " M 0 930 L 1080 930"} stroke={INK} strokeWidth={4} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={draw(f, 6, 34)} />
        {/* Lamp post. */}
        <path d="M 930 1300 L 930 860 M 930 860 Q 930 830 960 830 L 990 830" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={draw(f, 10, 34)} />
        <path d="M 975 830 L 1005 830 L 1000 860 L 980 860 Z" fill="#f2c14e" stroke={INK} strokeWidth={4} opacity={wash} />
        {/* The bench. */}
        <g opacity={1}>
          <path d="M 300 1060 L 780 1060 L 780 1090 L 300 1090 Z M 300 1110 L 780 1110 L 780 1140 L 300 1140 Z" fill="#b5763f" opacity={wash} />
          <path d={`M 290 ${seat} L 790 ${seat} L 790 ${seat + 28} L 290 ${seat + 28} Z`} fill="#c98a4f" opacity={wash} />
          <path
            d={`M 300 1060 L 780 1060 L 780 1090 L 300 1090 Z M 300 1110 L 780 1110 L 780 1140 L 300 1140 Z M 290 ${seat} L 790 ${seat} L 790 ${seat + 28} L 290 ${seat + 28} Z M 330 1050 L 330 ${seat} M 750 1050 L 750 ${seat} M 330 ${seat + 28} L 320 ${ground} M 750 ${seat + 28} L 760 ${ground}`}
            fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={draw(f, 12, 44)}
          />
        </g>
        <line x1={0} y1={ground + 4} x2={1080} y2={ground + 4} stroke="#c9b48a" strokeWidth={4} opacity={wash} />
        {/* The sea lion (facing left, head at the left end). */}
        <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${breathe})`} opacity={f >= 42 ? 1 : 0}>
          <path d="M -150 10 Q -170 -60 -110 -82 Q 0 -110 120 -70 Q 200 -45 236 -8 Q 200 14 120 14 L -120 14 Q -150 14 -150 10 Z" fill="#7d5c40" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M -60 -60 Q 40 -80 140 -50" fill="none" stroke="#a07a58" strokeWidth={8} strokeLinecap="round" opacity={0.7} />
          <ellipse cx={-165} cy={-78} rx={52} ry={40} fill="#7d5c40" stroke={INK} strokeWidth={5} />
          <ellipse cx={-212} cy={-64} rx={26} ry={19} fill="#8f6c4e" stroke={INK} strokeWidth={4} />
          <ellipse cx={-234} cy={-70} rx={7} ry={5} fill={INK} />
          <path d="M -215 -56 L -258 -50 M -215 -60 L -256 -62 M -210 -52 L -250 -40" stroke={INK} strokeWidth={2} />
          {asleep ? (
            <path d="M -186 -92 q 10 8 22 0" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          ) : (
            <circle cx={-176} cy={-90} r={7} fill={INK} />
          )}
          {/* Front flipper: on the ground while it moves, hanging over the seat once it sleeps. */}
          <path d={asleep ? "M -90 8 Q -100 60 -130 84 Q -96 90 -72 10 Z" : "M -90 8 Q -110 30 -140 34 Q -100 44 -70 12 Z"} fill="#6b4c33" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 228 -10 L 280 -38 L 268 -6 L 286 18 Z" fill="#6b4c33" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        </g>
      </svg>
      {[0, 1, 2].map((i) => {
        const t0 = 116 + i * 14;
        const loop = ((f - t0) % 60 + 60) % 60;
        const o = f < t0 ? 0 : interpolate(loop, [0, 12, 45, 60], [0, 1, 1, 0]);
        return (
          <div key={i} style={{ position: "absolute", left: 330 + i * 46 + loop * 0.8, top: 1000 - i * 60 - loop * 1.2, fontFamily: MARKER, fontSize: 56 + i * 16, color: INK, opacity: o }}>
            z
          </div>
        );
      })}
      <div style={{ position: "absolute", top: 180, left: 0, right: 0, textAlign: "center" }}>
        <div style={{ fontFamily: MARKER, fontSize: 100, color: RED, opacity: interpolate(f, [done, done + 12], [0, 1], clamp), translate: `0 ${interpolate(f, [done, done + 12], [20, 0], clamp)}px` }}>
          {labels.label}
        </div>
        <div style={{ fontFamily: HAND, fontSize: 64, color: INK, opacity: interpolate(f, [done + 8, done + 20], [0, 1], clamp) }}>{labels.place}</div>
      </div>
    </Paper>
  );
};

/* ------------------------------------------------------------------ hook: clouds part over a hidden city */
/** A pen draws a mountain ridge; the painting washes in behind thick clouds, which drift apart to show the city. */
export const CloudsScene: React.FC<{ ep: Episode }> = ({ ep }) => {
  const f = useCurrentFrame();
  const labels = ep.clouds ?? { label: "", place: "", image: "" };
  const painting = interpolate(f, [24, 55], [0, 1], clamp);
  const open = interpolate(f, [55, 150], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const cover = interpolate(f, [14, 34], [0, 1], clamp);
  const done = 125;
  // [x, y, rx, ry, side]: side -1 drifts left, 1 drifts right.
  const puffs: [number, number, number, number, number][] = [
    [330, 830, 330, 150, -1], [760, 800, 320, 140, 1], [200, 1010, 340, 170, -1], [850, 1030, 340, 170, 1],
    [470, 960, 290, 170, -1], [640, 1110, 320, 180, 1], [360, 1190, 360, 170, -1], [820, 1240, 340, 170, 1],
    [520, 760, 260, 110, 1], [560, 1300, 380, 150, -1],
  ];
  return (
    <Paper>
      {labels.image ? (
        <Img
          src={staticFile(labels.image)}
          style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", opacity: painting, scale: `${interpolate(f, [24, 210], [1.08, 1], clamp)}` }}
        />
      ) : null}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
        <path
          d="M -20 1180 L 190 940 L 300 745 L 385 850 L 450 790 L 595 515 L 690 700 L 760 810 L 880 870 L 1100 1060"
          fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={draw(f, 0, 34)}
          opacity={interpolate(f, [34, 55], [1, 0], clamp)}
        />
        <defs>
          <filter id="hook-cloud" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="34" />
          </filter>
        </defs>
        {puffs.map(([x, y, rx, ry, side], i) => (
          <ellipse
            key={i}
            cx={x + side * open * (760 + (i % 3) * 120) + Math.sin(f / 28 + i) * 16}
            cy={y}
            rx={rx}
            ry={ry}
            fill="#fffdf6"
            filter="url(#hook-cloud)"
            opacity={cover * interpolate(open, [0.55, 1], [0.97, 0.45], clamp)}
          />
        ))}
      </svg>
      <div style={{ position: "absolute", top: 170, left: 0, right: 0, textAlign: "center" }}>
        <div style={{ fontFamily: MARKER, fontSize: 110, color: RED, opacity: interpolate(f, [done, done + 12], [0, 1], clamp), translate: `0 ${interpolate(f, [done, done + 12], [20, 0], clamp)}px` }}>
          {labels.label}
        </div>
        <div style={{ fontFamily: HAND, fontSize: 64, color: INK, opacity: interpolate(f, [done + 8, done + 20], [0, 1], clamp) }}>{labels.place}</div>
      </div>
    </Paper>
  );
};

/* ------------------------------------------------------------------ hook: the salt flat turns into a mirror */
/** A pen draws the horizon, the sky and traveler wash in, then the water sweeps down and reflects them. */
export const MirrorScene: React.FC<{ ep: Episode }> = ({ ep }) => {
  const f = useCurrentFrame();
  const m = ep.mirror ?? { label: "", place: "", image: "", waterline: 1060 };
  const painting = interpolate(f, [22, 46], [0, 1], clamp);
  const flood = interpolate(f, [58, 140], [m.waterline, 1960], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const done = 130;
  return (
    <Paper>
      {m.image ? (
        <Img
          src={staticFile(m.image)}
          style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", opacity: painting, clipPath: `inset(0 0 ${Math.max(0, 1920 - flood)}px 0)` }}
        />
      ) : null}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
        <path
          d={`M -20 ${m.waterline} L 1100 ${m.waterline}`}
          stroke={INK} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={draw(f, 0, 26)}
          opacity={interpolate(f, [40, 60], [1, 0], clamp)}
        />
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            d={`M ${-40 + Math.sin(f / 9 + i) * 24} ${flood - i * 34} q 90 ${-12 - i * 3} 180 0 t 180 0 t 180 0 t 180 0 t 180 0 t 180 0 t 180 0`}
            fill="none" stroke="#ffffff" strokeWidth={7 - i * 2} strokeLinecap="round"
            opacity={interpolate(f, [58, 66, 122, 140], [0, 0.85, 0.85, 0], clamp)}
          />
        ))}
      </svg>
      <div style={{ position: "absolute", top: 150, left: 0, right: 0, textAlign: "center" }}>
        <div style={{ fontFamily: MARKER, fontSize: 104, color: RED, textShadow: `0 0 18px ${PAPER}, 0 0 8px ${PAPER}`, opacity: interpolate(f, [done, done + 12], [0, 1], clamp) }}>{m.label}</div>
        <div style={{ fontFamily: HAND, fontSize: 64, color: INK, textShadow: `0 0 18px ${PAPER}, 0 0 8px ${PAPER}`, opacity: interpolate(f, [done + 8, done + 20], [0, 1], clamp) }}>{m.place}</div>
      </div>
    </Paper>
  );
};

/* ------------------------------------------------------------------ hook: the rain that never comes */
/** A pen draws a bare plain, the painting washes in, and one small cloud drifts across without a drop. */
export const DroughtScene: React.FC<{ ep: Episode }> = ({ ep }) => {
  const f = useCurrentFrame();
  const d = ep.drought ?? { label: "", place: "", image: "" };
  const painting = interpolate(f, [22, 52], [0, 1], clamp);
  const x = interpolate(f, [45, 175], [-260, 1340], clamp);
  const done = 120;
  return (
    <Paper>
      {d.image ? (
        <Img
          src={staticFile(d.image)}
          style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", opacity: painting, scale: `${interpolate(f, [22, 210], [1.08, 1], clamp)}` }}
        />
      ) : null}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
        <path
          d="M -20 1250 L 240 1225 L 420 1260 L 640 1232 L 860 1255 L 1100 1228"
          fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={draw(f, 0, 28)}
          opacity={interpolate(f, [40, 60], [1, 0], clamp)}
        />
        <g transform={`translate(${x} 560)`} opacity={interpolate(f, [45, 60, 160, 175], [0, 0.95, 0.95, 0], clamp)}>
          <path d="M -130 40 q -40 -60 40 -70 q 10 -70 90 -50 q 60 -50 100 20 q 80 0 50 70 q -20 40 -90 30 q -40 40 -100 15 q -70 25 -90 -15 z" fill="#fffdf6" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        </g>
      </svg>
      <div style={{ position: "absolute", top: 150, left: 0, right: 0, textAlign: "center" }}>
        <div style={{ fontFamily: MARKER, fontSize: 104, color: RED, textShadow: `0 0 18px ${PAPER}, 0 0 8px ${PAPER}`, opacity: interpolate(f, [done, done + 12], [0, 1], clamp) }}>{d.label}</div>
        <div style={{ fontFamily: HAND, fontSize: 64, color: INK, textShadow: `0 0 18px ${PAPER}, 0 0 8px ${PAPER}`, opacity: interpolate(f, [done + 8, done + 20], [0, 1], clamp) }}>{d.place}</div>
      </div>
    </Paper>
  );
};

/* ------------------------------------------------------------------ hook: one waterfall, two countries */
/** A pen draws the cliff edge, the painting pours down over it, and a flag pops up on each bank. */
export const FallsScene: React.FC<{ ep: Episode }> = ({ ep }) => {
  const f = useCurrentFrame();
  const d = ep.falls ?? { label: "", place: "", image: "" };
  const pour = interpolate(f, [24, 100], [0, 100], { ...clamp, easing: Easing.in(Easing.quad) });
  const flags = Array.isArray(ep.flag) ? ep.flag : [ep.flag];
  const done = 115;
  return (
    <Paper>
      {d.image ? (
        <Img
          src={staticFile(d.image)}
          style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", clipPath: `inset(0 0 ${100 - pour}% 0)`, scale: `${interpolate(f, [24, 220], [1.08, 1], clamp)}` }}
        />
      ) : null}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
        <path
          d="M -20 760 C 200 640 330 880 540 800 C 740 720 880 900 1100 760"
          fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={draw(f, 0, 30)}
          opacity={interpolate(f, [50, 75], [1, 0], clamp)}
        />
      </svg>
      {flags.map((c, i) => (
        <div
          key={c}
          style={{ position: "absolute", top: 1250, left: i === 0 ? 120 : 760, scale: `${interpolate(f, [96 + i * 14, 112 + i * 14], [0, 1], { ...clamp, easing: Easing.bezier(0.3, 1.5, 0.5, 1) })}` }}
        >
          <Flag country={c} w={200} border={PAPER} />
        </div>
      ))}
      <div style={{ position: "absolute", top: 150, left: 0, right: 0, textAlign: "center" }}>
        <div style={{ fontFamily: MARKER, fontSize: 104, color: RED, textShadow: `0 0 18px ${PAPER}, 0 0 8px ${PAPER}`, opacity: interpolate(f, [done, done + 12], [0, 1], clamp) }}>{d.label}</div>
        <div style={{ fontFamily: HAND, fontSize: 64, color: INK, textShadow: `0 0 18px ${PAPER}, 0 0 8px ${PAPER}`, opacity: interpolate(f, [done + 8, done + 20], [0, 1], clamp) }}>{d.place}</div>
      </div>
    </Paper>
  );
};

/* ------------------------------------------------------------------ hook: the glacier lets go */
/** The painting washes in, a crack is inked down the ice face, then that slab drops into the lake. */
export const GlacierScene: React.FC<{ ep: Episode }> = ({ ep }) => {
  const f = useCurrentFrame();
  const d = ep.glacier ?? { label: "", place: "", image: "", slab: [600, 500, 160, 500] };
  const [x, y, w, h] = d.slab;
  const painting = interpolate(f, [0, 30], [0, 1], clamp);
  const fall = interpolate(f, [70, 100], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const water = y + h;
  const edge = `M ${x} ${y} L ${x + w * 0.35} ${y - 30} L ${x + w} ${y + 40} L ${x + w * 0.85} ${y + h * 0.5} L ${x + w} ${water} L ${x} ${water} L ${x + w * 0.15} ${y + h * 0.45} Z`;
  const done = 115;
  const full: React.CSSProperties = { position: "absolute", width: "100%", height: "100%", objectFit: "cover" };
  return (
    <Paper>
      {d.image ? <Img src={staticFile(d.image)} style={{ ...full, opacity: painting }} /> : null}
      {/* the fresh scar left behind: the same ice, shifted and deepened so it reads as a newly exposed face */}
      {d.image ? (
        <div style={{ position: "absolute", width: "100%", height: "100%", clipPath: `path('${edge}')`, opacity: interpolate(f, [70, 82], [0, 1], clamp) }}>
          <Img src={staticFile(d.image)} style={{ ...full, translate: "-64px 26px", filter: "brightness(0.86) saturate(1.45)" }} />
        </div>
      ) : null}
      {d.image ? (
        <Img
          src={staticFile(d.image)}
          style={{ ...full, opacity: painting * (f < 70 ? 1 : 1 - interpolate(f, [88, 104], [0, 1], clamp)), clipPath: `path('${edge}')`, translate: `${fall * 40}px ${fall * h * 0.7}px`, rotate: `${fall * 9}deg`, transformOrigin: `${x + w}px ${water}px` }}
        />
      ) : null}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
        <path d={edge} fill="none" stroke={INK} strokeWidth={4} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={draw(f, 36, 68)} opacity={interpolate(f, [70, 78], [1, 0], clamp)} />
        {[0, 1, 2].map((i) => (
          <ellipse
            key={i}
            cx={x + w / 2} cy={water + 10}
            rx={interpolate(f, [90 + i * 8, 140 + i * 8], [w * 0.4, w * 1.9], clamp)}
            ry={interpolate(f, [90 + i * 8, 140 + i * 8], [14, 60], clamp)}
            fill="none" stroke="#ffffff" strokeWidth={7}
            opacity={interpolate(f, [90 + i * 8, 96 + i * 8, 140 + i * 8], [0, 0.9, 0], clamp)}
          />
        ))}
        {[-1, -0.6, -0.25, 0.2, 0.55, 1].map((k) => {
          const t = interpolate(f, [92, 118], [0, 1], clamp);
          return <circle key={k} cx={x + w / 2 + k * w * t} cy={water - Math.sin(t * Math.PI) * (90 + 60 * (1 - Math.abs(k)))} r={9} fill="#ffffff" opacity={t > 0 && t < 1 ? 0.95 : 0} />;
        })}
      </svg>
      <div style={{ position: "absolute", top: 150, left: 0, right: 0, textAlign: "center" }}>
        <div style={{ fontFamily: MARKER, fontSize: 104, color: RED, textShadow: `0 0 18px ${PAPER}, 0 0 8px ${PAPER}`, opacity: interpolate(f, [done, done + 12], [0, 1], clamp) }}>{d.label}</div>
        <div style={{ fontFamily: HAND, fontSize: 64, color: INK, textShadow: `0 0 18px ${PAPER}, 0 0 8px ${PAPER}`, opacity: interpolate(f, [done + 8, done + 20], [0, 1], clamp) }}>{d.place}</div>
      </div>
    </Paper>
  );
};

/* ------------------------------------------------------------------ season map helpers */
/** The region the map being drawn belongs to, so pins and routes inside it use its projection. */
const RegionContext = React.createContext<Region>(REGIONS.africa);

const MapRegion: React.FC<{ region: Region; x: number; y: number; scale: number; drawStart?: number; children?: React.ReactNode }> = ({
  region,
  x,
  y,
  scale,
  drawStart = 0,
  children,
}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d={region.path} fill="#e2b874" opacity={interpolate(f, [drawStart + 20, drawStart + 45], [0, 0.65], clamp)} />
      <path
        d={region.path}
        fill="none"
        stroke={INK}
        strokeWidth={1.6}
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={draw(f, drawStart, drawStart + 40)}
      />
      <RegionContext.Provider value={region}>{children}</RegionContext.Provider>
    </g>
  );
};

const Pin: React.FC<{ lonLat: [number, number]; appear: number; color?: string }> = ({ lonLat, appear, color = RED }) => {
  const f = useCurrentFrame();
  const p = React.useContext(RegionContext).proj(lonLat[0], lonLat[1]);
  const pulse = ((f - appear) % 40) / 40;
  const o = interpolate(f, [appear, appear + 8], [0, 1], clamp);
  return (
    <g opacity={o}>
      <circle cx={p.x} cy={p.y} r={4 + pulse * 10} fill="none" stroke={color} strokeWidth={1.4} opacity={f > appear ? 1 - pulse : 0} />
      <circle cx={p.x} cy={p.y} r={4.5} fill={color} stroke={INK} strokeWidth={1.2} />
    </g>
  );
};

/** The season so far: dashed line through every earlier stop and grey pins on each. */
const SeasonRoute: React.FC<{ stops: [number, number][] }> = ({ stops }) => {
  const { proj } = React.useContext(RegionContext);
  if (stops.length < 2) return stops.length === 1 ? <Pin lonLat={stops[0]} appear={0} color="#7a7a7a" /> : null;
  const pts = stops.map(([lo, la]) => proj(lo, la));
  const d = pts.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `Q ${(pts[i - 1].x + p.x) / 2} ${Math.min(pts[i - 1].y, p.y) - 26} ${p.x} ${p.y}`)).join(" ");
  return (
    <>
      <path d={d} fill="none" stroke="#7a7a7a" strokeWidth={1.4} strokeDasharray="4 3" />
      {stops.slice(0, -1).map((s, i) => (
        <Pin key={i} lonLat={s} appear={0} color="#7a7a7a" />
      ))}
    </>
  );
};

/** The passport stamp, slamming down at `at` frames. */
export const Stamp: React.FC<{ at: number; line1: string; line2: string; line3: string; x: number; y: number; rotate?: number; line2Size?: number }> = ({
  at,
  line2Size,
  line1,
  line2,
  line3,
  x,
  y,
  rotate = -12,
}) => {
  const f = useCurrentFrame();
  const slam = interpolate(f, [at, at + 8], [2.3, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const o = interpolate(f, [at, at + 5], [0, 0.92], clamp);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 300,
        height: 300,
        borderRadius: "50%",
        border: `10px double ${RED}`,
        color: RED,
        fontFamily: MARKER,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        lineHeight: 1,
        rotate: `${rotate}deg`,
        scale: `${slam}`,
        opacity: o,
      }}
    >
      <div style={{ fontSize: 28, letterSpacing: 3 }}>{line1}</div>
      <div style={{ fontSize: line2Size ?? (line2.length > 8 ? Math.round((56 * 6.4) / line2.length) : 56), margin: "12px 0", whiteSpace: "nowrap" }}>{line2}</div>
      <div style={{ fontSize: line3.length > 17 ? 19 : 26, letterSpacing: line3.length > 17 ? 1 : 2, whiteSpace: "nowrap" }}>{line3}</div>
    </div>
  );
};

/* ------------------------------------------------------------------ title */
export const TitleScene: React.FC<{ ep: Episode }> = ({ ep }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleIn = interpolate(f, [35, 55], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const stop = String(ep.number).padStart(2, "0");
  return (
    <Paper>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
        <MapRegion region={regionOf(ep)} x={190} y={560} scale={3.5}>
          <SeasonRoute stops={[...ep.route, ep.pin]} />
          <Pin lonLat={ep.pin} appear={45} />
        </MapRegion>
      </svg>
      <div style={{ position: "absolute", top: 170, left: 0, right: 0, textAlign: "center", opacity: titleIn, translate: `0 ${(1 - titleIn) * 30}px` }}>
        <div style={{ fontFamily: MARKER, fontSize: 92, color: INK, lineHeight: 1.05 }}>Postcards</div>
        <div style={{ fontFamily: HAND, fontSize: 64, color: RED }}>from {regionOf(ep).name}</div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 1400,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 24,
          opacity: interpolate(f, [55, 70], [0, 1], clamp),
        }}
      >
        <Flag country={ep.flag} w={Array.isArray(ep.flag) ? 80 : 96} border={INK} />
        <div style={{ fontFamily: HAND, fontSize: ep.country.length > 10 ? 62 : 76, color: INK }}>
          Stop {stop} · {ep.country}
        </div>
      </div>
      <Stamp at={Math.round(4.4 * fps)} line1="★ STAMPED ★" line2={ep.country.toUpperCase()} line3={`STOP ${stop} · ${regionOf(ep).stamp}`} x={700} y={1540} />
    </Paper>
  );
};

/* ------------------------------------------------------------------ traveler's notes */
export const NotesScene: React.FC<{ ep: Episode }> = ({ ep }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lineGap = 64;
  return (
    <Paper>
      <AbsoluteFill style={{ padding: "190px 70px 120px" }}>
        <div
          style={{
            position: "relative",
            height: "100%",
            background: `repeating-linear-gradient(#fbf6ea 0px, #fbf6ea ${lineGap - 2}px, #c9d6e8 ${lineGap - 2}px, #c9d6e8 ${lineGap}px)`,
            boxShadow: "6px 10px 26px rgba(0,0,0,0.22)",
            padding: "70px 60px 60px 110px",
            rotate: "-0.8deg",
          }}
        >
          <div style={{ position: "absolute", left: 80, top: 0, bottom: 0, width: 3, background: "#e3a6a6" }} />
          <div style={{ fontFamily: MARKER, fontSize: 54, color: RED, marginBottom: 40 }}>{ep.notes.title}</div>
          {ep.notes.items.map(([k, v], i) => {
            const at = Math.round((0.8 + i * 1.15) * fps);
            const o = interpolate(f, [at, at + 10], [0, 1], clamp);
            const tick = draw(f, at, at + 8);
            return (
              <div key={k} style={{ display: "flex", gap: 22, marginBottom: 46, opacity: o, translate: `${(1 - o) * -20}px 0` }}>
                <svg width={56} height={56} viewBox="0 0 56 56" style={{ flexShrink: 0, marginTop: 4 }}>
                  <path d="M 8 30 L 22 44 L 48 10" fill="none" stroke={RED} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={tick} />
                </svg>
                <div style={{ fontFamily: HAND, fontSize: 52, color: INK, lineHeight: 1.18 }}>
                  <span style={{ color: RED }}>{k}:</span> {v}
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </Paper>
  );
};

/* ------------------------------------------------------------------ next stop */
export const NextScene: React.FC<{ ep: Episode }> = ({ ep }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (!ep.next) return <FinaleScene ep={ep} />;
  const { proj } = regionOf(ep);
  const a = proj(ep.pin[0], ep.pin[1]);
  const b = proj(ep.next.pin[0], ep.next.pin[1]);
  const route = `M ${a.x} ${a.y} Q ${(a.x + b.x) / 2} ${Math.min(a.y, b.y) - 26} ${b.x} ${b.y}`;
  const routeDraw = draw(f, 10, 55);
  const next = String(ep.number + 1).padStart(2, "0");
  return (
    <Paper>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
        <MapRegion region={regionOf(ep)} x={190} y={560} scale={3.5} drawStart={-60}>
          <SeasonRoute stops={[...ep.route, ep.pin]} />
          <path d={route} fill="none" stroke={RED} strokeWidth={1.6} strokeDasharray="4 3" opacity={0.9} />
          <path d={route} fill="none" stroke={PAPER} strokeWidth={3} pathLength={1} strokeDasharray={1} strokeDashoffset={routeDraw - 1} />
          <Pin lonLat={ep.pin} appear={0} color="#7a7a7a" />
          <Pin lonLat={ep.next.pin} appear={52} />
          <g transform={`translate(${ep.next.doodle === "waterfall" || ep.next.doodle === "tortoise" ? b.x - 34 : b.x + 4} ${ep.next.doodle === "waterfall" || ep.next.doodle === "tortoise" ? b.y - 20 : b.y - 22})`} opacity={interpolate(f, [55, 70], [0, 1], clamp)}>
            {ep.next.doodle === "pyramids" ? (
              <path d="M 0 14 L 9 0 L 18 14 Z M 12 14 L 19 4 L 26 14 Z" fill="#e2b874" stroke={INK} strokeWidth={0.9} strokeLinejoin="round" />
            ) : ep.next.doodle === "tablemountain" ? (
              <path d="M 0 16 L 5 6 L 19 6 L 24 16 Z" fill="#8a9a6a" stroke={INK} strokeWidth={0.9} strokeLinejoin="round" />
            ) : ep.next.doodle === "dunes" ? (
              <path d="M 0 16 Q 6 4 12 10 Q 17 2 24 16 Z" fill="#d9773b" stroke={INK} strokeWidth={0.9} strokeLinejoin="round" />
            ) : ep.next.doodle === "delta" ? (
              <>
                <path d="M 2 2 Q 8 6 10 10 M 10 10 Q 6 14 1 16 M 10 10 Q 12 15 10 19 M 10 10 Q 16 13 22 14 M 10 10 Q 15 7 21 6" fill="none" stroke="#5b9bd5" strokeWidth={1.4} strokeLinecap="round" />
                <path d="M 15 18 L 15 12 M 17 18 L 18 11 M 19 18 L 21 13" stroke="#5f8f3a" strokeWidth={0.9} strokeLinecap="round" />
              </>
            ) : ep.next.doodle === "machupicchu" ? (
              <>
                <path d="M 0 16 L 5 10 L 9 11 L 14 0 L 19 7 L 24 16 Z" fill="#6f9a52" stroke={INK} strokeWidth={0.9} strokeLinejoin="round" />
                <path d="M 3 14 L 10 14 M 4.5 12.5 L 9 12.5 M 15 13 L 21 13" stroke="#e8dcc0" strokeWidth={0.8} strokeLinecap="round" />
              </>
            ) : ep.next.doodle === "uyuni" ? (
              <>
                <path d="M 0 10 L 24 10 L 24 17 L 0 17 Z" fill="#cfe6f2" stroke={INK} strokeWidth={0.6} />
                <path d="M 5 10 L 10 3 L 15 10 Z M 13 10 L 17 5 L 21 10 Z" fill="#a9857a" stroke={INK} strokeWidth={0.8} strokeLinejoin="round" />
                <path d="M 5 10 L 10 16 L 15 10 Z M 13 10 L 17 14.5 L 21 10 Z" fill="#a9857a" opacity={0.4} />
              </>
            ) : ep.next.doodle === "atacama" ? (
              <>
                <path d="M 0 17 L 7 8 L 11 12 L 16 6 L 24 17 Z" fill="#c9764a" stroke={INK} strokeWidth={0.9} strokeLinejoin="round" />
                <path d="M 4 1 L 4 5 M 2 3 L 6 3 M 20 0 L 20 4 M 18 2 L 22 2 M 12 2 L 12 4" stroke={INK} strokeWidth={0.7} strokeLinecap="round" />
              </>
            ) : ep.next.doodle === "glacier" ? (
              <>
                <path d="M 1 16 L 2 8 L 6 10 L 8 3 L 12 8 L 15 2 L 18 9 L 22 7 L 23 16 Z" fill="#cfeaf5" stroke={INK} strokeWidth={0.8} strokeLinejoin="round" />
                <path d="M 0 17 L 24 17" stroke="#5b9bd5" strokeWidth={1.6} strokeLinecap="round" />
              </>
            ) : ep.next.doodle === "karst" ? (
              <>
                <path d="M 1 16 Q 2 3 6 5 Q 9 7 9 16 Z M 10 16 Q 11 0 15 2 Q 18 5 17 16 Z M 18 16 Q 19 8 22 9 Q 24 11 24 16 Z" fill="#6f9a52" stroke={INK} strokeWidth={0.9} strokeLinejoin="round" />
                <path d="M 0 17 L 25 17" stroke="#5b9bd5" strokeWidth={1.6} strokeLinecap="round" />
              </>
            ) : ep.next.doodle === "angkor" ? (
              <>
                <path d="M 2 15 L 4 9 L 6 15 M 7 15 L 9 6 L 12 1 L 15 6 L 17 15 M 18 15 L 20 9 L 22 15" fill="#b08a62" stroke={INK} strokeWidth={0.9} strokeLinejoin="round" />
                <path d="M 1 15 L 23 15 L 23 17 L 1 17 Z" fill="#b08a62" stroke={INK} strokeWidth={0.8} />
              </>
            ) : ep.next.doodle === "lanterns" ? (
              <>
                <path d="M 3 6 L 9 6 L 8 15 L 4 15 Z M 14 2 L 21 2 L 20 12 L 15 12 Z" fill="#f4a23c" stroke={INK} strokeWidth={0.9} strokeLinejoin="round" />
                <path d="M 6 15 L 6 17 M 17.5 12 L 17.5 15" stroke="#e2622a" strokeWidth={1.4} strokeLinecap="round" />
              </>
            ) : ep.next.doodle === "terraces" ? (
              <>
                <path d="M 1 17 Q 8 13 14 15 Q 20 17 24 14" fill="none" stroke="#3f7d4f" strokeWidth={2} strokeLinecap="round" />
                <path d="M 4 12 Q 10 8 15 10 Q 19 12 22 10" fill="none" stroke="#5a9a5f" strokeWidth={2} strokeLinecap="round" />
                <path d="M 7 7 Q 12 3 18 5" fill="none" stroke="#7cb56f" strokeWidth={2} strokeLinecap="round" />
              </>
            ) : ep.next.doodle === "taj" ? (
              <>
                <path d="M 8 10 Q 8 5 13 2 Q 18 5 18 10 L 20 10 L 20 17 L 6 17 L 6 10 Z" fill="#fdf8ee" stroke={INK} strokeWidth={0.9} strokeLinejoin="round" />
                <path d="M 2 17 L 2 6 M 24 17 L 24 6" stroke={INK} strokeWidth={1.3} strokeLinecap="round" />
              </>
            ) : ep.next.doodle === "tortoise" ? (
              <>
                <path d="M 3 13 Q 4 3 12 3 Q 20 3 21 13 Z" fill="#8a7a4a" stroke={INK} strokeWidth={0.9} strokeLinejoin="round" />
                <path d="M 8 5 L 8 13 M 12 3 L 12 13 M 16 5 L 16 13 M 4 9 L 20 9" stroke={INK} strokeWidth={0.5} />
                <path d="M 21 11 Q 24 8 26 9 Q 27 11 24 12 Z" fill="#a89a6a" stroke={INK} strokeWidth={0.8} strokeLinejoin="round" />
                <path d="M 6 13 L 6 16 M 17 13 L 17 16" stroke={INK} strokeWidth={1.6} strokeLinecap="round" />
              </>
            ) : ep.next.doodle === "waterfall" ? (
              <>
                <path d="M 7 2 L 17 2 L 17 14 L 7 14 Z" fill="#9cc3d8" stroke={INK} strokeWidth={0.6} />
                <path d="M 9.5 3.5 L 9.5 12.5 M 12 3.5 L 12 12.5 M 14.5 3.5 L 14.5 12.5" stroke="#ffffff" strokeWidth={0.8} strokeLinecap="round" />
                <path d="M 0 16 L 0 2 L 7 2 L 7 16 Z M 17 16 L 17 2 L 24 2 L 24 16 Z" fill="#9a8a7a" stroke={INK} strokeWidth={0.9} strokeLinejoin="round" />
                <ellipse cx={12} cy={14.5} rx={6.5} ry={2.4} fill="#ffffff" stroke={INK} strokeWidth={0.5} />
              </>
            ) : (
              <>
                <path d="M 0 16 L 12 0 L 24 16 Z" fill="#9a8a7a" stroke={INK} strokeWidth={0.9} strokeLinejoin="round" />
                <path d="M 8.2 5 L 12 0 L 15.8 5 L 13.5 4 L 12 6 L 10.5 4 Z" fill="#ffffff" stroke={INK} strokeWidth={0.6} strokeLinejoin="round" />
              </>
            )}
          </g>
        </MapRegion>
      </svg>
      <div style={{ position: "absolute", top: 210, left: 0, right: 0, textAlign: "center", opacity: interpolate(f, [5, 20], [0, 1], clamp) }}>
        <div style={{ fontFamily: HAND, fontSize: 64, color: INK }}>Next stop</div>
        <div style={{ fontFamily: MARKER, fontSize: ep.next.country.length > 12 ? 104 : 120, color: RED, lineHeight: 1.05 }}>{ep.next.country}</div>
      </div>
      <div style={{ position: "absolute", top: 1400, left: 0, right: 0, textAlign: "center", fontFamily: HAND, fontSize: 56, color: INK, opacity: interpolate(f, [60, 75], [0, 1], clamp) }}>
        {ep.series} · Stop {next}
      </div>
      <Stamp at={Math.round(3.2 * fps)} line1="★ VISITED ★" line2={ep.country.toUpperCase()} line3={`STOP ${String(ep.number).padStart(2, "0")} · ${regionOf(ep).stamp}`} x={390} y={1530} rotate={10} />
    </Paper>
  );
};

/* ------------------------------------------------------------------ season finale */
/** A season's last page: the whole route draws stop by stop, every pin lights up, and the season is stamped complete. */
export const FinaleScene: React.FC<{ ep: Episode }> = ({ ep }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stops = [...ep.route, ep.pin];
  const pts = stops.map(([lo, la]) => regionOf(ep).proj(lo, la));
  const d = pts.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `Q ${(pts[i - 1].x + p.x) / 2} ${Math.min(pts[i - 1].y, p.y) - 26} ${p.x} ${p.y}`)).join(" ");
  const start = 20;
  const step = 16;
  const end = start + (stops.length - 1) * step;
  const season = ep.finale?.season ?? 1;
  return (
    <Paper>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
        <MapRegion region={regionOf(ep)} x={190} y={560} scale={3.5} drawStart={-60}>
          {/* a mask reveals the dashed route stop by stop without painting over the land */}
          <mask id="finale-route" maskUnits="userSpaceOnUse" x={-1000} y={-1000} width={3000} height={3000}>
            <path d={d} fill="none" stroke="#ffffff" strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={interpolate(f, [start, end], [1, 0], clamp)} />
          </mask>
          <path d={d} fill="none" stroke={RED} strokeWidth={1.8} strokeDasharray="4 3" mask="url(#finale-route)" />
          {stops.map((s, i) => (
            <Pin key={i} lonLat={s} appear={start + i * step} />
          ))}
        </MapRegion>
      </svg>
      <div style={{ position: "absolute", top: 190, left: 0, right: 0, textAlign: "center", opacity: interpolate(f, [5, 20], [0, 1], clamp) }}>
        <div style={{ fontFamily: HAND, fontSize: 64, color: INK }}>That's a wrap on</div>
        <div style={{ fontFamily: MARKER, fontSize: 120, color: RED, lineHeight: 1.05 }}>Season {season}</div>
      </div>
      <div style={{ position: "absolute", top: 1400, left: 0, right: 0, textAlign: "center", fontFamily: HAND, fontSize: 56, color: INK, opacity: interpolate(f, [end, end + 15], [0, 1], clamp) }}>
        {stops.length} stops across {regionOf(ep).name}
      </div>
      <Stamp at={Math.round(5.2 * fps)} line1={`★ SEASON ${season} ★`} line2="COMPLETE" line2Size={44} line3={`${stops.length} STOPS · ${regionOf(ep).stamp}`} x={390} y={1530} rotate={-8} />
    </Paper>
  );
};
