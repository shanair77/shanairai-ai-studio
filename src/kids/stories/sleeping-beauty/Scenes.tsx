/**
 * Sleeping Beauty — one component per story beat. Each runs inside its own <Sequence>,
 * so `useCurrentFrame()` is scene-local; beats are cued to phrases in the narration.
 */

import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Bubble, C, Camera, Heart, Sparkle, clamp, cueFrame, easeInOut, easeOut, popAt, useT, type Localized } from "../../kit";
import { Friend } from "../little-red-hen/Characters";
import { BedBack, BedFront, BigCake, Drone, Envelope, GROUND_Y, Hall, Outside, Robot, SpinningWheel, Tablet, TowerRoom } from "./Backgrounds";
import { Cook, Cradle, Deer, Fairy, Otter, SB } from "./Characters";
import type { Scene } from "./story";

type SceneProps = { scene: Scene };

const useCue = (scene: Scene) => {
  const { fps } = useVideoConfig();
  return (p: string) => cueFrame(scene, p, fps);
};

const talking = (frame: number, from: number, to: number) => (frame > from && frame < to ? 0.35 + Math.sin(frame / 2.4) * 0.3 : 0);
const move = (frame: number, a: number, b: number, from: number, to: number) => interpolate(frame, [a, b], [from, to], { ...clamp, easing: easeInOut });

const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    {children}
  </svg>
);

/** Big wobbly word ("Puff!", "Zzz"). */
const Shout: React.FC<{ x: number; y: number; text: Localized; pop: number; color?: string; size?: number }> = ({ x, y, text, pop, color = SB.roseDark, size = 110 }) => {
  const frame = useCurrentFrame();
  const t = useT();
  if (pop <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x - 300,
        top: y - 70,
        width: 600,
        textAlign: "center",
        whiteSpace: "nowrap",
        fontSize: size,
        fontWeight: 700,
        color,
        WebkitTextStroke: `12px ${C.cream}`,
        paintOrder: "stroke fill",
        scale: `${interpolate(pop, [0, 0.7, 1], [0, 1.2, 1])}`,
        rotate: `${Math.sin(frame / 5) * 4}deg`,
      }}
    >
      {t(text)}
    </div>
  );
};

/** Little "z z z" drifting up from a sleeper. */
const Zzz: React.FC<{ x: number; y: number; on?: boolean; seed?: number; size?: number }> = ({ x, y, on = true, seed = 0, size = 60 }) => {
  const frame = useCurrentFrame();
  if (!on) return null;
  return (
    <>
      {[0, 1, 2].map((i) => {
        const u = ((frame + seed * 17 + i * 22) % 66) / 66;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x + u * 70,
              top: y - u * 130,
              fontSize: size * (0.6 + u * 0.6),
              fontWeight: 700,
              color: "#5A4FA0",
              WebkitTextStroke: `8px ${C.cream}`,
              paintOrder: "stroke fill",
              opacity: interpolate(u, [0, 0.2, 0.8, 1], [0, 1, 1, 0]),
            }}
          >
            z
          </div>
        );
      })}
    </>
  );
};

const Sparkles: React.FC<{ x: number; y: number; on: boolean; r?: number; color?: string }> = ({ x, y, on, r = 130, color }) => {
  const frame = useCurrentFrame();
  if (!on) return null;
  return (
    <>
      {[0, 1, 2, 3, 4].map((i) => (
        <Sparkle key={i} x={x + Math.cos(i * 1.26) * r} y={y + Math.sin(i * 1.26) * r} size={54} t={frame / 5 + i} color={color} />
      ))}
    </>
  );
};

/* ───────────────────────────── 1 · Title ───────────────────────────── */

