/**
 * Rapunzel: one component per story beat. Each runs inside its own <Sequence>, so
 * `useCurrentFrame()` is scene-local; beats are cued to phrases in the narration.
 */

import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Bubble, C, Camera, Heart, Sparkle, clamp, cueFrame, easeInOut, easeOut, place, popAt, useT, type Localized } from "../../kit";
import { AtWindow, Braid, Forest, GROUND_Y, Room, TOWER_X, Town } from "./Backgrounds";
import { Bike, Bluebird, Goose, Koala, Pony } from "./Characters";
import type { Scene } from "./story";

type SceneProps = { scene: Scene };

const useCue = (scene: Scene) => {
  const { fps } = useVideoConfig();
  return (p: string) => cueFrame(scene, p, fps);
};

const FEET = GROUND_Y + 30;
const talking = (frame: number, from: number, to: number) => (frame > from && frame < to ? 0.35 + Math.sin(frame / 2.4) * 0.3 : 0);
const move = (frame: number, a: number, b: number, from: number, to: number) => interpolate(frame, [a, b], [from, to], { ...clamp, easing: easeInOut });

/** Big wobbly word ("Ding, ding!"). */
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

/** A basket on the end of the braid, holding soup or a book. */
const Basket: React.FC<{ x: number; y: number; load: "soup" | "book" | "tablet"; size?: number }> = ({ x, y, load, size = 170 }) => (
  <div style={place({ x, y: y + size / 2, size })}>
    <svg viewBox="0 0 100 100" width="100%" height="100%" style={{ overflow: "visible" }}>
      {load === "soup" ? (
        <g>
          <ellipse cx={50} cy={52} rx={28} ry={14} fill="#E8659A" />
          <path d="M 40 36 Q 34 26 42 18 M 58 36 Q 52 26 60 18" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
      ) : null}
      {load === "book" ? (
        <g>
          <rect x={30} y={20} width={40} height={44} rx={4} fill="#4E9A3A" />
          <rect x={38} y={28} width={24} height={8} rx={3} fill="#FFF3B8" />
        </g>
      ) : null}
      {load === "tablet" ? (
        <g>
          <rect x={24} y={22} width={52} height={40} rx={7} fill="#3E3560" />
          <rect x={30} y={28} width={40} height={28} rx={3} fill="#8FF0FF" />
        </g>
      ) : null}
      <path d="M 16 54 Q 50 -6 84 54" stroke="#8E5E3E" strokeWidth={6} fill="none" />
      <path d="M 14 52 H 86 L 76 92 H 24 Z" fill="#B9815A" />
      <path d="M 18 66 H 82 M 22 79 H 78" stroke="#8E5E3E" strokeWidth={5} />
    </svg>
  </div>
);

const Title: React.FC<{ text: string; x: number; y: number }> = ({ text, x, y }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x - 500, top: y, width: 1000, display: "flex", justifyContent: "center" }}>
      <div style={{ background: C.cream, borderRadius: 64, padding: "26px 90px 36px", boxShadow: "0 16px 0 rgba(30,25,70,0.25)", scale: `${interpolate(frame, [0, 16], [0.6, 1], { ...clamp, easing: easeOut })}`, opacity: interpolate(frame, [0, 8], [0, 1], clamp), fontSize: 150, fontWeight: 700, color: "#7A4FA8" }}>{text}</div>
    </div>
  );
};

/* 1 · Title */
export const TitleScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  return (
    <Camera from={1} to={1.05}>
      <Forest>
        <AtWindow eyes="happy" pose={frame > 30 ? "wave" : "down"} />
        <Braid t={1} />
        <Bluebird x={960} y={580} />
        <Bluebird x={1150} y={640} size={110} flip seed={3} />
        <Title text="Rapunzel" x={1330} y={220} />
        <Koala x={1420} y={FEET} size={330} eyes="happy" pose="wave" />
      </Forest>
    </Camera>
  );
};

