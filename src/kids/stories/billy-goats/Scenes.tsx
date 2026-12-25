/**
 * The Three Billy Goats Gruff — one component per story beat. Each runs inside its own
 * <Sequence>, so `useCurrentFrame()` is scene-local; beats are cued to the narration.
 */

import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Bubble, C, Camera, Heart, Meadow, Sparkle, clamp, cueFrame, easeInOut, easeOut, popAt, useT, type Localized } from "../../kit";
import { FEET, GATE_X, Picnic, StreamWorld, TollGate } from "./Backgrounds";
import { BG, Goat, Troll, type GoatKind } from "./Characters";
import type { Scene } from "./story";

type SceneProps = { scene: Scene };

const useCue = (scene: Scene) => {
  const { fps } = useVideoConfig();
  return (p: string) => cueFrame(scene, p, fps);
};

const SIZE: Record<GoatKind, number> = { little: 250, middle: 310, big: 390 };
const TROLL = 340;
const TROLL_X = 1180;
const UNDER_X = 760;

const talking = (frame: number, from: number, to: number) => (frame >= from && frame < to ? 0.45 + Math.sin(frame / 2.4) * 0.35 : 0);
const ramp = (frame: number, from: number, to: number) => interpolate(frame, [from, to], [0, 1], { ...clamp, easing: easeInOut });
const during = (frame: number, from: number, to: number) => popAt(frame, from, 10) * (frame < to ? 1 : 0);

/** Big wobbly sound word ("Trip, trap!"). */
const Shout: React.FC<{ x: number; y: number; text: Localized; pop: number; color?: string; size?: number }> = ({ x, y, text, pop, color = "#D84A74", size = 96 }) => {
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
        rotate: `${Math.sin(frame / 3) * 3}deg`,
      }}
    >
      {t(text)}
    </div>
  );
};

/** Grumbo waiting under the bridge, up to his middle in the stream. */
const UnderTroll: React.FC<{ rise?: number; mood?: React.ComponentProps<typeof Troll>["mood"] }> = ({ rise = 0, mood = "grumpy" }) => {
  if (rise >= 1) return null;
  return <Troll x={UNDER_X} y={1085 - rise * 500} size={300} mood={mood} />;
};

/* ───────────────────────────── 1 · Title ───────────────────────────── */

