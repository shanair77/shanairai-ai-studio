/**
 * The Gingerbread Man: one component per story beat. Each runs inside its own <Sequence>, so
 * `useCurrentFrame()` is scene-local; beats are cued to phrases in the narration.
 */

import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Bubble, C, Camera, Heart, Sparkle, clamp, cueFrame, easeInOut, easeOut, popAt, useT, type Localized } from "../../kit";
import { BakeryOutside, Drone, Frame, FrontWater, Kitchen, Muffins, River, Speaker, Street, WATER_Y } from "./Backgrounds";
import { Fox, Ginger, Mabel, Robot, ScooterPig, SwimFox } from "./Characters";
import type { Scene } from "./story";

type SceneProps = { scene: Scene };

const useCue = (scene: Scene) => {
  const { fps } = useVideoConfig();
  return (p: string) => cueFrame(scene, p, fps);
};

const talking = (frame: number, from: number, to: number) => (frame > from && frame < to ? 0.35 + Math.sin(frame / 2.4) * 0.3 : 0);
const move = (frame: number, a: number, b: number, from: number, to: number) => interpolate(frame, [a, b], [from, to], { ...clamp, easing: easeInOut });
/** Height of one jump arc between frames a and b. */
const arc = (frame: number, a: number, b: number, h: number) => (frame > a && frame < b ? Math.sin(((frame - a) / (b - a)) * Math.PI) * h : 0);

/** Big wobbly word ("Ding!"). */
const Shout: React.FC<{ x: number; y: number; text: Localized; pop: number; color?: string; size?: number }> = ({ x, y, text, pop, color = "#D2446F", size = 130 }) => {
  const frame = useCurrentFrame();
  const t = useT();
  if (pop <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x - 450, top: y - 70, width: 900, textAlign: "center", whiteSpace: "nowrap", fontSize: size, fontWeight: 700, color, WebkitTextStroke: `14px ${C.cream}`, paintOrder: "stroke fill", scale: `${interpolate(pop, [0, 0.7, 1], [0, 1.2, 1])}`, rotate: `${Math.sin(frame / 5) * 4}deg` }}>
      {t(text)}
    </div>
  );
};

const Notes: React.FC<{ x: number; y: number; on: boolean }> = ({ x, y, on }) => {
  const frame = useCurrentFrame();
  if (!on) return null;
  return (
    <>
      {[0, 1, 2, 3].map((i) => {
        const p = ((frame + i * 14) % 56) / 56;
        return (
          <div key={i} style={{ position: "absolute", left: x + (i % 2 ? 1 : -1) * (150 + p * 90), top: y - p * 170, fontSize: 90, fontWeight: 700, color: ["#D2446F", "#2E6FB0", "#7A4FA8", "#2E8C6A"][i], opacity: 1 - p }}>
            {i % 2 ? "♪" : "♫"}
          </div>
        );
      })}
    </>
  );
};

const Sparkles: React.FC<{ x: number; y: number; on: boolean; r?: number; size?: number }> = ({ x, y, on, r = 160, size = 60 }) => {
  const frame = useCurrentFrame();
  if (!on) return null;
  return (
    <>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <Sparkle key={i} x={x + Math.cos(i * 0.785 + frame / 30) * r} y={y + Math.sin(i * 0.785 + frame / 30) * r} size={size} t={frame / 5 + i} color="#FFD84A" />
      ))}
    </>
  );
};

/* 1 · Title */
export const TitleScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const t = useT();
  return (
    <Camera from={1} to={1.05}>
      <BakeryOutside>
        <Mabel x={1520} y={1000} size={520} eyes="happy" pose="wave" />
        <Ginger x={1020} y={1010} size={520} eyes="open" pose="wave" mouthOpen={0.3} />
        <div style={{ position: "absolute", left: 160, top: 90, width: 1600, display: "flex", justifyContent: "center" }}>
          <div style={{ background: C.cream, borderRadius: 64, padding: "22px 80px 32px", boxShadow: "0 16px 0 rgba(30,25,70,0.25)", scale: `${interpolate(frame, [0, 16], [0.6, 1], { ...clamp, easing: easeOut })}`, opacity: interpolate(frame, [0, 8], [0, 1], clamp), fontSize: 114, fontWeight: 700, color: "#9C4A1C", whiteSpace: "nowrap" }}>{t({ en: "The Gingerbread Man", es: "El Hombrecito de Jengibre" })}</div>
        </div>
      </BakeryOutside>
    </Camera>
  );
};

