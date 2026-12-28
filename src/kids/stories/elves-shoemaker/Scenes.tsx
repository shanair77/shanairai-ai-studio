/**
 * The Elves and the Shoemaker: one component per story beat. Each runs inside its own
 * <Sequence>, so `useCurrentFrame()` is scene-local; beats are cued to phrases.
 */

import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Bubble, C, Camera, Heart, Sparkle, clamp, cueFrame, easeInOut, easeOut, popAt, useT, type Localized } from "../../kit";
import { Robot } from "../frog-prince/Characters";
import { BENCH_Y, Bench, Boxes, Cloth, Coin, FLOOR_Y, Pieces, Printer, Scissors, Shop, Sign, Soup } from "./Backgrounds";
import { Bea, Elf, Mo, Pair, Sneaker, type Style } from "./Characters";
import type { Scene } from "./story";

type SceneProps = { scene: Scene };

const useCue = (scene: Scene) => {
  const { fps } = useVideoConfig();
  return (p: string) => cueFrame(scene, p, fps);
};

const talking = (frame: number, from: number, to: number) => (frame > from && frame < to ? 0.35 + Math.sin(frame / 2.4) * 0.3 : 0);
const move = (frame: number, a: number, b: number, from: number, to: number) => interpolate(frame, [a, b], [from, to], { ...clamp, easing: easeInOut });
const arc = (u: number, h: number) => Math.sin(u * Math.PI) * h;

/** Big wobbly word ("Ta-da!"). */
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

const Sparkles: React.FC<{ x: number; y: number; on: boolean; r?: number; color?: string; size?: number }> = ({ x, y, on, r = 160, color = "#FFD84A", size = 60 }) => {
  const frame = useCurrentFrame();
  if (!on) return null;
  return (
    <>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <Sparkle key={i} x={x + Math.cos(i * 0.785 + frame / 30) * r} y={y + Math.sin(i * 0.785 + frame / 30) * r * 0.7} size={size} t={frame / 5 + i} color={color} />
      ))}
    </>
  );
};

const Note: React.FC<{ x: number; y: number; at: number; color: string }> = ({ x, y, at, color }) => {
  const frame = useCurrentFrame();
  const u = interpolate(frame, [at, at + 50], [0, 1], clamp);
  if (u <= 0 || u >= 1) return null;
  return <div style={{ position: "absolute", left: x + Math.sin(u * 8) * 30, top: y - u * 220, fontSize: 100, fontWeight: 700, color, WebkitTextStroke: `8px ${C.cream}`, paintOrder: "stroke fill" }}>♪</div>;
};

const SIGN: Localized = { en: "Mo's Sneakers", es: "Tenis Mateo" };

/* 1 · Title */
export const TitleScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const t = useT();
  return (
    <Camera from={1} to={1.05}>
      <Shop time="evening" clock={false}>
        <Bench />
        <Mo x={430} y={FLOOR_Y} size={540} eyes="happy" pose="wave" />
        <Elf who="tilly" x={940} y={BENCH_Y + 6} size={320} eyes="happy" pose={frame > 30 ? "wave" : "down"} />
        <Pair x={1170} y={BENCH_Y + 4} size={190} glow />
        <Elf who="tock" x={1420} y={BENCH_Y + 6} size={320} eyes="happy" pose={frame > 50 ? "cheer" : "down"} />
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 60 }}>
          <div style={{ background: C.cream, borderRadius: 64, padding: "24px 70px 34px", boxShadow: "0 16px 0 rgba(30,25,70,0.25)", scale: `${interpolate(frame, [0, 16], [0.6, 1], { ...clamp, easing: easeOut })}`, opacity: interpolate(frame, [0, 8], [0, 1], clamp), fontSize: 112, fontWeight: 700, color: "#D2446F", whiteSpace: "nowrap" }}>
            {t({ en: "The Elves and the Shoemaker", es: "Los Duendes y el Zapatero" })}
          </div>
        </AbsoluteFill>
      </Shop>
    </Camera>
  );
};

