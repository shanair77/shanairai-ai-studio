/**
 * Hansel and Gretel — one component per story beat. Each runs inside its own <Sequence>, so
 * `useCurrentFrame()` is scene-local; beats are cued to narration phrases (`cueFrame`).
 */

import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Bubble, C, Camera, Heart, Sparkle, clamp, cueFrame, easeInOut, easeOut, popAt, useT } from "../../kit";
import { Clearing, Forest, GROUND_Y, KITCHEN_DOOR_X, Kitchen, P, RockingChair, Stream, WATER_L, WATER_R } from "./Backgrounds";
import { Bird, Butterfly, ChoreList, Crumb, Drone, Duck, GingerHeart, Granny, HAND_R, Hog, Notes, Pebble, Speaker, WatchPopup, Zzz, toScene } from "./Characters";
import type { Scene } from "./story";

type SceneProps = { scene: Scene };

const useCue = (scene: Scene) => {
  const { fps } = useVideoConfig();
  return (p: string) => cueFrame(scene, p, fps);
};

/** 1 while frame is in [a, b), with 8-frame cross-fades at both edges (a ≤ 0 means "from the start"). */
const phase = (frame: number, a: number, b = 1e9) =>
  (a <= 0 ? 1 : interpolate(frame, [a - 4, a + 4], [0, 1], clamp)) * (b >= 1e9 ? 1 : interpolate(frame, [b - 4, b + 4], [1, 0], clamp));

const Phase: React.FC<{ o: number; children: React.ReactNode }> = ({ o, children }) =>
  o > 0 ? <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill> : null;

const FEET = GROUND_Y + 10;
const KID = 280;
const DAD = 380;

const talk = (frame: number, a: number, b: number) => (frame >= a && frame < b ? Math.abs(Math.sin(frame / 3)) : 0);

const walkX = (frame: number, a: number, b: number, from: number, to: number) => interpolate(frame, [a, b], [from, to], { ...clamp, easing: easeInOut });

/** A little note card that pops up (the gingerbread heart's message). */
const NoteCard: React.FC<{ x: number; y: number; pop: number; children: React.ReactNode }> = ({ x, y, pop, children }) =>
  pop <= 0 ? null : (
    <div
      style={{
        position: "absolute",
        left: x - 330,
        top: y,
        width: 660,
        padding: "28px 36px",
        background: C.cream,
        borderRadius: 40,
        boxShadow: "0 10px 0 rgba(94,75,110,0.14)",
        border: `6px dashed ${C.pinkDark}`,
        textAlign: "center",
        fontSize: 46,
        fontWeight: 600,
        color: C.ink,
        lineHeight: 1.2,
        scale: `${interpolate(pop, [0, 0.7, 1], [0, 1.1, 1])}`,
        rotate: "-2deg",
      }}
    >
      {children}
    </div>
  );

/* ───────────────────────────── 1 · Title ───────────────────────────── */

export const TitleScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = useT();
  const word = (i: number) => interpolate(frame, [8 + i * 8, 26 + i * 8], [0, 1], { ...clamp, easing: easeOut });
  const lines = [t({ en: "Hansel", es: "Hansel" }), t({ en: "and Gretel", es: "y Gretel" })];
  const x = interpolate(frame, [0, durationInFrames], [-200, 1500]);
  return (
    <Forest variant={0}>
      <Butterfly x={x + 520} y={700 + Math.sin(frame / 8) * 40} size={90} />
      <Hog who="hansel" x={x} y={FEET} size={260} pose="walk" eyes="happy" />
      <Hog who="gretel" x={x + 240} y={FEET} size={260} pose="walk" eyes="happy" seed={2} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 300 }}>
        <div
          style={{
            background: C.cream,
            borderRadius: 64,
            padding: "44px 100px 54px",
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
                fontSize: 120,
                fontWeight: 700,
                color: i === 0 ? "#73ACE0" : C.pinkDark,
                lineHeight: 1.12,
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
    </Forest>
  );
};

/* ───────────────────────────── 2 · A forest walk ───────────────────────────── */

