/**
 * Jack and the Beanstalk — one component per story beat. Each runs inside its own
 * <Sequence>, so `useCurrentFrame()` is scene-local; beats are cued to narration phrases.
 */

import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Bubble, C, Camera, Heart, Sparkle, clamp, cueFrame, easeInOut, easeOut, popAt, useT, type Localized } from "../../kit";
import { Beanstalk, CloudTop, Farm, GROUND_Y, GiantHall, Lane, SkyClimb, Zzz, stalkPoint, stalkSway } from "./Backgrounds";
import { Badger, Cow, Giant, GoldenEgg, Harp, Hen, JC, Notes, Pancakes, RobotVacuum, SeedCart, Squirrel, TeacupBack, TeacupFront } from "./Characters";
import type { Scene } from "./story";

type SceneProps = { scene: Scene };

const useCue = (scene: Scene) => {
  const { fps } = useVideoConfig();
  return (p: string) => cueFrame(scene, p, fps);
};

const FEET = GROUND_Y;
const JACK = 260;
const MUM = 300;

/** Big wobbly sound word ("Vroom!", "Bump!"). */
const Shout: React.FC<{ x: number; y: number; text: Localized; pop: number; color?: string; size?: number }> = ({ x, y, text, pop, color = C.pinkDark, size = 96 }) => {
  const frame = useCurrentFrame();
  const t = useT();
  if (pop <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x - 450,
        top: y - 70,
        width: 900,
        textAlign: "center",
        fontSize: size,
        whiteSpace: "nowrap",
        fontWeight: 700,
        color,
        WebkitTextStroke: `12px ${C.cream}`,
        paintOrder: "stroke fill",
        scale: `${interpolate(pop, [0, 0.7, 1], [0, 1.2, 1])}`,
        rotate: `${Math.sin(frame / 2) * 2}deg`,
      }}
    >
      {t(text)}
    </div>
  );
};

/** Shakes its children for `len` frames from `at` (giant footsteps, bumps). */
const Shake: React.FC<{ at: number[]; len?: number; amp?: number; children: React.ReactNode }> = ({ at, len = 12, amp = 10, children }) => {
  const frame = useCurrentFrame();
  const k = at.reduce((m, a) => Math.max(m, frame >= a && frame < a + len ? 1 - (frame - a) / len : 0), 0);
  return <AbsoluteFill style={{ translate: `${Math.sin(frame * 2.3) * amp * k}px ${Math.cos(frame * 3.1) * amp * k}px` }}>{children}</AbsoluteFill>;
};

