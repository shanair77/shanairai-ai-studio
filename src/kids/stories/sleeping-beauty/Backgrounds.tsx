/** Sleeping Beauty backgrounds and props: the rose castle (outside, great hall, tower) and gadgets. */

import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, Cloud, Flower, clamp, place, type Placed } from "../../kit";
import { RoseBloom, SB } from "./Characters";

export const GROUND_Y = 880;

const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    {children}
  </svg>
);

const HEDGE_BLOBS: [number, number, number][] = Array.from({ length: 46 }, (_, i) => {
  const col = i % 12;
  const row = Math.floor(i / 12);
  return [col * 180 - 30 + (row % 2) * 90, 900 - row * 150 + ((col * 37 + row * 53) % 50), 130 + ((i * 29) % 45)];
});

/** The rose hedge: `grow` 0→1 rises over the castle; `open` 0→1 parts a path in the middle. */
export const Hedge: React.FC<{ grow: number; open?: number; height?: number }> = ({ grow, open = 0, height = 1 }) => {
  const frame = useCurrentFrame();
  if (grow <= 0) return null;
  return (
    <Svg>
      {HEDGE_BLOBS.map(([x, y, r], i) => {
        const appear = interpolate(grow, [(i / 46) * 0.7, (i / 46) * 0.7 + 0.3], [0, 1], clamp);
        if (appear <= 0) return null;
        const side = x < 960 ? -1 : 1;
        const near = Math.max(0, 1 - Math.abs(x - 960) / 620);
        const dx = side * open * near * 620;
        const yy = 900 - (900 - y) * height;
        return (
          <g key={i} style={{ translate: `${dx}px ${(1 - appear) * 220}px`, scale: `${appear}`, transformOrigin: `${x}px ${yy}px` }}>
            <circle cx={x} cy={yy} r={r} fill={i % 3 ? SB.hedge : SB.hedgeDark} />
            <RoseBloom x={x + ((i * 41) % 90) - 45} y={yy + ((i * 23) % 80) - 40} r={24 + Math.sin(frame / 14 + i) * 2} color={i % 4 === 0 ? "#FF9BBE" : SB.rose} />
          </g>
        );
      })}
    </Svg>
  );
};

const Castle: React.FC<{ night?: boolean; lit?: boolean }> = ({ night, lit }) => {
  const frame = useCurrentFrame();
  const win = lit ? "#FFE58A" : night ? "#6F6A9E" : "#8FC9EE";
  const tower = (x: number, w: number, top: number) => (
    <g key={x}>
      <rect x={x} y={top} width={w} height={890 - top} fill={SB.stone} />
      <path d={`M ${x - 26} ${top} L ${x + w / 2} ${top - 170} L ${x + w + 26} ${top} Z`} fill={SB.roof} />
      <line x1={x + w / 2} y1={top - 165} x2={x + w / 2} y2={top - 225} stroke={SB.woodDark} strokeWidth={7} />
      <path d={`M ${x + w / 2} ${top - 225} q 30 ${8 + Math.sin(frame / 6) * 6} 62 14 l -62 18 Z`} fill={SB.gold} />
      <path d={`M ${x + w / 2 - 30} ${top + 130} L ${x + w / 2 - 30} ${top + 70} a 30 30 0 0 1 60 0 L ${x + w / 2 + 30} ${top + 130} Z`} fill={win} />
    </g>
  );
  return (
    <g>
      {tower(560, 170, 420)}
      {tower(1190, 170, 420)}
      <rect x={700} y={520} width={520} height={370} fill={SB.stone} />
      {Array.from({ length: 6 }).map((_, i) => (
        <rect key={i} x={712 + i * 88} y={484} width={54} height={46} fill={SB.stone} />
      ))}
      {tower(880, 160, 300)}
      <path d="M 890 890 L 890 760 a 70 70 0 0 1 140 0 L 1030 890 Z" fill={SB.woodDark} />
      <line x1={960} y1={694} x2={960} y2={890} stroke={SB.wood} strokeWidth={8} />
      {[760, 1120].map((x) => (
        <path key={x} d={`M ${x - 30} 700 L ${x - 30} 630 a 30 30 0 0 1 60 0 L ${x + 30} 700 Z`} fill={win} />
      ))}
    </g>
  );
};

