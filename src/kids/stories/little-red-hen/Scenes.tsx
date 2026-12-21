/**
 * The Little Red Hen — one component per story beat. Each runs inside its own <Sequence>,
 * so `useCurrentFrame()` is scene-local; beats are cued to phrases in the narration.
 */

import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Bubble, C, Camera, Heart, Sparkle, clamp, cueFrame, easeInOut, easeOut, popAt, useT, type Localized } from "../../kit";
import { BED, Bowl, BikeRide, FlourSack, GROUND_Y, Lounge, PizzaOven, Rooftop, Sheaf, Sprinkler, Stack, Street, Table, WheatBed } from "./Backgrounds";
import { Chick, Friend, Hen, PizzaArt, RC, SeedPacket, Shears, type Species } from "./Characters";
import type { Scene } from "./story";

type SceneProps = { scene: Scene };

const useCue = (scene: Scene) => {
  const { fps } = useVideoConfig();
  return (p: string) => cueFrame(scene, p, fps);
};

const FEET = GROUND_Y;
const HEN = 300;
const FRIEND = 280;
const SOFA_Y = 762;
const SEATS: Record<Species, number> = { cat: 700, dog: 960, duck: 1220 };
const ORDER: Species[] = ["cat", "dog", "duck"];

const talking = (frame: number, from: number, to: number) => (frame > from && frame < to ? 0.35 + Math.sin(frame / 2.4) * 0.3 : 0);

/** Big wobbly sound word ("Snip!"). */
const Shout: React.FC<{ x: number; y: number; text: Localized; pop: number; color?: string; size?: number }> = ({ x, y, text, pop, color = C.pinkDark, size = 96 }) => {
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
        fontSize: size,
        whiteSpace: "nowrap",
        fontWeight: 700,
        color,
        WebkitTextStroke: `12px ${C.cream}`,
        paintOrder: "stroke fill",
        scale: `${interpolate(pop, [0, 0.7, 1], [0, 1.2, 1])}`,
        rotate: `${Math.sin(frame / 2) * 3}deg`,
      }}
    >
      {t(text)}
    </div>
  );
};

/** A thought cloud holding a picture. */
const Thought: React.FC<{ x: number; y: number; pop: number; children: React.ReactNode }> = ({ x, y, pop, children }) => {
  const frame = useCurrentFrame();
  if (pop <= 0) return null;
  const s = interpolate(pop, [0, 0.7, 1], [0, 1.15, 1]);
  return (
    <svg viewBox="-180 -160 360 320" width={360} height={320} style={{ position: "absolute", left: x - 180, top: y - 160, scale: `${s}`, overflow: "visible", translate: `0px ${Math.sin(frame / 12) * 6}px` }}>
      <circle cx={-110} cy={150} r={14} fill={C.cream} />
      <circle cx={-80} cy={118} r={22} fill={C.cream} />
      <ellipse cx={0} cy={0} rx={170} ry={120} fill={C.cream} />
      <circle cx={-110} cy={-60} r={70} fill={C.cream} />
      <circle cx={100} cy={-70} r={80} fill={C.cream} />
      {children}
    </svg>
  );
};

/** Tiny round face for the group chat. */
const Avatar: React.FC<{ who: Species | "hen"; size?: number }> = ({ who, size = 64 }) => {
  const fur = { hen: RC.hen, cat: RC.cat, dog: RC.dog, duck: "#FFFFFF" }[who];
  return (
    <svg viewBox="-50 -50 100 100" width={size} height={size} style={{ flexShrink: 0 }}>
      <circle r={48} fill={C.cream} />
      {who === "cat" ? <path d="M -34 -18 L -30 -48 L -8 -32 Z M 34 -18 L 30 -48 L 8 -32 Z" fill={fur} /> : null}
      {who === "hen" ? <path d="M -14 -40 a 10 10 0 0 1 20 -4 a 10 10 0 0 1 18 8" fill={RC.comb} stroke={RC.comb} strokeWidth={10} /> : null}
      <circle r={34} fill={fur} cy={4} />
      {who === "dog" ? (
        <g>
          <ellipse cx={-34} cy={4} rx={11} ry={22} fill={RC.dogDark} />
          <ellipse cx={34} cy={4} rx={11} ry={22} fill={RC.dogDark} />
        </g>
      ) : null}
      <circle cx={-12} cy={-2} r={6} fill={C.ink} />
      <circle cx={12} cy={-2} r={6} fill={C.ink} />
      {who === "duck" || who === "hen" ? <ellipse cx={0} cy={16} rx={who === "duck" ? 16 : 9} ry={7} fill={who === "duck" ? RC.bill : RC.beak} /> : <ellipse cx={0} cy={14} rx={6} ry={4} fill={who === "dog" ? C.ink : C.pinkDark} />}
    </svg>
  );
};

