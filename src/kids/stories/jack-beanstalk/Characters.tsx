/**
 * Jack and the Beanstalk — flat pastel characters and props (inline SVG, frame-driven).
 * Characters face right by default (`flip` faces them left); feet sit at the bottom of their
 * 400×400 box. Jack is a little orange squirrel with a big curly tail (green helmet, backpack
 * and step-counter watch when climbing); Mum is a cinnamon squirrel in a pink apron; Daisy is a
 * cream cow with lilac spots; the badger is a twinkly grey seed-seller in a straw hat; the giant
 * is a huge periwinkle elephant in a striped jumper; the hen is golden, the harp has a face.
 */

import React from "react";
import { useCurrentFrame } from "remotion";
import { C, place, type Placed } from "../../kit";

/** Story-specific pastel colours. */
export const JC = {
  jack: "#EE9B5C",
  jackDark: "#D98446",
  jackBelly: "#FFE7CC",
  mum: "#C98C6E",
  mumDark: "#B07558",
  mumBelly: "#F7DDCB",
  earIn: "#F7B9B0",
  nose: "#B55E5E",
  apron: "#F6A9C4",
  apronDark: "#EA8CAE",
  helmet: "#7FCB8E",
  helmetDark: "#62B575",
  pack: "#7DB7E8",
  packDark: "#5E9FD6",
  watch: "#6C5C86",
  watchScreen: "#B8F2D6",
  cow: "#FFF6EA",
  cowSpot: "#BFAEE6",
  cowNose: "#F8B8C8",
  horn: "#F2DDB0",
  bell: "#FBD66B",
  badger: "#A9A3B8",
  badgerDark: "#857E96",
  badgerFace: "#FBF8FF",
  badgerStripe: "#6E6680",
  hat: "#F2D58E",
  hatBand: "#E9879E",
  giant: "#9FB2E6",
  giantDark: "#8296D2",
  giantEarIn: "#F3B6CB",
  jumper: "#F9D27A",
  jumperStripe: "#F2A65C",
  hen: "#F7C948",
  henDark: "#E8AE2A",
  comb: "#F27A8E",
  beak: "#F59A4A",
  gold: "#FBD35B",
  goldDark: "#E8B33A",
  harpString: "#FFF7D6",
  robot: "#D7DDF3",
  robotDark: "#B4BDE2",
  led: "#8FF0C8",
  cup: "#F7F2FF",
  cupDark: "#D9CCF2",
  cupBand: "#F6A9C4",
  tea: "#E3B98E",
  pancake: "#F4C27E",
  pancakeDark: "#DFA35C",
  syrup: "#C9824A",
  butter: "#FFF3A6",
  stalk: "#7FCB7A",
  stalkDark: "#5FB35E",
  leaf: "#9EDC8C",
  bean: "#8FE07E",
};

type Eyes = "open" | "happy" | "wide" | "worried" | "sad" | "closed" | "grumpy";

const Eye: React.FC<{ cx: number; cy: number; r: number; kind: Eyes; blink: boolean; look?: number }> = ({ cx, cy, r, kind, blink, look = 0 }) => {
  if (kind === "happy") return <path d={`M ${cx - r} ${cy + 3} Q ${cx} ${cy - r} ${cx + r} ${cy + 3}`} stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />;
  if (kind === "closed" || blink) return <path d={`M ${cx - r} ${cy} Q ${cx} ${cy + r * 0.8} ${cx + r} ${cy}`} stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />;
  const rr = kind === "wide" ? r * 1.2 : r;
  return (
    <g>
      <circle cx={cx} cy={cy} r={rr + 5} fill="#fff" />
      <circle cx={cx + 2 + look * 4} cy={cy + (kind === "sad" ? 3 : 0)} r={rr} fill={C.ink} />
      <circle cx={cx + 6 + look * 4} cy={cy - 4} r={rr * 0.34} fill="#fff" />
      {kind === "worried" || kind === "sad" ? (
        <path d={`M ${cx - rr - 4} ${cy - rr - 8} L ${cx + rr + 2} ${cy - rr - 16}`} stroke={C.ink} strokeWidth={5} strokeLinecap="round" opacity={0.7} />
      ) : null}
      {kind === "grumpy" ? <path d={`M ${cx - rr - 6} ${cy - rr - 16} L ${cx + rr + 6} ${cy - rr - 4}`} stroke={C.ink} strokeWidth={7} strokeLinecap="round" /> : null}
    </g>
  );
};

const limb = (x1: number, y1: number, x2: number, y2: number, color: string, w: number) => (
  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={w} strokeLinecap="round" />
);

/* ───────────────────────────── Squirrels (Jack and Mum) ───────────────────────────── */

export type SquirrelPose = "stand" | "wave" | "hold" | "climb" | "run" | "cheer" | "toss" | "cheeks" | "slide" | "shush" | "point";

