/**
 * The Frog Prince: one component per story beat. Each runs inside its own <Sequence>, so
 * `useCurrentFrame()` is scene-local; beats are cued to phrases in the narration.
 */

import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Bubble, C, Camera, Heart, Sparkle, clamp, cueFrame, easeInOut, easeOut, popAt, useT, type Localized } from "../../kit";
import { Cushion, DOOR_X, GROUND_Y, Garden, Hall, Noodles, POND_X, Splash, Submerged, Table, WATER_Y, WaterFront } from "./Backgrounds";
import { Ball, Frog, King, Poppy, Prince, Robot, Scooter } from "./Characters";
import type { Scene } from "./story";

type SceneProps = { scene: Scene };

const useCue = (scene: Scene) => {
  const { fps } = useVideoConfig();
  return (p: string) => cueFrame(scene, p, fps);
};

const talking = (frame: number, from: number, to: number) => (frame > from && frame < to ? 0.35 + Math.sin(frame / 2.4) * 0.3 : 0);
const move = (frame: number, a: number, b: number, from: number, to: number) => interpolate(frame, [a, b], [from, to], { ...clamp, easing: easeInOut });
const arc = (u: number, h: number) => Math.sin(u * Math.PI) * h;

/** Big wobbly word ("Splash!"). */
const Shout: React.FC<{ x: number; y: number; text: Localized; pop: number; color?: string; size?: number }> = ({ x, y, text, pop, color = "#D2446F", size = 110 }) => {
  const frame = useCurrentFrame();
  const t = useT();
  if (pop <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x - 450, top: y - 70, width: 900, textAlign: "center", whiteSpace: "nowrap", fontSize: size, fontWeight: 700, color, WebkitTextStroke: `12px ${C.cream}`, paintOrder: "stroke fill", scale: `${interpolate(pop, [0, 0.7, 1], [0, 1.2, 1])}`, rotate: `${Math.sin(frame / 5) * 4}deg` }}>
      {t(text)}
    </div>
  );
};

const Sparkles: React.FC<{ x: number; y: number; on: boolean; r?: number; color?: string; size?: number }> = ({ x, y, on, r = 130, color = "#FFD84A", size = 60 }) => {
  const frame = useCurrentFrame();
  if (!on) return null;
  return (
    <>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <Sparkle key={i} x={x + Math.cos(i * 0.785 + frame / 30) * r} y={y + Math.sin(i * 0.785 + frame / 30) * r} size={size} t={frame / 5 + i} color={color} />
      ))}
    </>
  );
};

/** A big close-up of Poppy's watch screen. */
const Watch: React.FC<{ x: number; y: number; pop: number; line: Localized }> = ({ x, y, pop, line }) => {
  const frame = useCurrentFrame();
  const t = useT();
  if (pop <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x - 230, top: y - 190, width: 460, height: 380, scale: `${interpolate(pop, [0, 0.7, 1], [0, 1.1, 1])}`, rotate: `${Math.sin(frame / 8) * 3}deg` }}>
      <div style={{ position: "absolute", left: 130, top: -46, width: 200, height: 472, borderRadius: 50, background: "#B07AD8" }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: 90, background: "#3E3560", border: "16px solid #FFC93F", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", color: "#fff", fontWeight: 700 }}>
        <div style={{ fontSize: 60, color: "#FFD84A" }}>{t({ en: "Promise ✓", es: "Promesa ✓" })}</div>
        <div style={{ fontSize: 46, lineHeight: 1.15, padding: "10px 30px" }}>{t(line)}</div>
      </div>
    </div>
  );
};

const Note: React.FC<{ x: number; y: number; at: number; color: string }> = ({ x, y, at, color }) => {
  const frame = useCurrentFrame();
  const u = interpolate(frame, [at, at + 50], [0, 1], clamp);
  if (u <= 0 || u >= 1) return null;
  return <div style={{ position: "absolute", left: x + Math.sin(u * 8) * 30, top: y - u * 220, fontSize: 110, fontWeight: 700, color, WebkitTextStroke: `8px ${C.cream}`, paintOrder: "stroke fill" }}>♪</div>;
};

