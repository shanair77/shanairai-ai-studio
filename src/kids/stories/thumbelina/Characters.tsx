/**
 * Thumbelina: flat characters (inline SVG, frame-driven) in 400×400 boxes with feet at the bottom
 * (see `place()`). The tiny girl and her tiny friends, Grandma Bea the rabbit, the grumpy toad,
 * little fish, Dot the dragonfly, Mr. Mole and the swallow. All our own designs.
 */

import React from "react";
import { useCurrentFrame } from "remotion";
import { C, place, type Placed } from "../../kit";

export type Eyes = "open" | "happy" | "wide" | "sad" | "closed";
export type Pose = "down" | "wave" | "cheer" | "hold";

type Common = Placed & { eyes?: Eyes; mouthOpen?: number; seed?: number; headTilt?: number };

const useLife = (seed = 0) => {
  const f = useCurrentFrame() + seed * 17;
  return { f, blink: (f + 31) % 96 < 4, breathe: 1 + Math.sin(f / 14) * 0.02 };
};

const Eye: React.FC<{ cx: number; cy: number; r: number; kind: Eyes; blink: boolean }> = ({ cx, cy, r, kind, blink }) => {
  if (kind === "happy") return <path d={`M ${cx - r} ${cy + 4} Q ${cx} ${cy - r * 1.2} ${cx + r} ${cy + 4}`} stroke={C.ink} strokeWidth={7} fill="none" strokeLinecap="round" />;
  if (blink || kind === "closed") return <path d={`M ${cx - r} ${cy} Q ${cx} ${cy + r * 0.9} ${cx + r} ${cy}`} stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />;
  const rr = kind === "wide" ? r * 1.2 : r;
  return (
    <g>
      <circle cx={cx} cy={cy} r={rr + 5} fill="#fff" />
      <circle cx={cx} cy={cy + (kind === "sad" ? 3 : 0)} r={rr} fill={C.ink} />
      <circle cx={cx + rr * 0.35} cy={cy - rr * 0.35} r={rr * 0.36} fill="#fff" />
      {kind === "sad" ? <path d={cx < 200 ? `M ${cx - r - 4} ${cy - r - 6} L ${cx + r + 2} ${cy - r - 18}` : `M ${cx - r - 2} ${cy - r - 18} L ${cx + r + 4} ${cy - r - 6}`} stroke={C.ink} strokeWidth={6} strokeLinecap="round" /> : null}
    </g>
  );
};

const Mouth: React.FC<{ x: number; y: number; open: number; sad?: boolean; w?: number }> = ({ x, y, open, sad, w = 24 }) =>
  open > 0.1 ? (
    <ellipse cx={x} cy={y + 4} rx={w * 0.7} ry={5 + open * 17} fill="#A3364F" />
  ) : (
    <path d={sad ? `M ${x - w} ${y + 8} Q ${x} ${y - 10} ${x + w} ${y + 8}` : `M ${x - w} ${y} Q ${x} ${y + 22} ${x + w} ${y}`} stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />
  );

export type GirlProps = Common & {
  pose?: Pose;
  wings?: boolean;
  dress?: string;
  dress2?: string;
  hair?: string;
  skin?: string;
  watch?: boolean;
};

