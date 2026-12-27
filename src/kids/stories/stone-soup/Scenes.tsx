/**
 * Stone Soup: one component per story beat. Each runs inside its own <Sequence>, so
 * `useCurrentFrame()` is scene-local; beats are cued to phrases in the narration.
 */

import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Bubble, C, Camera, Heart, Sparkle, clamp, cueFrame, easeInOut, easeOut, popAt, useT, type Localized } from "../../kit";
import { Board, CargoBike, GROUND_Y, Pot, Robot, Stone, Street, Table, Veg, type Food, type HouseSpec } from "./Backgrounds";
import { Critter } from "./Characters";
import type { Scene } from "./story";

type SceneProps = { scene: Scene };

const useCue = (scene: Scene) => {
  const { fps } = useVideoConfig();
  return (p: string) => cueFrame(scene, p, fps);
};

const talking = (frame: number, from: number, to: number) => (frame > from && frame < to ? 0.35 + Math.sin(frame / 2.4) * 0.3 : 0);
const move = (frame: number, a: number, b: number, from: number, to: number) => interpolate(frame, [a, b], [from, to], { ...clamp, easing: easeInOut });

/** Big wobbly word ("Ping!", "Plop!"). */
export const Shout: React.FC<{ x: number; y: number; text: Localized; pop: number; color?: string; size?: number }> = ({ x, y, text, pop, color = "#D2446F", size = 110 }) => {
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
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Sparkle key={i} x={x + Math.cos(i * 1.05 + frame / 40) * r} y={y + Math.sin(i * 1.05 + frame / 40) * r} size={size} t={frame / 5 + i} color={color} />
      ))}
    </>
  );
};

/** A food flying in an arc from (x0, y0) into the pot at (x1, y1) between `at` and `at + 24`. */
const Toss: React.FC<{ kind: Food; at: number; x0: number; y0: number; x1: number; y1: number; size?: number }> = ({ kind, at, x0, y0, x1, y1, size = 130 }) => {
  const frame = useCurrentFrame();
  const u = interpolate(frame, [at, at + 24], [0, 1], clamp);
  if (frame < at || u >= 1) return null;
  return <Veg kind={kind} x={x0 + (x1 - x0) * u} y={y0 + (y1 - y0) * u - Math.sin(u * Math.PI) * 240} size={size} rot={u * 360} />;
};

const Title: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 90 }}>
      <div style={{ background: C.cream, borderRadius: 64, padding: "26px 90px 36px", boxShadow: "0 16px 0 rgba(30,25,70,0.25)", scale: `${interpolate(frame, [0, 16], [0.6, 1], { ...clamp, easing: easeOut })}`, opacity: interpolate(frame, [0, 8], [0, 1], clamp), fontSize: 140, fontWeight: 700, color: "#D2446F" }}>{text}</div>
    </AbsoluteFill>
  );
};

/* 1 · Title */
export const TitleScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const t = useT();
  return (
    <Camera from={1} to={1.05}>
      <Street>
        <Critter species="raccoon" x={520} y={950} size={560} pose={frame > 36 ? "wave" : "down"} eyes="happy" />
        <Pot x={1090} y={960} size={500} soup={1} bits={5} />
        <Critter species="rabbit" x={1530} y={940} size={400} eyes="happy" seed={2} />
        <Critter species="frog" x={1780} y={950} size={320} eyes="happy" seed={4} />
        <Title text={t({ en: "Stone Soup", es: "La Sopa de Piedra" })} />
      </Street>
    </Camera>
  );
};