/** A thought cloud with an open, nearly empty fridge (one lonely carrot). */
const FridgeThought: React.FC<{ x: number; y: number; pop: number }> = ({ x, y, pop }) => {
  const frame = useCurrentFrame();
  if (pop <= 0) return null;
  const s = interpolate(pop, [0, 0.7, 1], [0, 1.1, 1]);
  return (
    <svg viewBox="-220 -220 440 480" width={440} height={480} style={{ position: "absolute", left: x - 220, top: y - 220, scale: `${s}`, transformOrigin: "50% 100%", overflow: "visible" }}>
      <circle cx={-40} cy={236} r={14} fill={C.cream} />
      <circle cx={-10} cy={204} r={22} fill={C.cream} />
      <rect x={-200} y={-200} width={400} height={380} rx={110} fill={C.cream} />
      {/* fridge */}
      <rect x={-90} y={-160} width={150} height={300} rx={20} fill="#FFFFFF" stroke={C.lavenderDark} strokeWidth={6} />
      <rect x={-78} y={-148} width={126} height={276} rx={12} fill="#E4F4FB" />
      {[-80, 0, 70].map((sy) => (
        <rect key={sy} x={-78} y={sy} width={126} height={8} rx={4} fill={C.lavender} />
      ))}
      {/* the door swung open */}
      <path d="M 60 -160 L 120 -136 L 120 116 L 60 140 Z" fill="#FFFFFF" stroke={C.lavenderDark} strokeWidth={6} />
      <rect x={98} y={-40} width={10} height={60} rx={5} fill={C.lavenderDark} />
      {/* one lonely carrot */}
      <g style={{ translate: "-20px 56px", rotate: `${Math.sin(frame / 8) * 4}deg` }}>
        <path d="M -30 0 L 30 -8 L 30 8 Z" fill="#F7A25C" />
        <path d="M 30 -2 q 14 -14 22 -6 M 30 2 q 16 4 20 14" stroke={C.leafDark} strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
};

/** The step-counter watch, big, showing 10,000 steps. */
const WatchCard: React.FC<{ x: number; y: number; pop: number }> = ({ x, y, pop }) => {
  const frame = useCurrentFrame();
  const t = useT();
  if (pop <= 0) return null;
  const s = interpolate(pop, [0, 0.7, 1], [0, 1.15, 1]);
  const glow = 0.5 + Math.sin(frame / 3) * 0.3;
  return (
    <div style={{ position: "absolute", left: x - 190, top: y - 230, width: 380, height: 460, scale: `${s}` }}>
      <svg viewBox="0 0 380 460" width={380} height={460} style={{ position: "absolute", overflow: "visible" }}>
        <circle cx={190} cy={230} r={200} fill={JC.watchScreen} opacity={0.35 * glow} />
        <rect x={130} y={0} width={120} height={460} rx={40} fill={JC.watch} opacity={0.8} />
        <rect x={40} y={90} width={300} height={280} rx={70} fill={JC.watch} />
        <rect x={64} y={114} width={252} height={232} rx={54} fill={JC.watchScreen} />
        {/* little footprints */}
        <ellipse cx={150} cy={160} rx={14} ry={20} fill={JC.watch} opacity={0.6} />
        <ellipse cx={186} cy={150} rx={14} ry={20} fill={JC.watch} opacity={0.6} />
        <ellipse cx={222} cy={160} rx={14} ry={20} fill={JC.watch} opacity={0.6} />
      </svg>
      <div style={{ position: "absolute", left: 64, top: 196, width: 252, textAlign: "center", fontSize: 72, fontWeight: 700, color: C.ink, lineHeight: 1 }}>10,000</div>
      <div style={{ position: "absolute", left: 64, top: 272, width: 252, textAlign: "center", fontSize: 40, fontWeight: 600, color: C.ink }}>{t({ en: "steps!", es: "¡pasos!" })}</div>
    </div>
  );
};

/** Glowing beans tucked in the soil (night). */
const GlowBeans: React.FC<{ x: number; y: number; glow: number }> = ({ x, y, glow }) => {
  const frame = useCurrentFrame();
  return (
    <svg viewBox="-200 -120 400 200" width={400} height={200} style={{ position: "absolute", left: x - 200, top: y - 120, overflow: "visible" }}>
      <ellipse cx={0} cy={40} rx={180} ry={40} fill="#8C6E5A" />
      <circle cx={0} cy={10} r={150} fill={JC.bean} opacity={glow * (0.25 + Math.sin(frame / 5) * 0.1)} />
      {[-80, -40, 0, 40, 80].map((bx, i) => (
        <ellipse key={i} cx={bx} cy={30 + (i % 2) * 8} rx={14} ry={18} fill={JC.bean} opacity={0.5 + glow * 0.5} stroke={JC.stalkDark} strokeWidth={3} />
      ))}
    </svg>
  );
};

/** A simple full-frame SVG layer for scenery drawn on top of a background (e.g. a beanstalk). */
const Layer: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    {children}
  </svg>
);

/* ───────────────────────────── 1 · Title ───────────────────────────── */

