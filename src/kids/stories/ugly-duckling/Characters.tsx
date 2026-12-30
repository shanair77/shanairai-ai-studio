/**
 * The Ugly Duckling: flat characters (inline SVG, frame-driven) in 400×400 boxes with feet at
 * the bottom (see `place()`). Pip-grey cygnet, yellow ducklings, Mama Duck, swans, Tilda the
 * turtle, Ranger Bo the badger and a jogging bunny. All our own designs.
 */

import React from "react";
import { useCurrentFrame } from "remotion";
import { C, place, type Placed } from "../../kit";

export type Eyes = "open" | "happy" | "wide" | "sad";
export type Pose = "down" | "wave" | "cheer" | "hug";

export type BirdProps = Placed & {
  pose?: Pose;
  eyes?: Eyes;
  mouthOpen?: number;
  walk?: number;
  headTilt?: number;
  seed?: number;
  /** Floating on the pond: hides the feet and draws ripples at the waterline. */
  swim?: boolean;
};

const Eye: React.FC<{ cx: number; cy: number; r: number; kind: Eyes; blink: boolean }> = ({ cx, cy, r, kind, blink }) => {
  if (kind === "happy") return <path d={`M ${cx - r} ${cy + 4} Q ${cx} ${cy - r * 1.1} ${cx + r} ${cy + 4}`} stroke={C.ink} strokeWidth={7} fill="none" strokeLinecap="round" />;
  if (blink) return <path d={`M ${cx - r} ${cy} Q ${cx} ${cy + r * 0.9} ${cx + r} ${cy}`} stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />;
  const rr = kind === "wide" ? r * 1.2 : r;
  return (
    <g>
      <circle cx={cx} cy={cy} r={rr + 6} fill="#fff" />
      <circle cx={cx} cy={cy + (kind === "sad" ? 3 : 0)} r={rr} fill={C.ink} />
      <circle cx={cx + rr * 0.35} cy={cy - rr * 0.35} r={rr * 0.35} fill="#fff" />
      {kind === "sad" ? <path d={cx < 200 ? `M ${cx - r - 6} ${cy - r - 6} L ${cx + r + 2} ${cy - r - 20}` : `M ${cx - r - 2} ${cy - r - 20} L ${cx + r + 6} ${cy - r - 6}`} stroke={C.ink} strokeWidth={6} strokeLinecap="round" /> : null}
    </g>
  );
};

const useLife = ({ eyes = "open", walk = 0, seed = 0, pose = "down", swim }: BirdProps) => {
  const f = useCurrentFrame() + seed * 19;
  const step = Math.sin(f / 3);
  return {
    f,
    step,
    blink: eyes !== "happy" && (f + 31) % 96 < 4,
    breathe: 1 + Math.sin(f / 14) * 0.022,
    lift: (walk ? -Math.abs(step) * 16 * walk : 0) + (swim ? Math.sin(f / 12) * 7 : 0) + (pose === "cheer" ? -Math.abs(Math.sin(f / 5)) * 22 : 0),
  };
};

const wingAngle = (pose: Pose, f: number) => {
  if (pose === "wave") return { l: 0, r: -110 + Math.sin(f / 4) * 20 };
  if (pose === "cheer") return { l: 110 + Math.sin(f / 4) * 16, r: -110 - Math.sin(f / 4) * 16 };
  if (pose === "hug") return { l: -35, r: 35 };
  return { l: Math.sin(f / 16) * 4, r: -Math.sin(f / 16) * 4 };
};

const Ripples: React.FC<{ f: number }> = ({ f }) => (
  <g fill="none" stroke="#E4F7FF" strokeWidth={10} strokeLinecap="round">
    <path d={`M ${40 - Math.sin(f / 10) * 12} 372 Q 200 ${404 + Math.sin(f / 9) * 6} ${360 + Math.sin(f / 10) * 12} 372`} />
    <path d={`M ${90 + Math.sin(f / 8) * 10} 402 Q 200 420 ${310 - Math.sin(f / 8) * 10} 402`} opacity={0.6} />
  </g>
);