const Title: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 80 }}>
      <div style={{ background: C.cream, borderRadius: 64, padding: "26px 90px 36px", boxShadow: "0 16px 0 rgba(30,25,70,0.25)", scale: `${interpolate(frame, [0, 16], [0.6, 1], { ...clamp, easing: easeOut })}`, opacity: interpolate(frame, [0, 8], [0, 1], clamp), fontSize: 140, fontWeight: 700, color: "#2E8C6A" }}>{text}</div>
    </AbsoluteFill>
  );
};

/* 1 · Title */
export const TitleScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const t = useT();
  return (
    <Camera from={1} to={1.05}>
      <Garden>
        <Poppy x={480} y={950} size={560} eyes="happy" pose="hold" />
        <Ball x={480} y={790} size={130} />
        <Frog x={1300} y={WATER_Y + 60} size={430} eyes="happy" pose={frame > 36 ? "wave" : "down"} />
        <WaterFront x={1300} y={WATER_Y + 16} w={240} />
        <Title text={t({ en: "The Frog Prince", es: "El Príncipe Rana" })} />
      </Garden>
    </Camera>
  );
};

/* 2 · The golden ball */
export const GardenScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const toy = cue("Her favorite toy");
  const t1 = cue("She tossed it up");
  const t2 = cue("and up, and up, right");
  const t3 = t2 + 24;
  const x = move(frame, 0, toy - 10, -200, 640);
  const toss = (at: number, len: number, h: number) => (frame >= at && frame < at + len ? arc((frame - at) / len, h) : 0);
  const h = toss(t1, 24, 250) + toss(t2, 24, 380) + toss(t3, 36, 500);
  return (
    <Camera from={1} to={1.04}>
      <Garden>
        <Poppy x={x} y={GROUND_Y + 30} size={520} eyes={h > 0 ? "wide" : "happy"} walk={frame < toy - 10 ? 0.7 : 0} pose={h > 60 ? "cheer" : "hold"} />
        <Ball x={x} y={GROUND_Y - 100 - h} size={120 * (1 + 0.25 * popAt(frame, toy, 10) * (1 - popAt(frame, toy + 30, 10)))} rot={frame > t1 ? frame * 8 : 0} />
        <Sparkles x={x} y={GROUND_Y - 100} on={frame > toy && frame < t1} r={130} size={50} />
        <Shout x={1100} y={300} text={{ en: "Wheee!", es: "¡Yupiii!" }} pop={popAt(frame, t2, 10)} color="#D9702A" size={130} />
      </Garden>
    </Camera>
  );
};

/* 3 · Splash */
export const SplashScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const splash = cue("splash");
  const oh = cue("“Oh no!”");
  const robot = cue("Her robot");
  const cant = cue("but robots");
  const beep = cue("“Beep");
  const u = interpolate(frame, [splash - 18, splash + 2], [0, 1], clamp);
  const rx = move(frame, robot - 24, cant - 10, 2150, 1760);
  return (
    <Camera from={1} to={1.05}>
      <Garden>
        <Poppy x={560} y={GROUND_Y + 30} size={520} eyes={frame > splash ? (frame > oh ? "sad" : "wide") : "happy"} pose={frame < splash - 18 ? "hold" : frame < robot ? "cheer" : "down"} mouthOpen={talking(frame, oh, robot - 4)} headTilt={frame > beep ? -8 : 0} />
        {u < 1 ? <Ball x={560 + u * (POND_X - 560)} y={GROUND_Y - 110 + u * (WATER_Y - GROUND_Y + 110) - arc(u, 450)} size={120} rot={frame * 10} /> : null}
        <Splash x={POND_X} t={interpolate(frame, [splash, splash + 26], [0, 1], clamp)} />
        <Shout x={POND_X} y={520} text={{ en: "SPLASH!", es: "¡SPLASH!" }} pop={frame < oh + 20 ? popAt(frame, splash, 10) : 0} color="#2E7FB0" size={170} />
        {frame > robot - 24 ? <Robot x={rx} y={GROUND_Y - 40} size={380} sad={frame > cant + 10} /> : null}
        <Bubble x={640} y={330} text={{ en: "Oh no!", es: "¡Ay, no!" }} pop={frame < robot ? popAt(frame, oh, 12) : 0} width={420} />
        <Bubble x={1680} y={430} text={{ en: "I can't swim!", es: "¡No sé nadar!" }} pop={frame < beep ? popAt(frame, cant, 12) : 0} width={520} tail="right" />
        <Bubble x={1680} y={430} text={{ en: "Beep. Sorry!", es: "Bip. ¡Lo siento!" }} pop={popAt(frame, beep, 12)} width={540} tail="right" />
      </Garden>
    </Camera>
  );
};

