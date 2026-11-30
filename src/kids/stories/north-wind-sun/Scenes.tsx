/**
 * The North Wind and the Sun — one component per story beat. Each runs inside its own
 * <Sequence>, so `useCurrentFrame()` is scene-local; beats are cued to narration phrases.
 */

import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Bubble, C, Camera, Cloud, Heart, Sparkle, clamp, cueFrame, easeInOut, easeOut, popAt, useT, type Localized } from "../../kit";
import { GROUND_Y, Park } from "./Backgrounds";
import { Bunny, FlyingHat, Gust, Kite, Leaves, NC, NorthWind, Rosie, RosieRide, Scooter, SunFace, WatchPopup, toScene, type Hoodie } from "./Characters";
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

const FEET = GROUND_Y + 20;
const ROSIE = 300;
const KIOSK_X = 1500;

/** Where the wind leaves the North Wind's mouth. */
const windMouth = (x: number, y: number, size: number) => toScene({ x, y, size }, { x: 200, y: 274 });

/** Big wobbly sound word ("Whoooosh!"). */
const Shout: React.FC<{ x: number; y: number; text: Localized; pop: number; color?: string; size?: number }> = ({ x, y, text, pop, color = "#7FA6E0", size = 110 }) => {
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

/** A string from a hand to a kite's bottom corner. */
const KiteString: React.FC<{ from: { x: number; y: number }; to: { x: number; y: number } }> = ({ from, to }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
    <path d={`M ${from.x} ${from.y} Q ${(from.x + to.x) / 2 + 40} ${(from.y + to.y) / 2 + 60} ${to.x} ${to.y}`} stroke={C.ink} strokeWidth={3} fill="none" opacity={0.55} />
  </svg>
);

const kiteBottom = (x: number, y: number, size: number) => ({ x, y: y + (90 * size) / 200 });
const bunnyHand = (x: number, size: number) => toScene({ x, y: FEET, size }, { x: 292, y: 168 });

/* ───────────────────────────── 1 · Title ───────────────────────────── */

export const TitleScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = useT();
  const word = (i: number) => interpolate(frame, [8 + i * 8, 26 + i * 8], [0, 1], { ...clamp, easing: easeOut });
  const lines = [t({ en: "The North Wind", es: "El Viento del Norte" }), t({ en: "and the Sun", es: "y el Sol" })];
  const ride = interpolate(frame, [0, durationInFrames], [-260, 2150]);
  return (
    <Park sunny={0.5} wind={0.15} kioskX={KIOSK_X}>
      <NorthWind x={250} y={360} size={290} mood="proud" puff={Math.max(0, Math.sin(frame / 12)) * 0.5} />
      <SunFace x={1670} y={360} size={290} eyes="happy" glow={0.5} />
      <Gust x={330} y={300} strength={0.25} length={500} spread={120} gentle />
      <RosieRide x={ride} y={FEET} size={260} moving eyes="happy" />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 300 }}>
        <div
          style={{
            background: C.cream,
            borderRadius: 64,
            padding: "44px 90px 54px",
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
                fontSize: 112,
                fontWeight: 700,
                color: i === 0 ? "#7FA6E0" : "#F2A93B",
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
    </Park>
  );
};

/* ───────────────────────────── 2 · Who is strongest? ───────────────────────────── */