/** Thumbelina by default; other colours make her tiny friends. */
export const Girl: React.FC<GirlProps> = (props) => {
  const { pose = "down", eyes = "open", mouthOpen = 0, wings, dress = "#8E5BD0", dress2 = "#F2913D", hair = "#4A2C2A", skin = "#C98A5E", watch = true, headTilt = 0, seed } = props;
  const { f, blink, breathe } = useLife(seed);
  const lift = pose === "cheer" ? -Math.abs(Math.sin(f / 5)) * 24 : 0;
  const swing = Math.sin(f / 4);
  const armL = pose === "cheer" ? 130 + swing * 14 : pose === "hold" ? -40 : 24 + Math.sin(f / 18) * 4;
  const armR = pose === "cheer" ? -130 - swing * 14 : pose === "wave" ? -135 + swing * 24 : pose === "hold" ? 40 : -24 - Math.sin(f / 18) * 4;
  const flap = Math.sin(f / 3) * 14;
  const arm = (x: number, a: number, band: boolean) => (
    <g style={{ rotate: `${a}deg`, transformOrigin: `${x}px 228px` }}>
      <path d={`M ${x} 228 L ${x} 310`} stroke={skin} strokeWidth={28} strokeLinecap="round" />
      {band ? (
        <g>
          <rect x={x - 19} y={276} width={38} height={30} rx={9} fill="#2FB8AC" />
          <rect x={x - 10} y={283} width={20} height={16} rx={4} fill="#E4FBFF" />
        </g>
      ) : null}
    </g>
  );
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `0px ${lift}px` }}>
          {wings ? (
            <g fill="#BDEBFF" opacity={0.95}>
              <ellipse cx={90} cy={210} rx={80} ry={48} style={{ rotate: `${28 + flap}deg`, transformOrigin: "180px 250px" }} />
              <ellipse cx={310} cy={210} rx={80} ry={48} style={{ rotate: `${-28 - flap}deg`, transformOrigin: "220px 250px" }} />
              <ellipse cx={112} cy={292} rx={52} ry={32} style={{ rotate: `${-18 + flap * 0.6}deg`, transformOrigin: "180px 260px" }} />
              <ellipse cx={288} cy={292} rx={52} ry={32} style={{ rotate: `${18 - flap * 0.6}deg`, transformOrigin: "220px 260px" }} />
            </g>
          ) : null}
          {[174, 226].map((x) => (
            <g key={x}>
              <path d={`M ${x} 320 L ${x} 382`} stroke={skin} strokeWidth={24} strokeLinecap="round" />
              <ellipse cx={x} cy={388} rx={26} ry={14} fill="#D2446F" />
            </g>
          ))}
          <g style={{ scale: `1 ${breathe}`, transformOrigin: "200px 340px" }}>
            <path d="M 168 210 L 232 210 L 292 332 Q 260 362 230 334 Q 200 368 170 334 Q 140 362 108 332 Z" fill={dress} />
            <path d="M 164 244 L 236 244 L 230 268 L 170 268 Z" fill={dress2} />
          </g>
          {arm(166, armL, watch)}
          {arm(234, armR, false)}
          <g style={{ rotate: `${headTilt + Math.sin(f / 22) * 2}deg`, transformOrigin: "200px 220px" }}>
            <circle cx={96} cy={76} r={48} fill={hair} />
            <circle cx={304} cy={76} r={48} fill={hair} />
            <circle cx={200} cy={130} r={102} fill={hair} />
            <circle cx={200} cy={142} r={84} fill={skin} />
            <path d="M 116 140 Q 118 52 200 52 Q 282 52 284 140 Q 250 92 212 90 Q 196 118 116 140 Z" fill={hair} />
            <circle cx={124} cy={98} r={18} fill={dress2} />
            <circle cx={276} cy={98} r={18} fill={dress2} />
            <Eye cx={166} cy={146} r={14} kind={eyes} blink={blink} />
            <Eye cx={234} cy={146} r={14} kind={eyes} blink={blink} />
            <circle cx={140} cy={180} r={13} fill="#F2668F" opacity={0.55} />
            <circle cx={260} cy={180} r={13} fill="#F2668F" opacity={0.55} />
            <Mouth x={200} y={184} open={mouthOpen} sad={eyes === "sad"} w={20} />
          </g>
        </g>
      </svg>
    </div>
  );
};

/** Grandma Bea: a kindly rabbit gardener in round glasses and a sun hat. */
export const Grandma: React.FC<Common & { pose?: Pose }> = (props) => {
  const { pose = "down", eyes = "open", mouthOpen = 0, headTilt = 0 } = props;
  const { f, blink, breathe } = useLife(props.seed ?? 3);
  const swing = Math.sin(f / 4) * 20;
  const armL = pose === "cheer" ? 130 : 18;
  const armR = pose === "wave" || pose === "cheer" ? -130 + swing : -18;
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <ellipse cx={160} cy={388} rx={42} ry={16} fill="#B08968" />
        <ellipse cx={240} cy={388} rx={42} ry={16} fill="#B08968" />
        <g style={{ scale: `1 ${breathe}`, transformOrigin: "200px 390px" }}>
          <path d="M 140 216 L 260 216 L 308 384 L 92 384 Z" fill="#E0668C" />
          <path d="M 162 250 L 238 250 L 260 384 L 140 384 Z" fill={C.cream} />
        </g>
        {[[142, armL], [258, armR]].map(([x, a]) => (
          <path key={x} d={`M ${x} 238 L ${x} 320`} stroke="#E8CFB4" strokeWidth={34} strokeLinecap="round" style={{ rotate: `${a}deg`, transformOrigin: `${x}px 238px` }} />
        ))}
        <g style={{ rotate: `${headTilt + Math.sin(f / 24) * 1.6}deg`, transformOrigin: "200px 220px" }}>
          {[150, 250].map((x, i) => (
            <g key={x} style={{ rotate: `${i ? 14 : -14}deg`, transformOrigin: `${x}px 90px` }}>
              <ellipse cx={x} cy={18} rx={26} ry={76} fill="#E8CFB4" />
              <ellipse cx={x} cy={22} rx={12} ry={52} fill="#F4A9C0" />
            </g>
          ))}
          <circle cx={200} cy={150} r={88} fill="#E8CFB4" />
          <ellipse cx={200} cy={86} rx={124} ry={24} fill="#F0C34E" />
          <path d="M 138 82 Q 200 14 262 82 Z" fill="#F7D574" />
          <path d="M 144 74 Q 200 90 256 74 L 262 84 L 138 84 Z" fill="#8E5BD0" />
          <Eye cx={166} cy={142} r={12} kind={eyes} blink={blink} />
          <Eye cx={234} cy={142} r={12} kind={eyes} blink={blink} />
          <g stroke="#7A5A48" strokeWidth={5} fill="none">
            <circle cx={166} cy={142} r={28} />
            <circle cx={234} cy={142} r={28} />
            <path d="M 194 140 Q 200 134 206 140" />
          </g>
          <ellipse cx={200} cy={178} rx={13} ry={9} fill="#D2607F" />
          <Mouth x={200} y={194} open={mouthOpen} w={22} />
        </g>
      </svg>
    </div>
  );
};