export const TitleScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const t = useT();
  const word = (i: number) => interpolate(frame, [8 + i * 8, 26 + i * 8], [0, 1], { ...clamp, easing: easeOut });
  const lines = [t({ en: "Jack", es: "Juan" }), t({ en: "and the Beanstalk", es: "y los Frijoles Mágicos" })];
  const grow = interpolate(frame, [0, 70], [0.3, 1], { ...clamp, easing: easeOut });
  return (
    <Farm cottageX={1500} stalk={{ x: 960, grow }}>
      <Squirrel x={330} y={FEET} size={JACK + 20} pose="wave" eyes="happy" helmet />
      <Cow x={1660} y={FEET} size={380} flip eyes="happy" />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 300 }}>
        <div
          style={{
            background: C.cream,
            borderRadius: 64,
            padding: "50px 110px 60px",
            boxShadow: "0 16px 0 rgba(94,75,110,0.12)",
            textAlign: "center",
            scale: `${interpolate(frame, [0, 16], [0.6, 1], { ...clamp, easing: easeOut })}`,
            opacity: interpolate(frame, [0, 8], [0, 1], clamp),
          }}
        >
          {lines.map((l, i) => (
            <div
              key={i}
              style={{
                fontSize: 124,
                fontWeight: 700,
                color: i === 0 ? JC.jackDark : JC.stalkDark,
                lineHeight: 1.1,
                opacity: word(i),
                translate: `0px ${interpolate(word(i), [0, 1], [40, 0])}px`,
                rotate: `${Math.sin((frame + i * 20) / 18) * 1.5}deg`,
              }}
            >
              {l}
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </Farm>
  );
};

/* ───────────────────────────── 2 · The tiny farm ───────────────────────────── */

export const FarmScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const fridge = cue("But the fridge");
  const said = cue("“Jack,” said Mum");
  const market = cue("please take Daisy");
  const thought = popAt(frame, fridge, 14) * (frame < said ? 1 : 0);
  const walk = interpolate(frame, [0, 50], [0, 1], { ...clamp, easing: easeInOut });
  return (
    <Camera from={1} to={1.05}>
      <Farm cottageX={1400}>
        <Cow x={interpolate(walk, [0, 1], [-260, 760])} y={FEET} size={380} walk={walk < 1 ? 1 : 0} eyes={frame > fridge ? "worried" : "happy"} moo={frame > 70 && frame < 90 ? 0.6 : 0} />
        <Squirrel
          x={interpolate(walk, [0, 1], [-100, 380])}
          y={FEET}
          size={JACK}
          walk={walk < 1 ? 1 : 0}
          pose={frame > market ? "stand" : walk >= 1 && frame < fridge ? "wave" : "stand"}
          eyes={frame > fridge && frame < market ? "worried" : "happy"}
          headTilt={frame > market ? -6 : 0}
        />
        <Squirrel
          who="mum"
          x={1240}
          y={FEET}
          size={MUM}
          flip
          pose={frame > said ? "point" : frame > fridge ? "cheeks" : "stand"}
          eyes={frame > fridge && frame < said ? "worried" : "open"}
          mouthOpen={frame > said && frame < said + 90 ? 0.4 + Math.sin(frame / 2.5) * 0.3 : 0}
          seed={2}
        />
        <FridgeThought x={1300} y={420} pop={thought} />
        <Bubble x={1160} y={560} text={{ en: "To the market, please!", es: "¡Al mercado, por favor!" }} pop={popAt(frame, market, 12)} width={520} tail="right" />
      </Farm>
    </Camera>
  );
};

/* ───────────────────────────── 3 · Five magic beans ───────────────────────────── */

export const BeansScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const swap = cue("“I’ll swap you");
  const deal = cue("“Deal!”");
  const trot = cue("Daisy trotted off");
  const sighed = cue("But Mum just sighed");
  const oh = cue("“Beans? Oh, Jack!”");
  const toss = cue("And she tossed");
  const walk = interpolate(frame, [0, 60], [0, 1], { ...clamp, easing: easeInOut });
  if (frame < sighed) {
    const leave = interpolate(frame, [trot, trot + 110], [0, 1], { ...clamp, easing: easeInOut });
    return (
      <Camera from={1} to={1.04}>
        <Lane>
          <SeedCart x={1560} y={FEET + 20} size={440} />
          <Badger x={1250} y={FEET} size={330} flip pose={frame > swap && frame < trot ? "offer" : frame > trot ? "wave" : "stand"} mouthOpen={frame > swap && frame < deal - 4 ? 0.4 + Math.sin(frame / 2.5) * 0.3 : 0} eyes="happy" seed={1} />
          <Cow
            x={interpolate(leave, [0, 1], [interpolate(walk, [0, 1], [-300, 520]), 2300])}
            y={FEET}
            size={360}
            walk={(walk > 0 && walk < 1) || (leave > 0 && leave < 1) ? 1 : 0}
            eyes="happy"
          />
          <Squirrel
            x={interpolate(walk, [0, 1], [-140, 820])}
            y={FEET}
            size={JACK}
            walk={walk < 1 ? 1 : 0}
            pose={frame > deal && frame < trot ? "cheer" : frame >= trot ? "hold" : "stand"}
            beans={frame >= trot}
            eyes={frame > swap ? "wide" : "open"}
            mouthOpen={frame > deal && frame < deal + 20 ? 0.6 : 0}
          />
          {leave > 0 && leave < 1 ? <Heart x={interpolate(leave, [0, 1], [700, 2200])} y={620} size={70} beat={Math.max(0, Math.sin(frame / 5))} /> : null}
          <Bubble x={1150} y={540} text={{ en: "Five magic beans!", es: "¡Cinco frijoles mágicos!" }} pop={popAt(frame, swap, 12) * (frame < deal ? 1 : 0)} width={500} tail="right" />
          <Bubble x={860} y={560} text={{ en: "Deal!", es: "¡Trato hecho!" }} pop={popAt(frame, deal, 12) * (frame < trot ? 1 : 0)} width={360} />
        </Lane>
      </Camera>
    );
  }
  const local = frame - sighed;
  const fly = interpolate(frame, [toss + 6, toss + 40], [0, 1], clamp);
  const bx = interpolate(fly, [0, 1], [1080, 560]);
  const by = interpolate(fly, [0, 0.5, 1], [660, 420, 880]);
  return (
    <Camera from={1.02} to={1.06}>
      <Farm cottageX={1400}>
        <Squirrel x={760} y={FEET} size={JACK} pose={frame < toss ? "hold" : "stand"} beans={frame < toss} eyes={frame > oh ? "worried" : "happy"} headTilt={local < 20 ? 0 : -4} />
        <Squirrel
          who="mum"
          x={1120}
          y={FEET}
          size={MUM}
          flip
          pose={frame >= toss ? "toss" : "cheeks"}
          eyes={frame >= toss ? "closed" : "sad"}
          mouthOpen={frame > oh && frame < oh + 50 ? 0.4 + Math.sin(frame / 2.5) * 0.3 : 0}
          seed={2}
        />
        {fly > 0 && fly < 1 ? (
          <svg viewBox="-40 -40 80 80" width={130} height={130} style={{ position: "absolute", left: bx - 65, top: by - 65, rotate: `${frame * 12}deg` }}>
            {[-14, 0, 14].map((dx) => (
              <ellipse key={dx} cx={dx} cy={0} rx={8} ry={10} fill={JC.bean} stroke={JC.stalkDark} strokeWidth={2} />
            ))}
          </svg>
        ) : null}
        {fly >= 1 ? <Sparkle x={560} y={870} size={70} t={(frame - toss - 40) / 5} color={JC.bean} /> : null}
        <Bubble x={1100} y={560} text={{ en: "Beans? Oh, Jack!", es: "¿Frijoles? ¡Ay, Juan!" }} pop={popAt(frame, oh, 12)} width={480} tail="right" />
      </Farm>
    </Camera>
  );
};