/* 2 · The tall tower */
export const TowerScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const top = cue("At the very top");
  const braid = cue("a little pony");
  const long = cue("so long");
  const reach = cue("it could reach");
  const t = interpolate(frame, [braid, reach + 20], [0, 1], clamp);
  return (
    <Camera from={1} to={1.06}>
      <Forest>
        {frame > top ? <AtWindow eyes="happy" pose={frame > reach ? "wave" : "down"} /> : null}
        <Braid t={t} />
        <Sparkles x={TOWER_X + 170} y={880} on={frame > reach + 20} r={90} size={50} />
        <Shout x={1320} y={260} text={{ en: "So tall!", es: "¡Qué alta!" }} pop={frame < top ? popAt(frame, cue("a tall, tall"), 10) : 0} color="#D9702A" size={140} />
        <Shout x={1320} y={260} text={{ en: "Rapunzel!", es: "¡Rapunzel!" }} pop={frame < long ? popAt(frame, top + 30, 10) : 0} size={140} />
        <Shout x={1320} y={560} text={{ en: "So long!", es: "¡Qué larga!" }} pop={popAt(frame, long, 10)} color="#D9702A" size={140} />
        <Bluebird x={move(frame, 0, 200, 2050, 1150)} y={430} flip={false} />
        <Bluebird x={move(frame, 30, 240, 2150, 1420)} y={520} size={110} seed={2} />
      </Forest>
    </Camera>
  );
};

/* 3 · Mrs. Thistle */
export const ThistleScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const world = cue("The world");
  const big = cue("far too big");
  const called = cue("“Rapunzel");
  const hair = cue("let down");
  const up = cue("And up went");
  const t = interpolate(frame, [hair + 4, hair + 30], [0, 1], clamp);
  const rise = interpolate(frame, [up, up + 70], [0, 1], { ...clamp, easing: easeInOut });
  return (
    <Camera from={1} to={1.04}>
      <Forest evening={frame > called - 20}>
        <AtWindow eyes={frame > up + 50 ? "happy" : "open"} pose={frame > hair ? "reach" : "down"} />
        <Braid t={t} />
        <Goose x={move(frame, 0, 40, 2100, 1200)} y={FEET} size={440} walk={frame < 40 ? 0.7 : 0} eyes={frame > world && frame < called ? "wide" : "happy"} pose={frame > called ? "cheer" : frame > big ? "wave" : "down"} mouthOpen={talking(frame, called, up - 4)} />
        {frame > hair + 30 ? <Basket x={TOWER_X + 170 - rise * 60} y={860 - rise * 420} load="soup" /> : <Basket x={1020} y={860} load="soup" />}
        <Bubble x={1150} y={330} text={{ en: "Too big! Too noisy!", es: "¡Muy grande y ruidoso!" }} pop={frame < called - 8 ? popAt(frame, big, 12) : 0} width={700} />
        <Bubble x={1150} y={330} text={{ en: "Rapunzel, let down your hair!", es: "¡Rapunzel, deja caer tu trenza!" }} pop={frame < up ? popAt(frame, called, 12) : 0} width={860} />
        <Shout x={1220} y={300} text={{ en: "Up it goes!", es: "¡Arriba va!" }} pop={popAt(frame, up + 8, 10)} color="#7A4FA8" size={120} />
      </Forest>
    </Camera>
  );
};