/* 2 · Ollie arrives */
export const ArriveScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const had = cue("He had a big pot");
  const stone = cue("and one smooth");
  const tummy = cue("But his tummy");
  const nothing = cue("and he had nothing");
  const rideEnd = had - 8;
  const x = move(frame, 0, rideEnd, -320, 700);
  const riding = frame < rideEnd;
  return (
    <Camera from={1} to={1.05}>
      <Street>
        <CargoBike x={riding ? x : 440} y={GROUND_Y + 40} turn={riding ? frame * 9 : 0} />
        {riding ? (
          <Critter species="raccoon" x={x - 100} y={GROUND_Y - 40} size={360} eyes="happy" pose="reach" />
        ) : (
          <>
            <Critter species="raccoon" x={move(frame, rideEnd, rideEnd + 20, 640, 920)} y={GROUND_Y + 40} size={520} eyes={frame > nothing ? "sad" : frame > tummy ? "wide" : "happy"} pose={frame > tummy ? "hold" : frame > stone ? "reach" : "wave"} headTilt={frame > nothing ? -10 : 0} mouthOpen={frame > tummy && frame < nothing ? 0.3 : 0} />
            {frame < tummy ? (
              <>
                <Pot x={1520} y={GROUND_Y + 40} size={420 * popAt(frame, had, 12)} boil={0} />
                <Shout x={1520} y={420} text={{ en: "Big pot!", es: "¡Ollota!" }} pop={frame < stone ? popAt(frame, had + 8, 10) : 0} size={90} color="#4F6FB0" />
                {frame > stone ? <Stone x={1190} y={620} size={260 * popAt(frame, stone, 12)} /> : null}
                <Sparkles x={1190} y={540} on={frame > stone} r={150} />
              </>
            ) : (
              <>
                <Shout x={1360} y={440} text={{ en: "Grumble…", es: "Grrr…" }} pop={popAt(frame, tummy + 8, 10)} color="#7A4FA8" size={130} />
                <Shout x={1420} y={620} text={{ en: "Grrr, rumble!", es: "¡Gruu, gruu!" }} pop={popAt(frame, tummy + 30, 10)} color="#D9822F" size={90} />
              </>
            )}
          </>
        )}
      </Street>
    </Camera>
  );
};

/* 3 · Closed doors */
export const DoorsScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const ring = cue("rang the first");
  const rabbit = cue("“Sorry,” said Mrs. Rabbit");
  const bear = cue("“Sorry,” said Mr. Bear");
  const frog = cue("“Sorry,” said little Frog");
  const shut = cue("And click");
  const opens = [
    interpolate(frame, [rabbit - 10, rabbit + 4, shut, shut + 8], [0, 1, 1, 0], clamp),
    interpolate(frame, [bear - 10, bear + 4, shut + 14, shut + 22], [0, 1, 1, 0], clamp),
    interpolate(frame, [frog - 10, frog + 4, shut + 28, shut + 36], [0, 1, 1, 0], clamp),
  ];
  const houses: HouseSpec[] = [
    { x: 360, wall: "#F5B9A8", roof: "#C8595E", door: "#6E74C9", open: opens[0] },
    { x: 960, wall: "#A9D3E8", roof: "#4F7DB0", door: "#E9925A", open: opens[1] },
    { x: 1560, wall: "#CBE3A6", roof: "#5E9A62", door: "#B07AD8", open: opens[2] },
  ];
  const ox = frame < bear - 24 ? move(frame, 0, ring, -100, 590) : frame < frog - 24 ? move(frame, bear - 24, bear, 590, 1190) : frame < shut ? move(frame, frog - 24, frog, 1190, 1785) : move(frame, shut + 36, shut + 70, 1785, 960);
  const walking = (frame < ring) || (frame > bear - 24 && frame < bear) || (frame > frog - 24 && frame < frog) || (frame > shut + 36 && frame < shut + 70);
  const bubbles: [number, number, number, Localized][] = [
    [rabbit, bear - 6, 360, { en: "Only carrots!", es: "¡Solo zanahorias!" }],
    [bear, frog - 6, 960, { en: "Only potatoes!", es: "¡Solo papas!" }],
    [frog, shut, 1560, { en: "Only one tomato!", es: "¡Solo un tomate!" }],
  ];
  const sizes = [360, 400, 330];
  return (
    <Camera from={1} to={1.04}>
      <Street houses={houses} evening={frame > shut ? 0.4 : 0}>
        {(["rabbit", "bear", "frog"] as const).map((s, i) => (opens[i] > 0.5 ? <Critter key={s} species={s} x={houses[i].x - 6} y={866} size={sizes[i]} eyes="sad" mouthOpen={talking(frame, bubbles[i][0], bubbles[i][0] + 50)} seed={i} /> : null))}
        <Critter species="raccoon" x={ox} y={GROUND_Y + 60} size={390} pose={frame > ring - 6 && frame < ring + 30 ? "ring" : "down"} eyes={frame > shut ? "sad" : frame > rabbit + 20 ? "open" : "happy"} walk={walking ? 0.8 : 0} headTilt={frame > shut + 50 ? -10 : 0} flip={frame > shut + 36 && frame < shut + 70} />
        <Shout x={520} y={340} text={{ en: "Ding dong!", es: "¡Din don!" }} pop={frame < rabbit - 4 ? popAt(frame, ring, 10) : 0} color="#D9822F" size={100} />
        {bubbles.map(([a, b, x, text]) => (
          <Bubble key={x} x={x} y={430} text={text} pop={frame < b ? popAt(frame, a + 6, 10) : 0} width={520} tail={x > 1200 ? "right" : "left"} />
        ))}
        {[0, 1, 2].map((i) => (
          <Shout key={i} x={houses[i].x} y={330} text={{ en: "Click!", es: "¡Clic!" }} pop={popAt(frame, shut + 4 + i * 14, 8)} color="#7A4FA8" size={120} />
        ))}
      </Street>
    </Camera>
  );
};