/** The big grumpy toad. `eyes="happy"` for the moral card. */
export const Toad: React.FC<Common & { grumpy?: boolean }> = (props) => {
  const { eyes = "open", mouthOpen = 0, grumpy = true } = props;
  const { f, blink, breathe } = useLife(props.seed ?? 5);
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <ellipse cx={74} cy={368} rx={72} ry={30} fill="#6E8B3D" />
        <ellipse cx={326} cy={368} rx={72} ry={30} fill="#6E8B3D" />
        <g style={{ scale: `1 ${breathe}`, transformOrigin: "200px 390px" }}>
          <ellipse cx={200} cy={270} rx={164} ry={120} fill="#8BAA4A" />
          <ellipse cx={200} cy={312} rx={104 + Math.sin(f / 10) * 4} ry={70} fill="#E4DC9A" />
          {[[72, 246], [330, 232], [316, 300], [88, 306], [200, 172]].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={13} fill="#6E8B3D" />
          ))}
          <circle cx={130} cy={150} r={58} fill="#8BAA4A" />
          <circle cx={270} cy={150} r={58} fill="#8BAA4A" />
          <Eye cx={132} cy={150} r={22} kind={eyes} blink={blink} />
          <Eye cx={268} cy={150} r={22} kind={eyes} blink={blink} />
          {grumpy ? <path d="M 92 96 L 170 122 M 308 96 L 230 122" stroke="#4F6628" strokeWidth={14} strokeLinecap="round" /> : null}
          {mouthOpen > 0.1 ? (
            <ellipse cx={200} cy={240} rx={70} ry={8 + mouthOpen * 30} fill="#A3364F" />
          ) : (
            <path d={grumpy ? "M 108 250 Q 200 214 292 250" : "M 108 228 Q 200 280 292 228"} stroke={C.ink} strokeWidth={9} fill="none" strokeLinecap="round" />
          )}
        </g>
      </svg>
    </div>
  );
};

export const Fish: React.FC<Common & { color?: string }> = (props) => {
  const { color = "#F2913D", eyes = "open", mouthOpen = 0 } = props;
  const { f, blink } = useLife(props.seed);
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <path d="M 290 260 L 388 196 Q 362 262 388 328 Z" fill={color} style={{ rotate: `${Math.sin(f / 3) * 12}deg`, transformOrigin: "290px 260px" }} />
        <ellipse cx={180} cy={260} rx={140} ry={96} fill={color} />
        <path d="M 160 172 Q 220 110 260 182 Z" fill={color} />
        <ellipse cx={170} cy={300} rx={86} ry={38} fill="#FFE68A" />
        <Eye cx={114} cy={232} r={20} kind={eyes} blink={blink} />
        <Mouth x={76} y={284} open={mouthOpen} w={20} />
      </svg>
    </div>
  );
};

/** Dot, a friendly dragonfly as big as a toy drone. */
export const Dot: React.FC<Common> = (props) => {
  const { eyes = "happy" } = props;
  const { f, blink } = useLife(props.seed ?? 7);
  const flap = Math.sin(f * 1.4) * 12;
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `0px ${Math.sin(f / 7) * 12}px` }}>
          <g fill="#CFF3FF" opacity={0.92}>
            <ellipse cx={170} cy={148} rx={34} ry={108} style={{ rotate: `${-34 + flap}deg`, transformOrigin: "190px 240px" }} />
            <ellipse cx={250} cy={148} rx={34} ry={108} style={{ rotate: `${34 - flap}deg`, transformOrigin: "230px 240px" }} />
          </g>
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={246 + i * 34} cy={262 + i * 4 + Math.sin(f / 6 + i) * 5} r={30 - i * 3} fill={i % 2 ? "#1F9E9A" : "#2FC4BC"} />
          ))}
          <ellipse cx={206} cy={256} rx={56} ry={40} fill="#2FC4BC" />
          <circle cx={130} cy={238} r={70} fill="#2FC4BC" />
          <path d="M 108 176 Q 90 140 66 140 M 152 176 Q 160 138 184 132" stroke={C.ink} strokeWidth={7} fill="none" strokeLinecap="round" />
          <Eye cx={104} cy={224} r={18} kind={eyes} blink={blink} />
          <Eye cx={160} cy={224} r={18} kind={eyes} blink={blink} />
          <Mouth x={130} y={266} open={props.mouthOpen ?? 0} w={20} />
        </g>
      </svg>
    </div>
  );
};

