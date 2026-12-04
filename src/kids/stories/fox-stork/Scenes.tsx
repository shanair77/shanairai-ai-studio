/**
 * The Fox and the Stork — one component per story beat. Each runs inside its own
 * <Sequence>, so `useCurrentFrame()` is scene-local; beats are cued to narration phrases.
 */

import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Bubble, C, Camera, Heart, Sparkle, clamp, cueFrame, easeInOut, easeOut, popAt, useT, type Localized, type Placed } from "../../kit";
import { GROUND_Y, Notes, Pond, Table, Wood } from "./Backgrounds";
import { FC, FlatPlate, Fox, PicnicBowl, PicnicJar, Robot, Stork, Stove, TallBottle, storkBeakTip } from "./Characters";
import type { Scene } from "./story";

type SceneProps = { scene: Scene };

const useCue = (scene: Scene) => {
  const { fps } = useVideoConfig();
  return (p: string) => cueFrame(scene, p, fps);
};

const FEET = GROUND_Y;
const FOX = 340;
const STORK = 480;
const TABLE_TOP = 744;

/** Neck bend (degrees) that puts Stella's beak tip at height `y`. */
const neckFor = (p: Placed, y: number) => {
  let lo = -30;
  let hi = 95;
  for (let i = 0; i < 30; i++) {
    const mid = (lo + hi) / 2;
    if (storkBeakTip(p, mid).y < y) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
};

/** Big wobbly sound word ("Tap!", "Pop!"). */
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

/** A glowing idea bulb. */
const Bulb: React.FC<{ x: number; y: number; pop: number }> = ({ x, y, pop }) => {
  const frame = useCurrentFrame();
  if (pop <= 0) return null;
  const glow = 0.6 + Math.sin(frame / 4) * 0.25;
  return (
    <svg viewBox="-80 -90 160 180" width={160} height={180} style={{ position: "absolute", left: x - 80, top: y - 90, scale: `${interpolate(pop, [0, 0.7, 1], [0, 1.2, 1])}`, overflow: "visible" }}>
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x={-5} y={-86} width={10} height={24} rx={5} fill={C.butterDark} opacity={glow} style={{ rotate: `${i * 45}deg`, transformOrigin: "0px -10px" }} />
      ))}
      <circle cx={0} cy={-10} r={44} fill={C.butter} />
      <path d="M -14 -10 Q 0 10 14 -10" stroke={C.butterDark} strokeWidth={5} fill="none" />
      <rect x={-20} y={30} width={40} height={14} rx={5} fill={C.lavenderDark} />
      <rect x={-16} y={46} width={32} height={10} rx={5} fill={C.lavenderDark} />
    </svg>
  );
};

/** Tummy rumble squiggles. */
const Rumble: React.FC<{ x: number; y: number; on: boolean }> = ({ x, y, on }) => {
  const frame = useCurrentFrame();
  if (!on) return null;
  const j = Math.sin(frame / 1.5) * 4;
  return (
    <svg viewBox="-60 -40 120 80" width={120} height={80} style={{ position: "absolute", left: x - 60 + j, top: y - 40, overflow: "visible" }}>
      <path d="M -50 -20 q 10 -12 20 0 t 20 0 t 20 0" stroke={C.lavenderDark} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M -40 10 q 10 -12 20 0 t 20 0 t 20 0" stroke={C.lavenderDark} strokeWidth={6} fill="none" strokeLinecap="round" />
    </svg>
  );
};

/** Sweet-smell wisps drifting toward the left. */
const Smell: React.FC<{ x: number; y: number; on: number }> = ({ x, y, on }) => {
  const frame = useCurrentFrame();
  if (on <= 0) return null;
  return (
    <svg viewBox="0 0 600 200" width={600} height={200} style={{ position: "absolute", left: x - 600, top: y - 100, opacity: on, overflow: "visible" }}>
      {[0, 1].map((i) => {
        const d = (frame * 3 + i * 90) % 180;
        return (
          <path
            key={i}
            d={`M ${600 - d} ${80 + i * 50} q -40 -30 -80 0 t -80 0 t -80 0 t -80 0`}
            stroke={i ? "#F5B5D2" : "#FFD86B"}
            strokeWidth={10}
            fill="none"
            strokeLinecap="round"
            opacity={0.8}
          />
        );
      })}
      <circle cx={140} cy={60} r={18} fill="#B07CC6" />
      <circle cx={162} cy={70} r={16} fill="#C58BD8" />
      <ellipse cx={300} cy={140} rx={26} ry={20} fill="#FFD86B" />
    </svg>
  );
};