/* 4 · The stone goes in */
export const StoneScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const t = useT();
  const fill = cue("He filled his pot");
  const stove = cue("set it on his");
  const plop = cue("plopped in");
  const post = cue("Then he posted");
  const ping = cue("Ping! Ping!");
  const drop = interpolate(frame, [plop, plop + 20], [0, 1], clamp);
  const board = frame < ping ? popAt(frame, post, 12) : 1 - popAt(frame, ping, 8);
  return (
    <Camera from={1} to={1.05}>
      <Street evening={0.2}>
        <Critter species="raccoon" x={560} y={GROUND_Y + 40} size={540} eyes="happy" pose={frame > post && frame < ping ? "hold" : frame > ping ? "cheer" : frame > plop - 10 && frame < plop + 30 ? "reach" : frame < fill ? "cheer" : "down"} mouthOpen={talking(frame, 14, fill - 8)} />
        <Pot x={1100} y={GROUND_Y + 40} size={520} boil={frame > stove + 20 ? 1 : 0} />
        {frame > fill && frame < stove ? (
          <svg width={1920} height={1080} style={{ position: "absolute" }}>
            {Array.from({ length: 10 }).map((_, i) => {
              const u = ((frame + i * 4) % 30) / 30;
              return <circle key={i} cx={1100 + Math.sin(i * 3) * 40} cy={240 + u * 400} r={18} fill="#6FC2E8" />;
            })}
          </svg>
        ) : null}
        {frame > plop - 20 && drop < 1 ? <Stone x={1100} y={350 + drop * drop * 320} size={220} /> : null}
        <Shout x={1100} y={300} text={{ en: "Plop!", es: "¡Plop!" }} pop={frame < post ? popAt(frame, plop + 18, 10) : 0} color="#2E7FB0" size={140} />
        <Bubble x={620} y={340} text={{ en: "Stone soup!", es: "¡Sopa de piedra!" }} pop={frame < fill ? popAt(frame, 16, 12) : 0} width={520} />
        <Board x={1300} y={370} s={board} />
        {frame > ping ? (
          <>
            {[{ x: 300, y: 300 }, { x: 960, y: 230 }, { x: 1620, y: 320 }].map((p, i) => (
              <Shout key={i} x={p.x} y={p.y} text={t({ en: "Ping!", es: "¡Ping!" })} pop={popAt(frame, ping + i * 14, 8)} color="#D2446F" size={130} />
            ))}
            <Sparkles x={960} y={520} on r={520} />
          </>
        ) : null}
      </Street>
    </Camera>
  );
};