/** Outside the castle. `night` 0→1 tints the sky. */
export const Outside: React.FC<{ night?: number; lit?: boolean; grow?: number; open?: number; hedgeHeight?: number; castleScale?: number; children?: React.ReactNode }> = ({
  night = 0,
  lit,
  grow = 0,
  open = 0,
  hedgeHeight = 1,
  castleScale = 1,
  children,
}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Svg>
        <rect width={1920} height={1080} fill="#BEE3F8" />
        <rect width={1920} height={1080} fill="#4A4785" opacity={night} />
        {night > 0.5 ? (
          <g>
            {Array.from({ length: 26 }).map((_, i) => (
              <circle key={i} cx={(i * 263) % 1900} cy={(i * 97) % 420} r={4 + Math.max(0, Math.sin(frame / 10 + i)) * 3} fill="#FFF3B0" />
            ))}
            <circle cx={1650} cy={170} r={80} fill="#FFF3C4" />
            <circle cx={1685} cy={150} r={70} fill="#7E7BB0" />
          </g>
        ) : (
          <g>
            <circle cx={1650} cy={170} r={90} fill={C.sun} />
            <Cloud x={((300 + frame * 0.6) % 2200) - 100} y={160} s={1.1} />
            <Cloud x={((1200 + frame * 0.4) % 2200) - 100} y={280} s={0.8} />
          </g>
        )}
        <ellipse cx={300} cy={920} rx={800} ry={240} fill="#A9DDA0" />
        <ellipse cx={1650} cy={930} rx={760} ry={210} fill="#93D294" />
        <g style={{ scale: `${castleScale}`, transformOrigin: "960px 890px" }}>
          <Castle night={night > 0.5} lit={lit} />
        </g>
        <rect y={GROUND_Y} width={1920} height={200} fill="#9ED89B" />
        <path d="M 910 880 L 1010 880 L 1130 1080 L 790 1080 Z" fill="#F1DDB5" />
        {[140, 360, 620, 1350, 1580, 1800].map((x, i) => (
          <Flower key={x} x={x} y={960 + (i % 3) * 30} color={i % 2 ? SB.rose : "#FFD94F"} />
        ))}
      </Svg>
      <Hedge grow={grow} open={open} height={hedgeHeight} />
      {children}
    </AbsoluteFill>
  );
};

const RoseVine: React.FC<{ x: number }> = ({ x }) => (
  <g>
    <path d={`M ${x} 0 q 60 140 0 280 q -60 140 0 280`} stroke={SB.hedge} strokeWidth={18} fill="none" strokeLinecap="round" />
    {[60, 200, 340, 480].map((y, i) => (
      <RoseBloom key={y} x={x + (i % 2 ? -24 : 24)} y={y} r={28} />
    ))}
  </g>
);

/** The great hall: arched windows, bunting and a red-rose carpet. */
export const Hall: React.FC<{ party?: boolean; dim?: number; children?: React.ReactNode }> = ({ party = true, dim = 0, children }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Svg>
        <rect width={1920} height={1080} fill="#F6D9C8" />
        {[330, 960, 1590].map((x) => (
          <g key={x}>
            <path d={`M ${x - 130} 620 L ${x - 130} 300 a 130 130 0 0 1 260 0 L ${x + 130} 620 Z`} fill={SB.stoneDark} />
            <path d={`M ${x - 105} 600 L ${x - 105} 302 a 105 105 0 0 1 210 0 L ${x + 105} 600 Z`} fill="#A9DDF5" />
            <Cloud x={x - 20 + Math.sin(frame / 40 + x) * 16} y={380} s={0.6} />
            <line x1={x} y1={198} x2={x} y2={600} stroke={SB.stoneDark} strokeWidth={10} />
          </g>
        ))}
        {party ? (
          <g>
            <path d="M 0 60 Q 480 170 960 70 Q 1440 170 1920 60" stroke={SB.woodDark} strokeWidth={6} fill="none" />
            {Array.from({ length: 20 }).map((_, i) => {
              const u = (i % 10) / 10 + 0.05;
              const x = (i < 10 ? 0 : 960) + u * 960;
              const y = (i < 10 ? 60 : 70) * (1 - u) ** 2 + 2 * u * (1 - u) * 170 + u * u * (i < 10 ? 70 : 60);
              return <path key={i} d={`M ${x - 28} ${y} L ${x + 28} ${y} L ${x + Math.sin(frame / 10 + i) * 5} ${y + 62} Z`} fill={["#F0608C", "#62C9B4", "#FFC93F", "#7E86D8"][i % 4]} />;
            })}
          </g>
        ) : null}
        <RoseVine x={45} />
        <RoseVine x={1875} />
        <rect y={780} width={1920} height={300} fill="#D9B08C" />
        <rect y={780} width={1920} height={22} fill={SB.woodDark} />
        <path d="M 420 802 L 1500 802 L 1760 1080 L 160 1080 Z" fill="#E5779C" />
        <path d="M 470 802 L 1450 802 L 1690 1080 L 230 1080 Z" fill="#F092B0" />
        <rect width={1920} height={1080} fill="#4A4785" opacity={dim} />
      </Svg>
      {children}
    </AbsoluteFill>
  );
};