const Feet: React.FC<{ step: number; walk: number }> = ({ step, walk }) => (
  <>
    {[158, 242].map((x, i) => (
      <path key={x} d={`M ${x} 352 L ${x} 384 M ${x - 34} 392 L ${x} 374 L ${x + 34} 392`} stroke="#F09A32" strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ translate: `${(i ? 1 : -1) * step * 11 * walk}px 0px` }} />
    ))}
  </>
);

type Coat = { body: string; wing: string; belly: string };

/** A round fluffy bird: the ducklings, the grey one and Mama are all this shape. */
const Fluffy: React.FC<BirdProps & { coat: Coat; tuft?: boolean; children?: React.ReactNode }> = (props) => {
  const { coat, tuft = true, children, pose = "down", eyes = "open", mouthOpen = 0, walk = 0, headTilt = 0, swim } = props;
  const { f, step, blink, breathe, lift } = useLife(props);
  const w = wingAngle(pose, f);
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `0px ${lift}px` }}>
          {swim ? null : <Feet step={step} walk={walk} />}
          <g style={{ scale: `1 ${breathe}`, transformOrigin: "200px 370px" }}>
            <path d="M 300 280 L 366 236 L 340 312 Z" fill={coat.wing} />
            <ellipse cx={200} cy={284} rx={116} ry={88} fill={coat.body} />
            <ellipse cx={200} cy={308} rx={70} ry={50} fill={coat.belly} />
          </g>
          <g style={{ rotate: `${headTilt + Math.sin(f / 22) * 1.8}deg`, transformOrigin: "200px 230px" }}>
            {tuft ? <path d="M 186 58 Q 170 14 196 20 Q 200 36 204 22 Q 218 0 226 14 Q 214 34 216 58 Z" fill={coat.body} /> : null}
            <circle cx={200} cy={148} r={96} fill={coat.body} />
            <Eye cx={162} cy={132} r={15} kind={eyes} blink={blink} />
            <Eye cx={238} cy={132} r={15} kind={eyes} blink={blink} />
            {mouthOpen > 0.1 ? <ellipse cx={200} cy={192} rx={28} ry={6 + mouthOpen * 18} fill="#C2561E" /> : null}
            <path d={`M 150 ${180 - mouthOpen * 6} Q 200 ${150 - mouthOpen * 6} 250 ${180 - mouthOpen * 6} Q 226 ${204 - mouthOpen * 8} 200 ${204 - mouthOpen * 8} Q 174 ${204 - mouthOpen * 8} 150 ${180 - mouthOpen * 6} Z`} fill="#F59B2C" />
            <circle cx={130} cy={178} r={15} fill="#F27BA6" opacity={0.5} />
            <circle cx={270} cy={178} r={15} fill="#F27BA6" opacity={0.5} />
            {children}
          </g>
          <ellipse cx={92} cy={280} rx={34} ry={64} fill={coat.wing} style={{ rotate: `${18 + w.l}deg`, transformOrigin: "108px 236px" }} />
          <ellipse cx={308} cy={280} rx={34} ry={64} fill={coat.wing} style={{ rotate: `${-18 + w.r}deg`, transformOrigin: "292px 236px" }} />
          {swim ? <Ripples f={f} /> : null}
        </g>
      </svg>
    </div>
  );
};

export const YELLOW: Coat = { body: "#FFD43B", wing: "#F2B51D", belly: "#FFE68A" };
export const GREY: Coat = { body: "#9C9AB4", wing: "#7E7B9A", belly: "#C9C7DA" };

export const Duckling: React.FC<BirdProps> = (p) => <Fluffy {...p} coat={YELLOW} />;

/** The little grey one; `scarf` is Ranger Bo's red scarf. */
export const Grey: React.FC<BirdProps & { scarf?: boolean }> = ({ scarf, ...p }) => (
  <Fluffy {...p} coat={GREY}>
    {scarf ? (
      <g>
        <path d="M 114 214 Q 200 262 286 214 L 292 244 Q 200 296 108 244 Z" fill="#E5533D" />
        <path d="M 244 254 L 272 330 L 234 336 L 214 262 Z" fill="#C23F2D" />
      </g>
    ) : null}
  </Fluffy>
);