type ChatMsg = { who: Species | "hen"; text: Localized; at: number };

/** The friends' group chat window. */
const ChatPanel: React.FC<{ msgs: ChatMsg[]; show: number; x?: number; y?: number }> = ({ msgs, show, x = 1100, y = 90 }) => {
  const frame = useCurrentFrame();
  const t = useT();
  if (show <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 720,
        background: RC.phone,
        borderRadius: 48,
        padding: 22,
        boxShadow: "0 16px 0 rgba(94,75,110,0.18)",
        opacity: show,
        scale: `${interpolate(show, [0, 1], [0.8, 1])}`,
        transformOrigin: "20% 100%",
      }}
    >
      <div style={{ background: "#F4FAFE", borderRadius: 32, padding: "20px 24px 26px", minHeight: 520 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 38, fontWeight: 700, color: C.ink, marginBottom: 16 }}>
          <div style={{ display: "flex" }}>
            {(["cat", "dog", "duck"] as const).map((w) => (
              <div key={w} style={{ marginRight: -16 }}>
                <Avatar who={w} size={52} />
              </div>
            ))}
          </div>
          <span style={{ marginLeft: 20 }}>{t({ en: "Rooftop Friends", es: "Amigos de la azotea" })}</span>
        </div>
        {msgs.map((m, i) => {
          const p = popAt(frame, m.at, 10);
          if (p <= 0) return null;
          const mine = m.who === "hen";
          return (
            <div
              key={i}
              style={{
                display: "flex",
                flexDirection: mine ? "row-reverse" : "row",
                alignItems: "flex-end",
                gap: 12,
                margin: "14px 0",
                scale: `${interpolate(p, [0, 0.7, 1], [0.4, 1.08, 1])}`,
                transformOrigin: mine ? "100% 100%" : "0% 100%",
                opacity: p,
              }}
            >
              <Avatar who={m.who} />
              <div
                style={{
                  background: mine ? RC.comb : "#fff",
                  color: mine ? "#fff" : C.ink,
                  fontSize: mine ? 40 : 46,
                  fontWeight: 600,
                  padding: "16px 26px",
                  borderRadius: 30,
                  maxWidth: 470,
                  lineHeight: 1.15,
                  boxShadow: "0 5px 0 rgba(94,75,110,0.12)",
                }}
              >
                {t(m.text)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** Pizza-smell wisps drifting down from the top of the frame. */
const Smell: React.FC<{ on: number }> = ({ on }) => {
  const frame = useCurrentFrame();
  if (on <= 0) return null;
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: on, overflow: "visible" }}>
      {[0, 1, 2].map((i) => {
        const d = (frame * 4 + i * 160) % 480;
        const x = 760 + i * 200;
        return (
          <path
            key={i}
            d={`M ${x} ${d - 60} q 40 40 0 80 t 0 80 t 0 80 t 0 80`}
            stroke={["#FFD86B", "#F5A3A0", "#FFE9B0"][i]}
            strokeWidth={14}
            fill="none"
            strokeLinecap="round"
            opacity={interpolate(d, [0, 60, 420, 480], [0, 0.9, 0.9, 0])}
          />
        );
      })}
    </svg>
  );
};

/** The three friends on their sofa, playing. `pose(species)` lets a scene override each. */
const SofaFriends: React.FC<{ pose?: (s: Species) => Partial<React.ComponentProps<typeof Friend>> }> = ({ pose }) => (
  <>
    {ORDER.map((s, i) => (
      <Friend key={s} species={s} x={SEATS[s]} y={SOFA_Y} size={FRIEND} pose="game" holding="controller" look={{ x: 0.8, y: 0 }} seed={i * 3} {...(pose ? pose(s) : {})} />
    ))}
  </>
);

/* ───────────────────────────── 1 · Title ───────────────────────────── */

export const TitleScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const t = useT();
  const word = (i: number) => interpolate(frame, [8 + i * 8, 26 + i * 8], [0, 1], { ...clamp, easing: easeOut });
  const lines = [t({ en: "The Little", es: "La Gallinita" }), t({ en: "Red Hen", es: "Roja" })];
  const walkIn = interpolate(frame, [0, 45], [0, 1], { ...clamp, easing: easeOut });
  return (
    <Rooftop lights={0.8} set={<WheatBed grow={0.75} />}>
      <Hen x={interpolate(walkIn, [0, 1], [-200, 520])} y={FEET} size={HEN} pose={frame > 45 ? "wave" : "stand"} walk={frame < 45 ? 1 : 0} eyes="happy" />
      {[0, 1, 2].map((i) => (
        <Chick key={i} x={interpolate(walkIn, [0, 1], [-420 - i * 110, 260 - i * 100])} y={FEET} size={110} hop={1} seed={i * 5} eyes="happy" />
      ))}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 330, paddingLeft: 420 }}>
        <div
          style={{
            background: C.cream,
            borderRadius: 64,
            padding: "46px 100px 56px",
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
                fontSize: 128,
                fontWeight: 700,
                color: i === 0 ? RC.apronDark : RC.henDark,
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
    </Rooftop>
  );
};

/* ───────────────────────────── 2 · The rooftop garden ───────────────────────────── */

export const RooftopScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const chicks = cue("and her three little chicks");
  const down = cue("Her friends");
  const tilt = interpolate(frame, [down - 12, down + 26], [0, 1], { ...clamp, easing: easeInOut });
  const named = (s: Species) => cue(s === "cat" ? "Cat, Dog" : s === "dog" ? "Dog and" : "Duck, lived");
  return (
    <Camera from={1} to={1.04}>
      <Stack
        tilt={tilt}
        roof={
          <Rooftop set={<WheatBed />}>
            <Hen x={1470} y={FEET} size={HEN} pose="water" holding="can" eyes={frame > chicks ? "happy" : "open"} />
            {[0, 1, 2].map((i) => {
              const hopIn = interpolate(frame, [chicks + i * 6, chicks + 30 + i * 6], [0, 1], { ...clamp, easing: easeOut });
              return <Chick key={i} x={interpolate(hopIn, [0, 1], [205, 640 + i * 150])} y={FEET} size={110} hop={hopIn < 1 ? 1 : 0.3} seed={i * 4} opacity={hopIn > 0 ? 1 : 0} eyes="happy" />;
            })}
          </Rooftop>
        }
        lounge={
          <Lounge>
            <SofaFriends pose={(s) => (frame > named(s) && frame < named(s) + 40 ? { pose: "wave", holding: null, eyes: "happy", look: { x: 0, y: 0 } } : {})} />
          </Lounge>
        }
      />
    </Camera>
  );
};