export const TitleScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const t = useT();
  const word = (i: number) => interpolate(frame, [8 + i * 8, 26 + i * 8], [0, 1], { ...clamp, easing: easeOut });
  const lines = [t({ en: "Sleeping", es: "La Bella" }), t({ en: "Beauty", es: "Durmiente" })];
  return (
    <Camera from={1} to={1.05}>
      <Outside grow={1} hedgeHeight={0.3} open={0.75}>
        <Deer x={360} y={1030} size={420} pose={frame > 40 ? "wave" : "down"} eyes="happy" />
        <Fairy x={1560 + Math.sin(frame / 20) * 40} y={720} size={240} color={SB.pinkFairy} eyes="happy" />
        <Fairy x={1760} y={930 + Math.sin(frame / 17) * 20} size={200} color={SB.blueFairy} seed={2} flip />
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 60, paddingLeft: 120 }}>
          <div style={{ background: C.cream, borderRadius: 64, padding: "24px 90px 36px", textAlign: "center", boxShadow: "0 16px 0 rgba(94,75,110,0.14)", scale: `${interpolate(frame, [0, 16], [0.6, 1], { ...clamp, easing: easeOut })}`, opacity: interpolate(frame, [0, 8], [0, 1], clamp) }}>
            {lines.map((l, i) => (
              <div key={i} style={{ fontSize: 124, fontWeight: 700, color: i === 0 ? SB.roseDark : SB.dressDark, lineHeight: 1.08, opacity: word(i), translate: `0px ${(1 - word(i)) * 40}px` }}>
                {l}
              </div>
            ))}
          </div>
        </AbsoluteFill>
      </Outside>
    </Camera>
  );
};

/* ───────────────────────────── 2 · The invitations ───────────────────────────── */

export const PartyScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const baby = cue("a king and queen");
  const named = cue("They named her");
  const send = cue("they sent party");
  return (
    <Camera from={1} to={1.06}>
      <Hall>
        <Deer who="king" x={move(frame, 0, baby, -200, 560)} y={GROUND_Y + 10} size={520} walk={frame < baby ? 0.6 : 0} eyes="happy" pose={frame > named && frame < send ? "cheer" : "down"} />
        <Deer who="queen" x={1360} y={GROUND_Y + 10} size={500} eyes={frame > send ? "happy" : "open"} pose={frame > send - 20 ? "hold" : "down"} seed={3}>
          {null}
        </Deer>
        <Cradle x={955} y={GROUND_Y + 20} size={400} eyes={frame > named && frame < named + 40 ? "happy" : "open"} />
        <Heart x={955} y={440} size={130} beat={frame > named && frame < send ? Math.abs(Math.sin((frame - named) / 8)) : 0} />
        <Sparkles x={955} y={700} on={frame > baby && frame < named + 30} r={220} />
        {frame > send - 20 ? <Tablet x={1360} y={GROUND_Y - 18} size={250} sent={frame > send + 40} /> : null}
        {frame > send
          ? [0, 1, 2, 3].map((i) => {
              const p = interpolate(frame, [send + i * 16, send + 60 + i * 16], [0, 1], { ...clamp, easing: easeInOut });
              if (p <= 0 || p >= 1) return null;
              const tx = [200, 700, 1180, 1750][i];
              return <Envelope key={i} x={1340 + (tx - 1340) * p} y={760 - p * 560 - Math.sin(p * Math.PI) * 120} s={1.3} rot={Math.sin(frame / 6 + i) * 16} />;
            })
          : null}
      </Hall>
    </Camera>
  );
};

/* ───────────────────────────── 3 · The fairy gifts ───────────────────────────── */

export const GiftsScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const kind = cue("“You will be kind");
  const brave = cue("“You will be brave");
  const but = cue("But one invitation");
  const stuck = cue("It was still stuck");
  const close = popAt(frame, but, 16);
  const fly = (at: number, from: number, to: number) => interpolate(frame, [at, at + 40], [from, to], { ...clamp, easing: easeOut });
  return (
    <Camera from={1.02} to={1.07}>
      <Hall>
        <Cradle x={960} y={GROUND_Y} size={440} eyes={frame > kind ? "happy" : "open"} />
        <Fairy x={fly(0, -150, 520)} y={fly(0, 300, 660)} size={380} color={SB.pinkFairy} eyes="happy" mouthOpen={talking(frame, kind, brave - 20)} />
        <Fairy x={fly(10, 2070, 1400)} y={fly(10, 300, 660)} size={380} color={SB.blueFairy} flip seed={2} mouthOpen={talking(frame, brave, but - 20)} />
        <Heart x={960} y={390} size={180} beat={frame > kind && frame < brave ? 0.4 + Math.abs(Math.sin((frame - kind) / 8)) * 0.3 : 0} />
        {frame > brave && frame < but ? (
          <Svg>
            <path d="M 960 280 L 1066 318 Q 1060 440 960 500 Q 860 440 854 318 Z" fill={SB.tunic} stroke="#fff" strokeWidth={14} style={{ scale: `${popAt(frame, brave + 6, 12)}`, transformOrigin: "960px 390px" }} />
          </Svg>
        ) : null}
        {close > 0 ? (
          <AbsoluteFill style={{ opacity: close }}>
            <AbsoluteFill style={{ backgroundColor: "rgba(74,71,133,0.55)" }} />
            <Tablet x={960} y={890} size={interpolate(close, [0, 1], [400, 820])} spinner />
            <Shout x={1470} y={300} text={{ en: "Still sending…", es: "Enviando…" }} pop={popAt(frame, stuck, 12)} size={76} />
          </AbsoluteFill>
        ) : null}
      </Hall>
    </Camera>
  );
};

