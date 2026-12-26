/**
 * Cinderella — one component per story beat. Each runs inside its own <Sequence>,
 * so `useCurrentFrame()` is scene-local; beats are cued to phrases in the narration.
 */

import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Bubble, C, Camera, Heart, Sparkle, clamp, cueFrame, easeInOut, easeOut, popAt, useT, type Localized } from "../../kit";
import { Ballroom, Bicycle, Bucket, Carriage, Cushion, Garden, GROUND_Y, Invite, Kitchen, Pumpkin, Slipper, Steps, Street, Watch } from "./Backgrounds";
import { CD, Cat, Mouse, Owl, Pup } from "./Characters";
import type { Scene } from "./story";

type SceneProps = { scene: Scene };

const useCue = (scene: Scene) => {
  const { fps } = useVideoConfig();
  return (p: string) => cueFrame(scene, p, fps);
};

const talking = (frame: number, from: number, to: number) => (frame > from && frame < to ? 0.35 + Math.sin(frame / 2.4) * 0.3 : 0);
const move = (frame: number, a: number, b: number, from: number, to: number) => interpolate(frame, [a, b], [from, to], { ...clamp, easing: easeInOut });

/** Big wobbly word ("Ping!", "Beep!"). */
const Shout: React.FC<{ x: number; y: number; text: Localized; pop: number; color?: string; size?: number }> = ({ x, y, text, pop, color = "#D2446F", size = 110 }) => {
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

const Sparkles: React.FC<{ x: number; y: number; on: boolean; r?: number; color?: string; size?: number }> = ({ x, y, on, r = 130, color = "#FFD84A", size = 60 }) => {
  const frame = useCurrentFrame();
  if (!on) return null;
  return (
    <>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Sparkle key={i} x={x + Math.cos(i * 1.05 + frame / 40) * r} y={y + Math.sin(i * 1.05 + frame / 40) * r} size={size} t={frame / 5 + i} color={color} />
      ))}
    </>
  );
};

const Notes: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      {[0, 1, 2, 3].map((i) => {
        const u = ((frame + i * 26) % 104) / 104;
        return (
          <div key={i} style={{ position: "absolute", left: [240, 1640, 420, 1500][i] + Math.sin(u * 8) * 40, top: 620 - u * 400, fontSize: 96, color: "#FFF1B8", opacity: interpolate(u, [0, 0.2, 0.8, 1], [0, 1, 1, 0]) }}>
            {i % 2 ? "♪" : "♫"}
          </div>
        );
      })}
    </>
  );
};

/* ───────────────────────────── 1 · Title ───────────────────────────── */

export const TitleScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const t = useT();
  const pop = interpolate(frame, [0, 16], [0.6, 1], { ...clamp, easing: easeOut });
  return (
    <Camera from={1} to={1.05}>
      <Garden night>
        <Cat x={430} y={940} size={540} pose={frame > 36 ? "wave" : "down"} eyes="happy" />
        <Mouse x={730} y={945} size={190} />
        <Carriage x={1420} y={950} size={440} />
        <Owl x={1720} y={600} size={260} flying eyes="happy" />
        <Sparkles x={1420} y={740} on r={300} />
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 90 }}>
          <div style={{ background: C.cream, borderRadius: 64, padding: "26px 90px 36px", boxShadow: "0 16px 0 rgba(30,25,70,0.25)", scale: `${pop}`, opacity: interpolate(frame, [0, 8], [0, 1], clamp), fontSize: 140, fontWeight: 700, color: "#D2446F" }}>
            {t({ en: "Cinderella", es: "La Cenicienta" })}
          </div>
        </AbsoluteFill>
      </Garden>
    </Camera>
  );
};

/* ───────────────────────────── 2 · At home ───────────────────────────── */