/* ───────────────────────────── 3 · Who will help me plant? ───────────────────────────── */

export const PlantScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const found = cue("found some wheat seeds");
  const msg = cue("She sent a message");
  const ask = cue("“Who will help me plant");
  const cat = cue("“Not I,” said the Cat");
  const dog = cue("“Not I,” said the Dog");
  const duck = cue("“Not I,” quacked");
  const myself = cue("“Then I’ll do it myself,”");
  const did = cue("And she did!");
  const panel = interpolate(frame, [msg, msg + 14, myself, myself + 14], [0, 1, 1, 0], clamp);
  const walk = interpolate(frame, [myself + 10, did], [0, 1], { ...clamp, easing: easeInOut });
  const planting = frame > did - 4;
  const sprouts = interpolate(frame, [did + 6, did + 40], [0, 1], clamp);
  const notI: Localized = { en: "Not I!", es: "¡Yo no!" };
  return (
    <Camera from={1} to={1.05}>
      <Rooftop set={<WheatBed sprouts={sprouts} />}>
        <Hen
          x={interpolate(walk, [0, 1], [560, 930])}
          y={FEET}
          size={HEN}
          pose={planting ? "plant" : frame > myself && walk < 1 ? "stand" : frame > msg ? "phone" : frame > found ? "hold" : "stand"}
          holding={planting ? null : frame > msg && frame < myself ? "phone" : frame > found ? "seeds" : null}
          walk={walk > 0 && walk < 1 ? 1 : 0}
          eyes={frame > duck && frame < myself ? "sad" : frame > found && frame < msg ? "wide" : frame > myself ? "happy" : "open"}
          mouthOpen={talking(frame, myself, myself + 40)}
        />
        {frame > found && frame < msg ? <Sparkle x={760} y={560} size={70} t={(frame - found) / 6} /> : null}
        {planting
          ? Array.from({ length: 6 }).map((_, i) => {
              const start = did + i * 5;
              const p = interpolate(frame, [start, start + 14], [0, 1], clamp);
              if (p <= 0 || p >= 1) return null;
              return <div key={i} style={{ position: "absolute", left: 1030 + i * 60, top: 690 + p * 70, width: 14, height: 20, borderRadius: 8, background: RC.soilDark }} />;
            })
          : null}
        <ChatPanel
          show={panel}
          msgs={[
            { who: "hen", text: { en: "Who will help me plant these seeds?", es: "¿Quién me ayuda a sembrar estas semillas?" }, at: ask },
            { who: "cat", text: notI, at: cat },
            { who: "dog", text: notI, at: dog },
            { who: "duck", text: notI, at: duck },
          ]}
        />
      </Rooftop>
    </Camera>
  );
};