export const WalkScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const dad = cue("with their dad");
  const morning = cue("One sunny morning");
  const pockets = cue("Gretel filled her pockets");
  const justIn = cue("“Just in case,”");
  const dx = walkX(frame, morning, morning + 90, 0, 240);
  const walking = frame >= morning && frame < morning + 90;
  const dadIn = interpolate(frame, [dad - 10, dad + 20], [0, 1], clamp);
  const hogPose = (stand: "stand" | "wave") => (walking ? "walk" : stand);
  return (
    <Camera from={1} to={1.05}>
      <Forest variant={1} home={300}>
        <Hog who="dad" x={560 + dx} y={FEET} size={DAD} pose={hogPose(frame < morning ? "wave" : "stand")} eyes="happy" opacity={dadIn} mouthOpen={talk(frame, dad, dad + 40) * 0.5} />
        <Hog who="hansel" x={820 + dx} y={FEET} size={KID} pose={hogPose(frame < dad ? "wave" : "stand")} eyes="happy" seed={1} />
        <Hog
          who="gretel"
          x={1060 + dx}
          y={FEET}
          size={KID}
          pose={walking ? "walk" : frame >= justIn ? "hold" : frame >= pockets ? "pocket" : "stand"}
          hold={frame >= justIn ? "pebble" : null}
          eyes={frame >= pockets ? "happy" : "open"}
          mouthOpen={talk(frame, justIn, justIn + 30) * 0.6}
          seed={2}
        />
        {frame >= pockets && frame < justIn
          ? [0, 1, 2].map((i) => <Sparkle key={i} x={1060 + dx + 30 + i * 50} y={FEET - 110 - i * 30} size={46} t={(frame - pockets - i * 6) / 6} color={P.moon} />)
          : null}
        <Bubble x={1060 + dx - 10} y={FEET - 300} tail="right" text={{ en: "Just in case!", es: "¡Por si acaso!" }} pop={popAt(frame, justIn + 2)} width={420} />
      </Forest>
    </Camera>
  );
};

/* ───────────────────────────── 3 · Glowing pebbles ───────────────────────────── */

const TRAIL: [number, number][] = [
  [160, 872], [330, 866], [500, 860], [670, 856], [840, 852], [1010, 848], [1180, 846], [1350, 844],
];

export const PebblesScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const suddenly = cue("and suddenly");
  const lost = cue("“We’re lost!”");
  const dropped = cue("But Gretel had dropped");
  const moon = cue("When the moon came up");
  const led = cue("and led them all the way home");
  const there = cue("“There you are!”");
  const a = phase(frame, 0, moon);
  const b = phase(frame, moon, there - 6);
  const c = phase(frame, there - 6);
  const chase = walkX(frame, 0, suddenly, 260, 980);
  const look = frame >= suddenly ? Math.sin((frame - suddenly) / 10) : 0;
  const night = interpolate(frame, [moon, moon + 40], [0, 1], clamp);
  const glow = (i: number) => interpolate(frame, [moon + 20 + i * 8, moon + 34 + i * 8], [0, 1], clamp);
  const homeWalk = walkX(frame, led - 10, there, 180, 1120);
  return (
    <Camera from={1} to={1.05}>
      <Phase o={a}>
        <Forest variant={0}>
          <Butterfly x={frame < suddenly ? chase + 340 : interpolate(frame, [suddenly, suddenly + 40], [chase + 340, 2100], clamp)} y={640 + Math.sin(frame / 7) * 50} size={100} />
          {frame >= dropped ? TRAIL.slice(0, 5).map(([x, y], i) => <Pebble key={i} x={x} y={y} glow={0} seed={i} />) : null}
          <Hog who="hansel" x={chase} y={FEET} size={KID} pose={frame < suddenly ? "walk" : "stand"} eyes={frame >= suddenly ? "worried" : "happy"} look={look} mouthOpen={talk(frame, lost, lost + 30) * 0.7} worry={frame >= suddenly ? 1 : 0} seed={1} />
          <Hog who="gretel" x={chase + 230} y={FEET} size={KID} pose={frame < suddenly ? "walk" : frame >= dropped ? "point" : "stand"} flip={frame >= dropped} eyes={frame >= dropped ? "happy" : frame >= suddenly ? "worried" : "happy"} look={-look} seed={2} />
          <Bubble x={chase - 40} y={FEET - 300} text={{ en: "We’re lost!", es: "¡Estamos perdidos!" }} pop={popAt(frame, lost + 2) * (frame < dropped ? 1 : 0)} width={420} />
        </Forest>
      </Phase>
      <Phase o={b}>
        <Forest
          variant={0}
          night={night}
          home={1560}
          homeLit={night}
          moonX={1180}
          lights={
            <>
              {TRAIL.map(([x, y], i) => (
                <Pebble key={i} x={x} y={y} glow={glow(i)} seed={i} />
              ))}
              <Hog who="hansel" x={homeWalk} y={FEET} size={KID} pose={frame >= led - 10 ? "walk" : "stand"} eyes={night > 0.5 ? "happy" : "wide"} seed={1} />
              <Hog who="gretel" x={homeWalk + 220} y={FEET} size={KID} pose={frame >= led - 10 ? "walk" : "point"} eyes="happy" seed={2} />
            </>
          }
        />
      </Phase>
      <Phase o={c}>
        <Forest
          variant={0}
          night={1}
          home={1560}
          homeLit={1}
          moonX={1180}
          lights={
            <>
              {TRAIL.map(([x, y], i) => (
                <Pebble key={i} x={x} y={y} glow={1} seed={i} />
              ))}
              <Hog who="hansel" x={960} y={FEET} size={KID} pose="hug" eyes="happy" seed={1} />
              <Hog who="dad" x={1160} y={FEET} size={DAD} pose="hug" eyes="happy" mouthOpen={talk(frame, there, there + 30) * 0.6} />
              <Hog who="gretel" x={1360} y={FEET} size={KID} pose="hug" flip eyes="happy" seed={2} />
              {[0, 1, 2].map((i) => (
                <Heart key={i} x={1000 + i * 160} y={520 - ((frame - there) * 1.3 + i * 40) % 130} size={52} beat={0.2} color={i % 2 ? C.pink : C.pinkDark} />
              ))}
              <Bubble x={1220} y={FEET - 420} text={{ en: "There you are!", es: "¡Aquí están!" }} pop={popAt(frame, there + 2)} width={440} />
            </>
          }
        />
      </Phase>
    </Camera>
  );
};