/** The little room at the top of the tower. */
export const TowerRoom: React.FC<{ dusty?: boolean; children?: React.ReactNode }> = ({ dusty, children }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Svg>
        <rect width={1920} height={1080} fill="#CDBCE4" />
        {Array.from({ length: 40 }).map((_, i) => (
          <rect key={i} x={(i % 8) * 260 - ((Math.floor(i / 8) % 2) * 130)} y={Math.floor(i / 8) * 160} width={236} height={136} rx={26} fill="#BDAAD8" opacity={0.55} />
        ))}
        <path d="M 750 580 L 750 280 a 210 210 0 0 1 420 0 L 1170 580 Z" fill={SB.woodDark} />
        <path d="M 780 556 L 780 282 a 180 180 0 0 1 360 0 L 1140 556 Z" fill="#A9DDF5" />
        <circle cx={1050} cy={220} r={50} fill={C.sun} />
        <Cloud x={890 + Math.sin(frame / 36) * 30} y={340} s={0.75} />
        <line x1={960} y1={104} x2={960} y2={556} stroke={SB.woodDark} strokeWidth={12} />
        <rect x={720} y={556} width={480} height={30} rx={12} fill={SB.wood} />
        {[760, 830, 1090, 1160].map((x) => (
          <RoseBloom key={x} x={x} y={548} r={24} />
        ))}
        {dusty ? (
          <g stroke="#fff" strokeWidth={4} opacity={0.7} fill="none">
            <path d="M 0 0 L 250 180 M 0 90 L 250 180 M 90 0 L 250 180 M 60 46 Q 40 80 20 96 M 150 108 Q 110 140 90 150" />
          </g>
        ) : null}
        <rect y={800} width={1920} height={280} fill="#C79A72" />
        <rect y={800} width={1920} height={20} fill={SB.woodDark} />
        {[900, 970].map((y) => (
          <line key={y} x1={0} y1={y} x2={1920} y2={y} stroke={SB.woodDark} strokeWidth={4} opacity={0.5} />
        ))}
      </Svg>
      {children}
    </AbsoluteFill>
  );
};

/** A spinning wheel; `turn` is the wheel angle in degrees. Drawn with `place()`. */
export const SpinningWheel: React.FC<Placed & { turn?: number; dusty?: number }> = (props) => {
  const { turn = 0, dusty = 0 } = props;
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <path d="M 70 392 L 110 270 M 190 392 L 150 270 M 130 280 L 320 300 M 320 300 L 350 392" stroke={SB.woodDark} strokeWidth={20} fill="none" strokeLinecap="round" />
        <rect x={296} y={160} width={24} height={150} rx={10} fill={SB.wood} />
        <ellipse cx={308} cy={170} rx={36} ry={54} fill="#FFE58A" />
        <path d="M 278 150 Q 310 170 340 150 M 276 178 Q 310 198 342 178" stroke={SB.goldDark} strokeWidth={5} fill="none" />
        <path d="M 130 90 Q 240 90 306 118" stroke="#FFD94F" strokeWidth={5} fill="none" />
        <g style={{ rotate: `${turn}deg`, transformOrigin: "130px 200px" }}>
          <circle cx={130} cy={200} r={112} fill="none" stroke={SB.wood} strokeWidth={26} />
          {Array.from({ length: 8 }).map((_, i) => (
            <line key={i} x1={130} y1={200} x2={130 + Math.cos((i * Math.PI) / 4) * 108} y2={200 + Math.sin((i * Math.PI) / 4) * 108} stroke={SB.woodDark} strokeWidth={10} />
          ))}
          <circle cx={130} cy={200} r={22} fill={SB.gold} />
        </g>
        <g opacity={dusty} fill="#E9E4F2">
          <circle cx={76} cy={96} r={14} />
          <circle cx={98} cy={88} r={10} />
          <circle cx={334} cy={132} r={12} />
          <circle cx={226} cy={288} r={11} />
        </g>
      </svg>
    </div>
  );
};