/* ───────────────────────────── 4 · Fairy Bramble ───────────────────────────── */

export const GrumpyScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const humph = cue("“No invitation");
  const curse = cue("One day, the princess");
  const green = cue("But the little green");
  const only = cue("“Only for a hundred");
  const every = cue("“And everyone will nap");
  const puff = interpolate(frame, [0, 26], [0, 1], clamp);
  const greenIn = interpolate(frame, [green, green + 30], [0, 1], { ...clamp, easing: easeOut });
  const bx = move(frame, green - 6, green + 24, 960, 500);
  return (
    <Camera from={1} to={1.05}>
      <Hall dim={interpolate(frame, [0, 20, green, green + 30], [0, 0.22, 0.22, 0], clamp)}>
        <Cradle x={1580} y={GROUND_Y} size={330} eyes={frame > curse && frame < green ? "open" : "happy"} />
        <Fairy x={bx} y={760} size={interpolate(puff, [0, 1], [120, 500])} color={SB.plum} old eyes={frame > every ? "open" : "grumpy"} frown={frame < every} mouthOpen={talking(frame, humph, green - 8)} opacity={puff} />
        {puff < 1 ? (
          <Svg>
            {Array.from({ length: 9 }).map((_, i) => (
              <circle key={i} cx={960 + Math.cos(i * 0.7) * (80 + puff * 260)} cy={560 + Math.sin(i * 0.7) * (60 + puff * 180)} r={90 * (1 - puff * 0.5)} fill="#C9B6E4" opacity={1 - puff} />
            ))}
          </Svg>
        ) : null}
        <Shout x={1420} y={300} text={{ en: "Puff!", es: "¡Puf!" }} pop={frame < humph ? popAt(frame, 2, 12) : 0} color={SB.plumDark} />
        <Shout x={1400} y={300} text={{ en: "Humph!", es: "¡Hum!" }} pop={frame > humph && frame < curse ? popAt(frame, curse - 30, 10) : 0} color={SB.plumDark} />
        {frame > curse && frame < green ? (
          <>
            <Svg>
              <ellipse cx={1340} cy={350} rx={230} ry={200} fill={C.cream} />
              <circle cx={1150} cy={540} r={34} fill={C.cream} />
              <circle cx={1090} cy={590} r={20} fill={C.cream} />
            </Svg>
            <SpinningWheel x={1340} y={490} size={290} turn={frame * 4} />
            <Zzz x={1420} y={300} />
          </>
        ) : null}
        {greenIn > 0 ? <Fairy x={interpolate(greenIn, [0, 1], [2050, 1100])} y={740} size={360} color={SB.greenFairy} eyes="happy" flip seed={4} mouthOpen={talking(frame, only, only + 55) + talking(frame, every, every + 90)} /> : null}
        <Shout x={960} y={250} text={{ en: "Only 100 years!", es: "¡Solo cien años!" }} pop={frame < every ? popAt(frame, only, 14) : 0} color="#2E8C4A" />
        {frame > every ? (
          <>
            <Sparkles x={1560} y={660} on r={190} color={SB.greenFairy} />
            <Zzz x={1640} y={570} />
            <Heart x={1100} y={340} size={110} beat={Math.abs(Math.sin((frame - every) / 9))} />
          </>
        ) : null}
      </Hall>
    </Camera>
  );
};