export const HomeScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const step = cue("lived with");
  const names = cue("Tilly and Dot");
  const lounge = cue("While they lounged");
  const swept = cue("Cinderella swept");
  const mouse = cue("Her only helper");
  return (
    <Camera from={1} to={1.06}>
      <Kitchen>
        <Cat who="mother" x={1780} y={GROUND_Y - 10} size={470} opacity={popAt(frame, step, 12)} eyes="smug" seed={2} pose={frame > swept && frame < mouse ? "point" : "down"} flip />
        <Cushion x={1100} y={GROUND_Y - 20} color="#9C7BD0" />
        <Cushion x={1500} y={GROUND_Y - 20} color="#5DAE9A" />
        <Cat who="tilly" x={1100} y={GROUND_Y - 20} size={380} eyes={frame > lounge ? "closed" : "happy"} headTilt={frame > lounge ? -12 : 0} pose={frame > names && frame < lounge ? "wave" : "down"} seed={3} />
        <Cat who="dot" x={1500} y={GROUND_Y - 20} size={380} eyes={frame > lounge + 20 ? "closed" : "happy"} headTilt={frame > lounge ? 12 : 0} pose={frame > names + 16 && frame < lounge ? "wave" : "down"} seed={5} />
        <Bubble x={1040} y={470} text={{ en: "Tilly", es: "Tita" }} pop={frame < swept ? popAt(frame, names, 10) : 0} width={240} />
        <Bubble x={1560} y={470} text={{ en: "Dot", es: "Lola" }} pop={frame < swept ? popAt(frame, names + 16, 10) : 0} width={240} tail="right" />
        <Cat x={frame < swept ? 560 : 560 + Math.sin((frame - swept) / 24) * 90} y={GROUND_Y + 10} size={500} pose={frame > swept ? "sweep" : frame > 20 && frame < step ? "wave" : "down"} eyes={frame > mouse ? "happy" : "open"} walk={frame > swept && frame < mouse ? 0.4 : 0} />
        <Mouse x={move(frame, mouse - 8, mouse + 24, -150, 250)} y={GROUND_Y + 20} size={210} run={frame < mouse + 24} eyes={frame > mouse + 30 ? "happy" : "open"} />
        <Shout x={400} y={260} text={{ en: "Swish, swish!", es: "¡Fris, fras!" }} pop={frame < mouse ? popAt(frame, swept + 12, 10) : 0} color="#2E8C6A" size={90} />
        <Heart x={380} y={560} size={120} beat={frame > mouse + 40 ? Math.abs(Math.sin((frame - mouse) / 8)) : 0} />
      </Kitchen>
    </Camera>
  );
};

/* ───────────────────────────── 3 · The invitation ───────────────────────────── */

export const InviteScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const ping = cue("went ping");
  const ball = cue("“The palace");
  const except = cue("“Everyone except");
  const chores = cue("“You have chores");
  const off = cue("And off they went");
  const card = popAt(frame, ping, 14);
  const leave = move(frame, off, off + 70, 0, 1100);
  return (
    <Camera from={1} to={1.05}>
      <Kitchen>
        <Cat x={430} y={GROUND_Y + 10} size={510} eyes={frame > except ? "sad" : frame > ping ? "wide" : "open"} frown={frame > except} pose={frame > ball && frame < except ? "cheer" : "down"} headTilt={frame > except ? -8 : 0} />
        <Cat who="mother" x={1290 + leave} y={GROUND_Y} size={490} eyes="smug" mouthOpen={talking(frame, except, chores + 40)} pose={frame > except && frame < off ? "point" : "down"} walk={frame > off ? 0.8 : 0} flip={frame < off} />
        <Cat who="tilly" x={1560 + leave} y={GROUND_Y + 20} size={360} eyes="happy" walk={frame > off ? 1 : 0} seed={3} pose={frame > off ? "cheer" : "down"} />
        <Cat who="dot" x={1760 + leave} y={GROUND_Y + 30} size={360} eyes="happy" walk={frame > off ? 1 : 0} seed={5} pose={frame > off ? "cheer" : "down"} />
        <Shout x={960} y={140} text="Ping!" pop={frame < ball + 20 ? popAt(frame, ping, 10) : 0} size={140} />
        {card > 0 && frame < except ? <Invite x={960} y={470} s={card} /> : null}
        <Bubble x={1220} y={420} text={{ en: "Everyone except you!", es: "¡Todos menos tú!" }} pop={frame < chores ? popAt(frame, except, 12) : 0} width={640} tail="left" />
        <Bubble x={1220} y={420} text={{ en: "You have chores.", es: "Tienes quehaceres." }} pop={frame < off ? popAt(frame, chores, 12) : 0} width={620} tail="left" />
      </Kitchen>
    </Camera>
  );
};