/** Mama Duck: white-brown with a flowery headscarf. */
export const Mama: React.FC<BirdProps> = (p) => (
  <Fluffy {...p} coat={{ body: "#C98F5F", wing: "#A86E43", belly: "#F1DBC0" }} tuft={false}>
    <path d="M 108 108 Q 130 40 200 44 Q 270 40 292 108 Q 200 70 108 108 Z" fill="#4F8FD0" />
    {[150, 200, 250].map((x) => (
      <circle key={x} cx={x} cy={x === 200 ? 62 : 74} r={9} fill="#FFF3B8" />
    ))}
  </Fluffy>
);

/** A swan with a long S-shaped neck; `scarf` marks our hero once grown. */
export const Swan: React.FC<BirdProps & { scarf?: boolean }> = (props) => {
  const { pose = "down", eyes = "open", mouthOpen = 0, walk = 0, headTilt = 0, swim, scarf } = props;
  const { f, step, blink, breathe, lift } = useLife(props);
  const w = wingAngle(pose, f);
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `0px ${lift}px` }}>
          {swim ? null : <Feet step={step} walk={walk} />}
          <g style={{ scale: `1 ${breathe}`, transformOrigin: "200px 370px" }}>
            <path d="M 286 270 Q 350 240 392 196 Q 386 290 318 340 Z" fill="#E3E8F7" />
            <ellipse cx={206} cy={304} rx={128} ry={72} fill="#FFFFFF" />
          </g>
          <g style={{ rotate: `${headTilt * 0.5 + Math.sin(f / 24) * 1.5}deg`, transformOrigin: "160px 290px" }}>
            <path d="M 156 292 C 70 230 222 172 176 96" stroke="#FFFFFF" strokeWidth={58} fill="none" strokeLinecap="round" />
            <circle cx={176} cy={80} r={60} fill="#FFFFFF" />
            <Eye cx={152} cy={66} r={10} kind={eyes} blink={blink} />
            <Eye cx={200} cy={66} r={10} kind={eyes} blink={blink} />
            {mouthOpen > 0.1 ? <ellipse cx={176} cy={120} rx={16} ry={4 + mouthOpen * 12} fill="#C2561E" /> : null}
            <path d={`M 146 ${96 - mouthOpen * 4} Q 176 ${78 - mouthOpen * 4} 206 ${96 - mouthOpen * 4} Q 194 124 176 ${132 - mouthOpen * 10} Q 158 124 146 ${96 - mouthOpen * 4} Z`} fill="#F59B2C" />
            <ellipse cx={176} cy={90} rx={14} ry={9} fill="#3E3560" />
            <circle cx={136} cy={96} r={10} fill="#F27BA6" opacity={0.5} />
            <circle cx={216} cy={96} r={10} fill="#F27BA6" opacity={0.5} />
            {scarf ? (
              <g>
                <path d="M 138 176 Q 178 200 212 172 L 220 198 Q 180 230 134 204 Z" fill="#E5533D" />
                <path d="M 200 200 L 232 252 L 206 264 L 182 212 Z" fill="#C23F2D" />
              </g>
            ) : null}
          </g>
          <path d="M 150 270 Q 260 222 340 282 Q 318 300 330 312 Q 296 314 300 332 Q 210 352 150 270 Z" fill="#E3E8F7" style={{ rotate: `${w.r * 0.45}deg`, transformOrigin: "180px 280px" }} />
          {swim ? <Ripples f={f} /> : null}
        </g>
      </svg>
    </div>
  );
};