/* ───────────────────────────── 4 · Breadcrumbs ───────────────────────────── */

const CRUMBS = [380, 480, 580, 680, 780, 880, 980];
const BIRDS = [
  { color: C.blue, land: 480 },
  { color: C.pinkDark, land: 680 },
  { color: C.butterDark, land: 880 },
];

export const CrumbsScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const dropping = cue("This time, Hansel dropped breadcrumbs");
  const hungry = cue("But the hungry birds");
  const thanks = cue("“Thank you!”");
  const watch = cue("Gretel checked her smart watch.");
  const ohDear = cue("Oh dear.");
  const hx = walkX(frame, dropping - 20, hungry - 6, 220, 1080);
  const walking = frame >= dropping - 20 && frame < hungry - 6;
  const crumbAt = (x: number) => (hx > x + 40 ? 1 : 0);
  const eaten = (i: number) => interpolate(frame, [hungry + 30 + i * 10, hungry + 44 + i * 10], [0, 1], clamp);
  const worried = frame >= ohDear;
  return (
    <Camera from={1} to={1.05}>
      <Forest variant={1}>
        {CRUMBS.map((x, i) => (crumbAt(x) ? <Crumb key={i} x={x} y={FEET - 30} eaten={eaten(i)} /> : null))}
        {BIRDS.map((b, i) => {
          const t = interpolate(frame, [hungry + i * 6, hungry + 30 + i * 6], [0, 1], { ...clamp, easing: easeOut });
          if (t <= 0) return null;
          const bx = interpolate(t, [0, 1], [b.land - 600, b.land]);
          const by = interpolate(t, [0, 1], [200 + i * 60, FEET - 20]);
          return <Bird key={i} x={bx} y={by} size={110} color={b.color} mode={t < 1 ? "fly" : "peck"} mouthOpen={talk(frame, thanks, thanks + 24) * 0.8} seed={i} />;
        })}
        <Hog who="hansel" x={hx} y={FEET} size={KID} pose={walking ? "drop" : "stand"} eyes={worried ? "worried" : frame >= hungry ? "wide" : "happy"} worry={worried ? 1 : 0} seed={1} />
        <Hog who="gretel" x={hx + 240} y={FEET} size={KID} pose={walking ? "walk" : frame >= watch ? "watch" : "stand"} eyes={worried ? "worried" : frame >= hungry ? "wide" : "happy"} worry={worried ? 1 : 0} seed={2} />
        <Bubble x={560} y={FEET - 150} text={{ en: "Thank you!", es: "¡Gracias!" }} pop={popAt(frame, thanks + 2) * (frame < watch ? 1 : 0)} width={360} />
        <WatchPopup x={hx + 240} y={FEET - 270} pop={popAt(frame, watch + 8)} icon="nosignal" text={{ en: "No signal", es: "Sin señal" }} />
      </Forest>
    </Camera>
  );
};