/** A tablet showing the party invitation; `spinner` swaps in a loading wheel. */
export const Tablet: React.FC<Placed & { spinner?: boolean; sent?: boolean; asleep?: boolean }> = (props) => {
  const frame = useCurrentFrame();
  const { spinner, sent, asleep } = props;
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <rect x={40} y={90} width={320} height={260} rx={36} fill={SB.device} />
        <rect x={62} y={110} width={276} height={220} rx={20} fill={asleep ? "#7C74A8" : SB.screen} />
        {asleep ? (
          <g stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round">
            <path d="M 140 210 q 22 20 44 0 M 216 210 q 22 20 44 0" />
            <path d="M 176 264 q 24 14 48 0" />
          </g>
        ) : (
          <g>
            <rect x={130} y={150} width={140} height={100} rx={12} fill="#fff" stroke={C.pinkDark} strokeWidth={8} />
            <path d="M 134 156 L 200 208 L 266 156" stroke={C.pinkDark} strokeWidth={8} fill="none" />
            <RoseBloom x={200} y={208} r={20} />
          </g>
        )}
        {spinner ? (
          <g style={{ rotate: `${frame * 12}deg`, transformOrigin: "200px 286px" }}>
            {Array.from({ length: 8 }).map((_, i) => (
              <circle key={i} cx={200 + Math.cos((i * Math.PI) / 4) * 30} cy={286 + Math.sin((i * Math.PI) / 4) * 30} r={4 + i} fill={SB.device} />
            ))}
          </g>
        ) : null}
        {sent ? (
          <g>
            <circle cx={200} cy={288} r={34} fill="#5CC070" />
            <path d="M 182 288 L 196 302 L 222 274" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ) : null}
      </svg>
    </div>
  );
};

export const Envelope: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <svg viewBox="-60 -45 120 90" width={120 * s} height={90 * s} style={{ position: "absolute", left: x - 60 * s, top: y - 45 * s, rotate: `${rot}deg`, overflow: "visible" }}>
    <rect x={-52} y={-36} width={104} height={72} rx={10} fill="#fff" stroke={SB.roseDark} strokeWidth={6} />
    <path d="M -50 -32 L 0 8 L 50 -32" stroke={SB.roseDark} strokeWidth={6} fill="none" />
    <circle cy={8} r={12} fill={SB.rose} />
  </svg>
);

/** A little camera drone, centred on (x, y). */
export const Drone: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame / 7) * 10;
  const spin = 0.35 + Math.abs(Math.sin(frame * 1.7)) * 0.65;
  return (
    <div style={{ ...place({ x, y: y + 100 * s + bob, size: 240 * s }) }}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <path d="M 70 150 L 330 150" stroke={SB.device} strokeWidth={22} strokeLinecap="round" />
        {[70, 330].map((px) => (
          <g key={px}>
            <rect x={px - 9} y={112} width={18} height={40} rx={6} fill={SB.device} />
            <ellipse cx={px} cy={108} rx={74 * spin} ry={12} fill="#9FD3F2" />
          </g>
        ))}
        <rect x={130} y={130} width={140} height={96} rx={46} fill="#fff" />
        <circle cx={200} cy={182} r={30} fill={SB.tunicDark} />
        <circle cx={210} cy={172} r={9} fill="#fff" />
        <circle cx={250} cy={152} r={8} fill={frame % 20 < 10 ? SB.rose : "#5CC070"} />
      </svg>
    </div>
  );
};