export const SkyScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const strongest = cue("“I’m the strongest!”");
  const sure = cue("“Hmm, are you sure?”");
  const contest = cue("“Let’s have a friendly contest!”");
  const flex = interpolate(frame, [strongest, strongest + 10, sure - 10, sure], [0, 1, 1, 0.2], clamp);
  const talkW = frame >= strongest && frame < sure - 12 ? Math.abs(Math.sin(frame / 3)) : 0;
  const talkS = frame >= sure && frame < contest + 50 ? Math.abs(Math.sin(frame / 3)) : 0;
  const enterW = interpolate(frame, [0, 30], [-300, 0], { ...clamp, easing: easeOut });
  const enterS = interpolate(frame, [6, 36], [300, 0], { ...clamp, easing: easeOut });
  return (
    <Camera from={1} to={1.05}>
      <Park sunny={0.5} wind={0.1 + flex * 0.3} kioskX={KIOSK_X}>
        <NorthWind x={560 + enterW} y={720 + Math.sin(frame / 14) * 10} size={440} mood="proud" puff={flex} mouthOpen={talkW * 0.8} />
        <SunFace x={1380 + enterS} y={710 + Math.sin(frame / 16 + 1) * 10} size={420} eyes={frame >= sure ? "open" : "happy"} mouthOpen={talkS * 0.7} glow={0.5} />
        <Gust x={760} y={520} strength={flex * 0.4} length={400} spread={100} />
        <Bubble x={640} y={300} text={{ en: "I’m the strongest!", es: "¡Soy el más fuerte!" }} pop={popAt(frame, strongest + 4) * (frame < sure - 6 ? 1 : 0)} width={500} />
        <Bubble
          x={1300}
          y={300}
          tail="right"
          text={frame < contest ? { en: "Hmm, are you sure?", es: "Mmm, ¿estás seguro?" } : { en: "Let’s have a friendly contest!", es: "¡Hagamos un concurso amistoso!" }}
          pop={popAt(frame, sure + 4)}
          width={560}
        />
      </Park>
    </Camera>
  );
};

/* ───────────────────────────── 3 · Rosie on her scooter ───────────────────────────── */

export const RosieScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const cozy = cue("snug and cozy");
  const whoever = cue("“Whoever can get Rosie");
  const easy = cue("“Easy peasy!”");
  const rideX = interpolate(frame, [0, cozy], [-260, 760], { ...clamp, easing: easeOut });
  const moving = frame < cozy - 4;
  const kiteHand = bunnyHand(1250, 220);
  const kite = { x: 1120 + Math.sin(frame / 20) * 20, y: 470 + Math.sin(frame / 14) * 14 };
  const peekW = interpolate(frame, [whoever - 30, whoever], [-260, 0], { ...clamp, easing: easeOut });
  return (
    <Camera from={1.02} to={1.06}>
      <Park sunny={0.45} wind={0.1} kioskX={KIOSK_X}>
        <NorthWind x={330 + peekW} y={400} size={270} mood={frame >= easy ? "proud" : "happy"} mouthOpen={frame >= easy && frame < easy + 40 ? Math.abs(Math.sin(frame / 3)) * 0.8 : 0} />
        <SunFace x={1650} y={390} size={260} eyes="happy" mouthOpen={frame >= whoever && frame < easy - 10 ? Math.abs(Math.sin(frame / 3)) * 0.6 : 0} />
        <KiteString from={kiteHand} to={kiteBottom(kite.x, kite.y, 130)} />
        <Kite x={kite.x} y={kite.y} size={130} color={NC.kite2} seed={1} />
        <Bunny x={1250} y={FEET} size={220} hat kite seed={1} />
        {moving ? (
          <RosieRide x={rideX} y={FEET} size={ROSIE} moving eyes="happy" />
        ) : (
          <>
            <Scooter x={rideX + 10} y={FEET} size={320} />
            <Rosie x={rideX} y={FEET - 46} size={ROSIE} pose={frame < whoever ? "wave" : "stand"} eyes={frame < whoever ? "happy" : "open"} />
          </>
        )}
        {frame >= cozy && frame < whoever ? [0, 1].map((i) => <Heart key={i} x={rideX - 60 + i * 120} y={420 - ((frame - cozy) * 1.4 + i * 40) % 120} size={50} beat={0.2} color={i ? C.pink : C.pinkDark} />) : null}
        <Bubble x={1490} y={330} tail="right" text={{ en: "Who can get her hoodie off?", es: "¿Quién logra quitarle la sudadera?" }} pop={popAt(frame, whoever + 4) * (frame < easy - 4 ? 1 : 0)} width={560} fontSize={48} />
        <Bubble x={470} y={320} text={{ en: "Easy peasy!", es: "¡Pan comido!" }} pop={popAt(frame, easy + 2)} width={400} />
      </Park>
    </Camera>
  );
};

/* ───────────────────────────── 4 · Whoooosh! ───────────────────────────── */