/* 5 · Carrots */
export const CarrotScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const sip = cue("Ollie took a sip");
  const almost = cue("“Mmm");
  const better = cue("“It would be");
  const have = cue("“I have carrots");
  const hopped = cue("and she hopped");
  const plip = cue("Plip");
  const back = plip - 30;
  const rx = frame < hopped ? move(frame, 0, 24, 2100, 1560) : frame < back - 30 ? move(frame, hopped, hopped + 28, 1560, 2150) : move(frame, back - 30, back, 2150, 1500);
  const hopping = frame < 24 || (frame > hopped && frame < hopped + 28) || (frame > back - 30 && frame < back);
  return (
    <Camera from={1} to={1.05}>
      <Street evening={0.3}>
        <Critter species="raccoon" x={500} y={GROUND_Y + 40} size={520} pose={frame > sip && frame < almost ? "hold" : frame > plip ? "cheer" : "stir"} eyes={frame > almost && frame < better ? "closed" : "happy"} mouthOpen={talking(frame, almost, have - 10)} />
        <Pot x={1000} y={GROUND_Y + 40} size={480} soup={move(frame, plip, plip + 50, 0, 0.4)} bits={frame > plip + 30 ? 1 : 0} />
        <Critter species="rabbit" x={rx} y={GROUND_Y + 30 - (hopping ? Math.abs(Math.sin(frame / 4)) * 90 : 0)} size={450} eyes={frame > have ? "happy" : "open"} pose={frame > have && frame < hopped ? "cheer" : frame > back ? "hold" : "down"} mouthOpen={talking(frame, have, hopped - 6)} />
        {frame > back && frame < plip ? <Veg kind="carrot" x={rx} y={GROUND_Y - 120} size={170} rot={-20} /> : null}
        <Toss kind="carrot" at={plip} x0={1500} y0={GROUND_Y - 120} x1={960} y1={640} size={170} />
        <Toss kind="carrot" at={plip + 14} x0={1500} y0={GROUND_Y - 120} x1={1040} y1={640} size={170} />
        <Bubble x={640} y={330} text={{ en: "Mmm, almost perfect!", es: "¡Mmm, casi perfecta!" }} pop={frame < better ? popAt(frame, almost, 12) : 0} width={680} />
        {frame > better && frame < have ? (
          <>
            <Bubble x={640} y={330} text={{ en: "Better with a carrot…", es: "Con una zanahoria…" }} pop={popAt(frame, better, 12)} width={680} />
            <Veg kind="carrot" x={1320} y={330} size={210 * popAt(frame, better + 20, 12)} rot={20} />
          </>
        ) : null}
        <Bubble x={1420} y={330} text={{ en: "I have carrots!", es: "¡Yo tengo!" }} pop={frame < hopped + 20 ? popAt(frame, have, 12) : 0} width={520} tail="right" />
        <Shout x={1000} y={360} text={{ en: "Plip, plop!", es: "¡Plip, plop!" }} pop={popAt(frame, plip + 8, 10)} color="#D9702A" size={130} />
      </Street>
    </Camera>
  );
};