/* ───────────────────────────── 5 · The spinning wheel ───────────────────────────── */

export const WheelScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const day = cue("One day, at the top");
  const found = cue("she found a dusty");
  const ask = cue("“What does this do?");
  const touch = cue("She gave it a touch");
  const round = cue("and it went round");
  const yawn = cue("And she gave a great");
  const x = move(frame, day, found + 20, 260, 720);
  const speed = interpolate(frame, [touch + 14, round, yawn, yawn + 60], [0, 1, 1, 0.3], clamp);
  const turn = Math.max(0, frame - touch - 14) * 9 * speed;
  return (
    <Camera from={1} to={1.08}>
      <TowerRoom dusty>
        <SpinningWheel x={1230} y={880} size={520} turn={turn} dusty={frame < touch ? 1 : 0} />
        <Deer x={x} y={900} size={560} walk={frame > day && frame < found + 20 ? 0.7 : 0} pose={frame > yawn ? "cover" : frame > touch && frame < round ? "reach" : frame < day ? "wave" : "down"} eyes={frame > yawn ? "closed" : frame > found && frame < touch ? "wide" : "open"} mouthOpen={frame > yawn ? interpolate(frame, [yawn, yawn + 16], [0, 1], clamp) : talking(frame, ask, ask + 35)} headTilt={frame > yawn ? -10 : 0} />
        <Shout x={760} y={320} text="?" pop={frame < touch ? popAt(frame, ask, 10) : 0} size={180} />
        <Sparkles x={1180} y={640} on={frame > round && frame < yawn} r={250} />
        <Zzz x={870} y={370} on={frame > yawn + 20} />
      </TowerRoom>
    </Camera>
  );
};

/* ───────────────────────────── 6 · A hundred years ───────────────────────────── */

export const AsleepScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const others = cue("So were the king");
  const cook = cue("the cook and the cat");
  const dog = cue("and even the royal dog");
  const outside = cue("Outside, a hedge");
  const years = cue("A hundred years");
  if (frame < outside) {
    const show = (at: number) => popAt(frame, at, 10);
    return (
      <Camera from={1} to={1.05}>
        <Hall party={false} dim={0.25}>
          <Deer x={960} y={890} size={440} eyes="closed" headTilt={12} />
          <Zzz x={1070} y={510} />
          {show(others) > 0 ? (
            <>
              <Deer who="king" x={300} y={870} size={420} eyes="closed" headTilt={-14} seed={2} opacity={show(others)} />
              <Deer who="queen" x={600} y={870} size={400} eyes="closed" headTilt={12} seed={3} opacity={show(others)} />
              <Zzz x={390} y={510} seed={2} />
            </>
          ) : null}
          {show(cook) > 0 ? (
            <>
              <Cook x={1340} y={870} size={400} eyes="closed" opacity={show(cook)} />
              <Friend species="cat" x={1580} y={890} size={260} eyes="closed" sad={0.5} />
              <Zzz x={1420} y={510} seed={4} />
            </>
          ) : null}
          {show(dog) > 0 ? (
            <>
              <Friend species="dog" x={1790} y={880} size={270} eyes="closed" sad={0.6} />
              <Zzz x={1800} y={620} seed={6} />
            </>
          ) : null}
        </Hall>
      </Camera>
    );
  }
  const grow = interpolate(frame, [outside, years - 6], [0, 1], { ...clamp, easing: easeInOut });
  const pass = interpolate(frame, [years, years + 60], [0, 1], clamp);
  const night = frame > years && pass < 1 ? (Math.sin(pass * Math.PI * 8 - Math.PI / 2) + 1) / 2 : interpolate(frame, [outside, years], [0, 0.45], clamp);
  return (
    <Camera from={1.04} to={1}>
      <Outside night={night * 0.85} grow={grow}>
        {frame > years ? <Shout x={960} y={170} text={String(Math.round(interpolate(pass, [0, 1], [1, 100])))} pop={popAt(frame, years, 10)} size={170} /> : null}
        {frame > years + 60 ? <Shout x={960} y={320} text={{ en: "years", es: "años" }} pop={popAt(frame, years + 60, 10)} size={80} /> : null}
      </Outside>
    </Camera>
  );
};