/** Mr. Mole, round and kind, in little spectacles and a waistcoat. */
export const Mole: React.FC<Common & { pose?: Pose }> = (props) => {
  const { pose = "down", eyes = "open", mouthOpen = 0, headTilt = 0 } = props;
  const { f, breathe, blink } = useLife(props.seed ?? 9);
  const armR = pose === "wave" ? -140 + Math.sin(f / 4) * 20 : -20;
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <ellipse cx={148} cy={386} rx={46} ry={18} fill="#F4A9C0" />
        <ellipse cx={252} cy={386} rx={46} ry={18} fill="#F4A9C0" />
        <g style={{ rotate: `${headTilt}deg`, transformOrigin: "200px 390px" }}>
          <g style={{ scale: `1 ${breathe}`, transformOrigin: "200px 390px" }}>
            <path d="M 80 390 Q 60 70 200 66 Q 340 70 320 390 Z" fill="#6A5A86" />
            <path d="M 112 286 Q 200 316 288 286 L 300 374 L 100 374 Z" fill="#D9702A" />
            <circle cx={200} cy={320} r={9} fill="#FFE68A" />
            <circle cx={200} cy={352} r={9} fill="#FFE68A" />
            <Eye cx={158} cy={160} r={10} kind={eyes} blink={blink} />
            <Eye cx={242} cy={160} r={10} kind={eyes} blink={blink} />
            <g stroke="#FFE68A" strokeWidth={6} fill="none">
              <circle cx={158} cy={160} r={27} />
              <circle cx={242} cy={160} r={27} />
              <path d="M 185 156 Q 200 148 215 156" />
            </g>
            <ellipse cx={200} cy={208} rx={30} ry={22} fill="#F27BA6" />
            <Mouth x={200} y={244} open={mouthOpen} w={24} />
          </g>
          <ellipse cx={86} cy={300} rx={30} ry={52} fill="#F4A9C0" style={{ rotate: "24deg", transformOrigin: "104px 260px" }} />
          <ellipse cx={314} cy={300} rx={30} ry={52} fill="#F4A9C0" style={{ rotate: `${armR}deg`, transformOrigin: "300px 260px" }} />
        </g>
      </svg>
    </div>
  );
};

/** The swallow: `fly` beats its wings and tucks its feet. */
export const Swallow: React.FC<Common & { fly?: boolean; shiver?: boolean }> = (props) => {
  const { eyes = "open", mouthOpen = 0, fly, shiver, headTilt = 0 } = props;
  const { f, blink } = useLife(props.seed ?? 11);
  const flap = fly ? Math.sin(f / 4) * 38 : Math.sin(f / 18) * 3;
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: shiver ? `${Math.sin(f * 2.2) * 6}px 0px` : "0px 0px" }}>
          <path d="M 270 290 L 424 262 L 344 312 L 420 372 L 262 340 Z" fill="#23407A" />
          {fly ? null : <path d="M 160 362 L 160 392 M 224 362 L 224 392" stroke="#E5913D" strokeWidth={15} strokeLinecap="round" />}
          <ellipse cx={200} cy={292} rx={124} ry={82} fill="#2F55A4" />
          <ellipse cx={178} cy={318} rx={86} ry={48} fill={C.cream} />
          <g style={{ rotate: `${headTilt}deg`, transformOrigin: "160px 250px" }}>
            <circle cx={132} cy={198} r={86} fill="#2F55A4" />
            <path d="M 62 224 Q 130 300 202 224 Q 130 250 62 224 Z" fill="#E5533D" />
            <Eye cx={100} cy={182} r={15} kind={eyes} blink={blink} />
            <Eye cx={168} cy={182} r={15} kind={eyes} blink={blink} />
            <path d={`M 106 ${214 - mouthOpen * 8} L 162 ${214 - mouthOpen * 8} L 134 232 Z`} fill="#F59B2C" />
            {mouthOpen > 0.1 ? <path d={`M 116 236 L 152 236 L 134 ${240 + mouthOpen * 26} Z`} fill="#F59B2C" /> : null}
          </g>
          <ellipse cx={258} cy={270} rx={106} ry={42} fill="#23407A" style={{ rotate: `${18 - flap}deg`, transformOrigin: "170px 266px" }} />
        </g>
      </svg>
    </div>
  );
};