/* ───────────────────────────── 4 · The fairy godmother ───────────────────────────── */

export const GodmotherScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const sigh = cue("and sighed");
  const whoosh = cue("Whoosh!");
  const owl = cue("a round old owl");
  const everyone = cue("“Everyone means");
  const bring = cue("“Now, bring me");
  const fly = interpolate(frame, [whoosh, whoosh + 36], [0, 1], { ...clamp, easing: easeOut });
  return (
    <Camera from={1.02} to={1.07}>
      <Kitchen evening={1}>
        <Cat x={620} y={GROUND_Y + 10} size={510} eyes={frame > everyone ? "happy" : frame > whoosh ? "wide" : "sad"} frown={frame < whoosh} headTilt={frame < whoosh ? (frame > sigh ? -12 : -6) : 0} pose={frame > bring + 20 ? "cheer" : "down"} />
        <Mouse x={300} y={GROUND_Y + 20} size={200} eyes={frame > whoosh ? "happy" : "open"} />
        <Shout x={620} y={300} text={{ en: "Sigh…", es: "Ay…" }} pop={frame < whoosh ? popAt(frame, sigh, 10) : 0} color={CD.royal} />
        {frame > whoosh ? <Owl x={interpolate(fly, [0, 1], [2150, 1340])} y={interpolate(fly, [0, 1], [300, 870])} size={520} flying eyes={frame > everyone ? "happy" : "open"} casting={frame > bring} mouthOpen={talking(frame, everyone, bring - 10) + talking(frame, bring, bring + 50)} /> : null}
        <Shout x={1000} y={260} text={{ en: "Whoosh!", es: "¡Fiuuu!" }} pop={frame < owl + 30 ? popAt(frame, whoosh + 6, 10) : 0} color="#FFC93F" size={140} />
        <Sparkles x={1340} y={580} on={frame > whoosh && frame < everyone} r={300} />
        <Bubble x={1240} y={370} text={{ en: "Everyone means everyone!", es: "¡Todos quiere decir todos!" }} pop={frame < bring ? popAt(frame, everyone, 12) : 0} width={760} tail="left" />
        <Bubble x={1240} y={370} text={{ en: "Bring me a pumpkin!", es: "¡Tráeme una calabaza!" }} pop={popAt(frame, bring, 12)} width={680} tail="left" />
        {frame > bring + 24 ? <Pumpkin x={960} y={GROUND_Y + 20} size={260 * popAt(frame, bring + 24, 12)} /> : null}
      </Kitchen>
    </Camera>
  );
};

/* ───────────────────────────── 5 · The magic ───────────────────────────── */