/* 2 · One last pair */
export const ShopScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const t = useT();
  const slow = cue("Business was slow");
  const eve = cue("One evening");
  const cut = cue("He cut the pieces");
  const yawn = cue("yawned");
  const bed = cue("and went to bed");
  const night = frame > bed + 20;
  const mx = frame < bed ? move(frame, 0, 45, -220, 520) : move(frame, bed, bed + 75, 520, -260);
  const snip = frame >= cut && frame < yawn;
  return (
    <Camera from={1} to={1.04}>
      <Shop time={night ? "night" : "evening"}>
        <Sign x={1490} y={180} text={t(SIGN)} />
        <Bench />
        {frame < cut + 20 ? <Cloth x={1150} /> : <Pieces x={1150} />}
        {snip ? <Scissors x={1270} y={BENCH_Y - 110} open={Math.abs(Math.sin(frame / 3))} /> : null}
        <Mo x={mx} y={FLOOR_Y} size={560} flip={frame > bed} walk={frame < 45 || frame > bed ? 0.6 : 0} eyes={frame >= yawn && frame < bed + 80 ? "closed" : frame > slow && frame < eve ? "sad" : "open"} pose={snip ? "reach" : "down"} mouthOpen={frame >= yawn && frame < bed ? 1 : 0} />
        <Bubble x={820} y={340} text={{ en: "No one today…", es: "Hoy no vino nadie…" }} pop={frame < eve ? popAt(frame, slow, 12) : 0} width={620} />
        <Bubble x={820} y={340} text={{ en: "Just one pair left.", es: "Solo queda un par." }} pop={frame >= eve && frame < cut ? popAt(frame, eve + 20, 12) : 0} width={660} />
        <Shout x={1420} y={460} text={{ en: "Snip, snip!", es: "¡Chas, chas!" }} pop={snip ? popAt(frame, cut, 10) : 0} color="#3F7FC0" />
        <Shout x={780} y={320} text={{ en: "Yaaawn!", es: "¡Ahhh!" }} pop={frame < bed + 30 ? popAt(frame, yawn, 10) : 0} color="#7A4FA8" size={130} />
        <Shout x={820} y={300} text={{ en: "Zzz…", es: "Zzz…" }} pop={popAt(frame, bed + 40, 14)} color="#4F6FB0" size={140} />
      </Shop>
    </Camera>
  );
};

/* 3 · A surprise */
export const MorningScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const there = cue("there on the table");
  const bright = cue("They were bright");
  const soles = cue("with soles");
  const good = cue("“My goodness!”");
  const who = cue("“Who made these?”");
  const pop = popAt(frame, there, 14);
  const mx = move(frame, 0, there, -220, 460);
  const grow = 1 + 0.15 * popAt(frame, bright, 14) - 0.15 * popAt(frame, good, 14);
  return (
    <Camera from={1} to={1.07}>
      <Shop time="morning">
        <Bench />
        {pop > 0 ? <Pair x={1150} y={BENCH_Y + 4} size={300 * interpolate(pop, [0, 0.7, 1], [0.1, 1.15, 1]) * grow} glow={frame > soles} /> : <Pieces x={1150} />}
        <Sparkles x={1150} y={BENCH_Y - 110} on={pop > 0} r={340} size={80} />
        <Mo x={mx} y={FLOOR_Y} size={560} walk={frame < there ? 0.6 : 0} eyes={frame > good ? "wide" : frame > there ? "wide" : "open"} pose={frame > good && frame < who ? "cheer" : frame > who ? "reach" : "down"} mouthOpen={talking(frame, good, good + 40) || talking(frame, who, who + 40) || (frame > there && frame < bright ? 0.8 : 0)} headTilt={frame > who ? -7 : 0} />
        <Shout x={1150} y={250} text={{ en: "Ta-da!", es: "¡Tarán!" }} pop={frame < soles ? popAt(frame, there + 6, 10) : 0} size={140} />
        <Shout x={1150} y={300} text={{ en: "Twinkle!", es: "¡Cling!" }} pop={frame < good ? popAt(frame, soles, 10) : 0} color="#D9952A" />
        <Bubble x={640} y={300} text={{ en: "My goodness!", es: "¡Cielos!" }} pop={frame < who ? popAt(frame, good, 12) : 0} width={540} />
        <Bubble x={640} y={300} text={{ en: "Who made these?", es: "¿Quién los hizo?" }} pop={popAt(frame, who, 12)} width={620} />
      </Shop>
    </Camera>
  );
};