/* 6 · Potatoes, tomato and salt */
export const PotatoScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const idea = cue("“A potato");
  const home = cue("Mr. Bear stomped");
  const basket = cue("with a whole basket");
  const frog = cue("Then little Frog");
  const robot = cue("and a delivery robot");
  const bx = frame < home + 8 ? move(frame, 0, 30, -250, 420) : frame < basket - 20 ? move(frame, home + 8, home + 30, 420, -300) : move(frame, basket - 20, basket + 6, -300, 420);
  const bits = frame > robot + 40 ? 4 : frame > frog + 30 ? 3 : frame > basket + 36 ? 2 : 1;
  return (
    <Camera from={1} to={1.05}>
      <Street evening={0.45} lights>
        <Critter species="bear" x={bx} y={GROUND_Y + 30} size={540} eyes={frame > basket ? "happy" : "open"} pose={frame > basket && frame < frog ? "hold" : "down"} walk={frame < 30 || (frame > home + 8 && frame < basket + 6) ? 0.7 : 0} />
        {frame > basket - 20 && frame < frog ? (
          <>
            {[-60, 0, 60].map((d) => (
              <Veg key={d} kind="potato" x={bx + d} y={GROUND_Y - 130 + Math.abs(d) / 6} size={120} />
            ))}
          </>
        ) : null}
        <Critter species="raccoon" x={880} y={GROUND_Y + 40} size={440} pose="stir" eyes="happy" mouthOpen={talking(frame, idea - 30, home - 8)} />
        <Pot x={1270} y={GROUND_Y + 40} size={460} soup={move(frame, basket, robot + 60, 0.4, 0.8)} bits={bits} />
        <Toss kind="potato" at={basket + 12} x0={450} y0={760} x1={1230} y1={640} />
        <Toss kind="potato" at={basket + 24} x0={450} y0={760} x1={1310} y1={640} />
        <Critter species="frog" x={move(frame, frog - 6, frog + 20, 2100, 1640)} y={GROUND_Y + 30 - (frame < frog + 20 ? Math.abs(Math.sin(frame / 4)) * 80 : 0)} size={340} eyes="happy" pose={frame > frog + 30 ? "cheer" : "hold"} seed={4} />
        {frame > frog && frame < frog + 24 ? <Veg kind="tomato" x={move(frame, frog - 6, frog + 20, 2100, 1640)} y={GROUND_Y - 80} size={130} /> : null}
        <Toss kind="tomato" at={frog + 24} x0={1640} y0={760} x1={1270} y1={640} />
        {frame > robot ? <Robot x={move(frame, robot, robot + 30, 2150, 1790)} y={GROUND_Y + 80} size={300} /> : null}
        <Toss kind="salt" at={robot + 32} x0={1780} y0={780} x1={1280} y1={640} size={110} />
        <Bubble x={900} y={340} text={{ en: "A potato would be lovely!", es: "¡Una papa quedaría rica!" }} pop={frame > idea && frame < home ? popAt(frame, idea, 12) : 0} width={760} />
        <Shout x={420} y={330} text={{ en: "Stomp, stomp!", es: "¡Pum, pum!" }} pop={frame < basket ? popAt(frame, home + 6, 10) : 0} color="#8E5E3E" size={90} />
        <Shout x={1270} y={350} text={{ en: "Beep! Salt!", es: "¡Bip! ¡Sal!" }} pop={popAt(frame, robot + 30, 10)} color="#2E8C6A" size={100} />
      </Street>
    </Camera>
  );
};