export const BlowScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const breath = cue("took a great big breath");
  const whoosh = cue("Whoooosh!");
  const kiteAway = cue("a kite zipped away");
  const hats = cue("and hats went flying!");
  const beep = cue("Rosie’s smart watch beeped.");
  const puff = interpolate(frame, [breath, whoosh - 4], [0, 1], clamp) * (frame < whoosh ? 1 : 0);
  const blowing = frame >= whoosh;
  const strength = interpolate(frame, [whoosh - 4, whoosh + 10], [0, 1], clamp);
  const W = { x: 380, y: 640, size: 440 };
  const mouth = windMouth(W.x, W.y, W.size);
  const kiteT = interpolate(frame, [kiteAway, kiteAway + 50], [0, 1], { ...clamp, easing: easeInOut });
  const kite = { x: interpolate(kiteT, [0, 1], [1450, 2300]), y: interpolate(kiteT, [0, 1], [470, -200]) + Math.sin(frame / 6) * 10 };
  const hatT = interpolate(frame, [hats, hats + 46], [0, 1], clamp);
  const rideX = interpolate(frame, [0, whoosh], [700, 1000], { ...clamp, easing: easeOut });
  return (
    <Camera from={1} to={1.05}>
      <Park sunny={0.15} wind={strength} kioskX={KIOSK_X}>
        <Leaves strength={strength} count={18} />
        <RosieRide x={rideX} y={FEET} size={ROSIE} moving={frame < whoosh} eyes={blowing ? "squint" : "open"} shiver={blowing ? 1 : 0} />
        <Bunny x={1560} y={FEET} size={220} hat={frame < hats} kite={kiteT === 0} eyes={frame >= kiteAway ? "wide" : "open"} seed={1} />
        {kiteT === 0 ? <KiteString from={bunnyHand(1560, 220)} to={kiteBottom(kite.x, kite.y, 130)} /> : null}
        <Kite x={kite.x} y={kite.y} size={130} color={NC.kite2} tilt={kiteT * 200} seed={1} />
        {frame >= hats ? <FlyingHat x={interpolate(hatT, [0, 1], [1560, 2150])} y={interpolate(hatT, [0, 0.5, 1], [740, 520, 300])} spin={hatT * 540} /> : null}
        {frame >= hats + 8 ? <FlyingHat x={interpolate(frame, [hats + 8, hats + 60], [600, 2150], clamp)} y={interpolate(frame, [hats + 8, hats + 60], [860, 380], clamp)} spin={frame * 14} color={C.lavender} size={100} /> : null}
        <Gust x={mouth.x + 20} y={mouth.y} strength={strength} length={1500} spread={520} />
        <NorthWind {...W} mood="blow" puff={puff} blow={blowing ? 1 : puff * 0.5} />
        <Shout x={760} y={250} text={{ en: "Whoooosh!", es: "¡Fiuuuuu!" }} pop={popAt(frame, whoosh, 10) * (frame < kiteAway + 30 ? 1 : 0)} />
        <WatchPopup x={rideX + 250} y={FEET - 330} pop={popAt(frame, beep + 6)} icon="wind" text={{ en: "Brrr! Very windy!", es: "¡Brrr! ¡Mucho viento!" }} />
      </Park>
    </Camera>
  );
};

/* ───────────────────────────── 5 · Holding on tight ───────────────────────────── */