/* 4 · Sold! */
export const SoldScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const bought = cue("and bought them");
  const coins = cue("With the coins");
  const next = cue("Next morning");
  const robot = cue("And a delivery robot");
  const bx = frame < coins ? move(frame, 0, bought - 8, 2150, 1640) : move(frame, coins, coins + 45, 1640, 2250);
  const has = frame >= bought;
  const two = popAt(frame, next + 6, 14);
  const rx = move(frame, robot - 20, robot + 40, 2150, 1720);
  return (
    <Camera from={1} to={1.04}>
      <Shop time={frame >= next - 14 && frame < next ? "night" : "morning"}>
        <Bench x={960} />
        {!has ? <Pair x={1150} y={BENCH_Y + 4} size={220} glow /> : null}
        <Mo x={330} y={FLOOR_Y} size={520} eyes={frame > bought ? "happy" : "open"} pose={frame > next ? "cheer" : frame > coins ? "hold" : "down"} />
        {frame < coins + 45 ? <Bea x={bx} y={FLOOR_Y} size={540} walk={frame < bought - 8 || frame > coins ? 0.9 : 0} flip={frame < bought - 8} eyes={frame > 30 ? "happy" : "wide"} pose={has ? "hold" : "down"} /> : null}
        {has && frame < coins + 45 ? <Pair x={bx} y={800} size={150} glow /> : null}
        {[0, 1, 2, 3, 4].map((i) => {
          const u = interpolate(frame, [bought + 8 + i * 5, bought + 34 + i * 5], [0, 1], clamp);
          return u > 0 && frame < next - 14 ? <Coin key={i} x={1500 + (420 + i * 80 - 1500) * u} y={720 + (BENCH_Y - 45 - 720) * u - arc(u, 330)} /> : null;
        })}
        {frame > coins + 40 && frame < next - 14 ? (
          <>
            <Cloth x={820} color="#3F8FD0" />
            <Cloth x={1100} color="#9A6BD0" />
          </>
        ) : null}
        {two > 0 ? (
          <>
            <Pair x={760} y={BENCH_Y + 4} size={210 * two} kind="red" glow />
            <Pair x={1180} y={BENCH_Y + 4} size={210 * two} kind="blue" glow />
          </>
        ) : null}
        {frame > robot - 20 ? <Robot x={rx} y={FLOOR_Y} size={400} /> : null}
        <Bubble x={1500} y={330} text={{ en: "I'll take them!", es: "¡Me los llevo!" }} pop={frame < coins ? popAt(frame, bought - 6, 12) : 0} width={540} tail="right" />
        <Shout x={960} y={300} text={{ en: "Two new pairs!", es: "¡Dos pares!" }} pop={frame < robot ? popAt(frame, next + 10, 10) : 0} size={130} />
        <Bubble x={1640} y={400} text={{ en: "Beep! Pick-up!", es: "¡Bip! ¡Pedido!" }} pop={popAt(frame, robot + 30, 12)} width={560} tail="right" />
      </Shop>
    </Camera>
  );
};