/** A thought cloud holding a little picture. */
const Thought: React.FC<{ kind: "ocean" | "mountain" | "bike" | "grass"; x: number; y: number; pop: number }> = ({ kind, x, y, pop }) => {
  const frame = useCurrentFrame();
  if (pop <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x - 230, top: y - 170, width: 460, height: 340, scale: `${interpolate(pop, [0, 0.7, 1], [0, 1.1, 1])}`, translate: `0px ${Math.sin(frame / 12) * 8}px` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 150, background: "#fff", border: `8px solid ${C.ink}` }} />
      <svg viewBox="0 0 200 140" style={{ position: "absolute", left: 60, top: 40, width: 340, height: 260 }}>
        {kind === "ocean" ? (
          <g>
            <circle cx={150} cy={36} r={20} fill="#FFC93F" />
            {[70, 96, 122].map((wy) => (
              <path key={wy} d={`M 10 ${wy} q 22 -20 45 0 t 45 0 t 45 0 t 45 0`} stroke="#2E8CC0" strokeWidth={11} fill="none" strokeLinecap="round" />
            ))}
          </g>
        ) : null}
        {kind === "mountain" ? (
          <g>
            <path d="M 10 130 L 75 30 L 140 130 Z" fill="#8F6BC8" />
            <path d="M 80 130 L 140 50 L 195 130 Z" fill="#6E74C9" />
            <path d="M 55 61 L 75 30 L 95 61 L 75 52 Z" fill="#fff" stroke="#C9C3DE" strokeWidth={3} />
          </g>
        ) : null}
        {kind === "bike" ? (
          <g fill="none" strokeWidth={9} strokeLinejoin="round">
            <circle cx={45} cy={95} r={32} stroke="#3E3560" />
            <circle cx={155} cy={95} r={32} stroke="#3E3560" />
            <path d="M 45 95 L 75 52 L 135 55 L 155 95 M 75 52 L 100 95 L 135 55 M 100 95 H 45 M 62 40 H 88 M 135 55 L 130 34 H 148" stroke="#E5533D" />
          </g>
        ) : null}
        {kind === "grass" ? (
          <g>
            {[20, 55, 90, 125, 160].map((gx, i) => (
              <path key={gx} d={`M ${gx - 4} 130 Q ${gx} 70 ${gx - 14} 40 Q ${gx + 14} 76 ${gx + 14} 130 Z`} fill={i % 2 ? "#4E9A3A" : "#6FBF6A"} />
            ))}
            <circle cx={150} cy={30} r={12} fill="#F27BA6" />
            <text x={60} y={62} fontSize={64} fontWeight={700} fill={C.ink}>?</text>
          </g>
        ) : null}
      </svg>
    </div>
  );
};

/* 4 · Books and birds */
export const BooksScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const read = cue("She read");
  const oceans = cue("oceans");
  const mountains = cue("mountains");
  const bikes = cue("bicycles");
  const birds = cue("She chatted");
  const wonder = cue("“I wonder");
  const grass = cue("what grass");
  return (
    <Camera from={1} to={1.05}>
      <Room>
        <Pony x={800} y={950} size={580} eyes={frame > wonder ? "wide" : "happy"} pose={frame > birds && frame < wonder ? "wave" : frame > read ? "hold" : "cheer"} mouthOpen={talking(frame, wonder, grass + 40)} headTilt={frame > wonder ? -7 : 0} />
        {frame > read - 6 && (frame < birds || frame > wonder) ? (
          <div style={place({ x: 800, y: 870, size: 200 })}>
            <svg viewBox="0 0 100 100" width="100%" height="100%">
              <path d="M 50 40 Q 28 26 4 34 V 76 Q 28 68 50 82 Q 72 68 96 76 V 34 Q 72 26 50 40 Z" fill="#FFF8EE" stroke="#4F8FD0" strokeWidth={6} strokeLinejoin="round" />
              <path d="M 50 40 V 82" stroke="#4F8FD0" strokeWidth={4} />
            </svg>
          </div>
        ) : null}
        <Thought kind="ocean" x={1150} y={300} pop={frame < mountains ? popAt(frame, oceans, 10) : 0} />
        <Thought kind="mountain" x={1150} y={300} pop={frame >= mountains && frame < bikes ? popAt(frame, mountains, 10) : 0} />
        <Thought kind="bike" x={1150} y={300} pop={frame >= bikes && frame < birds ? popAt(frame, bikes, 10) : 0} />
        <Thought kind="grass" x={1150} y={300} pop={popAt(frame, grass, 12)} />
        <Bluebird x={move(frame, birds - 20, birds + 16, 2050, 1400)} y={690} size={150} />
        <Bluebird x={move(frame, birds - 10, birds + 28, 2150, 1650)} y={690} size={130} seed={3} />
        <Shout x={1530} y={470} text={{ en: "Tweet!", es: "¡Pío, pío!" }} pop={frame < wonder ? popAt(frame, birds + 24, 10) : 0} color="#2E6FB0" size={100} />
      </Room>
    </Camera>
  );
};