/* 2 · Out of the oven */
export const BakeScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const made = cue("She made");
  const ding = cue("Ding!");
  const opened = cue("But when");
  const out = cue("out he jumped");
  const door = move(frame, opened + 6, out - 4, 0, 1);
  const jx = move(frame, out, out + 22, 1600, 980);
  const jy = interpolate(frame, [out, out + 22], [760, 910], clamp) - arc(frame, out, out + 22, 420);
  const dough = move(frame, made - 20, made, 0, 1);
  const build = (k: number) => popAt(frame, made + 10 + k * 18, 10);
  return (
    <Camera from={1} to={1.05}>
      <Kitchen oven={door} glow={frame > ding - 40 ? 1 : 0.2}>
        <Mabel x={420} y={920} size={600} eyes={frame > out ? "wide" : "happy"} pose={frame < made ? "hold" : frame > out ? "cheer" : frame > opened ? "wave" : "down"} mouthOpen={frame > out ? 0.8 : 0} />
        {frame < ding ? (
          <>
            <Frame>
              <rect x={680} y={780} width={600} height={50} rx={20} fill="#9C6A42" />
              <rect x={720} y={830} width={36} height={220} fill="#8E5E3E" />
              <rect x={1200} y={830} width={36} height={220} fill="#8E5E3E" />
              {dough < 1 ? (
                <g>
                  <ellipse cx={980} cy={772} rx={180 + dough * 60} ry={36} fill="#D9A066" />
                  <g style={{ translate: `${Math.sin(frame / 7) * 130}px 0px` }}>
                    <rect x={860} y={700} width={240} height={52} rx={26} fill="#E9C7A2" />
                    <rect x={820} y={714} width={50} height={24} rx={12} fill="#8E5E3E" />
                    <rect x={1090} y={714} width={50} height={24} rx={12} fill="#8E5E3E" />
                  </g>
                </g>
              ) : null}
            </Frame>
            {dough >= 1 ? <Ginger x={980} y={790} size={420} eyes={build(0) > 0.5 ? "closed" : "happy"} /> : null}
            {frame > made + 20 ? (
              <>
                <Shout x={980} y={270} text={{ en: "Raisin eyes!", es: "¡Ojos de pasas!" }} pop={frame < made + 70 ? build(0) : 0} color="#7A4FA8" size={96} />
                <Shout x={980} y={270} text={{ en: "Three buttons!", es: "¡Tres botones!" }} pop={frame >= made + 70 ? popAt(frame, made + 70, 10) : 0} color="#D2446F" size={96} />
                <Sparkles x={980} y={600} on r={260} size={50} />
              </>
            ) : null}
          </>
        ) : null}
        <Speaker x={1200} y={600} on={frame >= ding && frame < opened} />
        <Shout x={1160} y={250} text={{ en: "Ding!", es: "¡Din!" }} pop={frame < opened ? popAt(frame, ding, 9) : 0} color="#2E6FB0" size={180} />
        <Bubble x={1210} y={500} text={{ en: "Your gingerbread is ready!", es: "¡Tu galleta está lista!" }} pop={frame < opened ? popAt(frame, cue("“Your"), 12) : 0} width={620} tail="right" />
        {frame >= out ? <Ginger x={jx} y={jy} size={440} eyes="happy" pose="cheer" mouthOpen={0.8} rotate={move(frame, out, out + 22, -360, 0)} /> : null}
        <Shout x={1000} y={330} text={{ en: "Boing!", es: "¡Boing!" }} pop={popAt(frame, out + 12, 9)} color="#9C4A1C" size={170} />
      </Kitchen>
    </Camera>
  );
};