/* 5 · Night after night */
export const NightsScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const t = useT();
  const red = cue("Red sneakers");
  const blue = cue("blue sneakers");
  const stripes = cue("sneakers with stripes");
  const soon = cue("Soon the little shop");
  const supper = cue("and Mo had");
  const night = frame < red && Math.floor(frame / 16) % 2 === 1;
  const row: [Style, number, number][] = [["red", red, 1290], ["blue", blue, 1490], ["stripes", stripes, 1690]];
  const bx = move(frame, soon, soon + 34, 2150, 1420);
  const rx = move(frame, soon + 14, soon + 50, 2300, 1740);
  return (
    <Camera from={1} to={1.05}>
      <Shop time={frame >= supper ? "evening" : night ? "night" : "morning"}>
        <Sign x={1490} y={130} text={t(SIGN)} />
        {row.map(([kind, at, x]) => (frame >= at ? <Sneaker key={kind} x={x} y={332} size={145 * popAt(frame, at, 10)} kind={kind} glow /> : null))}
        <Bench x={760} />
        {frame >= red && frame < soon ? <Pair x={560} y={BENCH_Y + 4} size={190} kind="red" glow /> : null}
        {frame >= blue && frame < soon ? <Pair x={790} y={BENCH_Y + 4} size={190} kind="blue" glow /> : null}
        {frame >= stripes && frame < soon ? <Pair x={1020} y={BENCH_Y + 4} size={190} kind="stripes" glow /> : null}
        {frame >= supper ? <Soup x={640} /> : null}
        <Mo x={220} y={FLOOR_Y} size={500} eyes={frame > red ? "happy" : "wide"} pose={frame >= supper ? "reach" : frame > soon ? "wave" : "cheer"} />
        {frame > soon ? (
          <>
            <Bea x={bx} y={FLOOR_Y} size={500} walk={frame < soon + 34 ? 0.8 : 0} flip eyes="happy" pose="cheer" />
            <Robot x={rx} y={FLOOR_Y} size={340} />
          </>
        ) : null}
        <Shout x={940} y={360} text={{ en: "Red!", es: "¡Rojos!" }} pop={frame < blue ? popAt(frame, red, 8) : 0} color="#D8343C" size={150} />
        <Shout x={940} y={360} text={{ en: "Blue!", es: "¡Azules!" }} pop={frame >= blue && frame < stripes ? popAt(frame, blue, 8) : 0} color="#2E7FB0" size={150} />
        <Shout x={940} y={360} text={{ en: "Stripes!", es: "¡Con rayas!" }} pop={frame >= stripes && frame < soon ? popAt(frame, stripes, 8) : 0} color="#7A4FA8" size={150} />
        <Heart x={1000} y={420} size={160} beat={frame > soon + 30 && frame < supper ? Math.abs(Math.sin((frame - soon) / 8)) : 0} />
        <Shout x={900} y={360} text={{ en: "Mmm, soup!", es: "¡Mmm, sopa!" }} pop={popAt(frame, supper + 10, 10)} color="#D9702A" />
      </Shop>
    </Camera>
  );
};

/* 6 · Hiding */
export const HideScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const thank = cue("“I must say");
  const so = cue("So that night");
  const hid = cue("He hid behind");
  const tick = cue("Tick, tock.");
  const mx = move(frame, hid - 6, hid + 36, 760, 330);
  const hidden = frame > hid + 36;
  const peek = hidden ? move(frame, tick - 10, tick + 16, 0, 70) : 0;
  return (
    <Camera from={1} to={1.08}>
      <Shop time="night">
        <Bench />
        <Pieces x={1020} />
        <Cloth x={1340} color="#3F8FD0" />
        <Mo x={mx + peek} y={FLOOR_Y + (hidden ? 30 : 0)} size={540} walk={frame > hid - 6 && !hidden ? 0.6 : 0} flip={frame > hid - 6 && !hidden} eyes={hidden ? "wide" : frame > so ? "open" : "happy"} mouthOpen={talking(frame, thank, so - 14)} pose={frame < so ? "hold" : "down"} />
        <Boxes x={300} size={440} />
        <Bubble x={900} y={320} text={{ en: "I must say thank you.", es: "Tengo que dar las gracias." }} pop={frame < so ? popAt(frame, thank, 12) : 0} width={740} />
        <Shout x={820} y={360} text={{ en: "Tick…", es: "Tic…" }} pop={popAt(frame, tick, 8)} color="#FFC93F" size={130} />
        <Shout x={1100} y={300} text={{ en: "Tock…", es: "Tac…" }} pop={popAt(frame, tick + 22, 8)} color="#FFC93F" size={130} />
      </Shop>
    </Camera>
  );
};