/* ───────────────────────────── 4 · Level ten! ───────────────────────────── */

export const GrowScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const golden = cue("and the wheat grew");
  const ask = cue("“Who will help me cut");
  const notI = cue("“Not I! We’re on level ten!”");
  const snip = cue("So the Hen snipped");
  const snips = cue("snip, snip, snip!");
  const grow = interpolate(frame, [0, golden + 50], [0.12, 1], { ...clamp, easing: easeInOut });
  const tilt = interpolate(frame, [notI - 14, notI + 14, snip - 12, snip + 12], [0, 1, 1, 0], { ...clamp, easing: easeInOut });
  const toDoor = interpolate(frame, [ask - 30, ask], [0, 1], { ...clamp, easing: easeInOut });
  const cut = interpolate(frame, [snip + 10, snips + 50], [0, 1], clamp);
  const cutting = frame > snip;
  const henX = cutting ? BED.x0 - 80 + cut * (BED.x1 - BED.x0) : interpolate(toDoor, [0, 1], [560, 390]);
  return (
    <Stack
      tilt={tilt}
      roof={
        <Rooftop
          doorOpen={toDoor}
          set={
            <>
              <Sprinkler x={790} on={cutting ? 0 : 1} />
              <WheatBed grow={grow} cut={cut} />
              {cutting ? <Sheaf x={560} y={FEET - 4} s={interpolate(cut, [0, 0.2, 1], [0, 0.6, 1], clamp)} /> : null}
            </>
          }
        >
          <Hen
            x={henX}
            y={FEET}
            size={HEN}
            flip={!cutting && toDoor > 0.5}
            pose={cutting ? "snip" : toDoor > 0.9 ? "call" : "stand"}
            holding={cutting ? "shears" : null}
            walk={(toDoor > 0 && toDoor < 1) || (cutting && cut < 1) ? 0.5 : 0}
            eyes={frame > golden && !cutting && toDoor < 0.5 ? "happy" : "open"}
            mouthOpen={talking(frame, ask, ask + 50)}
          />
          {cutting ? [0, 1, 2].map((i) => <Shout key={i} x={1000 + i * 220} y={420 - (i % 2) * 50} text={{ en: "Snip!", es: "¡Chas!" }} pop={popAt(frame, snips + i * 12, 10)} color={RC.apronDark} size={84} />) : null}
        </Rooftop>
      }
      lounge={
        <Lounge tv="level" level={{ en: "LEVEL 10", es: "NIVEL 10" }}>
          <SofaFriends pose={(s) => (s === "dog" ? { mouthOpen: talking(frame, notI, notI + 40) } : {})} />
          <Bubble x={1010} y={440} text={{ en: "Not I! We’re on level ten!", es: "¡Yo no! ¡Vamos en el nivel diez!" }} pop={popAt(frame, notI + 4, 12)} width={560} fontSize={50} />
        </Lounge>
      }
    />
  );
};