/* 7 · The whole street */
export const EveryoneScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const corn = cue("One brought corn");
  const peas = cue("another brought peas");
  const bread = cue("and someone brought");
  const turtle = cue("Even shy old Turtle");
  const stir = cue("Everyone took a turn");
  const smell = cue("and the soup smelled");
  const tx = move(frame, turtle - 10, turtle + 60, 2100, 1620);
  return (
    <Camera from={1.04} to={1}>
      <Street evening={0.55} lights>
        <Critter species="duck" x={move(frame, corn - 24, corn, -200, 250)} y={GROUND_Y + 20} size={360} eyes="happy" pose={frame > stir ? "cheer" : "hold"} seed={1} />
        {frame < corn + 30 && frame > corn - 24 ? <Veg kind="corn" x={move(frame, corn - 24, corn, -200, 250)} y={GROUND_Y - 70} size={140} /> : null}
        <Critter species="fox" x={move(frame, peas - 24, peas, -200, 520)} y={GROUND_Y + 40} size={420} eyes="happy" pose={frame > stir ? "wave" : "hold"} seed={3} />
        {frame < peas + 30 && frame > peas - 24 ? <Veg kind="peas" x={move(frame, peas - 24, peas, -200, 520)} y={GROUND_Y - 70} size={150} /> : null}
        <Critter species="raccoon" x={790} y={GROUND_Y + 40} size={430} pose={frame > stir ? "cheer" : "stir"} eyes="happy" />
        <Pot x={1120} y={GROUND_Y + 40} size={480} soup={0.9} bits={frame > turtle + 90 ? 7 : frame > peas + 50 ? 6 : 5} />
        <Critter species="rabbit" x={1380} y={GROUND_Y + 10} size={400} eyes="happy" pose={frame > stir ? "stir" : "down"} flip />
        <Critter species="bear" x={1800} y={GROUND_Y - 30} size={420} eyes="happy" pose={frame > bread && frame < turtle ? "hold" : "down"} />
        {frame > bread ? <Veg kind="bread" x={1800} y={GROUND_Y - 120} size={200 * popAt(frame, bread, 12)} /> : null}
        {frame > turtle - 10 ? (
          <>
            <Critter species="turtle" x={tx} y={GROUND_Y + 80} size={330} eyes={frame > turtle + 70 ? "happy" : "open"} pose="hold" seed={6} />
            {frame < turtle + 84 ? <Veg kind="parsley" x={tx} y={GROUND_Y - 10} size={120} /> : null}
          </>
        ) : null}
        <Toss kind="corn" at={corn + 30} x0={250} y0={780} x1={1080} y1={640} />
        <Toss kind="peas" at={peas + 30} x0={520} y0={780} x1={1160} y1={640} />
        <Toss kind="parsley" at={turtle + 84} x0={1620} y0={890} x1={1140} y1={640} size={110} />
        <Bubble x={1620} y={560} text={{ en: "Just a little parsley.", es: "Solo un poquito." }} pop={frame < stir ? popAt(frame, turtle + 50, 12) : 0} width={600} tail="right" />
        <Shout x={1120} y={330} text={{ en: "Mmm!", es: "¡Mmm!" }} pop={popAt(frame, smell, 10)} color="#FFC93F" size={160} />
        <Heart x={960} y={260} size={150} beat={frame > smell + 10 ? Math.abs(Math.sin((frame - smell) / 8)) : 0} />
      </Street>
    </Camera>
  );
};

/* 8 · The feast */
export const FeastScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const best = cue("“The best soup");
  const all = cue("“All that");
  const wink = cue("Ollie winked");
  const started = cue("“The stone just");
  const made = cue("“You all made");
  const give = move(frame, wink + 8, wink + 40, 0, 1);
  const guests = (
    <>
      <Critter species="bear" x={300} y={GROUND_Y - 40} size={470} eyes="happy" pose={frame > best && frame < all ? "cheer" : "hold"} mouthOpen={talking(frame, best, all - 8)} />
      <Critter species="rabbit" x={650} y={GROUND_Y - 40} size={400} eyes="happy" seed={2} pose={frame > made ? "cheer" : "hold"} />
      <Critter species="raccoon" x={1010} y={GROUND_Y - 40} size={440} eyes={frame > wink && frame < wink + 24 ? "closed" : "happy"} pose={frame > wink && frame < started ? "reach" : frame > made ? "cheer" : "hold"} mouthOpen={talking(frame, started, made + 40)} />
      <Critter species="frog" x={1380} y={GROUND_Y - 40} size={380} eyes={frame > all && frame < started ? "wide" : "happy"} seed={4} pose={frame > wink + 34 ? "cheer" : "down"} mouthOpen={talking(frame, all, wink - 8)} />
      <Critter species="turtle" x={1690} y={GROUND_Y - 30} size={360} eyes="happy" seed={6} />
    </>
  );
  return (
    <Camera from={1} to={1.06}>
      <Street evening={0.7} lights>
        {guests}
        <Table y={GROUND_Y - 80} />
        {[210, 520, 860, 1240, 1560, 1750].map((x) => (
          <Veg key={x} kind="bowl" x={x} y={GROUND_Y - 100} size={130} />
        ))}
        {frame > wink ? <Stone x={1040 + give * 340} y={GROUND_Y - 150 - Math.sin(give * Math.PI) * 280} size={170} /> : null}
        <Sparkles x={1380} y={GROUND_Y - 200} on={give >= 1 && frame < made} r={130} size={44} />
        <Bubble x={470} y={330} text={{ en: "The best soup ever!", es: "¡La mejor sopa!" }} pop={frame < all ? popAt(frame, best, 12) : 0} width={620} />
        <Bubble x={1380} y={360} text={{ en: "All that from a stone?", es: "¿Con una piedra?" }} pop={frame < wink ? popAt(frame, all, 12) : 0} width={680} tail="right" />
        <Bubble x={960} y={330} text={{ en: "The stone just got us started.", es: "La piedra solo empezó." }} pop={frame < made ? popAt(frame, started, 12) : 0} width={860} />
        <Bubble x={960} y={330} text={{ en: "You all made the soup!", es: "¡La sopa es de todos!" }} pop={popAt(frame, made, 12)} width={700} />
        <Heart x={1560} y={250} size={130} beat={frame > made ? Math.abs(Math.sin((frame - made) / 8)) : 0} />
      </Street>
    </Camera>
  );
};