/* 4 · The promise */
export const DealScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const can = cue("“I can get it");
  const ifyou = cue("“if you promise");
  const share = cue("and share your");
  const promise = cue("“I promise!”");
  const tap = cue("and she tapped");
  const up = interpolate(frame, [6, 24], [260, 0], { ...clamp, easing: easeOut });
  return (
    <Camera from={1} to={1.05}>
      <Garden>
        <Poppy x={560} y={GROUND_Y + 30} size={520} eyes={frame < 20 ? "sad" : frame < promise ? "wide" : "happy"} pose={frame > tap ? "hold" : frame > promise ? "cheer" : "down"} mouthOpen={talking(frame, promise, tap - 4)} />
        <Submerged>
          <Frog x={POND_X} y={WATER_Y + 60 + up} size={430} eyes={frame > promise ? "happy" : "open"} pose={frame > share && frame < promise ? "wave" : frame > promise ? "cheer" : "down"} mouthOpen={talking(frame, can, promise - 8)} />
        </Submerged>
        <WaterFront x={POND_X} y={WATER_Y + 16} w={240} />
        <Splash x={POND_X} t={interpolate(frame, [8, 34], [0, 1], clamp)} />
        <Shout x={POND_X} y={380} text={{ en: "Pop!", es: "¡Plop!" }} pop={frame < can - 4 ? popAt(frame, 16, 10) : 0} color="#3C8A2E" size={140} />
        <Bubble x={1220} y={420} text={{ en: "I can get it!", es: "¡Yo la saco!" }} pop={frame < ifyou ? popAt(frame, can, 12) : 0} width={520} />
        <Bubble x={1220} y={420} text={{ en: "Will you be my friend?", es: "¿Serás mi amiga?" }} pop={frame > ifyou && frame < share ? popAt(frame, ifyou, 12) : 0} width={680} />
        <Bubble x={1220} y={420} text={{ en: "And share your supper?", es: "¿Y compartirás tu cena?" }} pop={frame > share && frame < promise ? popAt(frame, share, 12) : 0} width={700} />
        <Bubble x={640} y={330} text={{ en: "I promise!", es: "¡Lo prometo!" }} pop={frame < tap ? popAt(frame, promise, 12) : 0} width={500} />
        <Watch x={930} y={380} pop={popAt(frame, tap, 14)} line={{ en: "Supper with Fergus", es: "Cena con Fermín" }} />
      </Garden>
    </Camera>
  );
};