/** Tilda, a wise old turtle with round glasses. */
export const Turtle: React.FC<BirdProps> = (props) => {
  const { eyes = "open", mouthOpen = 0, headTilt = 0 } = props;
  const { f, blink, breathe } = useLife(props);
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        {[170, 320].map((x) => (
          <ellipse key={x} cx={x} cy={376} rx={38} ry={24} fill="#7FBE5C" />
        ))}
        <g style={{ scale: `1 ${breathe}`, transformOrigin: "240px 370px" }}>
          <path d="M 100 360 Q 110 170 245 170 Q 380 170 390 360 Z" fill="#8E6B3E" />
          {[[245, 232, 40], [172, 300, 34], [316, 300, 34], [245, 316, 28]].map(([x, y, r]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#B8925A" />
          ))}
          <rect x={96} y={346} width={298} height={26} rx={13} fill="#D9B77E" />
        </g>
        <g style={{ rotate: `${headTilt + Math.sin(f / 20) * 2}deg`, transformOrigin: "110px 340px" }}>
          <path d="M 134 350 Q 70 330 74 250" stroke="#9BD374" strokeWidth={54} fill="none" strokeLinecap="round" />
          <circle cx={78} cy={222} r={66} fill="#9BD374" />
          <Eye cx={54} cy={208} r={9} kind={eyes} blink={blink} />
          <Eye cx={104} cy={208} r={9} kind={eyes} blink={blink} />
          {[54, 104].map((cx) => (
            <circle key={cx} cx={cx} cy={208} r={23} fill="none" stroke="#5A3F86" strokeWidth={6} />
          ))}
          {mouthOpen > 0.1 ? <ellipse cx={80} cy={254} rx={14} ry={4 + mouthOpen * 12} fill={C.ink} /> : <path d="M 58 248 Q 80 266 102 248" stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />}
          <circle cx={36} cy={240} r={10} fill="#F27BA6" opacity={0.55} />
          <circle cx={122} cy={240} r={10} fill="#F27BA6" opacity={0.55} />
        </g>
      </svg>
    </div>
  );
};

/** Ranger Bo, a big friendly badger in a green vest and hat. `holding` shows the folded scarf. */
export const Badger: React.FC<BirdProps & { holding?: boolean }> = (props) => {
  const { pose = "down", eyes = "open", mouthOpen = 0, walk = 0, headTilt = 0, holding } = props;
  const { f, step, blink, breathe, lift } = useLife(props);
  const r = pose === "wave" ? { x: 342, y: 180 + Math.sin(f / 4) * 16 } : holding || pose === "hug" ? { x: 232, y: 300 } : { x: 312, y: 316 };
  const l = holding || pose === "hug" ? { x: 168, y: 300 } : { x: 88, y: 316 };
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `0px ${lift}px` }}>
          {[158, 242].map((x, i) => (
            <ellipse key={x} cx={x + (i ? 1 : -1) * step * 10 * walk} cy={386} rx={40} ry={17} fill="#4E4660" />
          ))}
          <g style={{ scale: `1 ${breathe}`, transformOrigin: "200px 390px" }}>
            <ellipse cx={200} cy={294} rx={96} ry={94} fill="#7D7893" />
            <path d="M 116 252 Q 150 216 172 220 L 186 378 Q 130 372 112 340 Z" fill="#4E9A3A" />
            <path d="M 284 252 Q 250 216 228 220 L 214 378 Q 270 372 288 340 Z" fill="#4E9A3A" />
            <circle cx={250} cy={270} r={14} fill="#FFD84A" />
          </g>
          <g style={{ rotate: `${headTilt + Math.sin(f / 22) * 1.5}deg`, transformOrigin: "200px 220px" }}>
            {[112, 288].map((cx) => (
              <circle key={cx} cx={cx} cy={86} r={34} fill="#3E3560" />
            ))}
            <ellipse cx={200} cy={146} rx={104} ry={90} fill="#FFF8EE" />
            <path d="M 128 82 Q 182 66 176 158 Q 160 196 116 178 Q 98 126 128 82 Z" fill="#3E3560" />
            <path d="M 272 82 Q 218 66 224 158 Q 240 196 284 178 Q 302 126 272 82 Z" fill="#3E3560" />
            <Eye cx={150} cy={134} r={13} kind={eyes} blink={blink} />
            <Eye cx={250} cy={134} r={13} kind={eyes} blink={blink} />
            {eyes === "happy" ? <path d="M 137 138 Q 150 124 163 138 M 237 138 Q 250 124 263 138" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" /> : null}
            <ellipse cx={200} cy={176} rx={22} ry={16} fill="#3E3560" />
            {mouthOpen > 0.1 ? <ellipse cx={200} cy={210} rx={16} ry={4 + mouthOpen * 14} fill={C.ink} /> : <path d="M 176 204 Q 200 224 224 204" stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />}
            <ellipse cx={200} cy={66} rx={92} ry={18} fill="#2F6B3C" />
            <path d="M 148 66 Q 152 14 200 14 Q 248 14 252 66 Z" fill="#2F6B3C" />
          </g>
          {[[{ x: 130, y: 262 }, l], [{ x: 270, y: 262 }, r]].map(([a, b], i) => (
            <g key={i}>
              <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#6A6582" strokeWidth={36} strokeLinecap="round" />
              <circle cx={b.x} cy={b.y} r={22} fill="#4E4660" />
            </g>
          ))}
          {holding ? (
            <g>
              <rect x={146} y={272} width={108} height={46} rx={20} fill="#E5533D" />
              <path d="M 176 274 V 316 M 214 274 V 316" stroke="#FFD84A" strokeWidth={8} />
            </g>
          ) : null}
        </g>
      </svg>
    </div>
  );
};