/* ───────────────────────────── 5 · To the mill, then pizza ───────────────────────────── */

export const BakeScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const home = cue("and came home");
  const idea = cue("Then she had a yummy idea");
  const ask = cue("“Who will help me make the dough?”");
  const yawn = cue("“Not I,” yawned");
  const mix = cue("So she mixed");
  const topping = cue("added tomato");
  const slide = cue("and slid it into");
  if (frame < idea) {
    const there = frame < home;
    const p = there ? interpolate(frame, [0, home], [0, 1], clamp) : interpolate(frame, [home, idea], [0, 1], clamp);
    const x = there ? interpolate(p, [0, 1], [-260, 1280]) : interpolate(p, [0, 1], [1360, -300]);
    return (
      <Street>
        <BikeRide x={x} y={FEET + 20} s={0.95} flip={!there} load={there ? "wheat" : "flour"} />
      </Street>
    );
  }
  const kneading = frame > mix && frame < slide;
  const callBack = frame > ask - 6 && frame < mix;
  const toOven = interpolate(frame, [slide, slide + 30], [0, 1], { ...clamp, easing: easeInOut });
  const pizzaOn = frame > topping;
  return (
    <Camera from={1.02} to={1.06}>
      <Rooftop
        doorOpen={callBack ? 1 : 0}
        set={
          <>
            <WheatBed cut={1} grow={1} />
            <Table x={760} top={770} />
            <PizzaOven x={1640} glow={interpolate(frame, [slide, slide + 30], [0.2, 1], clamp)} inside={toOven >= 1 ? 1 : 0} />
            <FlourSack x={610} y={754} s={0.7} />
            <Bowl x={800} y={756} knead={kneading ? (Math.sin(frame / 3) + 1) / 2 : 0} />
            {pizzaOn && toOven < 1 ? (
              <g style={{ translate: `${interpolate(toOven, [0, 1], [930, 1640])}px ${interpolate(toOven, [0, 1], [740, 714])}px`, scale: `${interpolate(toOven, [0, 1], [1, 0.4])}` }}>
                <PizzaArt r={80} bake={0} />
              </g>
            ) : null}
          </>
        }
      >
        <Hen
          x={callBack ? 480 : 660}
          y={FEET}
          size={HEN}
          flip={callBack}
          pose={kneading ? "knead" : callBack ? "call" : toOven > 0 ? "cheer" : "stand"}
          eyes={frame < ask ? "happy" : "open"}
          mouthOpen={talking(frame, ask, yawn - 6)}
        />
        <Thought x={760} y={330} pop={frame < ask ? popAt(frame, idea + 6, 14) : 0}>
          <PizzaArt r={110} />
        </Thought>
        <Bubble x={250} y={540} text={{ en: "Not I… yaaawn!", es: "Yo no… ¡aaah!" }} pop={frame < mix ? popAt(frame, yawn, 12) : 0} width={440} fontSize={46} tail="left" />
      </Rooftop>
    </Camera>
  );
};

/* ───────────────────────────── 6 · I will! ───────────────────────────── */