export type SquirrelProps = Placed & {
  who?: "jack" | "mum";
  pose?: SquirrelPose;
  walk?: number;
  mouthOpen?: number;
  eyes?: Eyes;
  headTilt?: number;
  helmet?: boolean;
  /** Backpack: none, empty, or with the hen and harp peeking out. */
  pack?: "none" | "empty" | "full";
  watch?: boolean;
  /** Watch screen glows (0..1). */
  beep?: number;
  /** Glowing beans in the front hand. */
  beans?: boolean;
  seed?: number;
};

export const Squirrel: React.FC<SquirrelProps> = (props) => {
  const frame = useCurrentFrame();
  const { who = "jack", pose = "stand", walk = 0, mouthOpen = 0, eyes = "open", headTilt = 0, helmet, pack = "none", watch, beep = 0, beans, seed = 0 } = props;
  const f = frame + seed * 11;
  const fur = who === "jack" ? JC.jack : JC.mum;
  const furDark = who === "jack" ? JC.jackDark : JC.mumDark;
  const belly = who === "jack" ? JC.jackBelly : JC.mumBelly;
  const breathe = 1 + Math.sin(f / 15) * 0.02;
  const blink = (eyes === "open" || eyes === "wide") && (f + 37) % 100 < 4;
  const speed = pose === "run" ? 2.2 : 3.4;
  const step = Math.sin(f / speed);
  const w = pose === "run" ? Math.max(walk, 1) : walk;
  const bounce = w ? -Math.abs(step) * 16 * w : 0;
  const cheer = pose === "cheer" ? -Math.abs(Math.sin(f / 5)) * 22 : 0;
  const tailSway = Math.sin(f / 11) * 5 + (pose === "run" ? Math.sin(f / 2.2) * 6 : 0);
  const talk = mouthOpen;

  let backHand = { x: 178, y: 330 };
  let frontHand = { x: 262, y: 330 };
  if (pose === "wave") frontHand = { x: 300 + Math.sin(f / 4) * 14, y: 170 };
  if (pose === "cheer") {
    backHand = { x: 140, y: 170 + Math.sin(f / 4) * 10 };
    frontHand = { x: 300, y: 170 - Math.sin(f / 4) * 10 };
  }
  if (pose === "hold") frontHand = { x: 300, y: 282 };
  if (pose === "point") frontHand = { x: 330, y: 240 };
  if (pose === "climb") {
    const c = Math.sin(f / 4);
    backHand = { x: 250, y: 120 + c * 26 };
    frontHand = { x: 290, y: 120 - c * 26 };
  }
  if (pose === "slide") {
    backHand = { x: 262, y: 150 };
    frontHand = { x: 286, y: 140 };
  }
  if (pose === "run") {
    backHand = { x: 170 - step * 30, y: 300 };
    frontHand = { x: 260 + step * 30, y: 300 };
  }
  if (pose === "toss") frontHand = { x: 320 + Math.sin(f / 3) * 8, y: 150 };
  if (pose === "cheeks") {
    backHand = { x: 238, y: 200 };
    frontHand = { x: 300, y: 206 };
  }
  if (pose === "shush") frontHand = { x: 306, y: 212 };

  const legA = w ? step * 14 * w : 0;
  const climbLeg = pose === "climb" ? Math.sin(f / 4) * 14 : 0;

  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `0px ${bounce + cheer}px` }}>
          {/* big curly tail */}
          <g style={{ rotate: `${tailSway}deg`, transformOrigin: "170px 340px" }}>
            <path d="M 175 345 Q 50 360 42 240 Q 36 120 118 72 Q 186 40 204 108 Q 170 92 146 124 Q 116 170 140 236 Q 158 290 186 316 Z" fill={fur} />
            <path d="M 118 72 Q 70 100 64 170 Q 86 130 112 112 Q 140 96 170 100 Q 150 70 118 72 Z" fill={belly} opacity={0.7} />
          </g>
          {/* backpack (behind body) */}
          {pack !== "none" ? (
            <g>
              {pack === "full" ? (
                <g>
                  {/* harp neck peeking */}
                  <path d="M 120 210 Q 128 150 160 150 Q 170 170 156 214 Z" fill={JC.gold} stroke={JC.goldDark} strokeWidth={5} />
                  {/* hen head peeking */}
                  <circle cx={176} cy={196} r={26} fill={JC.hen} />
                  <path d="M 166 172 q 6 -16 12 -2 q 6 -14 12 2" fill={JC.comb} />
                  <path d="M 200 196 l 16 6 l -16 6 Z" fill={JC.beak} />
                  <circle cx={186} cy={190} r={5} fill={C.ink} />
                </g>
              ) : null}
              <rect x={120} y={206} width={78} height={104} rx={26} fill={JC.pack} />
              <rect x={130} y={262} width={58} height={34} rx={12} fill={JC.packDark} />
            </g>
          ) : null}
          {/* legs */}
          <ellipse cx={190 - legA - climbLeg} cy={384} rx={30} ry={14} fill={furDark} />
          <ellipse cx={246 + legA + climbLeg} cy={384} rx={30} ry={14} fill={furDark} />
          {/* back arm */}
          {limb(196, 254, backHand.x, backHand.y, furDark, 22)}
          <circle cx={backHand.x} cy={backHand.y} r={14} fill={furDark} />
          {/* body */}
          <g style={{ scale: `1 ${breathe}`, transformOrigin: "215px 370px" }}>
            <ellipse cx={215} cy={296} rx={66} ry={80} fill={fur} />
            <ellipse cx={232} cy={312} rx={40} ry={54} fill={belly} />
            {who === "mum" ? (
              <g>
                <path d="M 180 270 L 266 262 L 276 356 Q 230 376 186 360 Z" fill={JC.apron} />
                <rect x={208} y={300} width={40} height={26} rx={8} fill={JC.apronDark} />
                <path d="M 182 270 Q 222 236 266 262" stroke={JC.apronDark} strokeWidth={8} fill="none" />
              </g>
            ) : null}
            {pack !== "none" ? <path d="M 196 226 Q 216 280 206 330" stroke={JC.packDark} strokeWidth={12} fill="none" strokeLinecap="round" /> : null}
          </g>
          {/* head */}
          <g style={{ rotate: `${headTilt}deg`, transformOrigin: "228px 228px" }}>
            {/* ear tufts */}
            <path d="M 184 124 L 186 56 L 222 106 Z" fill={furDark} />
            <path d="M 194 114 L 196 76 L 214 106 Z" fill={JC.earIn} />
            <path d="M 244 104 L 268 40 L 284 116 Z" fill={fur} />
            <path d="M 254 104 L 268 66 L 276 110 Z" fill={JC.earIn} />
            <circle cx={232} cy={172} r={72} fill={fur} />
            <ellipse cx={280} cy={200} rx={40} ry={30} fill={belly} />
            <ellipse cx={312} cy={188} rx={12} ry={10} fill={JC.nose} />
            <circle cx={308} cy={184} r={3.5} fill="#fff" opacity={0.7} />
            <Eye cx={232} cy={158} r={14} kind={eyes} blink={blink} />
            <Eye cx={278} cy={152} r={14} kind={eyes} blink={blink} />
            <circle cx={214} cy={198} r={14} fill={C.pinkDark} opacity={0.35} />
            {talk > 0.15 ? (
              <ellipse cx={294} cy={214} rx={12} ry={5 + talk * 10} fill={C.ink} />
            ) : (
              <path d={eyes === "sad" || eyes === "worried" ? "M 280 222 Q 294 212 308 222" : "M 278 212 Q 294 226 310 210"} stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
            )}
            {helmet ? (
              <g>
                <path d="M 164 140 Q 164 70 236 66 Q 306 66 306 132 Z" fill={JC.helmet} />
                <rect x={156} y={128} width={160} height={18} rx={9} fill={JC.helmetDark} />
                <circle cx={236} cy={92} r={10} fill="#fff" opacity={0.5} />
              </g>
            ) : null}
          </g>
          {/* front arm */}
          {limb(244, 254, frontHand.x, frontHand.y, fur, 24)}
          <circle cx={frontHand.x} cy={frontHand.y} r={15} fill={furDark} />
          {watch ? (
            <g style={{ translate: `${(244 + frontHand.x) / 2 + (frontHand.x - 244) * 0.25}px ${(254 + frontHand.y) / 2 + (frontHand.y - 254) * 0.25}px` }}>
              <rect x={-14} y={-12} width={28} height={24} rx={6} fill={JC.watch} />
              <rect x={-9} y={-7} width={18} height={14} rx={3} fill={beep > 0 ? JC.watchScreen : "#9CC7D6"} />
            </g>
          ) : null}
          {beans ? (
            <g style={{ translate: `${frontHand.x}px ${frontHand.y - 16}px` }}>
              {[-14, 0, 14, -7, 7].map((dx, i) => (
                <ellipse key={i} cx={dx} cy={i < 3 ? 0 : -10} rx={7} ry={9} fill={JC.bean} stroke={JC.stalkDark} strokeWidth={2} />
              ))}
            </g>
          ) : null}
        </g>
      </svg>
    </div>
  );
};