/** A delivery robot carrying breakfast (or cake). */
export const Robot: React.FC<Placed & { cargo?: "breakfast" | "letter" }> = (props) => {
  const frame = useCurrentFrame();
  const { cargo = "breakfast" } = props;
  const blink = frame % 70 < 4;
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <rect x={60} y={170} width={280} height={170} rx={60} fill="#fff" />
        <rect x={60} y={268} width={280} height={30} fill={SB.dress} />
        <rect x={120} y={196} width={160} height={62} rx={30} fill={SB.device} />
        {[165, 235].map((x) => (
          <ellipse key={x} cx={x} cy={227} rx={13} ry={blink ? 3 : 15} fill="#8FF0FF" />
        ))}
        {[110, 200, 290].map((x) => (
          <g key={x}>
            <circle cx={x} cy={358} r={38} fill={SB.device} />
            <circle cx={x} cy={358} r={13} fill="#B8C4D6" />
          </g>
        ))}
        {cargo === "breakfast" ? (
          <g>
            <rect x={96} y={152} width={208} height={20} rx={10} fill={SB.wood} />
            <ellipse cx={150} cy={140} rx={42} ry={18} fill="#F2B866" />
            <ellipse cx={150} cy={124} rx={38} ry={16} fill="#FFD27A" />
            <path d="M 224 92 L 276 92 L 268 152 L 232 152 Z" fill="#FFB347" />
            <line x1={256} y1={100} x2={280} y2={52} stroke={SB.rose} strokeWidth={8} strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <rect x={130} y={96} width={140} height={90} rx={12} fill="#fff" stroke={SB.roseDark} strokeWidth={8} />
            <path d="M 134 102 L 200 152 L 266 102" stroke={SB.roseDark} strokeWidth={8} fill="none" />
          </g>
        )}
      </svg>
    </div>
  );
};

export const BigCake: React.FC<Placed> = (props) => {
  const frame = useCurrentFrame();
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <ellipse cx={200} cy={382} rx={180} ry={20} fill={SB.stoneDark} />
        <rect x={50} y={262} width={300} height={118} rx={20} fill="#F58AB4" />
        <rect x={90} y={172} width={220} height={94} rx={18} fill="#FFE58A" />
        <rect x={136} y={100} width={128} height={76} rx={16} fill="#8FD9C6" />
        {[70, 130, 190, 250, 310].map((x) => (
          <circle key={x} cx={x + 10} cy={268} r={20} fill="#fff" />
        ))}
        <RoseBloom x={160} y={96} r={24} />
        <RoseBloom x={240} y={96} r={24} />
        <rect x={192} y={56} width={16} height={48} rx={6} fill="#7E86D8" />
        <ellipse cx={200} cy={40} rx={11} ry={17 + Math.sin(frame / 3) * 3} fill={SB.gold} />
      </svg>
    </div>
  );
};

/** Bed with a rose-patterned blanket. Draw `head` first, then the sleeper, then `blanket`. */
export const BedBack: React.FC<{ x: number }> = ({ x }) => (
  <Svg>
    <rect x={x - 330} y={480} width={660} height={330} rx={60} fill={SB.wood} />
    <rect x={x - 290} y={520} width={580} height={200} rx={50} fill="#fff" />
    <ellipse cx={x} cy={600} rx={180} ry={80} fill="#EAF4FF" />
  </Svg>
);

export const BedFront: React.FC<{ x: number }> = ({ x }) => (
  <Svg>
    <path d={`M ${x - 340} 740 Q ${x} 690 ${x + 340} 740 L ${x + 340} 890 L ${x - 340} 890 Z`} fill="#F58AB4" />
    <path d={`M ${x - 340} 740 Q ${x} 690 ${x + 340} 740`} stroke="#fff" strokeWidth={30} fill="none" />
    {[-220, -70, 80, 230].map((d) => (
      <RoseBloom key={d} x={x + d} y={790} r={24} color="#D2446F" />
    ))}
    {[-320, 320].map((d) => (
      <rect key={d} x={x + d - 22} y={860} width={44} height={50} rx={14} fill={SB.woodDark} />
    ))}
  </Svg>
);