export const TightScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const hood = cue("She pulled up her hood");
  const zipped = cue("zipped it right up");
  const hold = cue("and held on tight");
  const harder = cue("The harder the North Wind blew");
  const atLast = cue("At last");
  const phew = cue("“Phew… I give up!”");
  const hoodie: Hoodie = frame >= zipped ? "zipped" : frame >= hood ? "hood" : "on";
  const strength = interpolate(frame, [0, harder, harder + 12, atLast, atLast + 30], [0.75, 0.75, 1, 1, 0], clamp);
  const tired = frame >= atLast;
  const W = { x: 400, y: 620, size: tired ? 380 : 440 };
  const mouth = windMouth(W.x, W.y, W.size);
  const sink = interpolate(frame, [atLast, atLast + 40], [0, 120], { ...clamp, easing: easeInOut });
  return (
    <Camera from={1} to={1.07}>
      <Park sunny={0.15} wind={strength} kioskX={KIOSK_X}>
        <Leaves strength={strength} count={16} />
        <Scooter x={1240} y={FEET} size={320} />
        <Rosie x={900} y={FEET} size={340} hoodie={hoodie} pose={frame >= hold ? "hug" : "stand"} eyes={frame >= hold ? "squint" : "open"} shiver={tired ? 0.2 : 1} />
        <Bunny x={1600} y={FEET} size={220} eyes={tired ? "happy" : "wide"} seed={2} />
        <Gust x={mouth.x + 20} y={mouth.y + sink} strength={strength} length={1500} spread={500} />
        <NorthWind x={W.x} y={W.y + sink} size={W.size} mood={tired ? "tired" : "blow"} blow={tired ? 0 : 1} puff={tired ? 0 : interpolate(frame, [harder, harder + 12], [0, 0.4], clamp)} />
        {frame >= harder && frame < atLast ? <Shout x={900} y={230} text={{ en: "WHOOOOSH!", es: "¡FIUUUUU!" }} pop={popAt(frame, harder, 10)} size={120} /> : null}
        <Bubble x={500} y={430 + sink} text={{ en: "Phew… I give up!", es: "Uf… ¡me rindo!" }} pop={popAt(frame, phew + 2)} width={460} />
      </Park>
    </Camera>
  );
};

/* ───────────────────────────── 6 · The Sun's turn ───────────────────────────── */

export const SunScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const peek = cue("She just peeked out");
  const warm = cue("soft and warm");
  const panelsAt = cue("the solar panels lit up");
  const beep = cue("Rosie’s watch beeped.");
  const cloudX = interpolate(frame, [peek, peek + 50], [1260, 1950], { ...clamp, easing: easeInOut });
  const glow = interpolate(frame, [warm - 10, warm + 40], [0.1, 1], clamp);
  const sunny = interpolate(frame, [peek, warm + 40], [0.2, 1], clamp);
  const panels = interpolate(frame, [panelsAt, panelsAt + 50], [0, 3], clamp);
  const hoodie: Hoodie = frame >= panelsAt ? "on" : frame >= warm + 10 ? "hood" : "zipped";
  const rideX = interpolate(frame, [0, beep], [380, 820], { ...clamp, easing: easeInOut });
  return (
    <Camera from={1.04} to={1}>
      <Park sunny={sunny} wind={0.05} kioskX={KIOSK_X} panels={panels}>
        <SunFace x={1260} y={460} size={380} eyes={frame >= warm ? "happy" : "open"} glow={glow} />
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <Cloud x={cloudX} y={300} s={2.6} />
        </svg>
        {frame >= warm ? [0, 1, 2, 3].map((i) => <Sparkle key={i} x={1000 + i * 170} y={540 + (i % 2) * 60} size={46} t={(frame - warm - i * 7) / 8} />) : null}
        {panels > 0.2 ? [0, 1, 2].map((i) => <Sparkle key={i} x={KIOSK_X + 70 + i * 80} y={420} size={50} t={(frame - panelsAt - i * 16) / 6} color="#fff" />) : null}
        <NorthWind x={260} y={440} size={240} mood="tired" />
        <RosieRide x={rideX} y={FEET} size={ROSIE} moving={frame < beep - 4} hoodie={hoodie} eyes={frame >= warm ? "happy" : "open"} />
        <WatchPopup x={rideX + 250} y={FEET - 330} pop={popAt(frame, beep + 6)} icon="sun" text={{ en: "Sunny and warm!", es: "¡Soleado y templado!" }} />
      </Park>
    </Camera>
  );
};

/* ───────────────────────────── 7 · Hoodie off! ───────────────────────────── */

const BENCH_X = 900;
const SPOT_X = 1340;