export const TitleScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const t = useT();
  const word = (i: number) => interpolate(frame, [8 + i * 8, 26 + i * 8], [0, 1], { ...clamp, easing: easeOut });
  const lines = [t({ en: "The Three", es: "Los Tres" }), t({ en: "Billy Goats Gruff", es: "Chivitos Gruff" })];
  const inn = ramp(frame, 0, 45);
  const walk = frame < 45 ? 1 : 0;
  return (
    <StreamWorld under={<UnderTroll />}>
      <Goat kind="big" x={interpolate(inn, [0, 1], [-500, 250])} y={FEET} size={SIZE.big} walk={walk} eyes="happy" />
      <Goat kind="middle" x={interpolate(inn, [0, 1], [-250, 600])} y={FEET} size={SIZE.middle} walk={walk} eyes="happy" seed={2} />
      <Goat kind="little" x={interpolate(inn, [0, 1], [0, 900])} y={FEET} size={SIZE.little} walk={walk} eyes="happy" seed={4} />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 70 }}>
        <div
          style={{
            background: C.cream,
            borderRadius: 64,
            padding: "30px 90px 40px",
            boxShadow: "0 16px 0 rgba(94,75,110,0.12)",
            textAlign: "center",
            scale: `${interpolate(frame, [0, 16], [0.6, 1], { ...clamp, easing: easeOut })}`,
            opacity: interpolate(frame, [0, 8], [0, 1], clamp),
          }}
        >
          {lines.map((l, i) => (
            <div key={i} style={{ fontSize: i ? 118 : 90, fontWeight: 700, color: i ? "#D84A74" : "#4C9C86", lineHeight: 1.1, opacity: word(i), translate: `0px ${interpolate(word(i), [0, 1], [40, 0])}px` }}>
              {l}
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </StreamWorld>
  );
};

/* ───────────────────────────── 2 · The hill ───────────────────────────── */

const MapPanel: React.FC<{ show: number; path: number }> = ({ show, path }) => {
  const t = useT();
  if (show <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 660, top: 80, width: 640, height: 420, borderRadius: 44, background: C.ink, padding: 20, scale: `${interpolate(show, [0, 0.7, 1], [0, 1.08, 1])}`, boxShadow: "0 16px 0 rgba(94,75,110,0.18)" }}>
      <svg viewBox="0 0 600 380" width={600} height={380} style={{ display: "block", borderRadius: 28 }}>
        <rect width={600} height={380} fill="#F4EAD5" />
        <rect x={400} width={200} height={380} fill={C.grass} />
        <path d="M 300 0 Q 340 130 290 210 Q 250 300 300 380" stroke={BG.water} strokeWidth={70} fill="none" />
        <rect x={238} y={172} width={112} height={46} rx={10} fill={BG.wood} />
        {[258, 284, 310, 336].map((x) => (
          <rect key={x} x={x - 3} y={172} width={6} height={46} fill={BG.woodDark} />
        ))}
        <path d="M 100 270 Q 160 200 240 196 L 350 196 Q 420 190 490 140" stroke="#D84A74" strokeWidth={12} fill="none" strokeLinecap="round" strokeDasharray="640" strokeDashoffset={640 * (1 - path)} />
        <circle cx={100} cy={270} r={22} fill="#D84A74" />
        {[470, 520, 505].map((x, i) => (
          <circle key={x} cx={x} cy={[120, 150, 92][i]} r={18} fill={[C.pinkDark, C.butterDark, C.lavenderDark][i]} />
        ))}
        <text x={120} y={340} textAnchor="middle" fontSize={34} fontWeight={700} fill={C.ink}>
          {t({ en: "Us", es: "Aquí" })}
        </text>
        <text x={500} y={340} textAnchor="middle" fontSize={34} fontWeight={700} fill={C.ink}>
          {t({ en: "Yum!", es: "¡Ñam!" })}
        </text>
      </svg>
    </div>
  );
};

export const HillScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const little = cue("Little, Middle");
  const gone = cue("They had nibbled");
  const across = cue("But across the stream");
  const map = cue("Big Gruff checked");
  const way = cue("There was only one way");
  const names: [GoatKind, number, number, Localized][] = [
    ["big", 190, little + 30, { en: "Big!", es: "¡Grande!" }],
    ["middle", 440, little + 16, { en: "Middle!", es: "¡Mediano!" }],
    ["little", 640, little, { en: "Little!", es: "¡Pequeño!" }],
  ];
  return (
    <Camera from={1} to={1.05}>
      <StreamWorld under={<UnderTroll />}>
        {names.map(([k, x], i) => (
          <Goat key={k} kind={k} x={x} y={FEET} size={SIZE[k]} seed={i * 3} eyes={frame > gone && frame < across ? "sad" : frame > across && frame < map ? "wide" : "happy"} />
        ))}
        {names.map(([k, x, at, label], i) => (
          <Shout key={k} x={x + 40} y={FEET - SIZE[k] - 40 - (i === 2 ? 20 : 0)} text={label} pop={during(frame, at, gone + 10)} size={62} />
        ))}
        {frame > across && frame < map
          ? [1560, 1700, 1840].map((x, i) => <Sparkle key={x} x={x} y={620 + (i % 2) * 70} size={90} t={(frame - across) / 6 + i} />)
          : null}
        <MapPanel show={popAt(frame, map, 12)} path={ramp(frame, way, way + 50)} />
      </StreamWorld>
    </Camera>
  );
};

/* ───────────────────────────── 3 · Grumbo ───────────────────────────── */