export const MagicScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const grew = cue("The pumpkin grew");
  const drive = cue("that could drive");
  const gown = cue("Her apron turned");
  const slippers = cue("and on her feet");
  const home = cue("“Be home by midnight");
  const ends = cue("“That’s when");
  const alarm = cue("So Cinderella set");
  const grow = interpolate(frame, [grew, grew + 30], [0, 1], { ...clamp, easing: easeOut });
  return (
    <Camera from={1} to={1.05}>
      <Garden night>
        {grow < 0.5 ? (
          <Pumpkin x={1330} y={GROUND_Y + 20} size={interpolate(grow, [0, 0.5], [260, 520])} />
        ) : (
          <Carriage x={1360 + (frame > drive && frame < gown ? Math.sin((frame - drive) / 9) * 70 : 0)} y={GROUND_Y + 30} size={interpolate(grow, [0.5, 1], [520, 640])} rolling={frame > drive && frame < gown} />
        )}
        <Sparkles x={1340} y={620} on={frame > 6 && frame < gown} r={360} size={90} />
        <Shout x={1340} y={180} text={{ en: "Tap, tap, swirl!", es: "¡Toc, toc, a girar!" }} pop={frame < grew + 40 ? popAt(frame, 6, 10) : 0} color="#FFC93F" />
        <Shout x={1360} y={180} text={{ en: "Beep beep!", es: "¡Bip bip!" }} pop={frame < gown ? popAt(frame, drive + 20, 10) : 0} color="#FFC93F" />
        <Cat x={650} y={GROUND_Y + 20} size={540} gown={frame > gown + 8} eyes={frame > gown ? "happy" : "wide"} pose={frame > gown + 8 && frame < home ? "cheer" : frame > alarm ? "hold" : "down"} />
        <Sparkles x={650} y={GROUND_Y - 220} on={frame > gown - 8 && frame < slippers + 30} r={260} />
        <Owl x={250} y={GROUND_Y} size={400} casting={frame < slippers + 20} eyes={frame > alarm ? "happy" : "open"} mouthOpen={talking(frame, home, ends - 8) + talking(frame, ends, ends + 45)} />
        {frame > slippers && frame < home ? (
          <>
            <svg width={1920} height={1080} style={{ position: "absolute" }}>
              <circle cx={1060} cy={420} r={220 * popAt(frame, slippers, 12)} fill={CD.royal} stroke="#fff" strokeWidth={14} />
            </svg>
            <Slipper x={975} y={420} size={190 * popAt(frame, slippers + 4, 12)} />
            <Slipper x={1145} y={440} size={190 * popAt(frame, slippers + 12, 12)} />
          </>
        ) : null}
        <Bubble x={300} y={430} text={{ en: "Be home by midnight!", es: "¡Vuelve a medianoche!" }} pop={frame < alarm ? popAt(frame, home, 12) : 0} width={660} tail="left" />
        {frame > alarm ? <Watch x={1000} y={400} s={0.9 * popAt(frame, alarm, 12)} /> : null}
      </Garden>
    </Camera>
  );
};

/* ───────────────────────────── 6 · The ball ───────────────────────────── */