/* ───────────────────────────── 4 · Up, up, up! ───────────────────────────── */

export const GrowScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const cue = useCue(scene);
  const morning = cue("By morning");
  const up = cue("up, up, up");
  const helmet = cue("Jack put on his helmet");
  const beep = cue("until his step-counter");
  if (frame < morning) {
    const glow = interpolate(frame, [cue("began to glow") - 10, cue("began to glow") + 30], [0, 1], clamp);
    return (
      <Camera from={1} to={1.06}>
        <Farm night={1} cottageX={1400}>
          <GlowBeans x={600} y={FEET - 40} glow={glow} />
          {glow > 0.5 ? <Sparkle x={540} y={720} size={60} t={frame / 5} color={JC.bean} /> : null}
          {glow > 0.5 ? <Sparkle x={680} y={690} size={50} t={frame / 6 + 1} color={C.butter} /> : null}
        </Farm>
      </Camera>
    );
  }
  if (frame < helmet) {
    const grow = interpolate(frame, [morning, helmet - 20], [0.05, 1], { ...clamp, easing: easeOut });
    return (
      <Shake at={[up, up + 12, up + 24]} amp={6}>
        <Farm cottageX={1400} stalk={{ x: 600, grow }}>
          <Squirrel x={1000} y={FEET} size={JACK} pose="cheer" eyes="wide" headTilt={-18} mouthOpen={0.5} />
          <Squirrel who="mum" x={1220} y={FEET} size={MUM} flip pose="cheeks" eyes="wide" headTilt={18} seed={2} />
          {[0, 1, 2].map((i) => (
            <Shout key={i} x={820 + i * 40} y={640 - i * 200} text={{ en: "Up!", es: "¡Sube!" }} pop={popAt(frame, up + i * 12, 10)} color={JC.stalkDark} size={88} />
          ))}
        </Farm>
      </Shake>
    );
  }
  const scroll = interpolate(frame, [helmet, durationInFrames], [0, 2600], clamp);
  const b = popAt(frame, beep + 10, 12);
  return (
    <SkyClimb scroll={scroll} stalkX={760}>
      <Squirrel x={790} y={760 + Math.sin(frame / 4) * 8} size={300} pose="climb" helmet watch pack="empty" beep={frame > beep ? 0.6 + Math.sin(frame / 3) * 0.4 : 0} eyes={frame > beep ? "happy" : "open"} />
      <WatchCard x={1340} y={440} pop={b} />
      {b > 0 ? <Shout x={1340} y={760} text={{ en: "Beep! Beep!", es: "¡Bip! ¡Bip!" }} pop={b} color={JC.watch} size={80} /> : null}
    </SkyClimb>
  );
};