export const TrollScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const named = cue("troll called Grumbo");
  const gate = cue("He had a shiny new");
  const nobody = cue("“Nobody crosses my bridge,”");
  const words = cue("“without the magic words!”");
  const rise = ramp(frame, nobody - 14, nobody + 6);
  return (
    <Camera from={1} to={1.05}>
      <StreamWorld under={<UnderTroll rise={rise} />}>
        {rise >= 1 ? <Troll x={TROLL_X - 140} y={FEET} size={TROLL} talk={talking(frame, nobody + 6, words + 40)} /> : null}
        <TollGate pop={popAt(frame, gate, 14)} lamp={frame > words ? "no" : "off"} />
        <Shout x={960} y={300} text={{ en: "Grumbo!", es: "¡Grumbo!" }} pop={during(frame, named, gate)} color="#4C9C86" />
        {frame > gate && frame < nobody ? <Sparkle x={GATE_X + 90} y={380} size={110} t={(frame - gate) / 5} /> : null}
        <Bubble x={1000} y={400} text={{ en: "NOBODY crosses my bridge!", es: "¡NADIE cruza mi puente!" }} pop={during(frame, nobody + 4, words)} tail="right" width={620} />
        <Bubble x={1000} y={400} text={{ en: "Not without the magic words!", es: "¡Sin las palabras mágicas, no!" }} pop={popAt(frame, words, 10)} tail="right" width={620} />
      </StreamWorld>
    </Camera>
  );
};

/* ───────────────────────────── 4 & 5 · Little and Middle ───────────────────────────── */

type Visit = {
  kind: GoatKind;
  arrive: number;
  triptrap: number;
  popUp: number;
  trollAsks: number;
  asks: Localized;
  guess: number;
  says: Localized;
  wrong: number;
  brother: number;
  brotherText: Localized;
  off: number;
};

const Crossing: React.FC<Visit> = (v) => {
  const frame = useCurrentFrame();
  const inn = ramp(frame, v.arrive, v.popUp);
  const out = ramp(frame, v.off + 4, v.off + 44);
  const x = out > 0 ? interpolate(out, [0, 1], [700, 2150]) : interpolate(inn, [0, 1], [-250, 700]);
  const moving = (inn > 0 && inn < 1) || out > 0 ? 1 : 0;
  const rise = ramp(frame, v.popUp - 10, v.popUp + 8);
  const gateOpen = ramp(frame, v.off - 6, v.off + 10);
  const headY = FEET - SIZE[v.kind] - 40;
  const notWrong = frame >= v.wrong && frame < v.brother;
  return (
    <StreamWorld under={<UnderTroll rise={rise} />} wobble={moving * 0.25}>
      {rise >= 1 ? (
        <Troll x={TROLL_X} y={FEET} size={TROLL} mood="grumpy" talk={talking(frame, v.trollAsks, v.guess - 4) || talking(frame, v.wrong, v.wrong + 20) || talking(frame, v.off - 18, v.off)} />
      ) : null}
      <TollGate open={gateOpen} lamp={notWrong ? "no" : "off"} />
      <Goat
        kind={v.kind}
        x={x}
        y={FEET}
        size={SIZE[v.kind]}
        scooter
        helmet
        walk={moving}
        eyes={notWrong ? "wide" : frame > v.brother ? "happy" : "open"}
        talk={talking(frame, v.guess, v.wrong - 4) || talking(frame, v.brother, v.brother + 60)}
      />
      <Shout x={520} y={260} text={{ en: "Trip, trap, trip, trap!", es: "¡Trip, trap, trip, trap!" }} pop={during(frame, v.triptrap, v.trollAsks - 4)} color="#8A5A34" />
      <Bubble x={TROLL_X - 100} y={400} text={v.asks} pop={during(frame, v.trollAsks, v.guess)} tail="right" width={640} />
      <Bubble x={720} y={headY} text={v.says} pop={during(frame, v.guess, v.wrong)} width={520} />
      <Shout x={1000} y={240} text={{ en: "WRONG!", es: "¡NO!" }} pop={during(frame, v.wrong, v.brother)} size={140} />
      <Bubble x={720} y={headY} text={v.brotherText} pop={during(frame, v.brother, v.off - 20)} width={640} />
      <Bubble x={TROLL_X - 100} y={400} text={{ en: "Hmph. Off you go.", es: "Bah. Pasa, anda." }} pop={during(frame, v.off - 20, v.off + 36)} tail="right" width={520} />
    </StreamWorld>
  );
};