/* ───────────────────────────── Daisy the cow ───────────────────────────── */

export const Cow: React.FC<Placed & { walk?: number; eyes?: Eyes; moo?: number; seed?: number }> = (props) => {
  const frame = useCurrentFrame();
  const { walk = 0, eyes = "open", moo = 0, seed = 0 } = props;
  const f = frame + seed * 13;
  const step = Math.sin(f / 3.4);
  const bob = walk ? -Math.abs(step) * 8 * walk : 0;
  const blink = eyes === "open" && (f + 23) % 110 < 4;
  const legs = [110, 160, 250, 300];
  const tail = Math.sin(f / 9) * 12;
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `0px ${bob}px` }}>
          <g style={{ rotate: `${tail}deg`, transformOrigin: "76px 230px" }}>
            <path d="M 76 230 Q 40 270 46 320" stroke={JC.cow} strokeWidth={10} fill="none" strokeLinecap="round" />
            <circle cx={46} cy={326} r={12} fill={JC.cowSpot} />
          </g>
          {legs.map((x, i) => {
            const a = walk ? (i % 2 ? step : -step) * 12 * walk : 0;
            return (
              <g key={i}>
                <rect x={x - 16 + a} y={290} width={32} height={92} rx={14} fill={i % 3 === 0 ? "#EFE6DA" : JC.cow} />
                <rect x={x - 18 + a} y={368} width={36} height={22} rx={8} fill={C.ink} opacity={0.75} />
              </g>
            );
          })}
          <rect x={70} y={190} width={270} height={130} rx={60} fill={JC.cow} />
          <ellipse cx={150} cy={236} rx={40} ry={30} fill={JC.cowSpot} />
          <ellipse cx={250} cy={286} rx={30} ry={20} fill={JC.cowSpot} />
          <ellipse cx={210} cy={214} rx={18} ry={14} fill={JC.cowSpot} />
          <ellipse cx={200} cy={318} rx={26} ry={10} fill={JC.cowNose} />
          {/* head */}
          <g style={{ rotate: `${Math.sin(f / 14) * 3}deg`, transformOrigin: "320px 220px" }}>
            <path d="M 300 130 Q 290 104 304 96" stroke={JC.horn} strokeWidth={12} fill="none" strokeLinecap="round" />
            <path d="M 368 130 Q 380 104 368 96" stroke={JC.horn} strokeWidth={12} fill="none" strokeLinecap="round" />
            <ellipse cx={282} cy={150} rx={30} ry={14} fill={JC.cowSpot} style={{ rotate: "-20deg", transformOrigin: "282px 150px" }} />
            <ellipse cx={392} cy={150} rx={30} ry={14} fill={JC.cowSpot} style={{ rotate: "20deg", transformOrigin: "392px 150px" }} />
            <ellipse cx={336} cy={176} rx={62} ry={64} fill={JC.cow} />
            <ellipse cx={340} cy={222} rx={56} ry={36} fill={JC.cowNose} />
            <ellipse cx={322} cy={222} rx={7} ry={9} fill={C.ink} opacity={0.6} />
            <ellipse cx={358} cy={222} rx={7} ry={9} fill={C.ink} opacity={0.6} />
            {moo > 0.15 ? <ellipse cx={340} cy={246} rx={14} ry={4 + moo * 8} fill={C.ink} /> : null}
            <Eye cx={314} cy={160} r={12} kind={eyes} blink={blink} />
            <Eye cx={360} cy={160} r={12} kind={eyes} blink={blink} />
            <circle cx={300} cy={196} r={12} fill={C.pinkDark} opacity={0.3} />
            <circle cx={378} cy={196} r={12} fill={C.pinkDark} opacity={0.3} />
          </g>
          {/* bell */}
          <path d="M 300 246 Q 330 270 360 252" stroke={JC.hatBand} strokeWidth={8} fill="none" />
          <path d="M 318 262 Q 318 290 330 296 Q 342 290 342 262 Z" fill={JC.bell} style={{ rotate: `${Math.sin(f / 5) * 10}deg`, transformOrigin: "330px 262px" }} />
        </g>
      </svg>
    </div>
  );
};