/* 9 · The moral */
export const MoralScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const t = useT();
  const card = interpolate(frame, [0, 18], [0, 1], { ...clamp, easing: easeOut });
  const body = interpolate(frame, [cue("when everyone"), cue("when everyone") + 16], [0, 1], clamp);
  const echo = interpolate(frame, [cue("So if you"), cue("So if you") + 16], [0, 1], clamp);
  const end = popAt(frame, cue("The end!"), 14);
  return (
    <Street evening={0.8} lights>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 110 }}>
        <div style={{ width: 1260, background: C.cream, borderRadius: 64, padding: "34px 90px", textAlign: "center", boxShadow: "0 16px 0 rgba(30,25,70,0.25)", scale: `${interpolate(card, [0, 1], [0.7, 1])}`, opacity: card }}>
          <div style={{ fontSize: 56, fontWeight: 700, color: "#D2446F", marginBottom: 14 }}>{t({ en: "The Moral of the Story", es: "La moraleja del cuento" })}</div>
          <div style={{ fontSize: 66, fontWeight: 600, color: C.ink, lineHeight: 1.2, textWrap: "balance", opacity: body }}>{t({ en: "When everyone shares a little, there’s plenty for all.", es: "Si todos comparten un poquito, alcanza para todos." })}</div>
          <div style={{ marginTop: 16, fontSize: 44, fontWeight: 500, color: "#2E8C6A", opacity: echo }}>{t({ en: "Only one carrot? Bring it along!", es: "¿Solo una zanahoria? ¡Tráela!" })}</div>
        </div>
        <div style={{ marginTop: 16, fontSize: 108, fontWeight: 700, color: "#FFC93F", scale: `${interpolate(end, [0, 0.7, 1], [0, 1.15, 1])}`, rotate: `${Math.sin(frame / 12) * 3}deg`, WebkitTextStroke: `14px ${C.ink}`, paintOrder: "stroke fill" }}>{t({ en: "The End", es: "Fin" })}</div>
      </AbsoluteFill>
      <Critter species="bear" x={260} y={1050} size={380} eyes="happy" />
      <Critter species="rabbit" x={550} y={1050} size={320} eyes="happy" seed={2} />
      <Critter species="raccoon" x={840} y={1050} size={340} eyes="happy" pose={end > 0 ? "wave" : "down"} />
      <Pot x={1120} y={1050} size={320} soup={1} bits={7} />
      <Critter species="frog" x={1390} y={1050} size={280} eyes="happy" seed={4} />
      <Critter species="turtle" x={1650} y={1050} size={300} eyes={end > 0 ? "closed" : "happy"} seed={6} />
    </Street>
  );
};