/* 3 · Run, run */
export const RunScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const stop = cue("“Stop,");
  const warm = cue("“You’re");
  const sang = cue("But he sang");
  const cant = cue("You can’t");
  const gx = interpolate(frame, [0, 24, stop, sang, sang + 400], [560, 1000, 1330, 1420, 1520], clamp);
  const mx = interpolate(frame, [stop - 20, stop + 40, sang + 400], [500, 780, 960], clamp);
  return (
    <Camera from={1} to={1.06}>
      <BakeryOutside houseX={330}>
        {frame > stop - 20 ? <Mabel x={mx} y={920} size={480} eyes="wide" run={frame < sang ? 1 : 0.4} mouthOpen={talking(frame, stop, sang - 10)} pose="wave" /> : null}
        <Ginger x={gx} y={910} size={430} eyes="happy" run={frame < sang || frame > cant + 90 ? 1 : 0.5} mouthOpen={talking(frame, sang + 10, cant + 100)} />
        <Shout x={1150} y={380} text={{ en: "Wheee!", es: "¡Yupiii!" }} pop={frame < stop ? popAt(frame, 14, 10) : 0} color="#2E6FB0" size={160} />
        <Bubble x={700} y={470} text={{ en: "Stop, little cookie!", es: "¡Espera, galletita!" }} pop={frame < warm ? popAt(frame, stop, 12) : 0} width={640} />
        <Bubble x={800} y={470} text={{ en: "You’re still warm!", es: "¡Estás caliente!" }} pop={frame < sang ? popAt(frame, warm, 12) : 0} width={600} />
        <Notes x={gx} y={600} on={frame > sang + 10} />
        <Bubble x={1390} y={480} text={{ en: "Run, run, as fast as you can!", es: "¡Corre, corre, lo que quieras!" }} pop={frame < cant ? popAt(frame, cue("“Run,"), 12) : 0} width={800} tail="right" />
        <Bubble x={1420} y={480} text={{ en: "You can’t catch me!", es: "¡No me atraparás!" }} pop={popAt(frame, cant, 12)} width={700} tail="right" />
      </BakeryOutside>
    </Camera>
  );
};

/* 4 · Food Truck Street */
export const StreetScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const yum = cue("“Yum");
  const beep = cue("Beep-boop");
  const snack = cue("“Snack");
  const nobody = cue("But nobody");
  const px = move(frame, yum - 14, yum + 26, -300, 760);
  const rx = move(frame, beep - 10, beep + 40, -300, 330);
  const lead = move(frame, nobody, nobody + 60, 0, 260);
  const back = move(frame, nobody, nobody + 60, 0, -130);
  return (
    <Camera from={1} to={1.04}>
      <Street scroll={frame * 11}>
        {frame > beep - 10 ? <Robot x={rx + back} y={950} size={380} mouthOpen={talking(frame, snack, nobody - 10)} /> : null}
        {frame > yum - 14 ? <ScooterPig x={px + back} y={930} size={430} eyes="wide" mouthOpen={talking(frame, yum, beep - 10)} /> : null}
        <Ginger x={1380 + lead + Math.sin(frame / 20) * 30} y={910} size={400} eyes="happy" run={1} mouthOpen={0.4} />
        <Bubble x={780} y={500} text={{ en: "Yum, a cookie!", es: "¡Mmm, galleta!" }} pop={frame < beep ? popAt(frame, yum, 12) : 0} width={560} />
        <Shout x={460} y={300} text={{ en: "Beep-boop!", es: "¡Bip, bup!" }} pop={frame < snack ? popAt(frame, beep, 9) : 0} color="#2E6FB0" size={120} />
        <Bubble x={420} y={600} text={{ en: "Snack on the loose!", es: "¡Merienda suelta!" }} pop={frame < nobody ? popAt(frame, snack, 12) : 0} width={700} />
        <Shout x={1200} y={280} text={{ en: "Can’t catch me!", es: "¡No me atrapan!" }} pop={popAt(frame, nobody + 20, 10)} color="#9C4A1C" size={120} />
      </Street>
    </Camera>
  );
};