/* 7 · Two tiny elves */
export const ElvesScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const tilly = cue("Tilly tapped");
  const out = cue("and out came");
  const tock = cue("Tock stitched");
  const sang = cue("They sang");
  const feet = cue("But their feet");
  const noses = cue("and their noses");
  const hopIn = (from: number, delay: number) => {
    const u = interpolate(frame, [delay, delay + 50], [0, 1], clamp);
    return { x: 2100 + (from - 2100) * u, y: BENCH_Y + 6 - Math.abs(Math.sin(u * Math.PI * 3)) * 130 * (1 - u * 0.4) };
  };
  const a = hopIn(820, 6);
  const b = hopIn(1420, 16);
  const cold = frame > feet;
  const singing = frame > sang && frame < feet;
  return (
    <Camera from={1} to={1.08}>
      <Shop time="night">
        <Bench x={1120} w={960} />
        {frame < sang ? <Printer x={1020} t={interpolate(frame, [out - 20, out + 20], [0, 1], clamp)} /> : <Printer x={1020} t={1} />}
        {[0, 1, 2].map((i) => {
          const u = interpolate(frame, [out + i * 12, out + 26 + i * 12], [0, 1], clamp);
          return u > 0 && u < 1 ? <div key={i} style={{ position: "absolute", left: 960 + u * 80 * (i - 1), top: 620 - arc(u, 260), width: 120, height: 42, borderRadius: 22, background: "#8FF0C8", border: `6px solid ${C.ink}`, rotate: `${u * 360}deg` }} /> : null;
        })}
        {frame > tock ? <Pair x={1220} y={BENCH_Y + 4} size={170} kind="stripes" glow /> : null}
        <Sparkles x={1340} y={BENCH_Y - 80} on={frame > tock && frame < sang} r={130} size={55} color="#fff" />
        <Elf who="tilly" x={a.x} y={a.y} size={340} eyes={cold ? "wide" : "happy"} shiver={cold} pose={cold ? "hold" : frame > tilly && frame < sang ? "reach" : frame < tilly ? "cheer" : "wave"} mouthOpen={singing ? talking(frame, sang, feet) : 0} />
        <Elf who="tock" x={b.x} y={b.y} size={340} flip eyes={cold ? "wide" : "happy"} shiver={cold} pose={cold ? "hold" : frame > tock && frame < sang ? (Math.floor(frame / 3) % 2 ? "reach" : "hold") : frame < tock ? "cheer" : "wave"} mouthOpen={singing ? talking(frame + 7, sang, feet) : 0} />
        <Mo x={270 + (frame > tilly ? 60 : 0)} y={FLOOR_Y + 30} size={500} eyes="wide" />
        <Boxes x={250} size={420} />
        {singing ? [0, 1, 2, 3, 4].map((i) => <Note key={i} x={700 + i * 190} y={400} at={sang + i * 8} color={["#FFD84A", "#8FF0C8", "#F27BA6"][i % 3]} />) : null}
        <Shout x={1020} y={280} text={{ en: "Boing!", es: "¡Boing!" }} pop={frame < tock ? popAt(frame, out, 10) : 0} color="#2FA98F" size={140} />
        <Shout x={1420} y={300} text={{ en: "Zip, zip, zip!", es: "¡Zas, zas, zas!" }} pop={frame < sang ? popAt(frame, tock + 6, 10) : 0} color="#3F7FC0" />
        <Shout x={820} y={270} text={{ en: "Brrr!", es: "¡Brrr!" }} pop={popAt(frame, noses, 10)} color="#2E7FB0" size={130} />
        <Shout x={1420} y={270} text={{ en: "Chilly!", es: "¡Qué frío!" }} pop={popAt(frame, noses + 20, 10)} color="#2E7FB0" size={120} />
      </Shop>
    </Camera>
  );
};