/* ───────────────────────────── 5 · The gingerbread cottage ───────────────────────────── */

const COTTAGE_X = 1180;

export const CottageScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const clearing = cue("In a clearing stood");
  const nibble = cue("Hansel nibbled the windowsill.");
  const voice = cue("“Nibble, nibble, little mouse");
  const creak = cue("The door creaked open…");
  const glow = interpolate(frame, [clearing, clearing + 30], [0, 1], clamp) * interpolate(frame, [nibble, nibble + 20], [1, 0.4], clamp);
  const kidsIn = walkX(frame, 0, clearing, -80, 420);
  const hx = walkX(frame, nibble - 10, nibble + 24, kidsIn, 1365);
  const nibbled = frame >= nibble + 30;
  const door = interpolate(frame, [creak, creak + 40], [0, 1], { ...clamp, easing: easeInOut });
  const sniff = frame < clearing ? Math.sin(frame / 5) * 0.5 : 0;
  return (
    <Camera from={1} to={1.06}>
      <Clearing cottageX={COTTAGE_X} nibbled={nibbled} door={door} glow={glow}>
        {frame >= clearing && frame < nibble
          ? [0, 1, 2, 3].map((i) => <Sparkle key={i} x={COTTAGE_X - 300 + i * 200} y={330 + (i % 2) * 90} size={56} t={(frame - clearing - i * 7) / 7} color={i % 2 ? C.pink : C.butterDark} />)
          : null}
        <Hog who="gretel" x={frame < nibble ? kidsIn + 230 : 700} y={FEET} size={KID} pose={frame < clearing ? "walk" : frame >= voice ? "stand" : "wave"} eyes={frame >= voice ? "wide" : "happy"} look={sniff} seed={2} />
        <Hog
          who="hansel"
          x={hx}
          y={FEET}
          size={frame >= nibble ? 320 : KID}
          pose={frame < clearing || (frame >= nibble - 10 && frame < nibble + 24) ? "walk" : frame >= nibble ? "tiptoe" : "stand"}
          eyes={frame >= voice ? "wide" : "happy"}
          mouthOpen={frame >= nibble + 20 && frame < voice ? Math.abs(Math.sin(frame / 2.5)) * 0.6 : 0}
          look={frame >= nibble ? -0.4 : sniff}
          seed={1}
        />
        <Bubble x={980} y={500} text={{ en: "Nibble, nibble, little mouse, who is nibbling at my house?", es: "Mordisquito, mordisquito, ¿quién muerde mi casita?" }} pop={popAt(frame, voice + 2)} width={620} fontSize={42} color="#FFF1F6" />
      </Clearing>
    </Camera>
  );
};

/* ───────────────────────────── 6 · Granny Gumdrop's chores ───────────────────────────── */

const CHORES = [
  { en: "Sweep the floor", es: "Barrer el piso" },
  { en: "Wash the bowls", es: "Lavar los platos" },
  { en: "Stir the fudge", es: "Revolver el dulce" },
  { en: "Polish the gumdrops", es: "Pulir las gomitas" },
  { en: "Dust the candy canes", es: "Limpiar los bastones" },
  { en: "Fold the napkins", es: "Doblar servilletas" },
];

const GRANNY_X = 470;

const FudgePot: React.FC<{ x: number }> = ({ x }) => {
  const frame = useCurrentFrame();
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <g style={{ translate: `${x}px ${GROUND_Y}px` }}>
        <rect x={-95} y={-130} width={190} height={24} rx={10} fill={P.ginger} />
        <rect x={-80} y={-110} width={18} height={110} rx={8} fill={P.gingerDark} />
        <rect x={62} y={-110} width={18} height={110} rx={8} fill={P.gingerDark} />
        <path d="M -76 -130 L -66 -220 L 66 -220 L 76 -130 Z" fill={C.lavenderDark} />
        <ellipse cx={0} cy={-220} rx={68} ry={15} fill="#B5835E" />
        {[0, 1].map((i) => (
          <circle key={i} cx={-20 + i * 40} cy={-250 - ((frame + i * 20) % 40)} r={8} fill="#fff" opacity={0.6 - ((frame + i * 20) % 40) / 70} />
        ))}
      </g>
    </svg>
  );
};