/* ───────────────────────────── 5 · The cloud castle ───────────────────────────── */

const HALL_TABLE = 640;

export const CastleScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const vroom = cue("Vroom!");
  const table = cue("On the table");
  const harp = cue("and a little harp");
  if (frame < vroom) {
    const climbOut = interpolate(frame, [0, 40], [0, 1], { ...clamp, easing: easeOut });
    return (
      <Camera from={1} to={1.05}>
        <CloudTop castleScale={0.8}>
          <Layer>
            <Beanstalk x={260} baseY={1100} topY={620} wiggle={10} width={56} />
          </Layer>
          <Squirrel x={interpolate(climbOut, [0, 1], [300, 470])} y={interpolate(climbOut, [0, 1], [1000, FEET + 40])} size={200} pose={climbOut < 1 ? "climb" : "stand"} helmet watch pack="empty" eyes="wide" headTilt={-14} mouthOpen={frame > 30 && frame < 60 ? 0.6 : 0} />
        </CloudTop>
      </Camera>
    );
  }
  const zoom = interpolate(frame, [vroom - 4, vroom + 50], [0, 1], { ...clamp, easing: easeInOut });
  return (
    <Camera from={1} to={1.04}>
      <GiantHall tableTop={HALL_TABLE} tableX={900}>
        <RobotVacuum x={interpolate(zoom, [0, 1], [-500, 2500])} y={FEET + 20} size={520} moving={zoom > 0 && zoom < 1} />
        <Squirrel x={380} y={FEET - Math.max(0, Math.sin(interpolate(frame, [vroom + 8, vroom + 26], [0, Math.PI], clamp))) * 90} size={170} pose={frame > table ? "point" : "stand"} helmet pack="empty" eyes={frame < table ? "wide" : "happy"} headTilt={frame > table ? -18 : 0} />
        <Shout x={960} y={300} text={{ en: "Vroom!", es: "¡Brrrum!" }} pop={popAt(frame, vroom, 8) * (frame < table ? 1 : 0)} color={JC.robotDark} size={120} />
        <Hen x={1180} y={HALL_TABLE + 6} size={230} cluck={frame > table + 20 && frame < table + 40 ? 0.7 : 0} flap={0} />
        <Harp x={1560} y={HALL_TABLE + 6} size={300} sing={0} playing />
        <Notes x={1600} y={420} on={interpolate(frame, [harp, harp + 15], [0, 1], clamp)} />
        {frame > table ? <Sparkle x={1120} y={420} size={60} t={(frame - table) / 6} /> : null}
      </GiantHall>
    </Camera>
  );
};

/* ───────────────────────────── 6 · Fee-fi-fo-fum! ───────────────────────────── */

const TABLE = 740;
const CUP_X = 640;

/** The giant, seated behind the table, facing Jack (left). */
const SeatedGiant: React.FC<{ x: number; eyes?: "open" | "grumpy" | "closed" | "wide" | "happy"; eat?: boolean; mouth?: number; tilt?: number; walk?: number }> = ({ x, eyes = "open", eat, mouth = 0, tilt = 0, walk = 0 }) => (
  <Giant x={x} y={TABLE + 420} size={1000} flip pose={eat ? "eat" : "stand"} eyes={eyes} mouthOpen={mouth} headTilt={tilt} walk={walk} trunk={eat ? -30 : 0} />
);