/* 5 · Ding, ding! */
export const KitScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const ding = cue("ding, ding");
  const koala = cue("A young koala");
  const heard = cue("Kit heard");
  const waved = cue("and waved");
  const hello = cue("“Hello up");
  const would = cue("Would you like");
  const down = cue("Down came");
  const upw = cue("and up went");
  const ride = move(frame, 0, koala + 50, 2250, 1300);
  const riding = frame < heard;
  const t = interpolate(frame, [down, down + 22], [0, 1], clamp);
  const rise = interpolate(frame, [upw, upw + 50], [0, 1], { ...clamp, easing: easeInOut });
  return (
    <Camera from={1} to={1.04}>
      <Forest>
        <AtWindow eyes={frame > hello ? "happy" : "open"} pose={frame > upw + 40 ? "cheer" : frame > down ? "reach" : "down"} mouthOpen={talking(frame, 8, heard)} />
        <Braid t={t} />
        {riding ? (
          <>
            {[0, 1, 2].map((i) => (
              <Shout key={i} x={TOWER_X + 260 + i * 100} y={340 - i * 80} text={{ en: "♪", es: "♪" }} pop={frame < koala ? popAt(frame, 10 + i * 12, 8) : 0} color="#7A4FA8" size={110} />
            ))}
            <Koala x={ride + 40} y={FEET - 50} size={340} eyes="happy" pose="reach" flip />
            <Bike x={ride} y={FEET + 10} size={380} spin={ride * -0.8} />
          </>
        ) : (
          <>
            <Bike x={1560} y={FEET + 10} size={380} />
            <Koala x={1200} y={FEET} size={400} eyes="happy" pose={frame > upw - 10 && frame < upw + 20 ? "cheer" : frame > waved ? "wave" : "down"} mouthOpen={talking(frame, hello, down - 4)} />
          </>
        )}
        {frame > down ? <Basket x={TOWER_X + 170 - rise * 60} y={860 - rise * 420} load="book" /> : null}
        <Shout x={1420} y={320} text={{ en: "Ding, ding!", es: "¡Rin, rin!" }} pop={frame < koala + 30 ? popAt(frame, ding, 10) : 0} color="#D9702A" size={140} />
        <Shout x={1420} y={300} text={{ en: "La la la!", es: "¡La, la, la!" }} pop={frame < hello && frame > heard ? popAt(frame, heard, 10) : 0} color="#7A4FA8" size={120} />
        <Bubble x={1150} y={390} text={{ en: "Hello up there!", es: "¡Hola, allá arriba!" }} pop={frame < would ? popAt(frame, hello, 12) : 0} width={620} />
        <Bubble x={1150} y={390} text={{ en: "Would you like a new book?", es: "¿Quieres un libro nuevo?" }} pop={frame >= would && frame < down ? popAt(frame, would, 12) : 0} width={820} />
      </Forest>
    </Camera>
  );
};