/* ───────────────────────────── 1 · Title ───────────────────────────── */

export const TitleScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const t = useT();
  const word = (i: number) => interpolate(frame, [8 + i * 8, 26 + i * 8], [0, 1], { ...clamp, easing: easeOut });
  const lines = [t({ en: "The Fox", es: "El Zorro" }), t({ en: "and the Stork", es: "y la Cigüeña" })];
  const walkIn = interpolate(frame, [0, 40], [0, 1], { ...clamp, easing: easeOut });
  return (
    <Wood dusk={0.55} lights={interpolate(frame, [10, 60], [0, 1], clamp)} house={false}>
      <Fox x={interpolate(walkIn, [0, 1], [-200, 360])} y={FEET} size={FOX} pose={frame > 40 ? "wave" : "stand"} walk={frame < 40 ? 1 : 0} eyes="happy" />
      <Stork x={interpolate(walkIn, [0, 1], [2150, 1660])} y={FEET} size={STORK} flip pose={frame > 40 ? "wave" : "stand"} walk={frame < 40 ? 1 : 0} eyes="happy" seed={2} />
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
                color: i === 0 ? FC.furDark : FC.storkTip,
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
    </Wood>
  );
};

/* ───────────────────────────── 2 · The video call ───────────────────────────── */

export const InviteScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const call = popAt(frame, cue("One evening, he video-called"), 16);
  const come = cue("“Come to dinner");
  const love = cue("“I’d love to!”");
  const walk = interpolate(frame, [0, 50], [0, 1], { ...clamp, easing: easeInOut });
  const scale = 0.36;
  return (
    <Camera from={1} to={1.04}>
      <Wood dusk={0.65}>
        <Fox
          x={interpolate(walk, [0, 1], [-160, 640])}
          y={FEET}
          size={FOX}
          pose={call > 0 ? "phone" : "stand"}
          walk={walk < 1 ? 1 : 0}
          eyes={frame > come ? "happy" : "open"}
          mouthOpen={frame > come && frame < love - 6 ? 0.4 + Math.sin(frame / 2.5) * 0.3 : 0}
        />
        {/* the video-call window */}
        {call > 0 ? (
          <div
            style={{
              position: "absolute",
              left: 1000,
              top: 120,
              width: 1920 * scale + 24,
              height: 1080 * scale + 84,
              background: FC.phone,
              borderRadius: 40,
              padding: "16px 12px",
              boxShadow: "0 14px 0 rgba(94,75,110,0.18)",
              scale: `${interpolate(call, [0, 0.7, 1], [0.2, 1.08, 1])}`,
              transformOrigin: "0% 100%",
            }}
          >
            <div style={{ position: "relative", width: 1920 * scale, height: 1080 * scale, overflow: "hidden", borderRadius: 28 }}>
              <div style={{ position: "absolute", width: 1920, height: 1080, scale: `${scale}`, transformOrigin: "0 0" }}>
                <Pond dusk={0.6}>
                  <Stork
                    x={900}
                    y={1200}
                    size={1100}
                    pose={frame > love ? "clap" : "wave"}
                    eyes={frame > love ? "happy" : "open"}
                    mouthOpen={frame > love && frame < love + 40 ? 0.6 : 0}
                    seed={1}
                  />
                </Pond>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "center", gap: 30, marginTop: 12 }}>
              <div style={{ width: 44, height: 44, borderRadius: 22, background: "#F37B8C" }} />
              <div style={{ width: 44, height: 44, borderRadius: 22, background: FC.led }} />
            </div>
          </div>
        ) : null}
        <Bubble x={720} y={500} text={{ en: "Come to dinner!", es: "¡Ven a cenar!" }} pop={popAt(frame, come, 12) * (frame < love ? 1 : 0)} width={480} fontSize={52} />
        <Bubble x={1620} y={780} text={{ en: "I’d love to!", es: "¡Me encantaría!" }} pop={popAt(frame, love, 12)} width={420} tail="right" fontSize={52} />
      </Wood>
    </Camera>
  );
};

/* ───────────────────────────── 3 · Very flat plates ───────────────────────────── */