export const BallScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const prince = cue("Prince Theo");
  const dance = cue("asked her to dance");
  const twirl = cue("They twirled");
  const books = cue("and talked about");
  const fun = cue("Cinderella had never");
  const spin = frame > twirl && frame < books ? Math.sin((frame - twirl) / 14) : 0;
  const sway = frame > dance ? Math.sin(frame / 14) * 30 : 0;
  return (
    <Camera from={1.04} to={1}>
      <Ballroom>
        <Notes />
        <Cat who="tilly" x={180} y={830} size={270} eyes="happy" seed={3} />
        <Cat who="dot" x={1760} y={830} size={270} eyes="happy" seed={5} />
        <Cat x={760 + sway + spin * 120} y={GROUND_Y + 20} size={520} gown eyes={frame > twirl ? "happy" : "open"} flip={spin > 0.6} pose={frame > fun ? "cheer" : frame > dance ? "reach" : "down"} mouthOpen={talking(frame, books + 20, books + 50)} />
        <Pup x={frame < dance ? move(frame, prince - 10, prince + 30, 2100, 1180) : 1180 + sway - spin * 120} y={GROUND_Y + 20} size={520} walk={frame < prince + 30 ? 0.8 : 0} eyes={frame > twirl ? "happy" : "open"} pose={frame > fun ? "cheer" : frame > dance ? "reach" : "down"} flip mouthOpen={talking(frame, dance, dance + 36) + talking(frame, books, books + 20)} />
        <Bubble x={1220} y={360} text={{ en: "Shall we dance?", es: "¿Bailamos?" }} pop={frame < twirl ? popAt(frame, dance, 12) : 0} width={480} tail="left" />
        <Shout x={960} y={320} text={{ en: "Twirl!", es: "¡Vueltas!" }} pop={frame < books ? popAt(frame, twirl + 6, 10) : 0} color="#FFC93F" />
        {frame > books && frame < fun ? (
          <svg width={1920} height={1080} style={{ position: "absolute" }}>
            <g style={{ scale: `${popAt(frame, books, 12)}`, transformOrigin: "960px 340px" }}>
              <path d="M 960 270 Q 860 230 760 270 L 760 430 Q 860 390 960 430 Q 1060 390 1160 430 L 1160 270 Q 1060 230 960 270 Z" fill={C.cream} stroke="#D2446F" strokeWidth={16} strokeLinejoin="round" />
              <path d="M 960 270 L 960 430 M 800 300 L 920 300 M 800 340 L 920 340 M 1000 300 L 1120 300 M 1000 340 L 1120 340" stroke={C.ink} strokeWidth={8} strokeLinecap="round" />
            </g>
          </svg>
        ) : null}
        <Heart x={960 + sway} y={330} size={190} beat={frame > fun ? Math.abs(Math.sin((frame - fun) / 8)) : 0} />
        <Sparkles x={960} y={620} on={frame > twirl} r={460} />
      </Ballroom>
    </Camera>
  );
};

/* ───────────────────────────── 7 · Midnight ───────────────────────────── */

export const MidnightScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const buzzing = cue("Her watch was");
  const midnight = cue("Midnight!");
  const go = cue("“I have to go");
  const hurry = cue("She hurried");
  const slip = cue("and one glass slipper");
  const pop = cue("Pop!");
  const ran = cue("so she ran");
  if (frame < hurry) {
    return (
      <Camera from={1.02} to={1.1}>
        <Ballroom>
          <Cat x={430} y={GROUND_Y + 30} size={580} gown eyes="wide" mouthOpen={talking(frame, midnight, hurry)} pose={frame > go ? "wave" : "down"} />
          <Pup x={1570} y={GROUND_Y + 20} size={450} eyes={frame > go ? "wide" : "happy"} flip />
          <Watch x={1060} y={500} s={1.15} ring />
          <Shout x={1060} y={170} text={{ en: "Beep! Beep!", es: "¡Bip! ¡Bip!" }} pop={frame < midnight ? popAt(frame, 2, 10) : 0} size={150} />
          <Shout x={1060} y={170} text={{ en: "Midnight!", es: "¡Medianoche!" }} pop={popAt(frame, Math.max(midnight, buzzing + 10), 10)} size={150} />
          <Bubble x={470} y={340} text={{ en: "I have to go!", es: "¡Me tengo que ir!" }} pop={popAt(frame, go, 12)} width={500} />
        </Ballroom>
      </Camera>
    );
  }
  if (frame < pop) {
    const run = interpolate(frame, [hurry, pop], [0, 1], clamp);
    const x = 420 + run * 1100;
    const y = 600 + Math.min(1, run * 1.6) * 340;
    return (
      <Camera from={1} to={1.04}>
        <Steps>
          <Pup x={340} y={600} size={330} eyes="wide" pose="wave" />
          <Cat x={x} y={y} size={440} gown walk={1} eyes="open" pose="cheer" />
          {frame > slip ? (
            <>
              <Slipper x={720} y={700} size={200} rot={move(frame, slip, slip + 20, -90, -8)} />
              <Sparkles x={720} y={700} on r={140} />
            </>
          ) : null}
          <Shout x={960} y={330} text={{ en: "Oops! My slipper!", es: "¡Uy! ¡Mi zapatilla!" }} pop={popAt(frame, slip + 8, 10)} color="#FFC93F" size={100} />
        </Steps>
      </Camera>
    );
  }
  const x = frame < ran ? 760 : move(frame, ran, ran + 90, 760, 1500);
  return (
    <Camera from={1} to={1.04}>
      <Garden night>
        <Pumpkin x={1100} y={GROUND_Y + 10} size={250 * popAt(frame, pop, 12) + 40} />
        <Shout x={1100} y={420} text={{ en: "Pop!", es: "¡Plop!" }} pop={frame < ran + 10 ? popAt(frame, pop, 10) : 0} color="#FFC93F" size={140} />
        <Sparkles x={1100} y={780} on={frame < ran} r={240} />
        <Cat x={x} y={GROUND_Y + 40} size={480} eyes="happy" walk={frame > ran ? 1 : 0} pose={frame > ran + 30 ? "cheer" : "down"} mouthOpen={frame > ran + 40 ? 0.5 + Math.sin(frame / 3) * 0.3 : 0} />
        <Mouse x={x - 300} y={GROUND_Y + 50} size={190} run={frame > ran} eyes="happy" />
        <Shout x={960} y={250} text={{ en: "Hee hee!", es: "¡Ji ji!" }} pop={popAt(frame, ran + 36, 10)} color="#FFF1B8" />
      </Garden>
    </Camera>
  );
};