/* 5 · The river */
export const RiverScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const oh = cue("“Oh dear");
  const wet = cue("“If I get");
  const just = cue("Just then");
  const hop = cue("“Hop on");
  const take = cue("“I’ll take");
  const gx = move(frame, 0, 40, 80, 620);
  const fx = move(frame, just, just + 44, -350, 250);
  return (
    <Camera from={1} to={1.06}>
      <River bank>
        {frame > just ? <Fox x={fx} y={960} size={520} eyes="happy" run={frame < just + 44 ? 1 : 0} pose={frame > hop ? "wave" : "down"} mouthOpen={talking(frame, hop, take + 60)} /> : null}
        <Ginger x={gx} y={910} size={420} eyes={frame > oh && frame < just ? "sad" : frame > just ? "open" : "wide"} run={frame < 40 ? 1 : 0} flip={false} mouthOpen={talking(frame, oh, just - 12)} />
        <Shout x={1330} y={420} text={{ en: "Uh-oh!", es: "¡Ay!" }} pop={frame < oh ? popAt(frame, cue("had to stop"), 9) : 0} color="#2E6FB0" size={150} />
        <Bubble x={650} y={500} text={{ en: "If I get wet, I’ll go soggy!", es: "¡Me pondré blandito!" }} pop={frame < just ? popAt(frame, wet, 12) : 0} width={720} />
        <Bubble x={360} y={480} text={{ en: "Hop on my tail!", es: "¡Súbete a mi cola!" }} pop={popAt(frame, hop, 12)} width={580} />
      </River>
    </Camera>
  );
};

/** Feet positions on the swimming fox, relative to the fox. */
const PERCH = { tail: [-320, -92], back: [-70, -88], nose: [318, -150] } as const;

/* 6 · Across the river */
export const RideScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const deep = cue("“The water’s");
  const back = cue("“Climb up");
  const later = cue("A little later");
  const nose = cue("“Now come");
  const saw = cue("Then the Gingerbread");
  const fx = 760 + Math.min(frame, saw) * 0.7;
  const fy = WATER_Y - 6 + Math.sin(frame / 11) * 8;
  const t1 = move(frame, back + 24, back + 44, 0, 1);
  const t2 = move(frame, nose + 24, nose + 44, 0, 1);
  const lerp = (a: readonly [number, number], b: readonly [number, number], t: number) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t] as const;
  const p = t2 > 0 ? lerp(PERCH.back, PERCH.nose, t2) : lerp(PERCH.tail, PERCH.back, t1);
  const jump = arc(frame, back + 24, back + 44, 160) + arc(frame, nose + 24, nose + 44, 200);
  const licking = frame > saw + 20;
  return (
    <Camera from={1} to={licking ? 1.08 : 1.05}>
      <River scroll={Math.min(frame, saw) * 3}>
        <SwimFox x={fx} y={fy} eyes="happy" mouthOpen={talking(frame, deep, later) + talking(frame, nose, saw - 10)} lick={licking} />
        <FrontWater scroll={Math.min(frame, saw) * 3} />
        <Ginger x={fx + p[0]} y={fy + p[1] - jump} size={270} eyes={frame > saw ? "wide" : "happy"} pose={frame < deep ? "cheer" : "down"} mouthOpen={frame > saw + 30 ? 0.7 : 0} />
        <Bubble x={fx + 260} y={410} text={{ en: "Climb up on my back.", es: "Sube a mi lomo." }} pop={frame < later ? popAt(frame, deep, 12) : 0} width={700} tail="right" />
        <Bubble x={fx + 290} y={410} text={{ en: "Now sit on my nose.", es: "Ven a mi nariz." }} pop={frame < saw ? popAt(frame, nose, 12) : 0} width={660} tail="right" />
        <Shout x={fx - 40} y={280} text={{ en: "Wait a minute…", es: "Un momento…" }} pop={popAt(frame, saw + 36, 10)} color="#7A4FA8" size={120} />
      </River>
    </Camera>
  );
};