export const CookScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const lights = interpolate(frame, [cue("twinkly lights"), cue("twinkly lights") + 30], [0, 1], clamp);
  const plates = popAt(frame, cue("trendy new plates"), 12);
  const flat = cue("very, very flat");
  const pour = cue("He poured the soup");
  const perfect = cue("“Perfect!”");
  const soup = interpolate(frame, [pour, pour + 40], [0, 1], clamp);
  const atTable = frame >= pour - 20;
  const move = interpolate(frame, [pour - 30, pour - 6], [0, 1], { ...clamp, easing: easeInOut });
  const squash = frame > flat && frame < flat + 40 ? interpolate(frame, [flat, flat + 10, flat + 30, flat + 40], [1, 0.4, 0.4, 1], clamp) : 1;
  return (
    <Camera from={1} to={1.05}>
      <Wood dusk={0.75} lights={lights}>
        <Table x={1080} top={TABLE_TOP} w={640} />
        <Stove x={1720} y={FEET} size={300} />
        {plates > 0 ? (
          <div style={{ position: "absolute", inset: 0, scale: `1 ${squash}`, transformOrigin: `1080px ${TABLE_TOP}px` }}>
            <FlatPlate x={920} y={TABLE_TOP + 4} w={220 * plates} soup={soup} ripple />
            <FlatPlate x={1240} y={TABLE_TOP + 4} w={220 * plates} soup={soup} ripple />
          </div>
        ) : null}
        <Fox
          x={interpolate(move, [0, 1], [1520, 1470])}
          y={FEET}
          size={FOX}
          flip={atTable}
          pose={atTable ? (frame > perfect ? "cheer" : "hold") : "stir"}
          eyes={frame > perfect ? "happy" : "open"}
          mouthOpen={frame > perfect && frame < perfect + 24 ? 0.6 : 0}
        />
        <Notes x={1440} y={520} on={frame < cue("He set the table") + 20} />
        {frame > flat && frame < pour ? <Shout x={1080} y={560} text={{ en: "So flat!", es: "¡Planitos!" }} pop={popAt(frame, flat, 10)} color="#7CC7E0" /> : null}
        <Bubble x={1470} y={500} text={{ en: "Perfect!", es: "¡Perfecto!" }} pop={popAt(frame, perfect, 12)} width={380} tail="right" />
        {frame > perfect ? <Sparkle x={1000} y={700} size={60} t={(frame - perfect) / 5} /> : null}
      </Wood>
    </Camera>
  );
};

/* ───────────────────────────── 4 · Soup on a flat plate ───────────────────────────── */

const FOX_AT_TABLE: Placed = { x: 600, y: FEET, size: FOX };
const STORK_AT_TABLE: Placed = { x: 1360, y: FEET, size: STORK, flip: true };
const PECK = neckFor(STORK_AT_TABLE, TABLE_TOP - 8);
const STORK_PLATE_X = storkBeakTip(STORK_AT_TABLE, PECK).x;