/* ───────────────────────────── 7 · Prince Oliver ───────────────────────────── */

export const DroneScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const oliver = cue("A friendly young prince");
  const castle = cue("“A castle, hidden");
  const exact = cue("It had been exactly");
  const bloom = cue("The roses bloomed");
  const open = interpolate(frame, [bloom + 10, bloom + 75], [0, 1], { ...clamp, easing: easeInOut });
  const inPath = move(frame, bloom + 45, bloom + 110, 0, 1);
  const droneX = move(frame, 10, castle, -200, 1100);
  return (
    <Camera from={1} to={1.05}>
      <Outside grow={1} open={open}>
        <Drone x={droneX} y={230 + Math.sin(frame / 16) * 30} s={1.1} />
        <Otter x={interpolate(inPath, [0, 1], [move(frame, oliver - 10, oliver + 30, -200, 360), 960])} y={interpolate(inPath, [0, 1], [920, 890])} size={interpolate(inPath, [0, 1], [460, 320])} holding={frame < bloom ? "remote" : null} pose={frame > bloom ? "cheer" : "down"} walk={(frame > oliver - 10 && frame < oliver + 30) || (inPath > 0 && inPath < 1) ? 0.8 : 0} eyes={frame > castle && frame < exact ? "wide" : frame > bloom ? "happy" : "open"} mouthOpen={talking(frame, castle, exact - 8)} />
        <Shout x={960} y={180} text="2026" pop={frame < oliver + 20 ? popAt(frame, 4, 12) : 0} size={180} />
        <Bubble x={470} y={600} text={{ en: "A castle?!", es: "¿¡Un castillo!?" }} pop={frame < exact ? popAt(frame, castle, 12) : 0} width={430} fontSize={56} />
        <Shout x={1450} y={220} text={{ en: "100 years!", es: "¡100 años!" }} pop={frame < bloom ? popAt(frame, exact + 20, 12) : 0} />
        <Sparkles x={960} y={750} on={frame > bloom} r={330} />
      </Outside>
    </Camera>
  );
};

/* ───────────────────────────── 8 · Good morning ───────────────────────────── */

export const WakeScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const soft = cue("He just said softly");
  const morning = cue("“Good morning.”");
  const opened = cue("She opened her eyes");
  const reply = cue("“Good morning!”");
  const down = cue("Downstairs");
  const yawned = cue("the king yawned");
  const stirred = cue("the cook stirred");
  const cat = cue("and the cat had");
  if (frame < down) {
    return (
      <Camera from={1.02} to={1.1}>
        <TowerRoom>
          <BedBack x={1180} />
          <Deer x={1180} y={880} size={420} eyes={frame > reply ? "happy" : frame > opened ? "open" : "closed"} headTilt={frame > opened ? 0 : 10} mouthOpen={talking(frame, reply, reply + 40)} pose={frame > reply ? "wave" : "down"} />
          <BedFront x={1180} />
          <Zzz x={1300} y={480} on={frame < morning} />
          <Otter x={move(frame, 0, soft, 150, 530)} y={900} size={500} walk={frame < soft ? 0.6 : 0} eyes={frame > reply ? "happy" : "open"} mouthOpen={talking(frame, morning, morning + 32)} />
          <Bubble x={560} y={470} text={{ en: "Good morning.", es: "Buenos días." }} pop={frame < reply ? popAt(frame, morning, 12) : 0} width={470} fontSize={54} />
          <Bubble x={1260} y={440} text={{ en: "Good morning!", es: "¡Buenos días!" }} pop={popAt(frame, reply, 12)} width={480} fontSize={54} />
          <Sparkles x={1180} y={620} on={frame > opened && frame < down} r={260} />
        </TowerRoom>
      </Camera>
    );
  }
  return (
    <Camera from={1} to={1.05}>
      <Hall party={false}>
        <Deer who="king" x={380} y={890} size={500} eyes="closed" pose={frame > yawned ? "stretch" : "down"} mouthOpen={frame > yawned && frame < stirred + 20 ? 1 : 0} headTilt={frame > yawned ? -6 : -14} />
        <Cook x={960} y={890} size={480} eyes={frame > stirred ? "open" : "closed"} pose={frame > stirred ? "wave" : "down"} />
        <Friend species="cat" x={1520} y={900} size={430} eyes={frame > cat ? "happy" : "closed"} pose={frame > cat ? "cheer" : "stand"} mouthOpen={frame > cat && frame < cat + 30 ? 0.8 : 0} />
        <Zzz x={1010} y={450} on={frame < stirred} />
        <Zzz x={1580} y={540} on={frame < cat} seed={3} />
        <Shout x={420} y={300} text={{ en: "Yaaawn!", es: "¡Aaaah!" }} pop={popAt(frame, yawned + 4, 10)} />
        <Shout x={1520} y={340} text={{ en: "Streeetch!", es: "¡Estiiira!" }} pop={popAt(frame, cat + 16, 10)} color={SB.dressDark} size={90} />
      </Hall>
    </Camera>
  );
};