export const HoodieScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const ahh = cue("“Ahh, that’s nice,”");
  const unzip = cue("She unzipped her hoodie");
  const off = cue("and took it off!");
  const tied = cue("She tied it round her waist");
  const rideX = interpolate(frame, [0, ahh - 12], [200, SPOT_X], { ...clamp, easing: easeInOut });
  const charging = frame >= ahh - 12;
  const charge = interpolate(frame, [ahh, ahh + 200], [0.25, 1], clamp);
  const a = phase(frame, 0, ahh - 6);
  const b = phase(frame, ahh - 6, tied);
  const c = phase(frame, tied);
  const zip = interpolate(frame, [unzip, off - 4], [0, 1], clamp);
  const isOff = frame >= off;
  const scenery = { sunny: 1, wind: 0, kioskX: 1580, benchX: BENCH_X, benchGlow: charging ? 1 : 0 } as const;
  const sun = <SunFace x={1640} y={340} size={290} eyes="happy" glow={1} />;
  return (
    <Camera from={1} to={1.05}>
      <Phase o={a}>
        <Park {...scenery}>
          {sun}
          <RosieRide x={rideX} y={FEET} size={ROSIE} moving={!charging} hoodie="on" eyes="happy" />
        </Park>
      </Phase>
      <Phase o={b}>
        <Park {...scenery}>
          {sun}
          <Scooter x={SPOT_X} y={FEET} size={320} charge={charge} />
          <Rosie x={BENCH_X - 40} y={FEET} size={ROSIE} hoodie={isOff ? "off" : "on"} pose={isOff ? "cheer" : frame >= unzip ? "unzip" : "stand"} zip={zip} eyes="happy" mouthOpen={frame >= ahh && frame < ahh + 30 ? 0.5 : 0} />
          {isOff ? [0, 1, 2, 3].map((i) => <Sparkle key={i} x={BENCH_X - 200 + i * 130} y={500 + (i % 2) * 70} size={56} t={(frame - off - i * 5) / 6} color={i % 2 ? C.pink : C.butterDark} />) : null}
          <Bubble x={BENCH_X + 30} y={470} text={{ en: "Ahh, that’s nice!", es: "¡Ahh, qué rico!" }} pop={popAt(frame, ahh + 2) * (frame < unzip ? 1 : 0)} width={460} />
        </Park>
      </Phase>
      <Phase o={c}>
        <Park {...scenery}>
          {sun}
          <Scooter x={SPOT_X} y={FEET} size={320} charge={charge} />
          <Rosie x={BENCH_X - 40} y={812} size={ROSIE} hoodie="off" pose="sip" sit eyes="happy" />
          {[0, 1].map((i) => (
            <Heart key={i} x={BENCH_X - 100 + i * 140} y={420 - ((frame - tied) * 1.2 + i * 50) % 120} size={46} beat={0.2} color={i ? C.pink : C.pinkDark} />
          ))}
        </Park>
      </Phase>
    </Camera>
  );
};

/* ───────────────────────────── 8 · A gentle breeze ───────────────────────────── */