export const LittleScene: React.FC<SceneProps> = ({ scene }) => {
  const cue = useCue(scene);
  return (
    <Crossing
      kind="little"
      arrive={0}
      triptrap={cue("Trip, trap, trip")}
      popUp={cue("“Who’s that trip-trapping") - 6}
      trollAsks={cue("“Who’s that trip-trapping")}
      asks={{ en: "Who’s that trip-trapping over my bridge?", es: "¿Quién hace trip-trap en mi puente?" }}
      guess={cue("“Um... abracadabra?”")}
      says={{ en: "Um... abracadabra?", es: "Mmm... ¿abracadabra?" }}
      wrong={cue("“Wrong!”")}
      brother={cue("“My brother’s coming.")}
      brotherText={{ en: "My brother knows more words!", es: "¡Mi hermano sabe más palabras!" }}
      off={cue("“Hmph. Off you go.”") + 22}
    />
  );
};

export const MiddleScene: React.FC<SceneProps> = ({ scene }) => {
  const cue = useCue(scene);
  return (
    <Crossing
      kind="middle"
      arrive={0}
      triptrap={cue("Trip, trap, trip")}
      popUp={cue("“What are the magic words?”") - 8}
      trollAsks={cue("“What are the magic words?”")}
      asks={{ en: "What are the magic words?", es: "¿Cuáles son las palabras mágicas?" }}
      guess={cue("“Er... sizzling sausages?”")}
      says={{ en: "Er... sizzling sausages?", es: "Eh... ¿salchichas chispeantes?" }}
      wrong={cue("“Wrong!”")}
      brother={cue("“My big brother’s coming.")}
      brotherText={{ en: "My big brother is very clever!", es: "¡Mi hermano mayor es muy listo!" }}
      off={cue("“Hmph. Off you go, too.”") + 22}
    />
  );
};

/* ───────────────────────────── 6 · Big Gruff says please ───────────────────────────── */

export const BigScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const trip = cue("TRIP! TRAP!");
  const itwas = cue("It was Big Gruff!");
  const who = cue("“WHO’S THAT?”");
  const stopped = cue("Big Gruff stopped.");
  const helmet = cue("He took off his helmet");
  const please = cue("“Hello! May we cross, please?”");
  const ding = cue("Ding!");
  const inn = ramp(frame, trip - 6, itwas + 20);
  const off = ramp(frame, helmet + 6, helmet + 24);
  const rise = ramp(frame, who - 14, who + 4);
  const wobble = interpolate(frame, [trip, trip + 8, stopped - 10, stopped], [0, 1, 1, 0], clamp);
  return (
    <Camera from={1} to={1.05}>
      <StreamWorld under={<UnderTroll rise={rise} />} wobble={wobble * (inn < 1 || frame < who + 30 ? 1 : 0.2)}>
        {rise >= 1 ? (
          <Troll x={TROLL_X} y={FEET} size={TROLL} mood={frame > please + 20 ? "surprised" : "grumpy"} talk={talking(frame, who, who + 34)} />
        ) : null}
        <TollGate open={ramp(frame, ding, ding + 16)} lamp={frame >= ding ? "yes" : "off"} />
        <Goat
          kind="big"
          x={interpolate(inn, [0, 1], [-300, 680])}
          y={FEET}
          size={SIZE.big}
          walk={inn > 0 && inn < 1 ? 1 : 0}
          helmet={off < 0.05}
          scooter={frame < stopped}
          eyes={frame > helmet ? "happy" : "open"}
          talk={talking(frame, please, please + 45)}
        />
        {off >= 0.05 ? (
          <svg viewBox="-90 -60 180 80" width={180} height={80} style={{ position: "absolute", left: interpolate(off, [0, 1], [700, 330]), top: interpolate(off, [0, 0.5, 1], [390, 420, 670]), filter: "var(--char-outline, none)" }}>
            <path d="M -74 0 Q -70 -56 0 -54 Q 72 -52 74 0 Z" fill={BG.helmet[2]} />
            <rect x={-80} y={-8} width={160} height={18} rx={9} fill={BG.helmet[2]} />
          </svg>
        ) : null}
        <Shout x={640} y={230} text={{ en: "TRIP! TRAP!", es: "¡TRIP! ¡TRAP!" }} pop={during(frame, trip, who - 6)} size={150} color="#8A5A34" />
        <Bubble x={TROLL_X + 100} y={400} text={{ en: "WHO’S THAT?!", es: "¡¿QUIÉN ANDA AHÍ?!" }} pop={during(frame, who, helmet)} tail="right" width={520} fontSize={66} />
        <Bubble x={720} y={330} text={{ en: "Hello! May we cross, please?", es: "¡Hola! ¿Podemos cruzar, por favor?" }} pop={popAt(frame, please, 10)} width={620} fontSize={58} />
        <Shout x={1400} y={250} text={{ en: "DING!", es: "¡DIN!" }} pop={popAt(frame, ding, 10)} size={140} color="#2F9E63" />
        {frame > ding ? [1250, 1560, 1680].map((x, i) => <Sparkle key={x} x={x} y={420 + i * 70} size={110} t={(frame - ding) / 5 + i} />) : null}
      </StreamWorld>
    </Camera>
  );
};