/** A big tablet screen: the market, the fountain or the puppy with a kite. */
const Screen: React.FC<{ view: "hello" | "market" | "fountain" | "kite"; pop: number }> = ({ view, pop }) => {
  const frame = useCurrentFrame();
  if (pop <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 930, top: 150, width: 900, height: 600, borderRadius: 60, background: "#3E3560", padding: 30, boxSizing: "border-box", scale: `${interpolate(pop, [0, 0.7, 1], [0, 1.06, 1])}`, rotate: `${Math.sin(frame / 24)}deg` }}>
      <svg viewBox="0 0 840 540" width={840} height={540} style={{ borderRadius: 36, display: "block" }}>
        <rect width={840} height={540} fill="#BFE6FA" />
        <rect y={400} width={840} height={140} fill={view === "kite" ? "#9ED98A" : "#E9D3B0"} />
        {view === "hello" ? (
          <g>
            <circle cx={420} cy={270} r={120} fill="#fff" />
            <path d="M 385 200 L 500 270 L 385 340 Z" fill="#E8659A" />
          </g>
        ) : null}
        {view === "market" ? (
          <g>
            {[60, 320, 580].map((x, k) => (
              <g key={x}>
                <rect x={x} y={300} width={200} height={130} fill="#B9815A" />
                {[0, 1, 2, 3].map((i) => (
                  <path key={i} d={`M ${x + i * 50} 170 h 50 v 50 q -25 30 -50 0 Z`} fill={i % 2 ? "#fff" : ["#E5533D", "#4E9A3A", "#9A67B5"][k]} />
                ))}
                {[0, 1, 2, 3].map((i) => (
                  <circle key={i} cx={x + 30 + i * 46} cy={296 + Math.sin(frame / 8 + i + k) * 3} r={24} fill={["#F09A32", "#E5533D", "#FFD84A"][(i + k) % 3]} />
                ))}
              </g>
            ))}
          </g>
        ) : null}
        {view === "fountain" ? (
          <g>
            <ellipse cx={420} cy={420} rx={260} ry={60} fill="#57B7DF" stroke="#A99BC0" strokeWidth={24} />
            <rect x={398} y={250} width={44} height={160} rx={18} fill="#A99BC0" />
            {Array.from({ length: 16 }).map((_, i) => {
              const u = ((frame + i * 5) % 36) / 36;
              return <circle key={i} cx={420 + (i % 2 ? 1 : -1) * u * (110 + (i % 4) * 40)} cy={250 - Math.sin(u * Math.PI) * 170 + u * 150} r={15} fill="#2E8CC0" />;
            })}
          </g>
        ) : null}
        {view === "kite" ? (
          <g style={{ translate: `0px ${Math.sin(frame / 10) * 8}px` }}>
            <path d="M 620 60 L 700 150 L 620 270 L 540 150 Z" fill="#E5533D" />
            <path d="M 620 60 V 270 M 540 150 H 700" stroke="#FFD84A" strokeWidth={8} />
            <path d="M 620 270 Q 520 330 330 390" stroke={C.ink} strokeWidth={4} fill="none" />
            <ellipse cx={230} cy={420} rx={90} ry={60} fill="#E0A45E" />
            <circle cx={300} cy={350} r={60} fill="#E0A45E" />
            <ellipse cx={258} cy={350} rx={22} ry={46} fill="#A9714B" />
            <circle cx={322} cy={335} r={10} fill={C.ink} />
            <circle cx={358} cy={362} r={13} fill={C.ink} />
            <path d="M 160 400 Q 110 370 130 340 M 180 465 v 30 M 270 465 v 30" stroke="#E0A45E" strokeWidth={26} fill="none" strokeLinecap="round" />
          </g>
        ) : null}
      </svg>
    </div>
  );
};

/* 6 · The wide world */
export const TabletScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const sent = cue("sent up");
  const world = cue("and showed");
  const market = cue("a busy market");
  const fountain = cue("a splashing");
  const puppy = cue("a puppy");
  const gasp = cue("Rapunzel gasped");
  const want = cue("“I want");
  const view = frame >= puppy ? "kite" : frame >= fountain ? "fountain" : frame >= market ? "market" : "hello";
  return (
    <Camera from={1} to={1.05}>
      <Room>
        <Pony x={540} y={950} size={620} eyes={frame > gasp && frame < want + 30 ? "wide" : "happy"} pose={frame > want ? "cheer" : frame > sent ? "reach" : "down"} mouthOpen={frame > gasp && frame < want ? 0.8 : talking(frame, want, want + 70)} />
        <Screen view={view} pop={popAt(frame, world, 14)} />
        {frame < world ? <Basket x={move(frame, sent - 20, sent + 20, 1560, 830)} y={720} load="tablet" size={220} /> : null}
        <Shout x={1380} y={320} text={{ en: "Knock-knock, it’s Kit!", es: "¡Soy Quique!" }} pop={frame < sent ? popAt(frame, 12, 10) : 0} color="#2E8C6A" size={80} />
        <Bubble x={560} y={260} text={{ en: "I want to see it!", es: "¡Quiero verlo!" }} pop={popAt(frame, want, 12)} width={620} />
        <Sparkles x={540} y={560} on={frame > want} r={320} size={60} />
      </Room>
    </Camera>
  );
};

const DOOR_X = TOWER_X - 40;

/** The little round door at the foot of the tower; `open` shows the stairs behind it. */
const Door: React.FC<{ open: number }> = ({ open }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
    <path d={`M ${DOOR_X - 100} 894 V 730 Q ${DOOR_X - 100} 630 ${DOOR_X} 630 Q ${DOOR_X + 100} 630 ${DOOR_X + 100} 730 V 894 Z`} fill="#3E3560" stroke="#FFF8EE" strokeWidth={14} />
    {[0, 1, 2, 3, 4].map((i) => (
      <rect key={i} x={DOOR_X - 70 + i * 16} y={858 - i * 38} width={110 - i * 8} height={20} rx={6} fill="#D9C7E8" />
    ))}
    <rect x={DOOR_X - 92} y={652} width={184 * (1 - open)} height={240} rx={60 * (1 - open)} fill="#B06A40" />
    {open < 0.4 ? <circle cx={DOOR_X + 56} cy={780} r={14} fill="#FFC93F" /> : null}
  </svg>
);