export const SmellScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const paused = cue("The game was paused");
  const up = cue("Up the stairs came");
  const ask = cue("“Who will help me eat");
  const iWill = cue("“I will!”");
  const tilt = interpolate(frame, [up - 6, up + 28], [1, 0], { ...clamp, easing: easeInOut });
  const walkOut = (i: number) => interpolate(frame, [up + 10 + i * 10, up + 60 + i * 10], [0, 1], { ...clamp, easing: easeOut });
  const spots = [520, 750, 980];
  return (
    <Stack
      tilt={tilt}
      roof={
        <Rooftop
          doorOpen={1}
          set={
            <>
              <PizzaOven x={1640} glow={0.4} />
              <Table x={1150} top={770} w={380} />
              <g style={{ translate: "1150px 748px" }}>
                <PizzaArt r={110} steam />
              </g>
            </>
          }
        >
          <Hen x={1460} y={FEET} size={HEN} flip pose={frame > ask && frame < iWill ? "wave" : "stand"} eyes="happy" mouthOpen={talking(frame, ask, iWill - 6)} />
          {ORDER.map((s, i) => {
            const w = walkOut(i);
            const cheer = frame > iWill + i * 20;
            return (
              <React.Fragment key={s}>
                <Friend species={s} x={interpolate(w, [0, 1], [205, spots[i]])} y={FEET} size={FRIEND} walk={w > 0 && w < 1 ? 1 : 0} opacity={w > 0 ? 1 : 0} pose={cheer ? "cheer" : "stand"} eyes={cheer ? "happy" : "open"} look={{ x: 0.7, y: 0 }} seed={i * 3} />
                <Bubble x={spots[i] - 40} y={560 - (i % 2) * 40} text={{ en: "I will!", es: "¡Yo!" }} pop={popAt(frame, iWill + i * 20, 10)} width={250} fontSize={50} />
              </React.Fragment>
            );
          })}
        </Rooftop>
      }
      lounge={
        <Lounge tv={frame > paused ? "paused" : "game"}>
          <SofaFriends pose={() => (frame > 10 ? { pose: "sniff", holding: frame > paused ? null : "controller", eyes: "happy" } : {})} />
          <Smell on={interpolate(frame, [0, 12], [0, 1], clamp)} />
        </Lounge>
      }
    />
  );
};

/* ───────────────────────────── 7 · Who helped? ───────────────────────────── */

export const ShareScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const q = [cue("Who helped me plant"), cue("Who helped me cut"), cue("Who helped me bake")];
  const down = cue("The friends looked down");
  const notUs = cue("“Not us,”");
  const shared = cue("So the Hen shared");
  const sorry = cue("“We’re sorry,”");
  const sad = interpolate(frame, [down, down + 14, sorry + 10, sorry + 30], [0, 1, 1, 0.2], clamp);
  const iconsOn = frame < shared;
  const chicksIn = (i: number) => interpolate(frame, [shared + i * 6, shared + 34 + i * 6], [0, 1], { ...clamp, easing: easeOut });
  const eat = interpolate(frame, [shared + 40, shared + 90], [0, 1], clamp);
  const chickSpots = [1000, 1086, 1310];
  return (
    <Camera from={1} to={1.05}>
      <Rooftop
        doorOpen={1}
        set={
          <>
            <PizzaOven x={1700} glow={0.3} />
            <Table x={1150} top={770} w={420} />
            <g style={{ translate: "1180px 748px" }}>
              <PizzaArt r={100} slices={8 - eat * 4} steam />
            </g>
          </>
        }
      >
        <Hen x={1530} y={FEET} size={HEN} flip pose={frame > shared ? "stand" : "count"} headTilt={frame < q[0] + 30 ? 8 : 0} eyes={frame > sorry ? "happy" : "open"} mouthOpen={talking(frame, q[0], down - 4)} />
        {iconsOn
          ? q.map((at, i) => {
              const p = popAt(frame, at, 12);
              if (p <= 0) return null;
              return (
                <svg key={i} viewBox="-70 -70 140 140" width={140} height={140} style={{ position: "absolute", left: 1260 + i * 160 - 70, top: 380 - 70, scale: `${interpolate(p, [0, 0.7, 1], [0, 1.2, 1])}`, overflow: "visible" }}>
                  <circle r={66} fill={C.cream} />
                  {i === 0 ? <SeedPacket /> : null}
                  {i === 1 ? (
                    <g style={{ translate: "-20px 0px" }}>
                      <Shears open={0.5} />
                    </g>
                  ) : null}
                  {i === 2 ? <PizzaArt r={46} /> : null}
                  <text x={44} y={-34} fontSize={52} fontWeight={700} fill={RC.henDark} style={{ fontFamily: "Fredoka" }}>
                    ?
                  </text>
                </svg>
              );
            })
          : null}
        {ORDER.map((s, i) => (
          <Friend key={s} species={s} x={460 + i * 210} y={FEET} size={FRIEND} sad={sad} eyes={sad > 0.5 ? "sad" : "open"} look={{ x: 0.6, y: 0 }} seed={i * 3} mouthOpen={s === "duck" ? talking(frame, notUs, notUs + 26) : s === "cat" ? talking(frame, sorry, sorry + 60) : 0} />
        ))}
        <Bubble x={880} y={560} text={{ en: "Not us…", es: "Nosotros no…" }} pop={frame < shared ? popAt(frame, notUs, 12) : 0} width={330} fontSize={44} />
        {[0, 1, 2].map((i) => {
          const c = chicksIn(i);
          return <Chick key={i} x={interpolate(c, [0, 1], [2050 + i * 120, chickSpots[i]])} y={766} size={120} hop={c < 1 ? 1 : 0.15} seed={i * 4} eyes="happy" slice={c >= 1} mouthOpen={c >= 1 ? Math.max(0, Math.sin(frame / 3 + i)) * 0.6 : 0} />;
        })}
        <Bubble x={440} y={560} text={{ en: "We’re sorry! Next time, we’ll help!", es: "¡Lo sentimos! ¡La próxima vez, te ayudaremos!" }} pop={popAt(frame, sorry, 12)} width={520} fontSize={44} />
        <Heart x={1530} y={520} size={80} beat={frame > sorry + 30 ? Math.abs(Math.sin((frame - sorry) / 8)) : 0} />
      </Rooftop>
    </Camera>
  );
};