/* ───────────────────────────── 7 · "You said please" ───────────────────────────── */

export const PleaseScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const said = cue("“You said please,”");
  const zoom = cue("“Everybody just zooms");
  const nobody = cue("Nobody ever stops");
  const ears = cue("His big ears drooped.");
  const come = cue("“Then come and picnic");
  const thanks = cue("“Thank you,”");
  const smile = cue("and he almost smiled.");
  const mood = frame > thanks ? "happy" : frame > come ? "surprised" : frame > zoom ? "sad" : "surprised";
  return (
    <Camera from={1.04} to={1.12}>
      <StreamWorld>
        <Troll x={1110} y={FEET} size={TROLL + 40} mood={mood} talk={talking(frame, said, said + 30) || talking(frame, zoom, nobody + 40) || talking(frame, thanks, thanks + 22)} />
        <TollGate open={1} lamp="yes" />
        <Goat kind="big" x={660} y={FEET} size={SIZE.big} eyes={frame > come ? "happy" : frame > ears ? "sad" : "open"} talk={talking(frame, come, thanks - 8)} />
        <Bubble x={1000} y={350} text={{ en: "You said... please.", es: "Dijiste... por favor." }} pop={during(frame, said, zoom)} tail="right" width={560} />
        <Bubble x={1000} y={350} text={{ en: "Nobody ever stops to say hello.", es: "Nadie se detiene a decirme hola." }} pop={during(frame, nobody, ears + 20)} tail="right" width={620} />
        <Bubble x={720} y={330} text={{ en: "Come and picnic with us!", es: "¡Ven de picnic con nosotros!" }} pop={during(frame, come, thanks)} width={600} />
        <Bubble x={1000} y={350} text={{ en: "Thank you!", es: "¡Gracias!" }} pop={popAt(frame, thanks, 10)} tail="right" width={420} fontSize={68} />
        {frame > smile - 6 ? [880, 1330].map((x, i) => <Heart key={x} x={x} y={470 - ((frame - smile) % 40)} size={90} beat={0.5 + 0.4 * Math.sin(frame / 4 + i)} />) : null}
      </StreamWorld>
    </Camera>
  );
};

/* ───────────────────────────── 8 · The picnic ───────────────────────────── */