/** Ivy leaves over the door; they drop away one by one as `gone` runs 0 → 1. */
const Ivy: React.FC<{ gone: number }> = ({ gone }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    {Array.from({ length: 48 }).map((_, i) => {
      const col = i % 6;
      const row = Math.floor(i / 6);
      const x = DOOR_X - 130 + col * 52 + (row % 2) * 16;
      const y = 612 + row * 40;
      const order = ((i * 29) % 48) / 48;
      const u = Math.min(1, Math.max(0, (gone - order * 0.8) / 0.2));
      if (u >= 1) return null;
      return <ellipse key={i} cx={x - u * 180} cy={y + u * u * 240} rx={38} ry={26} fill={i % 3 ? "#4E9A3A" : "#6FBF6A"} opacity={1 - u} transform={`rotate(${(i % 5) * 30 - 60 + u * 140} ${x - u * 180} ${y + u * u * 240})`} />;
    })}
  </svg>
);

/** The old book about towers, open at a drawing with a ringed door. */
const Clue: React.FC<{ pop: number }> = ({ pop }) => {
  const t = useT();
  if (pop <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 1050, top: 160, width: 720, height: 500, scale: `${interpolate(pop, [0, 0.7, 1], [0, 1.06, 1])}`, rotate: "2deg" }}>
      <svg viewBox="0 0 720 500" width={720} height={500}>
        <rect width={720} height={500} rx={30} fill="#8E5E3E" />
        <rect x={24} y={24} width={330} height={452} rx={14} fill="#FFF8EE" />
        <rect x={366} y={24} width={330} height={452} rx={14} fill="#FFF8EE" />
        <rect x={130} y={170} width={120} height={260} fill="#D9C7E8" stroke={C.ink} strokeWidth={6} />
        <path d="M 110 175 L 190 80 L 270 175 Z" fill="#D9702A" stroke={C.ink} strokeWidth={6} />
        <circle cx={190} cy={230} r={26} fill="#6E5A8E" />
        <path d="M 165 430 V 385 Q 190 355 215 385 V 430 Z" fill="#B06A40" />
        <circle cx={190} cy={398} r={58} fill="none" stroke="#E5533D" strokeWidth={10} />
        {[90, 130, 170, 210, 250, 290].map((y) => (
          <rect key={y} x={410} y={y} width={240 - (y % 3) * 20} height={14} rx={7} fill="#C9C3DE" />
        ))}
      </svg>
      <div style={{ position: "absolute", left: 366, top: 340, width: 330, textAlign: "center", fontSize: 52, fontWeight: 700, color: "#7A4FA8" }}>{t({ en: "Towers", es: "Torres" })}</div>
    </div>
  );
};

/* 7 · The hidden door */
export const DoorScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const every = cue("“Every tower");
  const below = cue("Down below");
  const leaf = cue("leaf by leaf");
  const there = cue("And there it was");
  const stairs = cue("with stairs");
  const gone = interpolate(frame, [below + 16, there], [0, 1], clamp);
  const open = interpolate(frame, [stairs, stairs + 24], [0, 1], clamp);
  return (
    <Camera from={1} to={1.06}>
      <Forest>
        <AtWindow eyes={frame > every ? "happy" : "wide"} pose={frame > every ? "cheer" : "hold"} mouthOpen={talking(frame, every, below - 6)} />
        <Door open={open} />
        <Ivy gone={gone} />
        <Koala x={move(frame, below - 10, below + 24, 2100, 910)} y={FEET} size={350} eyes={frame > there ? "happy" : "open"} pose={frame > there ? "cheer" : frame > leaf - 20 ? "wave" : "down"} walk={frame < below + 24 ? 0.7 : 0} />
        <Clue pop={frame < below ? popAt(frame, 14, 14) : 0} />
        <Bubble x={1150} y={320} text={{ en: "Every tower has a door!", es: "¡Toda torre tiene puerta!" }} pop={frame < below ? popAt(frame, every, 12) : 0} width={760} />
        <Shout x={1400} y={350} text={{ en: "Rustle, rustle!", es: "¡Fris, fras!" }} pop={frame < there ? popAt(frame, leaf, 10) : 0} color="#3C8A2E" />
        <Shout x={1400} y={350} text={{ en: "A door!", es: "¡Una puerta!" }} pop={popAt(frame, there, 12)} size={160} />
        <Sparkles x={DOOR_X} y={760} on={frame > there && frame < stairs + 40} r={180} />
      </Forest>
    </Camera>
  );
};