export const GiantScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const thump = cue("Thump! Thump!");
  const hid = cue("Jack hid inside");
  const fee = cue("“Fee-fi-fo-fum!");
  const ate = cue("The giant ate");
  const song = cue("asked the harp");
  const snore = cue("he was snoring");
  const enter = interpolate(frame, [thump, hid + 10], [0, 1], { ...clamp, easing: easeInOut });
  const hide = interpolate(frame, [hid, hid + 16], [0, 1], { ...clamp, easing: easeInOut });
  const stack = interpolate(frame, [ate, song - 6], [8, 1], clamp);
  const sleeping = frame >= snore;
  const jackX = interpolate(hide, [0, 1], [430, CUP_X]);
  const jackY = interpolate(hide, [0, 0.5, 1], [TABLE, TABLE - 120, TABLE - 96]);
  return (
    <Shake at={[thump, thump + 14]} amp={9}>
      <Camera from={1} to={1.05}>
        <GiantHall
          tableTop={TABLE}
          tableX={300}
          tableW={2200}
          behind={
            <SeatedGiant
              x={interpolate(enter, [0, 1], [2500, 1380])}
              walk={enter > 0 && enter < 1 ? 1 : 0}
              eyes={sleeping ? "closed" : frame > fee && frame < ate ? "grumpy" : frame >= ate && frame < song ? "happy" : "open"}
              eat={frame >= ate && frame < song}
              mouth={frame > fee && frame < ate - 10 ? 0.4 + Math.sin(frame / 2.5) * 0.4 : frame >= ate && frame < song ? 0.3 + Math.sin(frame / 2) * 0.3 : 0}
              tilt={sleeping ? 12 + Math.sin(frame / 20) * 3 : 0}
            />
          }
        >
          <TeacupBack x={CUP_X} y={TABLE} size={300} />
          <Squirrel x={jackX} y={jackY} size={170} pose="stand" helmet pack="empty" eyes={frame > thump ? "wide" : "open"} flip={hide >= 1} />
          <TeacupFront x={CUP_X} y={TABLE} size={300} />
          <Pancakes x={1000} y={TABLE + 4} size={260} stack={stack} />
          <Harp x={1700} y={TABLE + 4} size={260} playing={frame >= song} sing={0} eyes={sleeping ? "happy" : "open"} />
          <Notes x={1720} y={520} on={interpolate(frame, [song, song + 15], [0, 1], clamp)} color={C.lavenderDark} />
          <Shout x={1500} y={200} text={{ en: "Thump! Thump!", es: "¡Pum! ¡Pum!" }} pop={popAt(frame, thump, 8) * (frame < hid ? 1 : 0)} color={JC.giantDark} size={110} />
          <Bubble x={1120} y={370} text={{ en: "Fee-fi-fo-fum!", es: "¡Fi, fai, fo, fum!" }} pop={popAt(frame, fee, 12) * (frame < ate ? 1 : 0)} width={520} tail="right" />
          <Zzz x={1240} y={60} on={sleeping} />
        </GiantHall>
      </Camera>
    </Shake>
  );
};

/* ───────────────────────────── 7 · Whoosh! ───────────────────────────── */

export const EscapeScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const cue = useCue(scene);
  const take = cue("“Take us with you!");
  const tucked = cue("So Jack tucked");
  const ran = cue("and ran.");
  const sang = cue("But the harp sang out");
  const woke = cue("The giant woke up!");
  const hey = cue("“Hey! Come back!”");
  const slid = cue("Jack slid down");
  if (frame < slid) {
    const run = interpolate(frame, [ran, slid], [0, 1], { ...clamp, easing: easeInOut });
    const awake = frame >= woke;
    return (
      <Shake at={[woke]} amp={8}>
        <Camera from={1} to={1.04}>
          <GiantHall
            tableTop={TABLE}
            tableX={300}
          tableW={2200}
            behind={
              <SeatedGiant x={1380} eyes={awake ? "wide" : "closed"} mouth={frame > hey && frame < hey + 40 ? 0.7 : 0} tilt={awake ? 0 : 12 + Math.sin(frame / 20) * 3} />
            }
          >
            <TeacupBack x={CUP_X} y={TABLE} size={300} />
            <TeacupFront x={CUP_X} y={TABLE} size={300} />
            {frame < tucked ? (
              <>
                <Hen x={920} y={TABLE + 6} size={190} flip cluck={frame > take && frame < tucked ? 0.4 + Math.sin(frame / 2.5) * 0.3 : 0} seed={1} />
                <Harp x={1080} y={TABLE + 4} size={200} playing={false} eyes="open" />
              </>
            ) : null}
            <Squirrel
              x={interpolate(run, [0, 1], [760, 300])}
              y={TABLE}
              size={200}
              flip={frame >= ran}
              pose={frame >= ran ? "run" : frame >= tucked ? "hold" : "shush"}
              helmet
              pack={frame >= tucked ? "full" : "empty"}
              eyes={frame >= woke ? "wide" : "open"}
            />
            <Notes x={interpolate(run, [0, 1], [740, 280])} y={TABLE - 140} on={frame >= sang ? 1 : 0} big />
            <Bubble x={940} y={570} text={{ en: "Take us with you!", es: "¡Llévanos contigo!" }} pop={popAt(frame, take, 12) * (frame < tucked ? 1 : 0)} width={460} tail="right" />
            <Shout x={600} y={320} text={{ en: "La-la-la!", es: "¡La, la, la!" }} pop={popAt(frame, sang + 20, 10) * (frame < woke ? 1 : 0)} color={JC.goldDark} />
            <Bubble x={1150} y={360} text={{ en: "Hey! Come back!", es: "¡Oigan! ¡Vuelvan!" }} pop={popAt(frame, hey, 12)} width={460} tail="right" />
            <Zzz x={1240} y={60} on={!awake} />
          </GiantHall>
        </Camera>
      </Shake>
    );
  }
  const scroll = interpolate(frame, [slid, durationInFrames], [2600, 0], clamp);
  return (
    <SkyClimb scroll={scroll} stalkX={760}>
      <Squirrel x={790} y={640} size={300} pose="slide" helmet pack="full" eyes="happy" mouthOpen={0.5} />
      <Shout x={1120} y={250} text={{ en: "Whoosh!", es: "¡Fiuuu!" }} pop={popAt(frame, slid + 20, 10)} color={JC.packDark} size={130} />
    </SkyClimb>
  );
};