/* 8 · A thank-you gift */
export const GiftScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const helped = cue("“They helped me");
  const now = cue("“now I can");
  const day = cue("All day");
  const hoodies = cue("and two cozy");
  const night = cue("That night");
  const joy = cue("squealed with joy");
  const danced = cue("They danced");
  const hug = cue("and gave Mo");
  const sewing = frame >= day && frame < night;
  const found = frame >= night;
  const dressed = frame >= joy;
  const hop = (seed: number) => (frame > danced && frame < hug ? Math.abs(Math.sin((frame + seed) / 7)) * 90 : 0);
  const toMo = move(frame, hug - 10, hug + 20, 0, 1);
  return (
    <Camera from={1} to={1.06}>
      <Shop time={found ? "night" : "morning"}>
        <Bench x={1150} />
        {sewing ? (
          <>
            {frame < day + 50 ? <Cloth x={1020} color="#9A6BD0" /> : <Pair x={960} y={BENCH_Y + 4} size={130} kind="tiny" />}
            {frame > day + 80 ? <Pair x={1160} y={BENCH_Y + 4} size={130} kind="tinyBlue" /> : null}
            {frame > hoodies ? (
              <>
                {([[1350, "#9A6BD0"], [1500, "#2FA98F"]] as const).map(([x, c]) => (
                  <svg key={x} viewBox="0 0 100 100" width={160} height={160} style={{ position: "absolute", left: x - 80, top: BENCH_Y - 150, scale: `${popAt(frame, hoodies + (x > 1400 ? 10 : 0), 12)}` }}>
                    <path d="M 30 14 Q 50 -2 70 14 L 96 42 L 82 56 L 74 48 L 74 94 L 26 94 L 26 48 L 18 56 L 4 42 Z" fill={c} stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
                    <path d="M 36 14 Q 50 34 64 14" stroke={C.ink} strokeWidth={4} fill="none" />
                  </svg>
                ))}
              </>
            ) : null}
          </>
        ) : null}
        {!found ? <Mo x={520} y={FLOOR_Y} size={560} eyes={frame > now ? "happy" : "open"} pose={sewing ? (Math.floor(frame / 8) % 2 ? "reach" : "hold") : "hold"} mouthOpen={talking(frame, helped, day - 10)} headTilt={frame < day ? -6 : 0} /> : null}
        {found ? (
          <>
            <Mo x={520} y={FLOOR_Y} size={560} eyes={frame > joy ? "happy" : "open"} pose={frame > hug ? "cheer" : "wave"} />
            {!dressed ? (
              <>
                <Pair x={960} y={BENCH_Y + 4} size={130} kind="tiny" />
                <Pair x={1340} y={BENCH_Y + 4} size={130} kind="tinyBlue" />
              </>
            ) : null}
            <Elf who="tilly" x={960 + toMo * (690 - 960)} y={BENCH_Y + 6 - hop(0) + toMo * 90} size={320} dressed={dressed} eyes={dressed ? "happy" : "wide"} pose={frame > hug ? "reach" : dressed ? "cheer" : "down"} mouthOpen={dressed && frame < danced ? 0.8 : 0} />
            <Elf who="tock" x={1340 + toMo * (870 - 1340)} y={BENCH_Y + 6 - hop(11) + toMo * 180} size={320} flip dressed={dressed} eyes={dressed ? "happy" : "wide"} pose={frame > hug ? "reach" : dressed ? "cheer" : "down"} mouthOpen={dressed && frame < danced ? 0.8 : 0} />
          </>
        ) : null}
        <Sparkles x={1150} y={BENCH_Y - 160} on={dressed && frame < hug} r={460} size={90} />
        <Bubble x={720} y={300} text={{ en: "They helped me.", es: "Ellos me ayudaron." }} pop={frame < now ? popAt(frame, helped, 12) : 0} width={620} />
        <Bubble x={720} y={300} text={{ en: "Now I can help them.", es: "Ahora yo los ayudo." }} pop={frame >= now && frame < day ? popAt(frame, now, 12) : 0} width={720} />
        <Shout x={1150} y={300} text={{ en: "Stitch, stitch!", es: "¡Puntada a puntada!" }} pop={sewing ? popAt(frame, day + 10, 10) : 0} color="#3F7FC0" />
        <Shout x={1150} y={250} text={{ en: "Yippee!", es: "¡Yupiii!" }} pop={frame < hug ? popAt(frame, joy, 10) : 0} size={150} />
        <Shout x={1200} y={300} text={{ en: "Big hug!", es: "¡Un abrazo!" }} pop={popAt(frame, hug + 14, 10)} size={140} />
        <Heart x={780} y={300} size={200} beat={frame > hug + 16 ? Math.abs(Math.sin((frame - hug) / 8)) : 0} />
      </Shop>
    </Camera>
  );
};