/* 5 · Zoom! */
export const RanScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const came = cue("Up came");
  const grab = cue("Poppy grabbed");
  const hopped = cue("hopped on");
  const zoom = cue("and zoomed");
  const wait = cue("“Wait for me!”");
  const back = cue("But Poppy");
  const dive = interpolate(frame, [4, 20], [0, 300], clamp);
  const rise = interpolate(frame, [came - 8, came + 8], [300, 0], clamp);
  const frogDown = frame < came - 8 ? dive : rise;
  const fly = interpolate(frame, [grab - 14, grab + 6], [0, 1], clamp);
  const on = frame >= hopped;
  const ride = move(frame, zoom, zoom + 70, 640, -500);
  const ballHome = { x: 640, y: GROUND_Y - 110 };
  return (
    <Camera from={1} to={1.04}>
      <Garden evening={frame > back}>
        {frame < hopped ? <Scooter x={640} y={GROUND_Y + 40} size={420} /> : null}
        {!on ? <Poppy x={440 + fly * 200} y={GROUND_Y + 30} size={500} eyes={frame > came ? "happy" : "open"} pose={fly >= 1 ? "hold" : "down"} /> : null}
        {on && ride > -480 ? (
          <>
            <Scooter x={ride} y={GROUND_Y + 40} size={420} spin={frame * 14} />
            <Poppy x={ride + 30} y={GROUND_Y - 10} size={440} eyes="happy" pose="reach" flip />
            <Ball x={ride + 90} y={GROUND_Y - 130} size={100} />
          </>
        ) : null}
        <Submerged>
          <Frog x={POND_X} y={WATER_Y + 60 + frogDown} size={430} eyes={frame > back ? "sad" : frame > zoom ? "wide" : "happy"} pose={frame > wait && frame < back ? "wave" : frame > came && frame < grab ? "cheer" : "down"} mouthOpen={talking(frame, wait, back - 10)} />
        </Submerged>
        {frame > came - 8 && frame < grab - 14 ? <Ball x={POND_X} y={WATER_Y - 340 + frogDown} size={130} /> : null}
        <WaterFront x={POND_X} y={WATER_Y + 16} w={240} />
        {frame >= grab - 14 && !on ? <Ball x={POND_X + fly * (ballHome.x - POND_X)} y={WATER_Y - 340 + fly * (ballHome.y - WATER_Y + 340) - arc(fly, 200)} size={120} rot={fly * 360} /> : null}
        <Splash x={POND_X} t={interpolate(frame, [8, 34], [0, 1], clamp)} />
        <Splash x={POND_X} t={interpolate(frame, [came - 4, came + 22], [0, 1], clamp)} />
        <Shout x={700} y={330} text={{ en: "Zoom!", es: "¡Fiuuu!" }} pop={frame < wait ? popAt(frame, zoom + 6, 10) : 0} color="#7A4FA8" size={160} />
        <Bubble x={1220} y={420} text={{ en: "Wait for me!", es: "¡Espérame!" }} pop={frame < back ? popAt(frame, wait, 12) : 0} width={540} />
        <Shout x={POND_X} y={360} text={{ en: "Oh…", es: "Ay…" }} pop={popAt(frame, back + 20, 10)} color="#4F6FB0" size={130} />
      </Garden>
    </Camera>
  );
};

/* 6 · Ping at supper */
export const SupperScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const ping = cue("ping!");
  const knock = cue("knock, knock, knock");
  const then = cue("Then came");
  const king = cue("The King");
  const says = cue("“A promise is");
  return (
    <Camera from={1} to={1.05}>
      <Hall knock={frame > knock && frame < knock + 50 ? 1 : 0}>
        <Poppy x={420} y={900} size={480} eyes={frame > ping ? (frame > says + 30 ? "happy" : "wide") : "happy"} pose={frame > ping && frame < then ? "reach" : "down"} />
        <King x={980} y={900} size={580} eyes={frame > king ? "happy" : "open"} mouthOpen={talking(frame, says, says + 70)} pose={frame > says ? "reach" : "down"} />
        <Table />
        <Noodles x={420} y={800} />
        <Noodles x={980} y={800} />
        <Shout x={240} y={260} text={{ en: "Ping!", es: "¡Ping!" }} pop={frame < then ? popAt(frame, ping, 10) : 0} size={130} />
        <Watch x={700} y={390} pop={frame < then ? popAt(frame, ping + 8, 14) : 0} line={{ en: "Supper with Fergus", es: "Cena con Fermín" }} />
        {[0, 1, 2].map((i) => (
          <Shout key={i} x={DOOR_X - 100 + i * 100} y={170 + (i % 2) * 90} text={{ en: "Knock!", es: "¡Toc!" }} pop={frame < king ? popAt(frame, knock + i * 14, 8) : 0} color="#8E5E3E" size={80} />
        ))}
        <Bubble x={920} y={300} text={{ en: "A promise is a promise.", es: "Una promesa es una promesa." }} pop={popAt(frame, says, 12)} width={760} />
      </Hall>
    </Camera>
  );
};