/* ───────────────────────────── 8 · All together ───────────────────────────── */

export const TogetherScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const cat = cue("Cat planted");
  const dog = cue("Dog watered");
  const duck = cue("Duck snipped");
  const pizza = cue("Their next pizza");
  const game = cue("And after, they all played");
  const tilt = interpolate(frame, [game - 8, game + 26], [0, 1], { ...clamp, easing: easeInOut });
  const grow = interpolate(frame, [cat, duck], [0.08, 1], { ...clamp, easing: easeInOut });
  const sliced = interpolate(frame, [pizza + 50, pizza + 110], [8, 1], clamp);
  const feast = frame > pizza;
  const tool = (s: Species, at: number) => (frame > at ? ({ cat: "seeds", dog: "can", duck: "shears" } as const)[s] : null);
  const workX: Record<Species, number> = { cat: 820, dog: 1130, duck: 1440 };
  const feastX: Record<Species, number> = { cat: 610, dog: 1360, duck: 1580 };
  return (
    <Stack
      tilt={tilt}
      roof={
        <Rooftop
          spring
          lights={1}
          set={
            feast ? (
              <>
                <Table x={960} top={770} w={760} />
                <g style={{ translate: "960px 746px" }}>
                  <PizzaArt r={240} slices={sliced} steam />
                </g>
              </>
            ) : (
              <WheatBed grow={grow} sprouts={frame > cat ? 1 : 0} />
            )
          }
        >
          {feast ? (
            <>
              <Hen x={330} y={FEET} size={HEN} pose="hold" holding={sliced < 7 ? "slice" : null} eyes="happy" />
              {ORDER.map((s, i) => (
                <Friend key={s} species={s} x={feastX[s]} y={FEET} size={FRIEND} pose="hold" holding={sliced < 6 - i ? "slice" : null} eyes="happy" seed={i * 3} />
              ))}
              {[0, 1, 2].map((i) => (
                <Chick key={i} x={700 + i * 260} y={770} size={110} hop={0.4} seed={i * 4} eyes="happy" slice={sliced < 4 - i} />
              ))}
              {[0, 1, 2, 3].map((i) => (
                <Sparkle key={i} x={700 + i * 170} y={460 + (i % 2) * 60} size={60} t={(frame - pizza) / 6 + i} />
              ))}
            </>
          ) : (
            <>
              <Hen x={480} y={FEET} size={HEN} pose="cheer" eyes="happy" />
              {[0, 1, 2].map((i) => (
                <Chick key={i} x={240 + i * 110} y={FEET} size={100} hop={0.6} seed={i * 4} eyes="happy" />
              ))}
              {ORDER.map((s, i) => {
                const at = { cat, dog, duck }[s];
                const active = frame > at;
                return (
                  <React.Fragment key={s}>
                    <Friend species={s} x={workX[s]} y={FEET} size={FRIEND} pose={active ? "hold" : "stand"} holding={tool(s, at)} eyes={active ? "happy" : "open"} seed={i * 3} />
                    {active && frame < at + 30 ? <Sparkle x={workX[s] + 120} y={560} size={70} t={(frame - at) / 5} /> : null}
                  </React.Fragment>
                );
              })}
              {frame > dog ? (
                <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
                  {Array.from({ length: 5 }).map((_, i) => {
                    const t = ((frame * 2 + i * 12) % 40) / 40;
                    return <circle key={i} cx={1250 + t * 60} cy={690 + t * 80} r={8} fill="#7CC7F0" opacity={1 - t} />;
                  })}
                </svg>
              ) : null}
            </>
          )}
        </Rooftop>
      }
      lounge={
        <Lounge
          front={
            <>
              <Hen x={1530} y={FEET + 20} size={HEN} flip pose="hold" holding="controller" eyes="happy" />
              {[0, 1, 2].map((i) => (
                <Chick key={i} x={760 + i * 200} y={560} size={90} hop={0.3} seed={i * 4} eyes="happy" />
              ))}
              <Heart x={960} y={360} size={90} beat={Math.abs(Math.sin(frame / 8))} />
            </>
          }
        >
          <SofaFriends pose={() => ({ eyes: "happy" })} />
        </Lounge>
      }
    />
  );
};