export const PicnicScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const t = useT();
  const cue = useCue(scene);
  const munch = cue("They munched");
  const lemonade = cue("Grumbo poured");
  const sign = cue("Then he painted");
  const later = cue("And from that day on");
  const hello = cue("came with a cheery hello");
  const back = ramp(frame, later - 8, later + 10);
  const hop = (s: number) => (frame > munch && frame < lemonade ? Math.abs(Math.sin((frame + s) / 6)) * 30 : 0);
  return (
    <AbsoluteFill>
      <Camera from={1} to={1.05}>
        <Meadow treeX={180}>
          <Goat kind="big" x={500} y={860 - hop(0)} size={SIZE.big} eyes="happy" />
          <Troll x={960} y={820} size={330} mood="happy" holding={frame > lemonade && frame < sign ? "jug" : null} wave={frame > sign && frame < later} />
          <Goat kind="middle" x={1400} y={860 - hop(12)} size={SIZE.middle} flip eyes="happy" seed={3} />
          <Goat kind="little" x={1700} y={890 - hop(24)} size={SIZE.little} flip eyes="happy" seed={6} />
          <Picnic />
          {frame > sign ? (
            <div style={{ position: "absolute", left: 660, top: 140, width: 600, textAlign: "center", background: BG.wood, border: `12px solid ${BG.woodDark}`, borderRadius: 32, padding: "26px 10px", fontSize: 72, fontWeight: 700, color: "#fff", rotate: "-2deg", scale: `${popAt(frame, sign + 8, 12)}` }}>
              {t({ en: "Friends cross free!", es: "¡Amigos gratis!" })}
            </div>
          ) : null}
        </Meadow>
      </Camera>
      {back > 0 ? (
        <AbsoluteFill style={{ opacity: back }}>
          <StreamWorld>
            <Troll x={1180} y={FEET} size={TROLL} mood="happy" wave />
            <TollGate open={1} lamp="yes" sign="friends" />
            {(["little", "middle", "big"] as const).map((k, i) => (
              <Goat key={k} kind={k} x={interpolate(ramp(frame, later, later + 110), [0, 1], [500 - i * 270, 930 - i * 290])} y={FEET} size={SIZE[k]} scooter helmet walk={frame < later + 110 ? 1 : 0} eyes="happy" seed={i * 4} />
            ))}
            <Bubble x={880} y={420} text={{ en: "Hello, Grumbo!", es: "¡Hola, Grumbo!" }} pop={popAt(frame, hello, 10)} width={500} fontSize={62} />
          </StreamWorld>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

/* ───────────────────────────── 9 · Moral ───────────────────────────── */

export const MoralScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const t = useT();
  const { fps } = useVideoConfig();
  const body = interpolate(frame, [fps * 1.4, fps * 2], [0, 1], clamp);
  const echo = interpolate(frame, [fps * 4, fps * 4.6], [0, 1], clamp);
  const end = popAt(frame, fps * 7.6, 16);
  return (
    <StreamWorld>
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 50 }}>
        <div style={{ width: 1240, background: C.cream, borderRadius: 64, padding: "36px 70px 44px", textAlign: "center", boxShadow: "0 16px 0 rgba(94,75,110,0.14)", scale: `${interpolate(frame, [0, 14], [0.7, 1], { ...clamp, easing: easeOut })}` }}>
          <div style={{ fontSize: 46, fontWeight: 700, color: "#4C9C86", marginBottom: 12 }}>{t({ en: "The moral of the story", es: "La moraleja del cuento" })}</div>
          <div style={{ fontSize: 66, fontWeight: 600, color: C.ink, lineHeight: 1.2, textWrap: "balance", opacity: body, translate: `0px ${(1 - body) * 20}px` }}>
            {t({ en: "Kind words open more gates than grumbles do.", es: "Las palabras amables abren más puertas que los gruñidos." })}
          </div>
          <div style={{ marginTop: 20, fontSize: 46, fontWeight: 500, color: "#D84A74", opacity: echo }}>
            {t({ en: "Look up, say hello, please and thank you!", es: "¡Di hola, por favor y gracias!" })}
          </div>
        </div>
        <div style={{ marginTop: 14, fontSize: 108, fontWeight: 700, color: "#D84A74", WebkitTextStroke: `12px ${C.cream}`, paintOrder: "stroke fill", scale: `${interpolate(end, [0, 0.7, 1], [0, 1.15, 1])}`, rotate: `${Math.sin(frame / 12) * 3}deg` }}>
          {t({ en: "The End", es: "Fin" })}
        </div>
      </AbsoluteFill>
      <Goat kind="big" x={420} y={FEET} size={300} eyes="happy" />
      <Goat kind="middle" x={680} y={FEET} size={240} eyes="happy" seed={2} />
      <Goat kind="little" x={900} y={FEET} size={200} eyes="happy" seed={4} />
      <Troll x={1500} y={FEET} size={290} mood="happy" wave />
    </StreamWorld>
  );
};