/* 7 · New friends */
export const FriendsScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const gave = cue("She gave Fergus");
  const half = cue("and half");
  const jokes = cue("He told funny");
  const sang = cue("and he sang");
  const soon = cue("Soon Poppy");
  const open = interpolate(frame, [10, 34], [0, 1], clamp);
  const hop = interpolate(frame, [30, gave + 6], [0, 1], clamp);
  const fx = DOOR_X + hop * (900 - DOOR_X);
  const fy = 830 - hop * 30 - Math.abs(Math.sin(hop * Math.PI * 3)) * 170;
  return (
    <Camera from={1} to={1.06}>
      <Hall open={open}>
        <Poppy x={420} y={900} size={480} eyes={frame > jokes + 20 ? "happy" : "open"} pose={frame > soon ? "cheer" : frame > gave && frame < jokes ? "reach" : "down"} mouthOpen={talking(frame, soon, soon + 90)} headTilt={frame > soon ? Math.sin(frame / 5) * 6 : 0} />
        <Table />
        <Noodles x={420} y={800} />
        {frame > gave ? <Cushion x={900} y={800} /> : null}
        {frame > 30 ? <Frog x={fx} y={fy} size={330} eyes={frame > half ? "happy" : "open"} pose={frame > sang ? "cheer" : frame > jokes ? "wave" : "down"} mouthOpen={talking(frame, jokes, soon)} headTilt={frame > sang && frame < soon ? Math.sin(frame / 6) * 8 : 0} /> : null}
        {frame > half ? <Noodles x={move(frame, half, half + 26, 420, 1180)} y={800} size={150} /> : null}
        <Bubble x={900} y={340} text={{ en: "Why are frogs so happy?", es: "¿Por qué salta la rana?" }} pop={frame > jokes && frame < sang - 20 ? popAt(frame, jokes, 12) : 0} width={760} />
        <Bubble x={900} y={340} text={{ en: "Because we’re hoppy!", es: "¡De pura alegría!" }} pop={frame >= sang - 20 && frame < sang ? popAt(frame, sang - 20, 8) : 0} width={760} />
        {frame > sang && frame < soon + 30 ? (
          <>
            <Shout x={900} y={300} text={{ en: "Rib-bit! Rib-bit!", es: "¡Croac, croac!" }} pop={popAt(frame, sang, 10)} color="#3C8A2E" size={110} />
            {[0, 1, 2, 3].map((i) => (
              <Note key={i} x={680 + i * 140} y={520} at={sang + i * 10} color={["#D2446F", "#4F6FB0", "#D9702A", "#7A4FA8"][i]} />
            ))}
          </>
        ) : null}
        <Shout x={420} y={300} text={{ en: "Hee hee!", es: "¡Ji, ji!" }} pop={popAt(frame, soon, 10)} size={130} />
        <Heart x={680} y={360} size={140} beat={frame > soon + 24 ? Math.abs(Math.sin((frame - soon) / 8)) : 0} />
      </Hall>
    </Camera>
  );
};