export const DinnerScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const ding = cue("Ding-dong!");
  const dig = cue("“Dig in!”");
  const lap = cue("lap, lap, lap");
  const sip = cue("Stella tried to sip.");
  const tap = cue("Tap! Tap!");
  const hungry = cue("“Not hungry?”");
  const more = cue("“More for me!”");
  const arrive = interpolate(frame, [ding + 10, dig - 6], [0, 1], { ...clamp, easing: easeInOut });
  const licking = frame >= lap && frame < sip;
  const pecking = frame >= tap - 4 && frame < hungry;
  const foxSoup = interpolate(frame, [lap, sip - 6], [1, 0], clamp);
  const grab = interpolate(frame, [more, more + 18], [0, 1], { ...clamp, easing: easeInOut });
  const storkPlateX = interpolate(grab, [0, 1], [STORK_PLATE_X, 990]);
  return (
    <Camera from={1} to={1.04}>
      <Wood dusk={0.85} lights={1}>
        <Table x={1010} top={TABLE_TOP} w={660} />
        <FlatPlate x={790} y={TABLE_TOP + 4} w={220} soup={foxSoup} ripple={licking} />
        <FlatPlate x={storkPlateX} y={TABLE_TOP + 4} w={220} soup={1} ripple={pecking} />
        <Fox
          {...FOX_AT_TABLE}
          pose={licking ? "lick" : frame > more ? "hold" : frame > dig - 2 && frame < lap ? "wave" : "stand"}
          tongue={licking}
          eyes={licking ? "happy" : frame > hungry ? "open" : "happy"}
          mouthOpen={(frame > dig && frame < dig + 24) || (frame > hungry && frame < hungry + 20) || (frame > more && frame < more + 24) ? 0.6 : 0}
          headTilt={frame >= hungry && frame < more ? -10 : 0}
        />
        <Stork
          {...STORK_AT_TABLE}
          x={interpolate(arrive, [0, 1], [2150, STORK_AT_TABLE.x])}
          walk={arrive > 0 && arrive < 1 ? 1 : 0}
          pose={pecking ? "peck" : arrive < 1 || frame < lap ? "hold" : "stand"}
          flowers={frame < lap}
          neck={pecking ? PECK - 4 : frame >= sip ? 10 : 0}
          eyes={frame > tap + 20 ? "worried" : frame > hungry ? "sad" : "happy"}
          seed={3}
        />
        <Shout x={1500} y={300} text={{ en: "Ding-dong!", es: "¡Din, don!" }} pop={popAt(frame, ding, 10) * (frame < dig ? 1 : 0)} color={FC.storkTip} />
        <Bubble x={720} y={520} text={{ en: "Dig in!", es: "¡A comer!" }} pop={popAt(frame, dig, 12) * (frame < lap ? 1 : 0)} width={340} />
        <Shout x={760} y={470} text={{ en: "Lap! Lap! Lap!", es: "¡Lam! ¡Lam! ¡Lam!" }} pop={popAt(frame, lap, 10) * (frame < sip ? 1 : 0)} color={FC.furDark} size={84} />
        <Shout x={1200} y={500} text={{ en: "Tap! Tap!", es: "¡Toc! ¡Toc!" }} pop={popAt(frame, tap, 10) * (frame < hungry ? 1 : 0)} color={FC.storkTip} size={88} />
        <Bubble x={700} y={500} text={{ en: "Not hungry?", es: "¿No tienes hambre?" }} pop={popAt(frame, hungry, 12) * (frame < more ? 1 : 0)} width={480} />
        <Bubble x={700} y={500} text={{ en: "More for me!", es: "¡Más para mí!" }} pop={popAt(frame, more, 12)} width={460} />
      </Wood>
    </Camera>
  );
};

/* ───────────────────────────── 5 · Stella's idea ───────────────────────────── */

export const HomeScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const idea = cue("Then she had an idea.");
  const msg = cue("She sent Finn a message");
  const smile = cue("And she smiled");
  const walk = interpolate(frame, [0, idea - 10], [0, 1], { ...clamp, easing: easeInOut });
  const fly = interpolate(frame, [smile - 10, smile + 20], [0, 1], { ...clamp, easing: easeInOut });
  const card = popAt(frame, msg + 8, 12);
  const t = useT();
  return (
    <Camera from={1} to={1.05}>
      <Pond dusk={0.9}>
        <Stork
          x={interpolate(walk, [0, 1], [-200, 860])}
          y={FEET}
          size={STORK}
          walk={walk < 1 ? 0.7 : 0}
          pose={frame > msg ? "phone" : "stand"}
          neck={frame < idea ? 14 : 0}
          eyes={frame < idea ? "sad" : frame > smile ? "sly" : "wide"}
          seed={4}
        />
        <Rumble x={interpolate(walk, [0, 1], [-200, 860]) - 20} y={FEET - 230} on={frame > 20 && frame < idea} />
        <Bulb x={1010} y={300} pop={popAt(frame, idea, 12) * (frame < msg + 20 ? 1 : 0)} />
        {card > 0 ? (
          <div
            style={{
              position: "absolute",
              left: interpolate(fly, [0, 1], [1040, 2000]),
              top: interpolate(fly, [0, 1], [340, 120]),
              width: 560,
              background: C.cream,
              borderRadius: 36,
              padding: "24px 34px",
              boxShadow: "0 10px 0 rgba(94,75,110,0.14)",
              scale: `${interpolate(card, [0, 0.7, 1], [0.2, 1.08, 1]) * (1 - fly * 0.5)}`,
              rotate: `${-3 + fly * 10}deg`,
              fontSize: 44,
              fontWeight: 600,
              color: C.ink,
              lineHeight: 1.2,
            }}
          >
            <div style={{ fontSize: 30, color: FC.storkTip, marginBottom: 6 }}>{t({ en: "To: Finn", es: "Para: Finn" })}</div>
            {t({ en: "Come to my house tomorrow. Smoothies!", es: "Ven a mi casa mañana. ¡Batidos!" })}
          </div>
        ) : null}
        {frame > smile ? <Sparkle x={1040} y={420} size={60} t={(frame - smile) / 5} color={FC.smoothie} /> : null}
      </Pond>
    </Camera>
  );
};