/* ───────────────────────────── 9 · Everything is new ───────────────────────────── */

export const WondersScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const bird = cue("“What is that buzzing");
  const isDrone = cue("It was a drone");
  const why = cue("“Why is your mom");
  const call = cue("It was a video call");
  const box = cue("“And who is that");
  const robot = cue("A delivery robot");
  const phone = frame > why - 8 && frame < box - 8;
  const robotX = move(frame, box - 14, box + 30, 2150, 1420);
  return (
    <Camera from={1} to={1.05}>
      <Hall party={false}>
        <Deer x={580} y={900} size={520} eyes={frame > robot ? "happy" : "wide"} pose={frame > robot ? "cheer" : "down"} mouthOpen={talking(frame, bird, isDrone - 8) + talking(frame, why, call - 8) + talking(frame, box, robot - 8)} />
        <Otter x={960} y={900} size={430} eyes="happy" holding={frame > bird && frame < why ? "remote" : null} />
        {frame < why - 8 ? <Drone x={1420 + Math.sin(frame / 12) * 160} y={360 + Math.cos(frame / 16) * 60} s={1.3} /> : null}
        <Shout x={1500} y={180} text={{ en: "A drone!", es: "¡Un dron!" }} pop={frame < why - 8 ? popAt(frame, isDrone + 6, 10) : 0} color={SB.tunicDark} />
        {phone ? (
          <div style={{ position: "absolute", left: 1270, top: 130, width: 460, height: 660, borderRadius: 60, background: SB.device, scale: `${popAt(frame, why - 8, 12)}` }}>
            <div style={{ position: "absolute", left: 24, top: 40, width: 412, height: 580, borderRadius: 36, background: SB.screen, overflow: "hidden" }}>
              <Otter x={206} y={590} size={460} mum pose="wave" eyes="happy" mouthOpen={talking(frame, call, call + 40)} />
            </div>
          </div>
        ) : null}
        <Shout x={1500} y={850} text={{ en: "Video call!", es: "¡Videollamada!" }} pop={phone ? popAt(frame, call + 6, 10) : 0} color={SB.roseDark} size={80} />
        {frame > box - 14 ? <Robot x={robotX} y={900} size={520} /> : null}
        <Shout x={1420} y={420} text={{ en: "Breakfast!", es: "¡Desayuno!" }} pop={popAt(frame, robot + 24, 10)} />
      </Hall>
    </Camera>
  );
};

/* ───────────────────────────── 10 · One more invitation ───────────────────────────── */