/* 8 · The spell breaks */
export const MagicScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const sorry = cue("“I'm sorry");
  const friend = cue("“You're my friend");
  const whoosh = cue("Whoosh!");
  const there = cue("and there stood");
  const silly = cue("A silly old spell");
  const change = there;
  const flash = interpolate(frame, [change - 10, change, change + 16], [0, 1, 0], clamp);
  const spin = interpolate(frame, [whoosh, change], [0, 1], clamp);
  return (
    <Camera from={1} to={1.06}>
      <Garden pond={false} evening>
        <Poppy x={560} y={950} size={540} eyes={frame > change ? "happy" : frame > whoosh ? "wide" : frame > friend ? "happy" : "sad"} pose={frame > silly ? "cheer" : frame > friend && frame < whoosh ? "reach" : "down"} mouthOpen={talking(frame, sorry, whoosh - 6)} />
        {frame < change ? (
          <Frog x={1220} y={950 - arc(spin, 130)} size={360} eyes={frame > friend ? "happy" : "open"} pose={frame > whoosh ? "cheer" : "down"} rotate={Math.sin(spin * Math.PI * 6) * 14} />
        ) : (
          <Prince x={1220} y={950} size={580} eyes="happy" pose={frame > change + 20 ? "wave" : "cheer"} />
        )}
        <Sparkles x={1220} y={680} on={frame > whoosh} r={frame < change ? 240 : 360} size={90} />
        <Sparkles x={1220} y={680} on={frame > whoosh && frame < change + 30} r={150} size={70} color="#fff" />
        <div style={{ position: "absolute", left: 1220 - 340, top: 680 - 340, width: 680, height: 680, borderRadius: 340, background: "#FFF8D6", opacity: flash, scale: `${0.4 + flash * 0.8}` }} />
        <Bubble x={640} y={340} text={{ en: "I'm sorry.", es: "Perdóname." }} pop={frame < friend ? popAt(frame, sorry, 12) : 0} width={480} />
        <Bubble x={640} y={340} text={{ en: "You're my friend.", es: "Eres mi amigo." }} pop={frame >= friend && frame < whoosh ? popAt(frame, friend, 12) : 0} width={620} />
        <Shout x={1220} y={250} text={{ en: "Whoosh!", es: "¡Fuuush!" }} pop={frame < silly ? popAt(frame, whoosh, 10) : 0} color="#7A4FA8" size={160} />
        <Shout x={960} y={220} text={{ en: "A prince!", es: "¡Un príncipe!" }} pop={popAt(frame, silly, 12)} color="#D2446F" size={150} />
        <Heart x={900} y={470} size={170} beat={frame > silly + 20 ? Math.abs(Math.sin((frame - silly) / 8)) : 0} />
      </Garden>
    </Camera>
  );
};

/* 9 · The moral */
export const MoralScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const t = useT();
  const card = interpolate(frame, [0, 18], [0, 1], { ...clamp, easing: easeOut });
  const body = interpolate(frame, [cue("always keep"), cue("always keep") + 16], [0, 1], clamp);
  const echo = interpolate(frame, [cue("And a kind"), cue("And a kind") + 16], [0, 1], clamp);
  const end = popAt(frame, cue("The end!"), 14);
  return (
    <Garden pond={false} evening>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 100 }}>
        <div style={{ width: 1260, background: C.cream, borderRadius: 64, padding: "34px 90px", textAlign: "center", boxShadow: "0 16px 0 rgba(30,25,70,0.25)", scale: `${interpolate(card, [0, 1], [0.7, 1])}`, opacity: card }}>
          <div style={{ fontSize: 56, fontWeight: 700, color: "#D2446F", marginBottom: 14 }}>{t({ en: "The Moral of the Story", es: "La moraleja del cuento" })}</div>
          <div style={{ fontSize: 68, fontWeight: 600, color: C.ink, lineHeight: 1.2, textWrap: "balance", opacity: body }}>{t({ en: "Always keep your promises.", es: "Cumple siempre tus promesas." })}</div>
          <div style={{ marginTop: 16, fontSize: 44, fontWeight: 500, color: "#2E8C6A", opacity: echo }}>{t({ en: "Kindness finds friends in surprising places.", es: "La bondad encuentra amigos donde menos esperas." })}</div>
        </div>
        <div style={{ marginTop: 16, fontSize: 108, fontWeight: 700, color: "#FFC93F", scale: `${interpolate(end, [0, 0.7, 1], [0, 1.15, 1])}`, rotate: `${Math.sin(frame / 12) * 3}deg`, WebkitTextStroke: `14px ${C.ink}`, paintOrder: "stroke fill" }}>{t({ en: "The End", es: "Fin" })}</div>
      </AbsoluteFill>
      <King x={360} y={1050} size={400} eyes="happy" />
      <Poppy x={760} y={1050} size={360} eyes="happy" pose={end > 0 ? "wave" : "down"} />
      <Ball x={960} y={1000} size={100} />
      <Prince x={1160} y={1050} size={370} eyes="happy" pose={end > 0 ? "wave" : "down"} seed={3} />
      <Robot x={1560} y={1050} size={330} />
    </Garden>
  );
};