/* 8 · Soft grass */
export const GrassScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const felt = cue("and felt");
  const came = cue("Mrs. Thistle");
  const but = cue("“But the world");
  const hug = cue("Rapunzel gave");
  const then = cue("“Then come");
  const out = move(frame, 4, felt, DOOR_X, 800);
  const hop = frame < felt ? Math.abs(Math.sin(frame / 7)) * 70 : 0;
  const close = move(frame, hug, hug + 22, 0, 1);
  const px = out + close * 170;
  const gx = move(frame, came - 10, came + 34, 2150, 1400) - close * 220;
  return (
    <Camera from={1} to={1.07}>
      <Forest>
        <Door open={1} />
        <Pony x={px} y={FEET - hop} size={440} eyes={frame > felt ? "happy" : "wide"} pose={frame > hug && frame < then + 40 ? "reach" : frame < came ? "cheer" : "down"} mouthOpen={talking(frame, then, then + 60)} />
        {frame > came - 10 ? <Goose x={gx} y={FEET} size={440} walk={frame < came + 34 ? 1 : 0} eyes={frame > then + 30 ? "happy" : frame > hug ? "open" : "wide"} pose={frame > hug ? "hold" : frame > but ? "cheer" : "down"} mouthOpen={talking(frame, but, hug - 6)} /> : null}
        <Shout x={1100} y={420} text={{ en: "So soft!", es: "¡Qué suave!" }} pop={frame < came ? popAt(frame, felt, 10) : 0} color="#3C8A2E" size={140} />
        <Bubble x={1200} y={340} text={{ en: "The world is so big!", es: "¡El mundo es tan grande!" }} pop={frame < hug ? popAt(frame, but, 12) : 0} width={720} />
        <Heart x={(px + gx) / 2} y={380} size={180} beat={frame > hug + 20 ? Math.abs(Math.sin((frame - hug) / 8)) : 0} />
        <Bubble x={760} y={330} text={{ en: "Come and see it with me!", es: "¡Ven a verlo conmigo!" }} pop={popAt(frame, then, 12)} width={780} />
      </Forest>
    </Camera>
  );
};

/** A strawberry ice cream cone held at (x, y). */
const Cone: React.FC<{ x: number; y: number; pop: number }> = ({ x, y, pop }) =>
  pop <= 0 ? null : (
    <div style={{ ...place({ x, y, size: 130 }), scale: `${pop}` }}>
      <svg viewBox="0 0 100 100" width="100%" height="100%" style={{ overflow: "visible" }}>
        <path d="M 30 48 L 50 100 L 70 48 Z" fill="#E0A45E" />
        <circle cx={50} cy={34} r={25} fill="#F27BA6" />
        <circle cx={42} cy={26} r={6} fill="#FBC6D9" />
      </svg>
    </div>
  );