export const KitesScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const youWin = cue("“You win!”");
  const gentle = cue("“I was gentle,”");
  const tried = cue("So the North Wind tried");
  const breeze = cue("He blew a soft, happy breeze");
  const move = interpolate(frame, [tried, tried + 36], [0, 1], { ...clamp, easing: easeInOut });
  const W = { x: interpolate(move, [0, 1], [520, 260]), y: interpolate(move, [0, 1], [640, 380]), size: interpolate(move, [0, 1], [400, 260]) };
  const S = { x: interpolate(move, [0, 1], [1400, 1680]), y: interpolate(move, [0, 1], [630, 370]), size: interpolate(move, [0, 1], [380, 250]) };
  const mouth = windMouth(W.x, W.y, W.size);
  const rise = interpolate(frame, [breeze, breeze + 70], [0, 1], { ...clamp, easing: easeOut });
  const laugh = frame >= youWin && frame < gentle - 6 ? Math.abs(Math.sin(frame / 3)) : 0;
  const kids = [
    { x: 760, kind: "rosie" as const, kite: { x: 640, y: 320 }, color: NC.kite1 },
    { x: 1130, kind: "bunny" as const, kite: { x: 1040, y: 250 }, color: NC.kite3 },
    { x: 1480, kind: "bunny" as const, kite: { x: 1400, y: 330 }, color: NC.kite4 },
  ];
  return (
    <Camera from={1} to={1.04}>
      <Park sunny={1} wind={rise * 0.25} kioskX={null} trees={[200, 1780]}>
        {kids.map((k, i) => {
          const ky = interpolate(rise, [0, 1], [760, k.kite.y]) + Math.sin((frame + i * 30) / 12) * 14;
          const kx = k.kite.x + Math.sin((frame + i * 40) / 16) * 20;
          const hand = k.kind === "rosie" ? toScene({ x: k.x, y: FEET, size: 280 }, { x: 296, y: 160 }) : bunnyHand(k.x, 220);
          return (
            <React.Fragment key={i}>
              {rise > 0 ? <KiteString from={hand} to={kiteBottom(kx, ky, 120)} /> : null}
              {rise > 0 ? <Kite x={kx} y={ky} size={120} color={k.color} seed={i} /> : null}
              {k.kind === "rosie" ? (
                <Rosie x={k.x} y={FEET} size={280} hoodie="off" pose={rise > 0 ? "kite" : "stand"} eyes="happy" />
              ) : (
                <Bunny x={k.x} y={FEET} size={220} kite={rise > 0} eyes="happy" color={i === 2 ? "#FFE3D3" : NC.bunny} hat={i === 1} seed={i} />
              )}
            </React.Fragment>
          );
        })}
        <Gust x={mouth.x + 10} y={mouth.y} strength={rise > 0 ? 0.6 : 0} gentle length={1300} spread={260} />
        <NorthWind x={W.x} y={W.y} size={W.size} mood={frame >= tried ? "gentle" : "happy"} mouthOpen={laugh * 0.9} blow={frame >= breeze ? 0.5 : 0} />
        <SunFace x={S.x} y={S.y} size={S.size} eyes="happy" glow={0.8} mouthOpen={frame >= gentle && frame < tried - 6 ? Math.abs(Math.sin(frame / 3)) * 0.6 : 0} />
        <Bubble x={640} y={250} text={{ en: "You win! But how?", es: "¡Ganaste! ¿Pero cómo?" }} pop={popAt(frame, youWin + 2) * (frame < gentle - 4 ? 1 : 0)} width={500} />
        <Bubble x={1300} y={250} tail="right" text={{ en: "I was gentle.", es: "Fui suave y amable." }} pop={popAt(frame, gentle + 2) * (frame < tried ? 1 : 0)} width={460} />
        {rise > 0.5 ? [0, 1, 2].map((i) => <Heart key={i} x={700 + i * 380} y={560 - ((frame - breeze) * 1.2 + i * 40) % 120} size={44} beat={0.2} color={i % 2 ? C.pink : C.pinkDark} />) : null}
      </Park>
    </Camera>
  );
};

/* ───────────────────────────── 9 · Moral ───────────────────────────── */

export const MoralScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const t = useT();
  const card = interpolate(frame, [0, 18], [0, 1], { ...clamp, easing: easeOut });
  const body = interpolate(frame, [cue("gentle and kind"), cue("gentle and kind") + 16], [0, 1], clamp);
  const echo = interpolate(frame, [cue("A warm smile"), cue("A warm smile") + 16], [0, 1], clamp);
  const end = popAt(frame, cue("The end!"), 14);
  return (
    <Park sunny={1} kioskX={null} trees={[160, 1800]} lamps={false}>
      <NorthWind x={190} y={330} size={240} mood="gentle" />
      <SunFace x={1740} y={320} size={240} eyes="happy" glow={0.8} />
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
          <div style={{ fontSize: 58, fontWeight: 700, color: "#7FA6E0", marginBottom: 20 }}>{t({ en: "The Moral of the Story", es: "La moraleja del cuento" })}</div>
          <div style={{ fontSize: 66, fontWeight: 600, color: C.ink, lineHeight: 1.2, opacity: body, translate: `0px ${(1 - body) * 20}px` }}>
            {t({ en: "Gentle and kind works better than rough and tough.", es: "Ser suave y amable funciona mejor que ser brusco." })}
          </div>
          <div style={{ marginTop: 22, fontSize: 46, fontWeight: 500, color: C.pinkDark, lineHeight: 1.25, opacity: echo }}>
            {t({ en: "A warm smile can do what huffing and puffing can’t!", es: "¡Una sonrisa cálida logra lo que los soplidos no pueden!" })}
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
      <Rosie x={210} y={1070} size={320} hoodie="off" pose={end > 0 ? "cheer" : "wave"} eyes="happy" />
      <Bunny x={1720} y={1070} size={260} eyes="happy" hat seed={3} />
    </Park>
  );
};