/* ───────────────────────────── 6 · Tall, skinny bottles ───────────────────────────── */

const STORK_AT_POND: Placed = { x: 1300, y: FEET, size: STORK, flip: true };
const SIP = neckFor(STORK_AT_POND, TABLE_TOP - 250);
const STORK_BOTTLE_X = storkBeakTip(STORK_AT_POND, SIP).x + 4;
const FOX_AT_POND: Placed = { x: 600, y: FEET, size: FOX };
const FOX_BOTTLE_X = 760;

export const SmoothieScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const smell = cue("It smelled of berries");
  const pour = cue("Stella poured");
  const cheers = cue("“Cheers!”");
  const sip = cue("sip, sip, sip");
  const arrive = interpolate(frame, [0, smell - 6], [0, 1], { ...clamp, easing: easeInOut });
  const bottles = popAt(frame, pour + 10, 12);
  const sipping = frame >= sip && frame < sip + 70;
  const level = interpolate(frame, [sip, sip + 66], [0.85, 0.05], clamp);
  return (
    <Camera from={1} to={1.04}>
      <Pond dusk={0.6}>
        <Table x={1000} top={TABLE_TOP} w={640} cloth="#C9E9F5" clothDark="#A6D8EE" />
        <Fox
          {...FOX_AT_POND}
          x={interpolate(arrive, [0, 1], [-200, FOX_AT_POND.x])}
          walk={arrive < 1 ? 1.2 : 0}
          eyes={frame > smell ? "happy" : "open"}
          headTilt={frame > smell && frame < pour ? -14 : 0}
          pose={frame > cheers ? "hold" : "stand"}
        />
        <Smell x={1150} y={560} on={interpolate(frame, [smell - 4, smell + 10, pour + 10, pour + 20], [0, 1, 1, 0], clamp)} />
        <Stork {...STORK_AT_POND} pose={sipping ? "sip" : frame > pour - 4 && frame < pour + 30 ? "hold" : "stand"} neck={sipping ? SIP : 0} eyes={sipping ? "happy" : "open"} mouthOpen={frame > cheers && frame < cheers + 20 ? 0.6 : 0} seed={5} />
        {bottles > 0 ? (
          <>
            <TallBottle x={FOX_BOTTLE_X} y={TABLE_TOP + 6} h={260 * bottles} level={0.85} />
            <TallBottle x={STORK_BOTTLE_X} y={TABLE_TOP + 6} h={260 * bottles} level={level} />
          </>
        ) : null}
        <Bubble x={1220} y={440} text={{ en: "Cheers!", es: "¡Salud!" }} pop={popAt(frame, cheers, 12) * (frame < sip ? 1 : 0)} width={340} tail="right" />
        <Shout x={1300} y={300} text={{ en: "Sip! Sip! Sip!", es: "¡Sorbo! ¡Sorbo!" }} pop={popAt(frame, sip, 10)} color={FC.smoothie} size={84} />
      </Pond>
    </Camera>
  );
};

/* ───────────────────────────── 7 · Nose stuck! ───────────────────────────── */