/* 9 · Off they went */
export const TownScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const splashed = cue("They splashed");
  const ice = cue("and shared");
  const smiled = cue("Even Mrs.");
  const home = cue("And Rapunzel");
  const full = cue("full of stories");
  const walk = frame < splashed ? 0.8 : 0;
  const shift = move(frame, 0, splashed, -500, 0);
  if (frame >= home) {
    return (
      <Camera from={1} to={1.05}>
        <Forest evening>
          <Door open={1} />
          <Goose x={1360} y={FEET} size={420} eyes="happy" />
          <Pony x={890} y={FEET} size={430} eyes="happy" pose={frame > full ? "cheer" : "wave"} mouthOpen={talking(frame, home, full + 50)} />
          <Koala x={1650} y={FEET} size={340} eyes="happy" pose="wave" />
          <Thought kind="ocean" x={1080} y={280} pop={frame < full ? popAt(frame, home + 20, 10) : 0} />
          <Thought kind="bike" x={1080} y={280} pop={popAt(frame, full, 10)} />
        </Forest>
      </Camera>
    );
  }
  return (
    <Camera from={1} to={1.06}>
      <Town>
        <Pony x={520 + shift} y={FEET} size={420} walk={walk} eyes="happy" pose={frame > splashed && frame < ice ? "cheer" : frame > ice ? "hold" : "wave"} />
        <Koala x={1350 + shift} y={FEET} size={370} walk={walk} eyes="happy" pose={frame > splashed && frame < ice ? "cheer" : frame > ice ? "hold" : "down"} />
        <Goose x={1700 + shift} y={FEET} size={400} walk={walk} eyes={frame > smiled ? "happy" : "open"} pose={frame > ice ? "hold" : "down"} />
        <Cone x={520} y={830} pop={popAt(frame, ice, 10)} />
        <Cone x={1350} y={840} pop={popAt(frame, ice + 8, 10)} />
        <Cone x={1700} y={840} pop={popAt(frame, ice + 16, 10)} />
        <Shout x={960} y={350} text={{ en: "Splish, splash!", es: "¡Chapoteo!" }} pop={frame < ice ? popAt(frame, splashed, 10) : 0} color="#2E7FB0" size={130} />
        <Shout x={960} y={350} text={{ en: "Yum!", es: "¡Ñam!" }} pop={frame < smiled ? popAt(frame, ice + 6, 10) : 0} size={150} />
        <Heart x={1700} y={380} size={140} beat={frame > smiled ? Math.abs(Math.sin((frame - smiled) / 8)) : 0} />
      </Town>
    </Camera>
  );
};

/* 10 · The moral */
export const MoralScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const t = useT();
  const card = interpolate(frame, [0, 18], [0, 1], { ...clamp, easing: easeOut });
  const body = interpolate(frame, [cue("be curious"), cue("be curious") + 16], [0, 1], clamp);
  const echo = interpolate(frame, [cue("And when you"), cue("And when you") + 16], [0, 1], clamp);
  const end = popAt(frame, cue("The end!"), 14);
  return (
    <Forest evening tower={false}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 100 }}>
        <div style={{ width: 1260, background: C.cream, borderRadius: 64, padding: "34px 90px", textAlign: "center", boxShadow: "0 16px 0 rgba(30,25,70,0.25)", scale: `${interpolate(card, [0, 1], [0.7, 1])}`, opacity: card }}>
          <div style={{ fontSize: 56, fontWeight: 700, color: "#D2446F", marginBottom: 14 }}>{t({ en: "The Moral of the Story", es: "La moraleja del cuento" })}</div>
          <div style={{ fontSize: 68, fontWeight: 600, color: C.ink, lineHeight: 1.2, textWrap: "balance", opacity: body }}>{t({ en: "Be curious, and be brave.", es: "Sé curioso y sé valiente." })}</div>
          <div style={{ marginTop: 16, fontSize: 44, fontWeight: 500, color: "#2E8C6A", opacity: echo }}>{t({ en: "When you love someone, help them grow.", es: "Cuando quieras a alguien, ayúdalo a crecer." })}</div>
        </div>
        <div style={{ marginTop: 16, fontSize: 108, fontWeight: 700, color: "#FFC93F", scale: `${interpolate(end, [0, 0.7, 1], [0, 1.15, 1])}`, rotate: `${Math.sin(frame / 12) * 3}deg`, WebkitTextStroke: `14px ${C.ink}`, paintOrder: "stroke fill" }}>{t({ en: "The End", es: "Fin" })}</div>
      </AbsoluteFill>
      <Bluebird x={300} y={720} />
      <Goose x={600} y={1050} size={380} eyes="happy" />
      <Pony x={960} y={1050} size={380} eyes="happy" pose={end > 0 ? "wave" : "down"} />
      <Koala x={1330} y={1050} size={350} eyes="happy" pose={end > 0 ? "wave" : "down"} seed={3} />
      <Bike x={1660} y={1040} size={300} />
    </Forest>
  );
};