export const ChoresScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const nibblers = cue("“Nibblers!”");
  const now = cue("Now you must do all my chores.");
  const forever = cue("Forever!”");
  const list = cue("Her chore list scrolled down");
  const sweep = cue("Sweep the floor.");
  const wash = cue("Wash the bowls.");
  const stir = cue("Stir the fudge.");
  const polish = cue("Polish the gumdrops.");
  const worked = cue("Hansel and Gretel worked all afternoon.");
  const unroll = interpolate(frame, [list, list + 70], [0, 1], { ...clamp, easing: easeInOut });
  const checked = frame >= worked + 30 ? 4 : frame >= polish ? 3 : frame >= stir ? 2 : frame >= wash ? 1 : 0;
  const working = frame >= sweep;
  const dusk = interpolate(frame, [worked, worked + 60], [0, 1], clamp);
  const speaking = talk(frame, nibblers, list - 6);
  const bubbleText =
    frame < now ? { en: "Nibblers! You ate my windowsill!", es: "¡Mordisqueadores! ¡Se comieron mi ventana!" } : frame < forever ? { en: "Now do all my chores…", es: "Ahora hagan mis tareas…" } : { en: "FOREVER!", es: "¡PARA SIEMPRE!" };
  return (
    <Camera from={1} to={1.04}>
      <Kitchen dusk={dusk}>
        {working ? <FudgePot x={1500} /> : null}
        <Granny x={GRANNY_X} y={FEET} size={400} pose={frame >= list ? "point" : frame >= nibblers ? "point" : "stand"} mood="grumpy" mouthOpen={speaking * 0.8} />
        <ChoreList x={620} y={420} unroll={unroll} floorY={980} items={CHORES} checked={checked} tick={frame} />
        <Hog who="hansel" x={working ? 1120 : 1240} y={FEET} size={KID} pose={working ? "sweep" : "stand"} hold={working ? "broom" : null} eyes={dusk > 0.5 ? "closed" : working ? "open" : "worried"} worry={working ? 0 : 1} seed={1} />
        <Hog who="gretel" x={working ? 1380 : 1480} y={FEET} size={KID} pose={working ? "stir" : "stand"} hold={working ? "spoon" : null} eyes={dusk > 0.5 ? "closed" : working ? "open" : "worried"} worry={working ? 0 : 1} seed={2} />
        <Bubble x={GRANNY_X + 120} y={360} text={bubbleText} pop={popAt(frame, nibblers + 2) * (frame < list ? 1 : 0)} width={frame < now ? 560 : 460} fontSize={frame >= forever ? 64 : 48} />
        {dusk > 0.3 ? <Zzz x={1300} y={560} o={dusk * 0.6} /> : null}
      </Kitchen>
    </Camera>
  );
};

/* ───────────────────────────── 7 · The sleepiest song ───────────────────────────── */

const CHAIR_X = 520;
const SPEAKER_X = 1010;

const SideTable: React.FC<{ x: number }> = ({ x }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
    <g style={{ translate: `${x}px ${GROUND_Y}px` }}>
      <ellipse cx={0} cy={-250} rx={110} ry={22} fill={P.ginger} />
      <rect x={-12} y={-250} width={24} height={250} rx={8} fill={P.gingerDark} />
      <ellipse cx={0} cy={-4} rx={70} ry={12} fill={P.gingerDark} />
    </g>
  </svg>
);