/* 9 · The moral */
export const MoralScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const t = useT();
  const card = interpolate(frame, [0, 18], [0, 1], { ...clamp, easing: easeOut });
  const body = interpolate(frame, [cue("when someone"), cue("when someone") + 16], [0, 1], clamp);
  const echo = interpolate(frame, [cue("And a thank"), cue("And a thank") + 16], [0, 1], clamp);
  const end = popAt(frame, cue("The end!"), 14);
  return (
    <Shop time="evening" clock={false}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 90 }}>
        <div style={{ width: 1300, background: C.cream, borderRadius: 64, padding: "34px 90px", textAlign: "center", boxShadow: "0 16px 0 rgba(30,25,70,0.25)", scale: `${interpolate(card, [0, 1], [0.7, 1])}`, opacity: card }}>
          <div style={{ fontSize: 56, fontWeight: 700, color: "#D2446F", marginBottom: 14 }}>{t({ en: "The Moral of the Story", es: "La moraleja del cuento" })}</div>
          <div style={{ fontSize: 68, fontWeight: 600, color: C.ink, lineHeight: 1.2, textWrap: "balance", opacity: body }}>{t({ en: "When someone is kind to you, be kind right back.", es: "Si alguien es bondadoso contigo, sé bondadoso también." })}</div>
          <div style={{ marginTop: 16, fontSize: 44, fontWeight: 500, color: "#2E8C6A", opacity: echo }}>{t({ en: "A handmade thank-you is the best of all.", es: "Un gracias hecho a mano es el mejor." })}</div>
        </div>
        <div style={{ marginTop: 16, fontSize: 108, fontWeight: 700, color: "#FFC93F", scale: `${interpolate(end, [0, 0.7, 1], [0, 1.15, 1])}`, rotate: `${Math.sin(frame / 12) * 3}deg`, WebkitTextStroke: `14px ${C.ink}`, paintOrder: "stroke fill" }}>{t({ en: "The End", es: "Fin" })}</div>
      </AbsoluteFill>
      <Bea x={300} y={1050} size={380} eyes="happy" />
      <Elf who="tilly" x={650} y={1050} size={330} eyes="happy" dressed pose={end > 0 ? "wave" : "down"} />
      <Mo x={960} y={1050} size={420} eyes="happy" pose={end > 0 ? "cheer" : "down"} />
      <Elf who="tock" x={1270} y={1050} size={330} eyes="happy" dressed pose={end > 0 ? "wave" : "down"} />
      <Robot x={1620} y={1050} size={340} />
    </Shop>
  );
};