export const SorryScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const arrived = cue("she made sure it arrived");
  const came = cue("Fairy Bramble came");
  const sorry = cue("“I’m sorry");
  const cake = cue("“Come and have");
  const all = cue("And they all ate");
  const env = interpolate(frame, [10, arrived], [0, 1], { ...clamp, easing: easeInOut });
  const fly = interpolate(frame, [came, came + 34], [0, 1], { ...clamp, easing: easeOut });
  return (
    <Camera from={1} to={1.05}>
      <Hall>
        {frame < came ? <Tablet x={960} y={720} size={520} sent={frame > arrived + 6} /> : null}
        {env > 0 && env < 1 && frame < came ? <Envelope x={960 + env * 760} y={470 - Math.sin(env * Math.PI) * 260} s={1.8} rot={env * 20} /> : null}
        <Shout x={1420} y={260} text={{ en: "Delivered!", es: "¡Entregada!" }} pop={frame < came ? popAt(frame, arrived + 10, 10) : 0} color="#2E8C4A" />
        <Deer x={470} y={900} size={500} eyes="happy" pose={frame > cake && frame < all ? "reach" : "down"} mouthOpen={talking(frame, cake, cake + 40)} />
        <Otter x={180} y={900} size={360} eyes="happy" />
        {frame > came ? (
          <>
            <BigCake x={960} y={910} size={430} />
            <Fairy x={interpolate(fly, [0, 1], [2100, 1420])} y={790} size={430} color={SB.plum} old flip eyes={frame > cake ? "happy" : "open"} frown={frame > sorry && frame < cake} wand={false} mouthOpen={talking(frame, sorry, sorry + 55)} />
            <Deer who="king" x={1700} y={890} size={360} eyes="happy" pose={frame > all ? "cheer" : "down"} />
          </>
        ) : null}
        <Bubble x={1330} y={440} text={{ en: "Sorry about the long nap!", es: "¡Perdón por la siesta!" }} pop={frame < cake ? popAt(frame, sorry, 12) : 0} width={560} fontSize={50} tail="left" />
        <Bubble x={520} y={450} text={{ en: "Have some cake!", es: "¡Come pastel!" }} pop={frame < all ? popAt(frame, cake, 12) : 0} width={480} fontSize={52} />
        <Heart x={960} y={380} size={170} beat={frame > all ? Math.abs(Math.sin((frame - all) / 8)) : 0} />
        <Sparkles x={960} y={690} on={frame > all} r={300} />
      </Hall>
    </Camera>
  );
};

/* ───────────────────────────── 11 · The moral ───────────────────────────── */

export const MoralScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const t = useT();
  const card = interpolate(frame, [0, 18], [0, 1], { ...clamp, easing: easeOut });
  const body = interpolate(frame, [cue("be kind"), cue("be kind") + 16], [0, 1], clamp);
  const echo = interpolate(frame, [cue("And when it’s"), cue("And when it’s") + 16], [0, 1], clamp);
  const end = popAt(frame, cue("The end!"), 14);
  return (
    <Outside night={0.85} lit grow={1} hedgeHeight={0.3} open={0.7}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 70 }}>
        <div style={{ width: 1260, background: C.cream, borderRadius: 64, padding: "38px 90px", textAlign: "center", boxShadow: "0 16px 0 rgba(30,25,70,0.25)", scale: `${interpolate(card, [0, 1], [0.7, 1])}`, opacity: card }}>
          <div style={{ fontSize: 56, fontWeight: 700, color: SB.roseDark, marginBottom: 14 }}>{t({ en: "The Moral of the Story", es: "La moraleja del cuento" })}</div>
          <div style={{ fontSize: 66, fontWeight: 600, color: C.ink, lineHeight: 1.2, textWrap: "balance", opacity: body }}>{t({ en: "Be kind, and don’t leave anyone out.", es: "Sé bondadoso y no dejes a nadie fuera." })}</div>
          <div style={{ marginTop: 18, fontSize: 44, fontWeight: 500, color: SB.dressDark, lineHeight: 1.25, textWrap: "balance", opacity: echo }}>{t({ en: "At bedtime, let your screens sleep too!", es: "¡A la hora de dormir, las pantallas descansan!" })}</div>
        </div>
        <div style={{ marginTop: 24, fontSize: 116, fontWeight: 700, color: SB.gold, scale: `${interpolate(end, [0, 0.7, 1], [0, 1.15, 1])}`, rotate: `${Math.sin(frame / 12) * 3}deg`, WebkitTextStroke: `14px ${C.ink}`, paintOrder: "stroke fill" }}>
          {t({ en: "The End", es: "Fin" })}
        </div>
      </AbsoluteFill>
      <Deer x={420} y={1060} size={340} pose={end > 0 ? "wave" : "down"} eyes="happy" />
      <Otter x={660} y={1060} size={300} eyes="happy" />
      <Fairy x={1300} y={1040} size={260} color={SB.plum} old eyes="happy" wand={false} />
      <Tablet x={1520} y={1060} size={300} asleep />
      <Zzz x={1590} y={820} on={frame > cue("let your screens")} />
    </Outside>
  );
};