export const LullabyScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const idea = cue("Then Gretel had a clever idea.");
  const tapped = cue("She tapped Granny’s smart speaker.");
  const play = cue("“Play the sleepiest song!”");
  const lullaby = cue("A soft lullaby filled the cottage.");
  const yawned = cue("Granny yawned…");
  const sat = cue("and sat down in her rocking chair.");
  const snoring = cue("Soon she was snoring.");
  const tiptoe = cue("Hansel and Gretel tiptoed out the door.");
  const t = useT();
  const on = interpolate(frame, [play + 10, play + 30], [0, 1], clamp);
  const gx = walkX(frame, tapped - 10, tapped + 24, 1260, SPEAKER_X + 150);
  const seated = frame >= sat + 10;
  const rock = seated ? Math.sin(frame / 18) * 4 : 0;
  const yawn = frame >= yawned && frame < sat + 10;
  const leave = interpolate(frame, [tiptoe, tiptoe + 110], [0, 1], { ...clamp, easing: easeInOut });
  const door = interpolate(frame, [tiptoe + 30, tiptoe + 60], [0, 1], clamp);
  const kidX = (start: number) => interpolate(leave, [0, 1], [start, KITCHEN_DOOR_X + 40]);
  const exitO = (start: number) => interpolate(kidX(start), [KITCHEN_DOOR_X - 60, KITCHEN_DOOR_X + 30], [1, 0], clamp);
  const sneaking = frame >= tiptoe && leave < 1;
  return (
    <Camera from={1} to={1.04}>
      <Kitchen dusk={1} door={door}>
        <SideTable x={SPEAKER_X} />
        <Speaker x={SPEAKER_X} y={GROUND_Y - 262} size={110} on={on} />
        <Notes x={SPEAKER_X} y={GROUND_Y - 400} strength={on} />
        {seated ? <RockingChair x={CHAIR_X} rock={rock} /> : null}
        <Granny
          x={seated ? CHAIR_X : CHAIR_X + 60}
          y={seated ? 726 : FEET}
          size={380}
          rotate={rock}
          pose={yawn ? "yawn" : seated ? "sit" : "stand"}
          mood={frame >= snoring ? "asleep" : frame >= lullaby ? "sleepy" : "grumpy"}
          mouthOpen={yawn ? Math.max(0, Math.sin(((frame - yawned) / 40) * Math.PI)) : 0}
          tilt={frame >= snoring ? 10 : 0}
        />
        {seated ? <RockingChair x={CHAIR_X} rock={rock} front /> : null}
        <Zzz x={CHAIR_X + 80} y={440} o={interpolate(frame, [snoring, snoring + 20], [0, 1], clamp)} />
        <Hog who="hansel" x={frame >= tiptoe ? kidX(1480) : 1480} y={FEET} size={KID} opacity={frame >= tiptoe ? exitO(1480) : 1} pose={sneaking ? "tiptoe" : "stand"} eyes={frame >= lullaby ? "happy" : "open"} seed={1} />
        <Hog
          who="gretel"
          x={frame >= tiptoe ? kidX(gx) : gx}
          y={FEET}
          size={KID}
          opacity={frame >= tiptoe ? exitO(gx) : 1}
          flip={frame >= tapped - 10 && frame < tiptoe}
          pose={sneaking ? "tiptoe" : frame >= tapped + 24 && frame < lullaby ? "point" : frame >= tapped - 10 && frame < tapped + 24 ? "walk" : "stand"}
          eyes={frame >= idea ? "happy" : "open"}
          mouthOpen={talk(frame, play, play + 40) * 0.6}
          seed={2}
        />
        {frame >= idea && frame < tapped ? [0, 1, 2].map((i) => <Sparkle key={i} x={1380 + i * 70} y={520 - i * 30} size={50} t={(frame - idea - i * 5) / 6} />) : null}
        <Bubble x={SPEAKER_X + 180} y={FEET - 300} tail="right" text={{ en: "Play the sleepiest song!", es: "¡Pon la canción más dormilona!" }} pop={popAt(frame, play + 2) * (frame < yawned ? 1 : 0)} width={480} fontSize={46} />
        {frame >= tiptoe && frame < tiptoe + 90 ? (
          <div style={{ position: "absolute", left: 1180, top: 330, fontSize: 64, fontWeight: 700, color: C.lavenderDark, rotate: "-4deg" }}>{t({ en: "Shhh…", es: "Shhh…" })}</div>
        ) : null}
      </Kitchen>
    </Camera>
  );
};

/* ───────────────────────────── 8 · The friendly duck ───────────────────────────── */

const DUCK = 480;
const WATERLINE = 930;