/* ───────────────────────────── 8 · A new neighbour ───────────────────────────── */

const STALK_X = 480;
const STALK_BASE = FEET + 20;
const STALK_H = STALK_BASE + 300;
const GIANT = 620;
/** Where the giant's hands are, relative to his feet (climb pose). */
const HANDS = { dx: (250 / 400 - 0.5) * GIANT, dy: -(1 - 110 / 400) * GIANT };
const GIANT_DOWN = { x: 720, y: FEET };

export const FriendsScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const wobble = cue("The beanstalk wobbled");
  const bent = cue("and bent down gently");
  const bump = cue("Bump!");
  const sorry = cue("“I’m sorry,”");
  const neighbour = cue("“Then come and be our neighbour!”");
  const eggs = cue("So the hen laid");
  const party = cue("the harp played");
  const pancakes = cue("and the giant came for pancakes");
  // climbing down, then holding on while the stalk curls over and sets him down
  const ride = interpolate(frame, [0, wobble], [720, 560], { ...clamp, easing: easeInOut });
  const bendT = interpolate(frame, [bent - 10, bump - 4], [0, 1], { ...clamp, easing: easeInOut });
  const back = interpolate(frame, [bump + 10, bump + 50], [0, 1], { ...clamp, easing: easeOut });
  const wob = frame >= wobble && frame < bent ? Math.sin(frame / 2) * 0.05 : 0;
  const bend = wob + bendT * (1 - back);
  const landed = frame >= bump - 4;
  const hand = stalkPoint(STALK_X, STALK_BASE, STALK_H, ride, wob + bendT, 50, 0, stalkSway(frame, 0));
  const settle = interpolate(frame, [bump - 4, bump + 6], [0, 1], { ...clamp, easing: easeOut });
  const gx = landed ? interpolate(settle, [0, 1], [hand.x - HANDS.dx, GIANT_DOWN.x]) : hand.x - HANDS.dx;
  const gy = landed ? interpolate(settle, [0, 1], [hand.y - HANDS.dy, GIANT_DOWN.y]) : hand.y - HANDS.dy;
  const eggPop = popAt(frame, eggs, 14);
  const pancakePop = popAt(frame, pancakes, 14);
  return (
    <Shake at={[bump]} amp={12}>
      <Camera from={1} to={1.04}>
        <Farm cottageX={1460}>
          <Layer>
            <Beanstalk x={STALK_X} baseY={FEET + 20} topY={-300} bend={bend} width={54} />
          </Layer>
          <Giant
            x={gx}
            y={gy}
            size={GIANT}
            pose={!landed ? "climb" : frame >= pancakes ? "cheer" : frame >= neighbour ? "wave" : "sorry"}
            eyes={!landed ? "worried" : frame >= neighbour ? "happy" : "sad"}
            rotate={landed ? 0 : bendT * 20}
            mouthOpen={frame > sorry && frame < neighbour - 10 ? 0.3 + Math.sin(frame / 2.5) * 0.3 : 0}
            trunk={frame >= pancakes ? -40 : 0}
          />
          <Pancakes x={1170} y={FEET + 10} size={160 * pancakePop} stack={6} />
          <Squirrel x={1340} y={FEET} size={JACK} flip pose={frame >= pancakes ? "cheer" : frame >= neighbour ? "wave" : "stand"} helmet eyes={!landed ? "wide" : "happy"} headTilt={!landed ? 14 : 0} />
          <Squirrel
            who="mum"
            x={1510}
            y={FEET}
            size={MUM}
            flip
            pose={frame >= neighbour && frame < eggs ? "wave" : frame >= pancakes ? "cheer" : !landed ? "cheeks" : "stand"}
            eyes={!landed ? "worried" : "happy"}
            mouthOpen={frame > neighbour && frame < neighbour + 40 ? 0.4 + Math.sin(frame / 2.5) * 0.3 : 0}
            seed={2}
          />
          <Hen x={1650} y={FEET} size={150} flip flap={frame >= eggs && frame < eggs + 30 ? 1 : 0} cluck={frame >= eggs && frame < eggs + 30 ? 0.6 : 0} seed={2} />
          {[0, 1, 2].map((i) => (
            <GoldenEgg key={i} x={1700 + i * 44} y={FEET + 4} size={64 * popAt(frame, eggs + 10 + i * 8, 12)} wobble={eggPop * (frame < party ? 1 : 0)} />
          ))}
          <Harp x={1815} y={FEET} size={190} flip playing={frame >= party} sing={frame >= party && frame < pancakes ? 0.5 + Math.sin(frame / 3) * 0.3 : 0} />
          <Notes x={1815} y={700} on={frame >= party ? 1 : 0} />
          <Shout x={1150} y={230} text={{ en: "Bump!", es: "¡Pum!" }} pop={popAt(frame, bump, 8) * (frame < sorry ? 1 : 0)} color={JC.giantDark} size={120} />
          <Bubble x={980} y={400} text={{ en: "I’m sorry.", es: "Perdón." }} pop={popAt(frame, sorry, 12) * (frame < neighbour ? 1 : 0)} width={360} />
          <Bubble x={1480} y={560} text={{ en: "Be our neighbour!", es: "¡Sé nuestro vecino!" }} pop={popAt(frame, neighbour, 12) * (frame < eggs ? 1 : 0)} width={460} tail="right" />
          {frame >= pancakes ? <Heart x={1080} y={360} size={80} beat={Math.max(0, Math.sin(frame / 5))} /> : null}
          {frame >= pancakes ? <Heart x={1420} y={520} size={60} beat={Math.max(0, Math.sin(frame / 5 + 1))} /> : null}
        </Farm>
      </Camera>
    </Shake>
  );
};