/* 7 · Time to think */
export const ThinkScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const t = useT();
  const running = cue("“I’ve been");
  const buzz = cue("Buzz!");
  const over = cue("“Over here");
  const jumpAt = cue("one big jump");
  const up = cue("Up, up");
  const fx = 640;
  const fy = WATER_Y - 6 + Math.sin(frame / 11) * 8;
  const land = jumpAt + 30;
  const dxIn = move(frame, buzz, buzz + 60, 2200, 1420);
  const rise = move(frame, up, up + 70, 0, 1);
  const dx = dxIn - rise * 240;
  const dy = 600 - rise * 200 + Math.sin(frame / 8) * 10;
  const j = move(frame, jumpAt, land, 0, 1);
  const nx = fx + PERCH.nose[0];
  const ny = fy + PERCH.nose[1];
  const inBasket = frame >= land;
  const gx = inBasket ? dx : nx + (dx - nx) * j;
  const gy = inBasket ? dy - 20 : ny + (dy - 20 - ny) * j - Math.sin(j * Math.PI) * 240;
  const think = frame < buzz ? popAt(frame, running, 12) : 0;
  return (
    <Camera from={1.02} to={1.06}>
      <River>
        <SwimFox x={fx} y={fy} eyes={inBasket ? "wide" : "happy"} mouthOpen={inBasket && frame < up + 60 ? 0.8 : 0} lick={frame < buzz} />
        <FrontWater />
        {frame > buzz ? <Drone x={dx} y={dy} /> : null}
        <Ginger x={gx} y={gy} size={270} eyes={frame < buzz ? "closed" : inBasket ? "happy" : "open"} pose={inBasket ? "cheer" : frame > over ? "wave" : "hold"} mouthOpen={talking(frame, over, jumpAt)} />
        {frame > buzz ? <Drone x={dx} y={dy} part="front" /> : null}
        {think > 0 ? (
          <div style={{ position: "absolute", left: 1010, top: 130, width: 800, textAlign: "center", background: C.cream, borderRadius: 120, padding: "40px 40px", fontSize: 60, fontWeight: 600, color: C.ink, boxShadow: "0 10px 0 rgba(94,75,110,0.15)", scale: `${think}` }}>
            {t({ en: "I’ve been running, but not thinking!", es: "¡Corrí, pero no pensé!" })}
            <div style={{ position: "absolute", left: 80, bottom: -44, width: 60, height: 60, borderRadius: 30, background: C.cream }} />
            <div style={{ position: "absolute", left: 30, bottom: -90, width: 36, height: 36, borderRadius: 18, background: C.cream }} />
          </div>
        ) : null}
        <Shout x={1500} y={170} text={{ en: "Buzz!", es: "¡Bzzz!" }} pop={frame < over ? popAt(frame, buzz, 9) : 0} color="#2E6FB0" size={170} />
        <Bubble x={900} y={400} text={{ en: "Over here!", es: "¡Aquí!" }} pop={frame < jumpAt + 10 ? popAt(frame, over, 12) : 0} width={440} />
        <Sparkles x={dx} y={dy - 110} on={inBasket && frame < up} r={220} />
        <Shout x={640} y={260} text={{ en: "Safe and dry!", es: "¡Sano y seco!" }} pop={popAt(frame, cue("safe and dry"), 10)} color="#2E8C6A" size={130} />
      </River>
    </Camera>
  );
};