export const DuckScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const hop = cue("“Hop on!”");
  const paddled = cue("and she paddled them safely across.");
  const other = cue("On the other side");
  const signal = cue("“Signal found!");
  const arrow = cue("A little arrow on the map");
  const duckIn = interpolate(frame, [0, hop], [WATER_R - 100, WATER_L + 140], { ...clamp, easing: easeOut });
  const across = interpolate(frame, [paddled, other - 10], [WATER_L + 140, WATER_R - 140], { ...clamp, easing: easeInOut });
  const duckX = frame < paddled ? duckIn : across;
  const riding = frame >= hop + 30 && frame < other;
  const kidsOn = interpolate(frame, [hop + 10, hop + 30], [0, 1], clamp);
  const hopOff = interpolate(frame, [other - 10, other + 14], [0, 1], clamp);
  const back = { x: duckX, y: WATERLINE - DUCK * 0.42 };
  const bankL = { h: 240, g: 480 };
  const bankR = { h: 1480, g: 1690 };
  const pos = (who: "h" | "g") => {
    const bank = who === "h" ? bankL.h : bankL.g;
    const seat = back.x + (who === "h" ? -70 : 40);
    const end = who === "h" ? bankR.h : bankR.g;
    if (frame < hop + 10) return { x: bank, y: FEET };
    if (frame < other - 10) return { x: interpolate(kidsOn, [0, 1], [bank, seat]), y: interpolate(kidsOn, [0, 0.5, 1], [FEET, back.y - 80, back.y]) };
    return { x: interpolate(hopOff, [0, 1], [seat, end]), y: interpolate(hopOff, [0, 0.5, 1], [back.y, back.y - 80, FEET]) };
  };
  const h = pos("h");
  const g = pos("g");
  const kidSize = riding ? 230 : KID;
  const arrowO = interpolate(frame, [arrow, arrow + 16], [0, 1], clamp);
  return (
    <Camera from={1} to={1.04}>
      <Stream warm={0.6}>
        <Duck x={duckX} y={WATERLINE} size={DUCK} swim mouthOpen={talk(frame, hop, hop + 24) * 0.8} />
        <Hog who="hansel" x={h.x} y={h.y} size={kidSize} pose={riding ? "cheer" : frame >= other + 14 ? "stand" : "walk"} eyes="happy" seed={1} />
        <Hog who="gretel" x={g.x} y={g.y} size={kidSize} pose={riding ? "hold" : frame >= signal - 10 ? "watch" : "stand"} eyes="happy" seed={2} />
        <Bubble x={duckX + 110} y={WATERLINE - DUCK + 40} text={{ en: "Hop on!", es: "¡Súbanse!" }} pop={popAt(frame, hop + 2) * (frame < paddled ? 1 : 0)} width={340} />
        <WatchPopup x={bankR.g - 240} y={FEET - 270} pop={popAt(frame, signal + 4)} icon="map" text={{ en: "Home is this way!", es: "¡Tu casa, por aquí!" }} />
        {arrowO > 0 ? (
          <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: arrowO }}>
            <path d={`M 1440 640 Q 1650 560 ${1800 + Math.sin(frame / 6) * 10} 600`} stroke={C.pinkDark} strokeWidth={14} strokeDasharray="26 20" strokeDashoffset={-frame * 2} fill="none" strokeLinecap="round" />
            <path d={`M ${1790 + Math.sin(frame / 6) * 10} 560 L ${1860 + Math.sin(frame / 6) * 10} 610 L ${1784 + Math.sin(frame / 6) * 10} 646 Z`} fill={C.pinkDark} />
          </svg>
        ) : null}
      </Stream>
    </Camera>
  );
};

/* ───────────────────────────── 9 · Home again ───────────────────────────── */

const HOME_X = 1150;