/* ───────────────────────────── 9 · The moral ───────────────────────────── */

export const MoralScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const t = useT();
  const card = interpolate(frame, [0, 18], [0, 1], { ...clamp, easing: easeOut });
  const body = interpolate(frame, [cue("being brave"), cue("being brave") + 16], [0, 1], clamp);
  const echo = interpolate(frame, [cue("And sometimes"), cue("And sometimes") + 16], [0, 1], clamp);
  const end = popAt(frame, cue("The end!"), 14);
  return (
    <Farm cottageX={null} stalk={{ x: 960, grow: 1 }}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 200 }}>
        <div
          style={{
            width: 1300,
            background: C.cream,
            borderRadius: 64,
            padding: "48px 90px",
            textAlign: "center",
            boxShadow: "0 16px 0 rgba(94,75,110,0.14)",
            scale: `${interpolate(card, [0, 1], [0.7, 1])}`,
            opacity: card,
          }}
        >
          <div style={{ fontSize: 58, fontWeight: 700, color: JC.stalkDark, marginBottom: 20 }}>{t({ en: "The Moral of the Story", es: "La moraleja del cuento" })}</div>
          <div style={{ fontSize: 66, fontWeight: 600, color: C.ink, lineHeight: 1.2, textWrap: "balance", opacity: body, translate: `0px ${(1 - body) * 20}px` }}>
            {t({ en: "Being brave is good, but being kind is even better.", es: "Ser valiente está muy bien, pero ser amable es todavía mejor." })}
          </div>
          <div style={{ marginTop: 22, fontSize: 44, fontWeight: 500, color: C.pinkDark, lineHeight: 1.25, textWrap: "balance", opacity: echo }}>
            {t({ en: "Sometimes a grumpy neighbour just needs a friend!", es: "¡A veces un vecino gruñón solo necesita un amigo!" })}
          </div>
        </div>
        <div
          style={{
            marginTop: 30,
            fontSize: 120,
            fontWeight: 700,
            color: C.pinkDark,
            scale: `${interpolate(end, [0, 0.7, 1], [0, 1.15, 1])}`,
            rotate: `${Math.sin(frame / 12) * 3}deg`,
            textShadow: `0 8px 0 ${C.cream}`,
          }}
        >
          {t({ en: "The End", es: "Fin" })}
        </div>
      </AbsoluteFill>
      <Squirrel x={170} y={1070} size={260} pose={end > 0 ? "cheer" : "stand"} eyes="happy" helmet />
      <Giant x={1760} y={1110} size={460} flip pose={end > 0 ? "cheer" : "wave"} eyes="happy" />
    </Farm>
  );
};