/** A bunny out for a jog, with headphones; faces the camera. */
export const Jogger: React.FC<Placed & { color?: string }> = (props) => {
  const { color = "#E8659A" } = props;
  const f = useCurrentFrame();
  const s = Math.sin(f / 3);
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `0px ${-Math.abs(s) * 22}px` }}>
          <path d={`M 170 310 L ${150 - s * 40} 382 M 230 310 L ${250 - s * 40} 382`} stroke="#E8CFB4" strokeWidth={34} strokeLinecap="round" />
          <ellipse cx={200} cy={270} rx={66} ry={78} fill={color} />
          <path d={`M 150 250 L ${96} ${290 + s * 40} M 250 250 L ${304} ${290 - s * 40}`} stroke="#E8CFB4" strokeWidth={28} strokeLinecap="round" />
          <ellipse cx={168} cy={52} rx={24} ry={66} fill="#E8CFB4" />
          <ellipse cx={232} cy={52} rx={24} ry={66} fill="#E8CFB4" />
          <circle cx={200} cy={150} r={76} fill="#E8CFB4" />
          <path d="M 126 146 Q 130 66 200 68 Q 270 66 274 146" stroke="#3E3560" strokeWidth={14} fill="none" />
          <rect x={108} y={128} width={34} height={54} rx={15} fill="#4F8FD0" />
          <rect x={258} y={128} width={34} height={54} rx={15} fill="#4F8FD0" />
          <path d="M 160 142 Q 172 128 184 142 M 216 142 Q 228 128 240 142" stroke={C.ink} strokeWidth={7} fill="none" strokeLinecap="round" />
          <path d="M 180 176 Q 200 196 220 176" stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
};

/** A mouse on a little bicycle, facing right. */
export const Cyclist: React.FC<Placed> = (props) => {
  const f = useCurrentFrame();
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        {[70, 330].map((cx) => (
          <g key={cx} style={{ rotate: `${f * 12}deg`, transformOrigin: `${cx}px 330px` }}>
            <circle cx={cx} cy={330} r={62} fill="none" stroke="#3E3560" strokeWidth={16} />
            <path d={`M ${cx - 56} 330 H ${cx + 56} M ${cx} 274 V 386`} stroke="#8A8398" strokeWidth={6} />
          </g>
        ))}
        <path d="M 70 330 L 150 240 L 270 250 L 330 330 M 150 240 L 200 330 L 270 250 M 200 330 H 70 M 270 250 L 262 208 H 300" stroke="#E5533D" strokeWidth={15} fill="none" strokeLinejoin="round" />
        <ellipse cx={170} cy={190} rx={48} ry={62} fill="#4F8FD0" />
        <path d="M 190 180 L 270 212 M 165 236 L 210 300" stroke="#C9C3DE" strokeWidth={24} strokeLinecap="round" />
        <circle cx={150} cy={82} r={34} fill="#C9C3DE" />
        <circle cx={200} cy={112} r={56} fill="#C9C3DE" />
        <path d="M 146 96 Q 156 40 216 48 Q 256 58 254 96 Z" fill="#FFD84A" />
        <circle cx={224} cy={112} r={9} fill={C.ink} />
        <circle cx={256} cy={130} r={10} fill="#F27BA6" />
      </svg>
    </div>
  );
};