export const StuckScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const tryIt = cue("Finn tried to drink.");
  const wide = cue("But his nose was too wide!");
  const tilt = cue("He tilted the bottle");
  const oops = cue("Oops!");
  const pop = cue("Pop!");
  const thirsty = cue("“Not thirsty?”");
  const droop = cue("Finn’s ears drooped.");
  const knew = cue("“Now I know how you felt.”");
  const onNose = frame >= tryIt + 10 && frame < pop;
  const tilting = frame >= tilt && frame < oops ? Math.sin((frame - tilt) / 6) * 22 : 0;
  const stuckShake = frame >= oops && frame < pop ? Math.sin(frame / 1.6) * 10 : 0;
  const fly = interpolate(frame, [pop, pop + 24], [0, 1], clamp);
  const ears = interpolate(frame, [droop, droop + 14], [0, 1], clamp);
  const nose = { x: FOX_AT_POND.x - FOX / 2 + (334 * FOX) / 400, y: FEET - FOX + (186 * FOX) / 400 };
  return (
    <Camera from={1.02} to={1.08}>
      <Pond dusk={0.7}>
        <Table x={1000} top={TABLE_TOP} w={640} cloth="#C9E9F5" clothDark="#A6D8EE" />
        <Fox
          {...FOX_AT_POND}
          pose={onNose ? "drink" : "stand"}
          noseBottle={onNose ? 1 : 0}
          bottleTilt={tilting + stuckShake}
          headTilt={onNose ? -14 + tilting * 0.4 + stuckShake * 0.5 : frame > droop ? 10 : 0}
          earsDown={ears}
          eyes={frame > droop ? "sad" : frame >= oops && frame < pop + 20 ? "wide" : frame >= wide ? "worried" : "open"}
          mouthOpen={frame > knew && frame < knew + 40 ? 0.35 : 0}
        />
        {!onNose && frame < tryIt + 10 ? <TallBottle x={FOX_BOTTLE_X} y={TABLE_TOP + 6} h={260} level={0.85} /> : null}
        {frame >= pop ? (
          <TallBottle
            x={interpolate(fly, [0, 1], [nose.x + 80, FOX_BOTTLE_X])}
            y={interpolate(fly, [0, 0.5, 1], [nose.y - 40, nose.y - 260, TABLE_TOP + 6])}
            h={260}
            level={0.85}
            rotate={interpolate(fly, [0, 1], [60, 360])}
          />
        ) : null}
        <TallBottle x={STORK_BOTTLE_X} y={TABLE_TOP + 6} h={260} level={0.05} />
        <Stork {...STORK_AT_POND} pose={frame >= oops && frame < thirsty ? "clap" : "stand"} eyes={frame > droop ? "open" : "happy"} neck={frame > thirsty ? 8 : 0} mouthOpen={frame > thirsty && frame < thirsty + 22 ? 0.6 : 0} seed={5} />
        <Shout x={nose.x + 60} y={300} text={{ en: "Oops!", es: "¡Uy!" }} pop={popAt(frame, oops, 10) * (frame < pop ? 1 : 0)} color={FC.furDark} />
        <Shout x={nose.x + 120} y={330} text={{ en: "POP!", es: "¡POP!" }} pop={popAt(frame, pop, 8) * (frame < pop + 40 ? 1 : 0)} color={FC.smoothie} size={130} />
        {frame >= pop && frame < pop + 30 ? [0, 1, 2, 3].map((i) => <Sparkle key={i} x={nose.x + 40 + i * 50} y={nose.y - 60 - (i % 2) * 60} size={56} t={(frame - pop) / 4 + i} />) : null}
        <Bubble x={1220} y={400} text={{ en: "Not thirsty?", es: "¿No tienes sed?" }} pop={popAt(frame, thirsty, 12) * (frame < knew ? 1 : 0)} width={430} tail="right" />
        <Bubble x={560} y={420} text={{ en: "Now I know how you felt.", es: "Ahora sé cómo te sentiste." }} pop={popAt(frame, knew, 12)} width={700} fontSize={46} />
      </Pond>
    </Camera>
  );
};

/* ───────────────────────────── 8 · A picnic for everyone ───────────────────────────── */

const PICNIC_TOP = 790;
const FOX_PICNIC: Placed = { x: 640, y: FEET, size: FOX };
const STORK_PICNIC: Placed = { x: 1330, y: FEET, size: STORK, flip: true };
const JAR_H = 190;
const JAR_NECK = neckFor(STORK_PICNIC, PICNIC_TOP - JAR_H + 20);
const JAR_X = storkBeakTip(STORK_PICNIC, JAR_NECK).x;