/* ───────────────────────────── The badger ───────────────────────────── */

export const Badger: React.FC<Placed & { pose?: "stand" | "offer" | "wave"; mouthOpen?: number; eyes?: Eyes; seed?: number }> = (props) => {
  const frame = useCurrentFrame();
  const { pose = "stand", mouthOpen = 0, eyes = "open", seed = 0 } = props;
  const f = frame + seed * 7;
  const breathe = 1 + Math.sin(f / 16) * 0.02;
  const blink = eyes === "open" && (f + 51) % 104 < 4;
  let hand = { x: 262, y: 330 };
  if (pose === "offer") hand = { x: 306, y: 270 };
  if (pose === "wave") hand = { x: 300 + Math.sin(f / 4) * 14, y: 176 };
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <ellipse cx={180} cy={386} rx={34} ry={14} fill={JC.badgerDark} />
        <ellipse cx={250} cy={386} rx={34} ry={14} fill={JC.badgerDark} />
        {limb(180, 270, 160, 340, JC.badgerDark, 26)}
        <g style={{ scale: `1 ${breathe}`, transformOrigin: "212px 380px" }}>
          <ellipse cx={212} cy={302} rx={84} ry={82} fill={JC.badger} />
          <ellipse cx={228} cy={318} rx={46} ry={54} fill={JC.badgerFace} opacity={0.6} />
        </g>
        <g style={{ rotate: `${Math.sin(f / 18) * 3}deg`, transformOrigin: "226px 230px" }}>
          <circle cx={182} cy={118} r={20} fill={JC.badgerDark} />
          <circle cx={268} cy={114} r={20} fill={JC.badgerDark} />
          <ellipse cx={228} cy={172} rx={80} ry={70} fill={JC.badgerFace} />
          <path d="M 186 118 Q 206 150 220 206 L 208 210 Q 190 170 172 128 Z" fill={JC.badgerStripe} />
          <path d="M 270 116 Q 252 150 244 204 L 256 208 Q 266 168 284 126 Z" fill={JC.badgerStripe} />
          <ellipse cx={232} cy={214} rx={16} ry={12} fill={C.ink} />
          <Eye cx={190} cy={176} r={12} kind={eyes} blink={blink} />
          <Eye cx={272} cy={174} r={12} kind={eyes} blink={blink} />
          {mouthOpen > 0.15 ? <ellipse cx={232} cy={238} rx={12} ry={4 + mouthOpen * 9} fill={C.ink} /> : <path d="M 216 232 Q 232 246 248 232" stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />}
          {/* straw hat */}
          <ellipse cx={228} cy={112} rx={104} ry={20} fill={JC.hat} />
          <path d="M 170 112 Q 170 54 228 52 Q 286 54 286 112 Z" fill={JC.hat} />
          <rect x={172} y={92} width={112} height={16} rx={6} fill={JC.hatBand} />
        </g>
        {limb(250, 270, hand.x, hand.y, JC.badger, 28)}
        <circle cx={hand.x} cy={hand.y} r={16} fill={JC.badgerDark} />
        {pose === "offer" ? (
          <g style={{ translate: `${hand.x + 6}px ${hand.y - 22}px` }}>
            {[-16, 0, 16, -8, 8].map((dx, i) => (
              <ellipse key={i} cx={dx} cy={i < 3 ? 0 : -12} rx={8} ry={10} fill={JC.bean} stroke={JC.stalkDark} strokeWidth={2} />
            ))}
          </g>
        ) : null}
      </svg>
    </div>
  );
};