/* ───────────────────────────── 9 · The moral ───────────────────────────── */

export const MoralScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const t = useT();
  const card = interpolate(frame, [0, 18], [0, 1], { ...clamp, easing: easeOut });
  const body = interpolate(frame, [cue("if you want"), cue("if you want") + 16], [0, 1], clamp);
  const echo = interpolate(frame, [cue("And when everyone"), cue("And when everyone") + 16], [0, 1], clamp);
  const end = popAt(frame, cue("The end!"), 14);
  return (
    <Rooftop dusk={0.7} lights={1} spring set={<WheatBed sprouts={1} />}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 200 }}>
        <div
          style={{
            width: 1260,
            background: C.cream,
            borderRadius: 64,
            padding: "48px 90px",
            textAlign: "center",
            boxShadow: "0 16px 0 rgba(94,75,110,0.14)",
            scale: `${interpolate(card, [0, 1], [0.7, 1])}`,
            opacity: card,
          }}
        >
          <div style={{ fontSize: 58, fontWeight: 700, color: RC.henDark, marginBottom: 20 }}>{t({ en: "The Moral of the Story", es: "La moraleja del cuento" })}</div>
          <div style={{ fontSize: 66, fontWeight: 600, color: C.ink, lineHeight: 1.2, textWrap: "balance", opacity: body, translate: `0px ${(1 - body) * 20}px` }}>
            {t({ en: "If you want to share the treat, help with the work.", es: "Si quieres compartir el premio, ayuda con el trabajo." })}
          </div>
          <div style={{ marginTop: 22, fontSize: 44, fontWeight: 500, color: RC.apronDark, lineHeight: 1.25, textWrap: "balance", opacity: echo }}>
            {t({ en: "When everyone pitches in, there’s more fun for all!", es: "¡Cuando todos ayudan, hay más diversión para todos!" })}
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
      <Hen x={170} y={1070} size={280} pose={end > 0 ? "cheer" : "stand"} eyes="happy" />
      <Chick x={330} y={1070} size={90} hop={end > 0 ? 1 : 0.2} eyes="happy" />
      {ORDER.map((s, i) => (
        <Friend key={s} species={s} x={1560 + i * 140} y={1070} size={230} pose={end > 0 ? "cheer" : "stand"} eyes="happy" seed={i * 3} />
      ))}
    </Rooftop>
  );
};