export const PicnicScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const sorry1 = cue("“I’m sorry, Stella,”");
  const sorry2 = cue("“And I’m sorry");
  const weekend = cue("So, the next weekend");
  const robotIn = cue("a little delivery robot");
  const jar = cue("with a tall jar");
  const bowl = cue("a wide bowl");
  const yum = cue("Yum!");
  const day = frame >= weekend;
  const roll = interpolate(frame, [robotIn - 10, robotIn + 30], [0, 1], { ...clamp, easing: easeOut });
  const eating = frame >= yum - 10;
  return (
    <Camera from={1} to={1.04}>
      <Pond dusk={day ? 0 : 0.7}>
        {day ? <Table x={1000} top={PICNIC_TOP} w={560} cloth="#FFE6A8" clothDark="#F8CF6E" /> : null}
        <Fox
          {...FOX_PICNIC}
          pose={eating ? "eat" : day ? "cheer" : "stand"}
          tongue={eating && frame % 30 < 20}
          eyes={frame < sorry2 ? "sad" : "happy"}
          earsDown={frame < sorry2 ? 0.6 : 0}
          mouthOpen={frame > sorry1 && frame < sorry1 + 40 ? 0.4 : 0}
        />
        <Stork
          {...STORK_PICNIC}
          pose={eating ? "sip" : day ? "cheer" : "stand"}
          neck={eating ? JAR_NECK : 0}
          eyes={frame < sorry2 ? "open" : "happy"}
          mouthOpen={frame > sorry2 && frame < sorry2 + 40 ? 0.5 : 0}
          seed={6}
        />
        {day ? <PicnicBowl x={800} y={PICNIC_TOP + 4} w={210} pop={popAt(frame, bowl, 12)} /> : null}
        {day ? <PicnicJar x={JAR_X} y={PICNIC_TOP + 6} h={JAR_H} pop={popAt(frame, jar, 12)} /> : null}
        {day ? <Robot x={interpolate(roll, [0, 1], [-200, 250])} y={FEET} size={300} rolling={roll > 0 && roll < 1} love={frame > yum} basket={frame < jar} /> : null}
        <Bubble x={720} y={480} text={{ en: "I’m sorry, Stella.", es: "Perdóname, Estela." }} pop={popAt(frame, sorry1, 12) * (frame < sorry2 ? 1 : 0)} width={480} fontSize={48} />
        <Bubble x={1210} y={380} text={{ en: "I’m sorry too!", es: "¡Perdóname tú!" }} pop={popAt(frame, sorry2, 12) * (frame < weekend ? 1 : 0)} width={420} tail="right" fontSize={48} />
        {frame > sorry2 && frame < weekend ? <Heart x={980} y={420} size={110} beat={Math.max(0, Math.sin((frame - sorry2) / 5))} /> : null}
        <Shout x={980} y={330} text={{ en: "Yum!", es: "¡Qué rico!" }} pop={popAt(frame, yum, 10)} color={C.pinkDark} size={120} />
        {frame > yum
          ? [0, 1, 2].map((i) => <Heart key={i} x={820 + i * 160} y={260 + (i % 2) * 60} size={70} beat={Math.max(0, Math.sin((frame - yum) / 6 + i))} />)
          : null}
      </Pond>
    </Camera>
  );
};

/* ───────────────────────────── 9 · The moral ───────────────────────────── */

export const MoralScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const t = useT();
  const card = interpolate(frame, [0, 18], [0, 1], { ...clamp, easing: easeOut });
  const body = interpolate(frame, [cue("treat others"), cue("treat others") + 16], [0, 1], clamp);
  const echo = interpolate(frame, [cue("And when friends"), cue("And when friends") + 16], [0, 1], clamp);
  const end = popAt(frame, cue("The end!"), 14);
  return (
    <Wood dusk={0.6} lights={1} house={false}>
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
          <div style={{ fontSize: 58, fontWeight: 700, color: FC.furDark, marginBottom: 20 }}>{t({ en: "The Moral of the Story", es: "La moraleja del cuento" })}</div>
          <div style={{ fontSize: 66, fontWeight: 600, color: C.ink, lineHeight: 1.2, textWrap: "balance", opacity: body, translate: `0px ${(1 - body) * 20}px` }}>
            {t({ en: "Treat others the way you’d like to be treated.", es: "Trata a los demás como te gustaría que te trataran." })}
          </div>
          <div style={{ marginTop: 22, fontSize: 44, fontWeight: 500, color: C.pinkDark, lineHeight: 1.25, textWrap: "balance", opacity: echo }}>
            {t({ en: "When friends come over, make sure everyone can join in!", es: "Cuando vengan amigos, ¡que todos puedan participar!" })}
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
      <Fox x={170} y={1070} size={300} pose={end > 0 ? "cheer" : "stand"} eyes="happy" />
      <Stork x={1770} y={1070} size={420} flip pose={end > 0 ? "cheer" : "stand"} eyes="happy" seed={2} />
    </Wood>
  );
};