/* ───────────────────────────── 8 · The search ───────────────────────────── */

export const SearchScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const basket = cue("with the slipper");
  const want = cue("“I want to find");
  const knock = cue("And he knocked");
  if (frame < knock) {
    const x = move(frame, 0, basket + 30, -300, 900) + Math.max(0, frame - want) * 0.7;
    const y = GROUND_Y + 30;
    return (
      <Camera from={1} to={1.04}>
        <Street scroll={frame * 1.2}>
          <Pup x={x - 60} y={y - 120} size={420} eyes="happy" pose="reach" mouthOpen={talking(frame, want, knock - 20)} />
          <Bicycle x={x} y={y} turn={frame * 9} />
          <Slipper x={x + 176} y={y - 262} size={130} />
          <Sparkles x={x + 176} y={y - 262} on={frame > basket} r={100} size={44} />
          <Bubble x={x + 40} y={430} text={{ en: "Where is my new friend?", es: "¿Dónde está mi amiga?" }} pop={popAt(frame, want, 12)} width={720} />
        </Street>
      </Camera>
    );
  }
  const k = frame - knock;
  return (
    <Camera from={1.05} to={1.12}>
      <Street>
        <Bicycle x={320} y={GROUND_Y + 40} turn={0} />
        <Slipper x={496} y={GROUND_Y - 222} size={130} />
        <Pup x={move(frame, knock, knock + 20, 700, 1010)} y={GROUND_Y + 30} size={420} eyes="happy" pose="point" walk={k < 20 ? 0.6 : 0} />
        {[0, 1, 2].map((i) => (
          <Shout key={i} x={1240 + i * 150} y={300 + i * 110} text={{ en: "Knock!", es: "¡Toc!" }} pop={popAt(frame, knock + 16 + i * 12, 8)} color="#D9822F" size={90} />
        ))}
      </Street>
    </Camera>
  );
};

/* ───────────────────────────── 9 · The slipper fits ───────────────────────────── */