export const HomeScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const t = useT();
  const youreHome = cue("“You’re home!”");
  const morning = cue("The next morning");
  const said = cue("It said,");
  const a = phase(frame, 0, morning);
  const b = phase(frame, morning);
  const run = walkX(frame, 0, youreHome - 6, -120, 620);
  const hugging = frame >= youreHome - 6;
  const droneT = interpolate(frame, [morning + 20, morning + 110], [0, 1], { ...clamp, easing: easeOut });
  const drone = { x: interpolate(droneT, [0, 1], [2150, 1420]), y: interpolate(droneT, [0, 1], [180, 470]) };
  const delivered = frame >= said - 10;
  const dadHand = toScene({ x: 1300, y: FEET, size: DAD }, HAND_R.wave);
  return (
    <Camera from={1} to={1.04}>
      <Phase o={a}>
        <Forest
          variant={1}
          night={0.75}
          home={HOME_X}
          homeLit={1}
          moonX={460}
          lights={
            <>
              {!hugging ? (
                <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
                  <path d={`M ${dadHand.x} ${dadHand.y - 20} L ${dadHand.x - 520} ${dadHand.y - 260 + Math.sin(frame / 8) * 60} L ${dadHand.x - 460} ${dadHand.y - 60 + Math.sin(frame / 8) * 60} Z`} fill={P.moon} opacity={0.35} />
                </svg>
              ) : null}
              <Hog who="dad" x={hugging ? 920 : 1300} y={FEET} size={DAD} pose={hugging ? "hug" : "wave"} hold={hugging ? null : "flashlight"} beam eyes="happy" mouthOpen={talk(frame, youreHome, youreHome + 30) * 0.6} />
              <Hog who="hansel" x={hugging ? 720 : run} y={FEET} size={KID} pose={hugging ? "hug" : "walk"} eyes="happy" seed={1} />
              <Hog who="gretel" x={hugging ? 1120 : run + 220} y={FEET} size={KID} pose={hugging ? "hug" : "walk"} flip={hugging} eyes="happy" seed={2} />
              {hugging ? [0, 1, 2].map((i) => <Heart key={i} x={760 + i * 160} y={500 - ((frame - youreHome) * 1.3 + i * 40) % 130} size={52} beat={0.2} color={i % 2 ? C.pink : C.pinkDark} />) : null}
              <Bubble x={980} y={FEET - 420} text={{ en: "You’re home!", es: "¡Ya están en casa!" }} pop={popAt(frame, youreHome + 2)} width={420} />
            </>
          }
        />
      </Phase>
      <Phase o={b}>
        <Forest variant={1} home={HOME_X} warm={0.2}>
          <Hog who="dad" x={820} y={FEET} size={DAD} pose={delivered ? "cheer" : "stand"} eyes="happy" />
          <Hog who="hansel" x={560} y={FEET} size={KID} pose={delivered ? "cheer" : "wave"} eyes="happy" seed={1} />
          <Hog who="gretel" x={1500} y={FEET} size={KID} pose={delivered ? "hold" : "stand"} flip eyes={frame >= morning + 60 ? "wide" : "happy"} seed={2} />
          {droneT > 0 && !delivered ? <Drone x={drone.x} y={drone.y} size={240} /> : null}
          {delivered ? <Drone x={interpolate(frame, [said - 10, said + 60], [1420, 2200], clamp)} y={interpolate(frame, [said - 10, said + 60], [470, 120], clamp)} size={240} parcel={false} /> : null}
          {delivered ? <GingerHeart x={1416} y={770} size={120} /> : null}
          <NoteCard x={960} y={230} pop={popAt(frame, said + 4)}>
            {t({ en: "Sorry for being grumpy. Come for cookies, no chores!", es: "Perdón por ser gruñona. ¡Vengan por galletas, sin tareas!" })}
            <div style={{ marginTop: 10, fontSize: 38, color: C.pinkDark }}>{t({ en: "♥ Granny Gumdrop", es: "♥ Abuela Gominola" })}</div>
          </NoteCard>
        </Forest>
      </Phase>
    </Camera>
  );
};

/* ───────────────────────────── 10 · Moral ───────────────────────────── */

export const MoralScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const t = useT();
  const card = interpolate(frame, [0, 18], [0, 1], { ...clamp, easing: easeOut });
  const body = interpolate(frame, [cue("when you stick together"), cue("when you stick together") + 16], [0, 1], clamp);
  const echo = interpolate(frame, [cue("And always stay close"), cue("And always stay close") + 16], [0, 1], clamp);
  const end = popAt(frame, cue("The end!"), 14);
  return (
    <Forest variant={2} home={null}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 200 }}>
        <div
          style={{
            width: 1200,
            background: C.cream,
            borderRadius: 64,
            padding: "46px 80px",
            textAlign: "center",
            boxShadow: "0 16px 0 rgba(94,75,110,0.14)",
            scale: `${interpolate(card, [0, 1], [0.7, 1])}`,
            opacity: card,
          }}
        >
          <div style={{ fontSize: 58, fontWeight: 700, color: "#73ACE0", marginBottom: 20 }}>{t({ en: "The Moral of the Story", es: "La moraleja del cuento" })}</div>
          <div style={{ fontSize: 64, fontWeight: 600, color: C.ink, lineHeight: 1.2, opacity: body, translate: `0px ${(1 - body) * 20}px` }}>
            {t({ en: "Stick together and stay calm, and you can find your way through anything.", es: "Si se mantienen juntos y con calma, pueden encontrar el camino en cualquier situación." })}
          </div>
          <div style={{ marginTop: 22, fontSize: 46, fontWeight: 500, color: C.pinkDark, lineHeight: 1.25, opacity: echo }}>
            {t({ en: "And always stay close to your grown-ups!", es: "¡Y siempre quédense cerca de sus mayores!" })}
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
      <Hog who="hansel" x={190} y={1070} size={300} pose={end > 0 ? "cheer" : "wave"} eyes="happy" seed={1} />
      <Hog who="gretel" x={400} y={1070} size={300} pose={end > 0 ? "cheer" : "stand"} eyes="happy" seed={2} />
      <Granny x={1560} y={1070} size={360} pose="stand" mood="happy" />
    </Forest>
  );
};