/** The badger's little seed cart (a prop, positioned with place()). */
export const SeedCart: React.FC<Placed> = (props) => {
  const frame = useCurrentFrame();
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <rect x={40} y={100} width={14} height={180} rx={6} fill={C.trunkDark} />
        <rect x={346} y={100} width={14} height={180} rx={6} fill={C.trunkDark} />
        <path d="M 20 120 Q 200 40 380 120 Z" fill={JC.apron} />
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M ${20 + i * 72} 120 q 36 28 72 0`} fill={i % 2 ? C.cream : JC.apron} />
        ))}
        <rect x={30} y={230} width={340} height={100} rx={18} fill={C.trunk} />
        {[70, 150, 230, 310].map((x, i) => (
          <g key={x}>
            <rect x={x - 30} y={196} width={60} height={44} rx={10} fill={[C.butter, C.mint, C.lavender, C.peach][i]} />
            <circle cx={x} cy={196} r={14} fill={[C.butterDark, C.leafDark, C.lavenderDark, C.pinkDark][i]} />
          </g>
        ))}
        <g style={{ translate: "90px 340px", rotate: `${frame * 2}deg` }}>
          <circle r={44} fill={C.trunkDark} />
          <circle r={14} fill={C.butter} />
        </g>
        <g style={{ translate: "310px 340px", rotate: `${frame * 2}deg` }}>
          <circle r={44} fill={C.trunkDark} />
          <circle r={14} fill={C.butter} />
        </g>
      </svg>
    </div>
  );
};

/* ───────────────────────────── The giant (an elephant) ───────────────────────────── */

export type GiantProps = Placed & {
  pose?: "stand" | "eat" | "reach" | "climb" | "sorry" | "wave" | "cheer";
  eyes?: Eyes;
  mouthOpen?: number;
  /** Trunk angle in degrees (negative curls it up). */
  trunk?: number;
  headTilt?: number;
  walk?: number;
  seed?: number;
};

export const Giant: React.FC<GiantProps> = (props) => {
  const frame = useCurrentFrame();
  const { pose = "stand", eyes = "open", mouthOpen = 0, trunk = 0, headTilt = 0, walk = 0, seed = 0 } = props;
  const f = frame + seed * 5;
  const breathe = 1 + Math.sin(f / 20) * 0.02;
  const blink = (eyes === "open" || eyes === "wide") && (f + 61) % 120 < 4;
  const step = Math.sin(f / 5);
  const bob = walk ? -Math.abs(step) * 10 * walk : 0;
  const trunkSway = Math.sin(f / 13) * 5;
  let backHand = { x: 120, y: 320 };
  let frontHand = { x: 268, y: 320 };
  if (pose === "eat") frontHand = { x: 300, y: 236 + Math.sin(f / 4) * 10 };
  if (pose === "reach") frontHand = { x: 350, y: 220 };
  if (pose === "climb") {
    const c = Math.sin(f / 5);
    backHand = { x: 210, y: 110 + c * 20 };
    frontHand = { x: 290, y: 110 - c * 20 };
  }
  if (pose === "sorry") {
    backHand = { x: 230, y: 290 };
    frontHand = { x: 262, y: 286 };
  }
  if (pose === "wave") frontHand = { x: 330 + Math.sin(f / 5) * 14, y: 150 };
  if (pose === "cheer") {
    backHand = { x: 90, y: 140 + Math.sin(f / 5) * 10 };
    frontHand = { x: 320, y: 140 - Math.sin(f / 5) * 10 };
  }
  const legA = walk ? step * 12 * walk : 0;
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g style={{ translate: `0px ${bob}px` }}>
          <rect x={110 - legA} y={300} width={64} height={96} rx={24} fill={JC.giantDark} />
          <rect x={220 + legA} y={300} width={64} height={96} rx={24} fill={JC.giantDark} />
          {limb(130, 230, backHand.x, backHand.y, JC.giantDark, 40)}
          <circle cx={backHand.x} cy={backHand.y} r={22} fill={JC.giantDark} />
          <g style={{ scale: `1 ${breathe}`, transformOrigin: "196px 380px" }}>
            <ellipse cx={196} cy={268} rx={124} ry={104} fill={JC.jumper} />
            {[220, 260, 300].map((y) => (
              <path key={y} d={`M ${80 + (y - 220) * 0.1} ${y} Q 196 ${y + 18} ${312 - (y - 220) * 0.1} ${y}`} stroke={JC.jumperStripe} strokeWidth={14} fill="none" strokeLinecap="round" />
            ))}
          </g>
          <g style={{ rotate: `${headTilt}deg`, transformOrigin: "246px 200px" }}>
            {/* ear */}
            <ellipse cx={190} cy={146} rx={76} ry={92} fill={JC.giantDark} style={{ rotate: `${Math.sin(f / 16) * 4}deg`, transformOrigin: "230px 146px" }} />
            <ellipse cx={192} cy={150} rx={50} ry={66} fill={JC.giantEarIn} />
            <circle cx={260} cy={140} r={92} fill={JC.giant} />
            {/* trunk */}
            <g style={{ rotate: `${trunk + trunkSway}deg`, transformOrigin: "318px 176px" }}>
              <path d="M 296 160 Q 346 170 352 230 Q 356 280 380 292 Q 396 296 394 280 Q 376 270 378 230 Q 376 168 330 150 Z" fill={JC.giant} />
              <path d="M 352 220 q 12 4 24 0 M 356 246 q 12 4 22 0" stroke={JC.giantDark} strokeWidth={4} fill="none" strokeLinecap="round" />
            </g>
            <Eye cx={262} cy={118} r={14} kind={eyes} blink={blink} />
            <Eye cx={312} cy={112} r={14} kind={eyes} blink={blink} />
            <circle cx={236} cy={172} r={18} fill={C.pinkDark} opacity={0.3} />
            {mouthOpen > 0.15 ? (
              <ellipse cx={290} cy={206} rx={16} ry={5 + mouthOpen * 12} fill={C.ink} />
            ) : (
              <path d={eyes === "grumpy" || eyes === "sad" || eyes === "worried" ? "M 272 212 Q 290 200 306 212" : "M 272 202 Q 290 218 306 202"} stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />
            )}
            {/* tuft of hair */}
            <path d="M 240 52 q 10 -26 20 -4 q 10 -24 20 -2" stroke={JC.giantDark} strokeWidth={8} fill="none" strokeLinecap="round" />
          </g>
          {limb(262, 230, frontHand.x, frontHand.y, JC.giant, 42)}
          <circle cx={frontHand.x} cy={frontHand.y} r={24} fill={JC.giantDark} />
        </g>
      </svg>
    </div>
  );
};

/* ───────────────────────────── The golden hen ───────────────────────────── */

export const Hen: React.FC<Placed & { cluck?: number; flap?: number; eyes?: Eyes; seed?: number }> = (props) => {
  const frame = useCurrentFrame();
  const { cluck = 0, flap = 0, eyes = "open", seed = 0 } = props;
  const f = frame + seed * 9;
  const peck = Math.sin(f / 10) * 4;
  const blink = eyes === "open" && (f + 17) % 90 < 4;
  const wing = -flap * (20 + Math.sin(f / 2) * 18);
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <path d="M 170 340 L 166 388 M 230 340 L 234 388" stroke={JC.beak} strokeWidth={10} strokeLinecap="round" />
        <path d="M 86 230 Q 60 170 100 150 Q 110 200 130 220 Z" fill={JC.henDark} />
        <ellipse cx={196} cy={270} rx={110} ry={90} fill={JC.hen} />
        <g style={{ rotate: `${wing}deg`, transformOrigin: "170px 250px" }}>
          <path d="M 120 250 Q 170 210 230 260 Q 180 320 120 250 Z" fill={JC.henDark} />
        </g>
        <g style={{ rotate: `${peck}deg`, transformOrigin: "260px 230px" }}>
          <circle cx={270} cy={170} r={62} fill={JC.hen} />
          <path d="M 236 116 q 10 -34 26 -8 q 10 -30 24 -2 q 14 -24 22 10" fill={JC.comb} />
          <path d="M 324 166 L 360 180 L 324 192 Z" fill={JC.beak} />
          {cluck > 0.15 ? <path d="M 324 184 L 352 198 L 324 200 Z" fill={JC.beak} style={{ rotate: `${cluck * 12}deg`, transformOrigin: "324px 186px" }} /> : null}
          <ellipse cx={322} cy={208} rx={10} ry={16} fill={JC.comb} />
          <Eye cx={290} cy={158} r={12} kind={eyes} blink={blink} />
          <circle cx={270} cy={190} r={12} fill={C.pinkDark} opacity={0.35} />
        </g>
      </svg>
    </div>
  );
};

export const GoldenEgg: React.FC<Placed & { wobble?: number }> = (props) => {
  const frame = useCurrentFrame();
  const w = props.wobble ?? 0;
  return (
    <div style={place({ ...props, rotate: Math.sin(frame / 3) * 8 * w })}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <ellipse cx={200} cy={240} rx={120} ry={150} fill={JC.gold} />
        <ellipse cx={160} cy={180} rx={30} ry={50} fill="#fff" opacity={0.5} />
        <ellipse cx={240} cy={320} rx={60} ry={30} fill={JC.goldDark} opacity={0.4} />
      </svg>
    </div>
  );
};

/* ───────────────────────────── The singing harp ───────────────────────────── */

export const Harp: React.FC<Placed & { playing?: boolean; sing?: number; eyes?: Eyes }> = (props) => {
  const frame = useCurrentFrame();
  const { playing = true, sing = 0, eyes = "happy" } = props;
  const sway = playing ? Math.sin(frame / 8) * 4 : 0;
  const blink = eyes === "open" && (frame + 29) % 96 < 4;
  return (
    <div style={place({ ...props, rotate: (props.rotate ?? 0) + sway })}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        {/* strings, from the neck down to the slanted sound box */}
        {Array.from({ length: 6 }).map((_, i) => {
          const x = 136 + i * 28;
          const top = 104 - Math.sin((i / 5) * Math.PI) * 14;
          const bottom = 110 + (300 - x) * 1.42 - 6;
          const wob = playing ? Math.sin(frame / 1.6 + i) * 3 : 0;
          return <path key={i} d={`M ${x} ${top} Q ${x + wob} ${(top + bottom) / 2} ${x} ${bottom}`} stroke={JC.harpString} strokeWidth={5} fill="none" />;
        })}
        {/* front pillar */}
        <rect x={88} y={60} width={34} height={318} rx={16} fill={JC.goldDark} />
        <circle cx={105} cy={58} r={20} fill={JC.gold} />
        {/* curly neck across the top */}
        <path d="M 100 76 Q 168 20 230 72 Q 276 108 322 84 L 336 116 Q 278 152 224 106 Q 168 62 114 106 Z" fill={JC.gold} />
        {/* slanted sound box with a face */}
        <path d="M 296 92 L 350 116 L 176 384 L 118 384 Z" fill={JC.gold} />
        <g style={{ translate: "246px 250px", rotate: "-57deg" }}>
          <Eye cx={-22} cy={0} r={9} kind={eyes} blink={blink} />
          <Eye cx={18} cy={0} r={9} kind={eyes} blink={blink} />
          {sing > 0.15 ? <ellipse cx={-2} cy={22} rx={10} ry={4 + sing * 9} fill={C.ink} /> : <path d="M -14 18 Q -2 28 10 18" stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />}
        </g>
        <rect x={84} y={360} width={110} height={24} rx={10} fill={JC.goldDark} />
      </svg>
    </div>
  );
};

/** Little music notes floating up from (x, y). */
export const Notes: React.FC<{ x: number; y: number; on: number; color?: string; big?: boolean }> = ({ x, y, on, color = C.pinkDark, big }) => {
  const frame = useCurrentFrame();
  if (on <= 0) return null;
  const s = big ? 1.6 : 1;
  return (
    <svg viewBox="-150 -300 300 320" width={300 * s} height={320 * s} style={{ position: "absolute", left: x - 150 * s, top: y - 300 * s, opacity: on, overflow: "visible" }}>
      {[0, 1, 2].map((i) => {
        const t = ((frame + i * 26) % 78) / 78;
        const nx = Math.sin(t * 6 + i * 2) * 40 + (i - 1) * 50;
        const ny = -t * 260;
        return (
          <g key={i} style={{ translate: `${nx}px ${ny}px`, opacity: Math.sin(t * Math.PI) }}>
            <ellipse cx={0} cy={0} rx={14} ry={11} fill={i === 1 ? C.lavenderDark : color} style={{ rotate: "-20deg" }} />
            <rect x={11} y={-44} width={6} height={44} fill={i === 1 ? C.lavenderDark : color} />
            <path d="M 17 -44 q 18 6 16 24" stroke={i === 1 ? C.lavenderDark : color} strokeWidth={6} fill="none" />
          </g>
        );
      })}
    </svg>
  );
};

/* ───────────────────────────── Robot vacuum ───────────────────────────── */

export const RobotVacuum: React.FC<Placed & { moving?: boolean }> = (props) => {
  const frame = useCurrentFrame();
  const moving = props.moving ?? true;
  const jiggle = moving ? Math.sin(frame / 1.5) * 2 : 0;
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        {moving
          ? [0, 1, 2].map((i) => (
              <path key={i} d={`M ${30 - i * 30} ${300 + i * 26} h -${80 + i * 20}`} stroke={C.lavenderDark} strokeWidth={12} strokeLinecap="round" opacity={0.6 - i * 0.15} />
            ))
          : null}
        <g style={{ translate: `0px ${jiggle}px` }}>
          <ellipse cx={200} cy={340} rx={190} ry={50} fill={JC.robotDark} />
          <path d="M 10 330 Q 10 230 200 220 Q 390 230 390 330 Z" fill={JC.robot} />
          <rect x={60} y={300} width={280} height={18} rx={9} fill={JC.robotDark} />
          {/* face */}
          <rect x={140} y={244} width={150} height={50} rx={22} fill={C.ink} opacity={0.85} />
          <ellipse cx={186} cy={268} rx={12} ry={(frame + 10) % 80 < 4 ? 2 : 12} fill={JC.led} />
          <ellipse cx={244} cy={268} rx={12} ry={(frame + 10) % 80 < 4 ? 2 : 12} fill={JC.led} />
          <circle cx={330} cy={256} r={8} fill={(Math.floor(frame / 8) % 2) ? C.pinkDark : JC.led} />
        </g>
      </svg>
    </div>
  );
};

/* ───────────────────────────── Teacup and pancakes ───────────────────────────── */

/** The teacup's back half (draw first) and front half (draw after whoever is inside). */
export const TeacupBack: React.FC<Placed> = (props) => (
  <div style={place(props)}>
    <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
      <ellipse cx={200} cy={150} rx={170} ry={40} fill={JC.cupDark} />
      <ellipse cx={200} cy={160} rx={150} ry={28} fill={JC.tea} />
    </svg>
  </div>
);

export const TeacupFront: React.FC<Placed> = (props) => (
  <div style={place(props)}>
    <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
      <path d="M 360 190 Q 430 190 420 250 Q 410 300 340 290" stroke={JC.cup} strokeWidth={26} fill="none" />
      <ellipse cx={200} cy={386} rx={200} ry={16} fill={JC.cupDark} />
      <path d="M 30 150 Q 200 196 370 150 Q 360 330 260 370 L 140 370 Q 40 330 30 150 Z" fill={JC.cup} />
      <path d="M 44 214 Q 200 254 356 214" stroke={JC.cupBand} strokeWidth={16} fill="none" />
      {[110, 200, 290].map((x) => (
        <circle key={x} cx={x} cy={290} r={14} fill={JC.cupBand} opacity={0.7} />
      ))}
    </svg>
  </div>
);

export const Pancakes: React.FC<Placed & { stack?: number }> = (props) => {
  const n = Math.max(0, Math.round(props.stack ?? 8));
  return (
    <div style={place(props)}>
      <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: "visible" }}>
        <ellipse cx={200} cy={386} rx={190} ry={16} fill={C.cream} />
        {Array.from({ length: n }).map((_, i) => (
          <g key={i}>
            <ellipse cx={200 + (i % 2 ? 6 : -6)} cy={366 - i * 34} rx={160} ry={24} fill={JC.pancakeDark} />
            <ellipse cx={200 + (i % 2 ? 6 : -6)} cy={358 - i * 34} rx={156} ry={20} fill={JC.pancake} />
          </g>
        ))}
        {n > 0 ? (
          <g style={{ translate: `0px ${-(n - 1) * 34}px` }}>
            <path d="M 70 350 Q 200 320 330 350 Q 320 380 300 372 Q 290 400 270 372 Q 200 384 150 372 Q 130 396 120 370 Q 80 376 70 350 Z" fill={JC.syrup} opacity={0.85} />
            <rect x={170} y={318} width={60} height={34} rx={8} fill={JC.butter} />
          </g>
        ) : null}
      </svg>
    </div>
  );
};