/* 8 · Muffins for all */
export const MuffinsScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const soon = cue("Soon");
  const skipped = cue("“I skipped");
  const so = cue("So Mabel");
  const promised = cue("And the Gingerbread");
  const fx = move(frame, soon, soon + 50, 2200, 1560);
  const gx = move(frame, soon - 10, soon + 20, 820, 900);
  const happy = frame > so + 20;
  return (
    <Camera from={1} to={1.06}>
      <BakeryOutside houseX={360}>
        <Mabel x={620} y={930} size={520} eyes={frame > soon && frame < skipped ? "wide" : "happy"} pose={frame < soon - 10 ? "hold" : happy && frame < promised ? "cheer" : "down"} />
        <Ginger x={gx} y={940} size={340} eyes="happy" pose={frame > promised ? "wave" : frame < soon ? "cheer" : "down"} mouthOpen={talking(frame, promised + 20, promised + 100)} />
        <Heart x={760} y={420} size={170} beat={frame > 20 && frame < soon ? Math.abs(Math.sin(frame / 8)) : 0} />
        {frame > soon ? <Fox x={fx} y={940} size={500} eyes={happy ? "happy" : "sad"} wet={!happy} run={frame < soon + 50 ? 1 : 0} mouthOpen={talking(frame, skipped, so - 8)} pose={happy ? "cheer" : "down"} /> : null}
        <Shout x={1500} y={340} text={{ en: "Knock, knock!", es: "¡Toc, toc!" }} pop={frame < skipped ? popAt(frame, cue("knocked"), 9) : 0} color="#9C4A1C" size={110} />
        <Bubble x={1500} y={480} text={{ en: "I skipped lunch. I’m sorry.", es: "No almorcé. Perdón." }} pop={frame < so ? popAt(frame, skipped, 12) : 0} width={660} tail="right" />
        {frame > so ? <Muffins x={1220} y={960} s={popAt(frame, so, 14)} /> : null}
        <Sparkles x={1220} y={910} on={frame > so && frame < promised} r={220} size={50} />
        <Bubble x={900} y={600} text={{ en: "I’ll ask first next time!", es: "¡La próxima aviso!" }} pop={popAt(frame, promised + 20, 12)} width={660} />
        <Heart x={1300} y={340} size={150} beat={frame > so + 30 && frame < promised ? Math.abs(Math.sin(frame / 8)) : 0} />
      </BakeryOutside>
    </Camera>
  );
};

/* 9 · The moral */
export const MoralScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const t = useT();
  const card = interpolate(frame, [0, 18], [0, 1], { ...clamp, easing: easeOut });
  const echo = interpolate(frame, [cue("And in 2026"), cue("And in 2026") + 16], [0, 1], clamp);
  const end = popAt(frame, cue("The end!"), 14);
  return (
    <BakeryOutside>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 90 }}>
        <div style={{ width: 1360, background: C.cream, borderRadius: 64, padding: "32px 80px", textAlign: "center", boxShadow: "0 16px 0 rgba(30,25,70,0.25)", scale: `${interpolate(card, [0, 1], [0.7, 1])}`, opacity: card }}>
          <div style={{ fontSize: 54, fontWeight: 700, color: "#D2446F", marginBottom: 12 }}>{t({ en: "The Moral of the Story", es: "La moraleja del cuento" })}</div>
          <div style={{ fontSize: 62, fontWeight: 600, color: C.ink, lineHeight: 1.2, textWrap: "balance" }}>{t({ en: "Stop and think before you accept a ride from someone you don’t know.", es: "Piensa antes de aceptar un paseo de alguien que no conoces." })}</div>
          <div style={{ marginTop: 16, fontSize: 44, fontWeight: 600, color: "#2E8C6A", opacity: echo }}>{t({ en: "Pause, and check with a grown-up!", es: "¡Haz una pausa y pregunta a un adulto!" })}</div>
        </div>
        <div style={{ marginTop: 14, fontSize: 108, fontWeight: 700, color: "#FFC93F", scale: `${interpolate(end, [0, 0.7, 1], [0, 1.15, 1])}`, rotate: `${Math.sin(frame / 12) * 3}deg`, WebkitTextStroke: `14px ${C.ink}`, paintOrder: "stroke fill" }}>{t({ en: "The End", es: "Fin" })}</div>
      </AbsoluteFill>
      <Mabel x={450} y={1060} size={420} eyes="happy" pose={end > 0 ? "wave" : "down"} />
      <Ginger x={960} y={1060} size={360} eyes="happy" pose={end > 0 ? "cheer" : "wave"} />
      <Fox x={1470} y={1060} size={420} eyes="happy" pose={end > 0 ? "wave" : "down"} />
    </BakeryOutside>
  );
};