export const TryScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const tilly = cue("Tilly squeezed");
  const dot = cue("and Dot squished");
  const no = cue("but the slipper");
  const then = cue("Then Cinderella");
  const fit = cue("It fit perfectly");
  const pocket = cue("And from her apron");
  const other = cue("she took out");
  // The prince stays in the middle while the slipper travels: Tilly, then Dot, then Cinderella.
  const slipX = frame < then ? move(frame, dot - 8, dot + 10, 440, 810) : move(frame, then, fit, 810, 1545);
  const slipY = frame < then ? GROUND_Y - 14 : GROUND_Y - 14 - Math.sin(move(frame, then, fit, 0, 1) * Math.PI) * 330;
  const squish = frame > tilly && frame < then ? Math.sin(frame / 2.2) * 14 : 0;
  return (
    <Camera from={1} to={1.05}>
      <Kitchen>
        <Cat who="tilly" x={320 + (frame > tilly && frame < dot ? squish : 0)} y={GROUND_Y} size={430} eyes={frame > then ? "wide" : frame > tilly ? "closed" : "open"} frown={frame > no && frame < then} seed={3} pose={frame > tilly && frame < dot ? "hold" : "down"} />
        <Cat who="dot" x={700 + (frame > dot && frame < then ? squish : 0)} y={GROUND_Y} size={430} eyes={frame > then ? "wide" : frame > dot ? "closed" : "open"} frown={frame > no && frame < then} seed={5} pose={frame > dot && frame < then ? "hold" : "down"} />
        <Pup x={1130} y={GROUND_Y + 10} size={420} eyes={frame > fit ? "happy" : frame > no && frame < then ? "wide" : "open"} pose={frame > fit ? "cheer" : "reach"} flip={frame < then} />
        <Cat x={1600} y={GROUND_Y + 10} size={500} eyes={frame > fit ? "happy" : "open"} pose={frame > other ? "cheer" : frame > pocket ? "hold" : "down"} />
        {frame < fit ? (
          <Slipper x={slipX} y={slipY} size={170} />
        ) : (
          <>
            <Slipper x={1650} y={GROUND_Y - 2} size={150} />
            <Sparkles x={1620} y={GROUND_Y - 20} on={frame < pocket + 10} r={150} />
          </>
        )}
        {frame > other ? (
          <>
            <Slipper x={1600} y={move(frame, other, other + 20, 700, 320)} size={260 * popAt(frame, other, 12)} />
            <Sparkles x={1600} y={320} on r={180} />
          </>
        ) : null}
        <Shout x={360} y={300} text={{ en: "Squeeze!", es: "¡Aprieta!" }} pop={frame < then ? popAt(frame, tilly, 10) : 0} color="#7A4FA8" />
        <Shout x={820} y={380} text={{ en: "Squish!", es: "¡Empuja!" }} pop={frame < then ? popAt(frame, dot, 10) : 0} color="#2E8C4A" />
        <Shout x={960} y={170} text={{ en: "Too small!", es: "¡No entra!" }} pop={frame < then ? popAt(frame, no + 8, 10) : 0} />
        <Shout x={960} y={230} text={{ en: "It fits!", es: "¡Le queda!" }} pop={frame < other ? popAt(frame, fit, 10) : 0} color="#D9822F" size={150} />
      </Kitchen>
    </Camera>
  );
};

/* ───────────────────────────── 10 · Kindness ───────────────────────────── */

export const KindScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const sorry = cue("“We’re sorry");
  const smiled = cue("Cinderella smiled");
  const next = cue("“You can come");
  const first = cue("“But first");
  const from = cue("And from then on");
  const chores = frame > first + 20;
  return (
    <Camera from={1} to={1.05}>
      <Kitchen>
        <Cat who="tilly" x={1240} y={GROUND_Y} size={430} eyes={chores ? "happy" : frame > next ? "open" : "sad"} frown={frame < next} headTilt={frame < next ? -12 : 0} pose={chores ? "sweep" : frame > next ? "cheer" : "down"} mouthOpen={talking(frame, sorry, smiled - 8)} seed={3} />
        <Cat who="dot" x={1640} y={GROUND_Y} size={430} eyes={chores ? "happy" : frame > next ? "open" : "sad"} frown={frame < next} headTilt={frame < next ? 12 : 0} pose={chores ? "hold" : frame > next ? "cheer" : "down"} mouthOpen={talking(frame, sorry + 4, smiled - 8)} seed={5} />
        {chores ? <Bucket x={1650} y={GROUND_Y + 10} /> : null}
        <Cat x={560} y={GROUND_Y + 10} size={500} eyes={frame > smiled ? "happy" : "open"} pose={chores ? "sweep" : frame > next ? "reach" : "down"} mouthOpen={talking(frame, next, first - 8) + talking(frame, first, first + 60)} />
        <Mouse x={260} y={GROUND_Y + 20} size={200} eyes="happy" run={chores} />
        <Bubble x={1320} y={430} text={{ en: "We’re sorry!", es: "¡Perdón!" }} pop={frame < next ? popAt(frame, sorry, 12) : 0} width={460} />
        <Bubble x={640} y={400} text={{ en: "Come to the next ball!", es: "¡Vengan al próximo baile!" }} pop={frame < first ? popAt(frame, next, 12) : 0} width={680} />
        <Bubble x={640} y={400} text={{ en: "First, chores together!", es: "¡Primero, todas a limpiar!" }} pop={frame < from ? popAt(frame, first, 12) : 0} width={700} />
        <Heart x={960} y={360} size={200} beat={frame > from ? Math.abs(Math.sin((frame - from) / 8)) : 0} />
        <Sparkles x={960} y={640} on={chores} r={520} color="#fff" />
      </Kitchen>
    </Camera>
  );
};

/* ───────────────────────────── 11 · The moral ───────────────────────────── */

export const MoralScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const t = useT();
  const card = interpolate(frame, [0, 18], [0, 1], { ...clamp, easing: easeOut });
  const body = interpolate(frame, [cue("kindness shines"), cue("kindness shines") + 16], [0, 1], clamp);
  const echo = interpolate(frame, [cue("And when your"), cue("And when your") + 16], [0, 1], clamp);
  const end = popAt(frame, cue("The end!"), 14);
  return (
    <Garden night palace={false}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 70 }}>
        <div style={{ width: 1260, background: C.cream, borderRadius: 64, padding: "38px 90px", textAlign: "center", boxShadow: "0 16px 0 rgba(30,25,70,0.25)", scale: `${interpolate(card, [0, 1], [0.7, 1])}`, opacity: card }}>
          <div style={{ fontSize: 56, fontWeight: 700, color: "#D2446F", marginBottom: 14 }}>{t({ en: "The Moral of the Story", es: "La moraleja del cuento" })}</div>
          <div style={{ fontSize: 66, fontWeight: 600, color: C.ink, lineHeight: 1.2, textWrap: "balance", opacity: body }}>{t({ en: "Kindness shines brighter than any gown.", es: "La bondad brilla más que cualquier vestido." })}</div>
          <div style={{ marginTop: 18, fontSize: 44, fontWeight: 500, color: "#2E8C6A", lineHeight: 1.25, textWrap: "balance", opacity: echo }}>{t({ en: "When your bedtime alarm beeps, off to sleep!", es: "¡Cuando suene tu alarma, a dormir!" })}</div>
        </div>
        <div style={{ marginTop: 24, fontSize: 116, fontWeight: 700, color: "#FFC93F", scale: `${interpolate(end, [0, 0.7, 1], [0, 1.15, 1])}`, rotate: `${Math.sin(frame / 12) * 3}deg`, WebkitTextStroke: `14px ${C.ink}`, paintOrder: "stroke fill" }}>
          {t({ en: "The End", es: "Fin" })}
        </div>
      </AbsoluteFill>
      <Cat x={380} y={1050} size={360} gown pose={end > 0 ? "wave" : "down"} eyes="happy" />
      <Pup x={630} y={1050} size={320} eyes="happy" />
      <Cat who="tilly" x={1260} y={1050} size={280} eyes="happy" seed={3} />
      <Cat who="dot" x={1490} y={1050} size={280} eyes="happy" seed={5} />
      <Owl x={1720} y={1040} size={300} eyes={end > 0 ? "closed" : "happy"} />
      <Mouse x={850} y={1050} size={160} eyes="happy" />
    </Garden>
  );
};
