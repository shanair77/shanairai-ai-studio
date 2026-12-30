/**
 * The Ugly Duckling: one component per story beat. Each runs inside its own <Sequence>, so
 * `useCurrentFrame()` is scene-local; beats are cued to phrases in the narration.
 */

import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Bubble, C, Camera, Heart, Sparkle, clamp, cueFrame, easeInOut, easeOut, place, popAt, useT, type Localized } from "../../kit";
import { BANK_Y, Boathouse, Frame, Path, Pond } from "./Backgrounds";
import { Badger, Cyclist, Duckling, Grey, Jogger, Mama, Swan, Turtle } from "./Characters";
import type { Scene } from "./story";

type SceneProps = { scene: Scene };

const useCue = (scene: Scene) => {
  const { fps } = useVideoConfig();
  return (p: string) => cueFrame(scene, p, fps);
};

const FEET = BANK_Y - 20;
const SWIM = 830;
const talking = (frame: number, from: number, to: number) => (frame > from && frame < to ? 0.35 + Math.sin(frame / 2.4) * 0.3 : 0);
const move = (frame: number, a: number, b: number, from: number, to: number) => interpolate(frame, [a, b], [from, to], { ...clamp, easing: easeInOut });

/** Big wobbly word ("Pop!"). */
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

const Title: React.FC = () => {
  const frame = useCurrentFrame();
  const t = useT();
  return (
    <div style={{ position: "absolute", left: 210, top: 120, width: 1500, display: "flex", justifyContent: "center" }}>
      <div style={{ background: C.cream, borderRadius: 64, padding: "26px 90px 36px", boxShadow: "0 16px 0 rgba(30,25,70,0.25)", scale: `${interpolate(frame, [0, 16], [0.6, 1], { ...clamp, easing: easeOut })}`, opacity: interpolate(frame, [0, 8], [0, 1], clamp), fontSize: 130, fontWeight: 700, color: "#7A4FA8", whiteSpace: "nowrap" }}>{t({ en: "The Ugly Duckling", es: "El Patito Feo" })}</div>
    </div>
  );
};

/* 1 · Title */
export const TitleScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  return (
    <Camera from={1} to={1.05}>
      <Pond>
        <Title />
        <Mama x={420} y={SWIM} size={420} swim eyes="happy" />
        <Duckling x={700} y={SWIM + 20} size={220} swim eyes="happy" seed={1} />
        <Duckling x={890} y={SWIM + 30} size={220} swim eyes="happy" seed={2} />
        <Duckling x={1080} y={SWIM + 20} size={220} swim eyes="happy" seed={3} />
        <Grey x={1400} y={SWIM + 30} size={400} swim eyes="happy" pose={frame > 34 ? "wave" : "down"} />
      </Pond>
    </Camera>
  );
};

/** An egg in the nest; `crack` 0 → 1 splits it open and the shell halves fall away. */
const Egg: React.FC<{ x: number; y: number; size: number; crack: number; wobble?: number }> = ({ x, y, size, crack, wobble = 0 }) => {
  const frame = useCurrentFrame();
  if (crack >= 1) return null;
  return (
    <div style={{ ...place({ x, y, size }), rotate: `${Math.sin(frame / 3 + x) * wobble * 8}deg` }}>
      <svg viewBox="0 0 100 100" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g opacity={1 - crack}>
          <path d="M 20 66 L 34 56 L 45 68 L 56 54 L 68 66 L 80 58 Q 82 96 50 98 Q 18 96 20 66 Z" fill="#FFF8EE" style={{ translate: `0px ${crack * 8}px` }} />
          <path d="M 20 66 Q 24 8 50 8 Q 76 8 80 58 L 68 66 L 56 54 L 45 68 L 34 56 Z" fill="#FFF8EE" style={{ translate: `${-crack * 40}px ${-crack * 30}px`, rotate: `${-crack * 50}deg`, transformOrigin: "20px 66px" }} />
        </g>
      </svg>
    </div>
  );
};

const Nest: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <Frame>
    <ellipse cx={x} cy={y} rx={w / 2} ry={70} fill="#B9815A" />
    {Array.from({ length: 26 }).map((_, i) => (
      <path key={i} d={`M ${x - w / 2 + (i * w) / 26} ${y - 10 + (i % 3) * 18} l ${70 + (i % 4) * 8} ${(i % 2 ? 1 : -1) * 22}`} stroke={i % 2 ? "#8E5E3E" : "#E0B070"} strokeWidth={9} strokeLinecap="round" />
    ))}
  </Frame>
);

/* 2 · Crack! */
export const HatchScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const began = cue("began to crack");
  const pop = cue("Pop! Pop!");
  const then = cue("And then");
  const crack = cue("crack! Out");
  const big = cue("big, grey");
  const fluffy = cue("very fluffy");
  const hatch = (i: number) => popAt(frame, pop + i * 12, 9);
  const out = popAt(frame, crack + 4, 12);
  return (
    <Camera from={1} to={1.07}>
      <Pond>
        <Mama x={260} y={FEET} size={440} eyes={frame > crack ? "wide" : "happy"} pose={frame > crack && frame < big ? "cheer" : "down"} />
        <Nest x={1130} y={840} w={1150} />
        {[0, 1, 2].map((i) => {
          const x = 700 + i * 220;
          return (
            <React.Fragment key={i}>
              {hatch(i) > 0 ? <Duckling x={x} y={870} size={250 * interpolate(hatch(i), [0, 0.7, 1], [0.3, 1.15, 1])} eyes="happy" seed={i} pose={frame > fluffy ? "wave" : "down"} /> : null}
              <Egg x={x} y={870} size={200} crack={hatch(i)} wobble={frame > began ? 1 : 0} />
            </React.Fragment>
          );
        })}
        {out > 0 ? <Grey x={1470} y={890} size={420 * interpolate(out, [0, 0.7, 1], [0.4, 1.12, 1])} eyes={frame > fluffy ? "happy" : "wide"} pose={frame > fluffy ? "wave" : "down"} /> : null}
        <Egg x={1470} y={880} size={320} crack={out} wobble={frame > then ? 1.4 : 0.3} />
        <Shout x={920} y={400} text={{ en: "Pop! Pop! Pop!", es: "¡Pop! ¡Pop! ¡Pop!" }} pop={frame < then ? popAt(frame, pop, 10) : 0} color="#D9702A" size={130} />
        <Shout x={1360} y={360} text={{ en: "CRACK!", es: "¡CRAC!" }} pop={frame < big ? popAt(frame, crack, 10) : 0} size={170} />
        <Shout x={1360} y={360} text={{ en: "So fluffy!", es: "¡Qué esponjoso!" }} pop={popAt(frame, fluffy, 10)} color="#7A4FA8" size={120} />
      </Pond>
    </Camera>
  );
};

/** The phone's screen, shown big: the group photo. `all` = the happy new photo. */
const Photo: React.FC<{ x: number; y: number; pop: number; children: React.ReactNode }> = ({ x, y, pop, children }) =>
  pop <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, width: 820, height: 500, borderRadius: 54, background: "#3E3560", padding: 24, boxSizing: "border-box", scale: `${interpolate(pop, [0, 0.7, 1], [0, 1.06, 1])}`, rotate: "2deg" }}>
      <div style={{ position: "relative", width: 772, height: 452, borderRadius: 34, overflow: "hidden", background: "#BFE6FA" }}>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 120, background: "#9ED98A" }} />
        {children}
      </div>
    </div>
  );

/* 3 · Group photo */
export const PhotoScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const said = cue("said the ducklings");
  const hmm = cue("“Hmm");
  const match = cue("You don’t");
  const looked = cue("The little grey");
  const hug = cue("Mama Duck hugged");
  const mine = cue("“You’re mine");
  const flash = interpolate(frame, [said + 26, said + 30, said + 42], [0, 0.85, 0], clamp);
  const mx = move(frame, hug - 6, hug + 24, 2150, 1690);
  return (
    <Camera from={1} to={1.04}>
      <Pond>
        {[0, 1, 2].map((i) => (
          <Duckling key={i} x={260 + i * 260} y={FEET} size={300} seed={i} eyes={frame > hug ? "open" : frame > hmm ? "wide" : "happy"} pose={i === 1 && frame < looked ? "wave" : "down"} mouthOpen={talking(frame, i === 0 ? 4 : hmm, i === 0 ? said : looked - 8)} />
        ))}
        <Grey x={1350} y={FEET} size={420} eyes={frame > mine + 20 ? "happy" : frame > hmm ? "sad" : "happy"} headTilt={frame > looked && frame < mine ? 9 : 0} />
        <Mama x={mx} y={FEET + 10} size={470} eyes="happy" pose={frame > hug + 16 ? "hug" : "down"} mouthOpen={talking(frame, mine, mine + 90)} />
        <Photo x={550} y={90} pop={frame < looked ? popAt(frame, said + 26, 12) : 0}>
          {[0, 1, 2].map((i) => (
            <Duckling key={i} x={130 + i * 150} y={430} size={190} eyes="happy" seed={i} />
          ))}
          <Grey x={630} y={445} size={300} eyes={frame > match ? "sad" : "happy"} />
        </Photo>
        <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
        <Shout x={520} y={380} text={{ en: "Group photo!", es: "¡Foto de grupo!" }} pop={frame < said + 26 ? popAt(frame, 6, 10) : 0} color="#2E6FB0" size={130} />
        <Heart x={1520} y={400} size={190} beat={frame > mine ? Math.abs(Math.sin((frame - mine) / 8)) : 0} />
      </Pond>
    </Camera>
  );
};

/* 4 · On his own */
export const WalkScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const past = cue("Past the joggers");
  const bikes = cue("past the bikes");
  const bridge = cue("and under");
  const ask = cue("“Is there");
  const scroll = move(frame, 0, ask, 420, -100);
  const walking = frame < ask;
  return (
    <Camera from={1} to={1.05}>
      <Path scroll={scroll}>
        <Jogger x={move(frame, past - 10, past + 80, 2150, -200)} y={830} size={400} />
        {frame > bikes - 6 ? <Cyclist x={move(frame, bikes - 6, bikes + 80, -200, 2150)} y={840} size={380} /> : null}
        <Grey x={move(frame, 0, bridge + 40, 300, 960)} y={900} size={380} walk={walking ? 1 : 0} eyes={frame > ask ? "sad" : "open"} headTilt={frame > ask ? -8 : 0} mouthOpen={talking(frame, ask, ask + 80)} />
        <Shout x={420} y={440} text={{ en: "Waddle, waddle!", es: "¡Patito al paso!" }} pop={frame < past ? popAt(frame, cue("waddled"), 10) : 0} color="#D9702A" size={100} />
        <Bubble x={960} y={300} text={{ en: "Who looks like me?", es: "¿Quién se parece a mí?" }} pop={popAt(frame, ask, 12)} width={720} />
      </Path>
    </Camera>
  );
};

/** A white bird in flight, far above. */
const Flyer: React.FC<{ x: number; y: number; s: number; seed: number }> = ({ x, y, s, seed }) => {
  const frame = useCurrentFrame();
  const flap = Math.sin(frame / 5 + seed) * 40;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#FFFFFF" strokeLinecap="round" fill="none">
      <path d={`M -10 0 Q -60 ${-flap - 20} -120 ${-flap}`} strokeWidth={22} />
      <path d={`M 10 0 Q 60 ${-flap - 20} 120 ${-flap}`} strokeWidth={22} />
      <path d="M 40 4 H -40" strokeWidth={36} />
      <path d="M -40 2 H -92" strokeWidth={16} />
      <circle cx={-96} cy={0} r={14} fill="#FFFFFF" stroke="none" />
      <path d="M -108 0 L -126 4" stroke="#F59B2C" strokeWidth={9} />
    </g>
  );
};

/* 5 · Autumn */
export const AutumnScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const friend = cue("He made");
  const growing = cue("“Growing");
  const kind = cue("“Be kind");
  const above = cue("Then, high");
  const flutter = cue("flutter, flutter");
  const fly = interpolate(frame, [above, above + 150], [2150, 200], clamp);
  return (
    <Camera from={1} to={1.06}>
      <Pond season="autumn">
        <Frame>
          {frame > above ? [0, 1, 2].map((i) => <Flyer key={i} x={fly + i * 230} y={230 + (i % 2) * 90} s={1.1 - i * 0.1} seed={i} />) : null}
        </Frame>
        <Grey x={620} y={FEET} size={420} eyes={frame > above + 10 ? "wide" : frame > growing ? "happy" : "open"} headTilt={frame > above + 10 ? -10 : 0} />
        <Turtle x={move(frame, friend - 14, friend + 30, 2150, 1330)} y={FEET + 10} size={420} eyes={frame > kind ? "happy" : "open"} mouthOpen={talking(frame, growing, above - 10)} />
        <Bubble x={1230} y={380} text={{ en: "Growing takes time.", es: "Crecer lleva tiempo." }} pop={frame < kind ? popAt(frame, growing, 12) : 0} width={680} />
        <Bubble x={1230} y={380} text={{ en: "Be kind to yourself.", es: "Sé bueno contigo." }} pop={frame >= kind && frame < above ? popAt(frame, kind, 12) : 0} width={680} />
        <Heart x={620} y={420} size={180} beat={frame > flutter ? Math.abs(Math.sin((frame - flutter) / 5)) : 0} />
      </Pond>
    </Camera>
  );
};

/** The park camera on its lamp post, with a blinking light. */
const ParkCam: React.FC<{ x: number; beep: boolean }> = ({ x, beep }) => {
  const frame = useCurrentFrame();
  return (
    <Frame>
      <rect x={x - 11} y={330} width={22} height={630} rx={10} fill="#5B5478" />
      <g transform={`rotate(-14 ${x} 340)`}>
        <rect x={x - 110} y={290} width={150} height={90} rx={24} fill="#FFF8EE" stroke="#3E3560" strokeWidth={8} />
        <circle cx={x - 80} cy={335} r={30} fill="#3E3560" />
        <circle cx={x - 88} cy={327} r={9} fill="#8FF0FF" />
        <circle cx={x + 12} cy={314} r={12} fill={beep && Math.floor(frame / 6) % 2 ? "#FF5C5C" : "#7FE08A"} />
      </g>
    </Frame>
  );
};

const Bench: React.FC<{ x: number }> = ({ x }) => (
  <Frame>
    <rect x={x - 290} y={560} width={580} height={40} rx={14} fill="#B06A40" />
    <rect x={x - 290} y={630} width={580} height={40} rx={14} fill="#B06A40" />
    <rect x={x - 320} y={720} width={640} height={50} rx={16} fill="#8E5E3E" />
    <path d={`M ${x - 260} 560 V 950 M ${x + 260} 560 V 950`} stroke="#5B5478" strokeWidth={30} strokeLinecap="round" />
    <path d={`M ${x - 290} 556 H ${x + 290}`} stroke="#fff" strokeWidth={22} strokeLinecap="round" />
  </Frame>
);

/* 6 · Winter */
export const WinterScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const shiver = cue("The little grey");
  const cam = cue("But a tiny");
  const beep = cue("beep beep");
  const ping = cue("It pinged");
  const cold = frame > shiver ? Math.sin(frame * 1.7) * 7 : 0;
  return (
    <Camera from={1} to={1.07}>
      <Pond season="winter">
        <div style={{ position: "absolute", inset: 0, translate: "0px -70px" }}>
          <Bench x={620} />
        </div>
        <Grey x={620 + cold} y={900} size={360} eyes={frame > ping ? "wide" : "sad"} pose="hug" />
        {frame > cam - 4 ? <ParkCam x={1180} beep={frame > beep} /> : null}
        <Shout x={620} y={380} text={{ en: "Brrr!", es: "¡Brrr!" }} pop={frame < cam ? popAt(frame, shiver + 6, 10) : 0} color="#3D5BB0" size={150} />
        <Shout x={1080} y={200} text={{ en: "Beep beep!", es: "¡Bip, bip!" }} pop={frame < ping ? popAt(frame, beep, 8) : 0} size={120} />
        <Photo x={1060} y={410} pop={popAt(frame, ping, 12)}>
          <div style={{ position: "absolute", inset: 0, background: "#D3DDF6" }} />
          <Grey x={386} y={420} size={340} eyes="sad" />
          <div style={{ position: "absolute", left: 24, top: 20, width: 34, height: 34, borderRadius: 20, background: "#FF5C5C" }} />
        </Photo>
      </Pond>
    </Camera>
  );
};

const Oats: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <div style={place({ x, y, size: 220 })}>
    <svg viewBox="0 0 100 100" width="100%" height="100%" style={{ overflow: "visible" }}>
      <ellipse cx={50} cy={70} rx={40} ry={11} fill="#E9C46A" />
      <path d="M 10 70 Q 14 100 50 100 Q 86 100 90 70 Z" fill="#4F8FD0" />
    </svg>
  </div>
);

const Books: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <div style={place({ x, y, size: 220 })}>
    <svg viewBox="0 0 100 100" width="100%" height="100%" style={{ overflow: "visible" }}>
      {[["#4E9A3A", 8, 84], ["#E8659A", 14, 68], ["#FFD84A", 6, 52]].map(([c, x0, y0]) => (
        <rect key={String(c)} x={Number(x0)} y={Number(y0)} width={80} height={15} rx={4} fill={String(c)} />
      ))}
    </svg>
  </div>
);

/* 7 · Warm boathouse */
export const ShedScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const hurried = cue("hurried over");
  const winter = cue("All winter");
  const oats = cue("eating oats");
  const books = cue("and reading");
  const g1 = cue("and growing");
  if (frame < winter) {
    const bx = move(frame, 0, hurried + 30, 2150, 1200);
    const wrapped = frame > cue("with a soft") + 12;
    return (
      <Camera from={1} to={1.04}>
        <Pond season="winter">
          <Grey x={700} y={900} size={360} eyes="happy" scarf={wrapped} />
          <Badger x={bx} y={910} size={560} walk={frame < hurried + 30 ? 1 : 0} eyes="happy" holding={!wrapped} pose={wrapped ? "wave" : "down"} />
          <Shout x={960} y={330} text={{ en: "Here I come!", es: "¡Ya voy!" }} pop={frame < cue("with a soft") ? popAt(frame, hurried, 10) : 0} color="#2F6B3C" size={120} />
          <Heart x={700} y={470} size={160} beat={wrapped ? Math.abs(Math.sin(frame / 8)) : 0} />
        </Pond>
      </Camera>
    );
  }
  const size = interpolate(frame, [g1, g1 + 20, g1 + 30, g1 + 44, g1 + 54, g1 + 68], [380, 440, 440, 500, 500, 560], clamp);
  return (
    <Camera from={1} to={1.05}>
      <Boathouse>
        <Badger x={330} y={880} size={540} eyes="happy" />
        <Grey x={1000} y={875} size={size} scarf eyes="happy" pose={frame > g1 + 40 ? "cheer" : "down"} />
        <Oats x={1350} y={870} />
        <Books x={1640} y={870} />
        <Shout x={1000} y={330} text={{ en: "Yum!", es: "¡Ñam!" }} pop={frame < books && frame >= oats ? popAt(frame, oats, 10) : 0} color="#FFD84A" size={150} />
        <Shout x={1000} y={330} text={{ en: "Once upon a time…", es: "Había una vez…" }} pop={frame < g1 ? popAt(frame, books, 10) : 0} color="#7A4FA8" size={90} />
        <Shout x={1000} y={240} text={{ en: "Bigger and bigger!", es: "¡Más y más grande!" }} pop={popAt(frame, g1, 10)} size={110} />
        <Sparkles x={1000} y={720} on={frame > g1} r={360} />
      </Boathouse>
    </Camera>
  );
};

/** A clump of reeds that hides him until the big reveal. */
const Reeds: React.FC<{ x: number; part: number }> = ({ x, part }) => {
  const frame = useCurrentFrame();
  return (
    <Frame>
      {Array.from({ length: 22 }).map((_, i) => {
        const side = i < 11 ? -1 : 1;
        const bx = x + (i - 10.5) * 34 + side * part * 420;
        const top = 300 + ((i * 71) % 130);
        return (
          <g key={i}>
            <path d={`M ${bx} 900 Q ${bx + Math.sin(frame / 18 + i) * 14} 620 ${bx + Math.sin(frame / 18 + i) * 22} ${top}`} stroke={i % 2 ? "#3C8A4E" : "#57A84E"} strokeWidth={34} fill="none" strokeLinecap="round" />
            {i % 3 === 0 ? <ellipse cx={bx + Math.sin(frame / 18 + i) * 22} cy={top} rx={22} ry={60} fill="#8E5E3E" /> : null}
          </g>
        );
      })}
    </Frame>
  );
};

/** His reflection in the water. */
const Reflection: React.FC<{ x: number; pop: number }> = ({ x, pop }) => {
  const frame = useCurrentFrame();
  if (pop <= 0) return null;
  return (
    <AbsoluteFill style={{ opacity: pop }}>
      <Frame>
        <ellipse cx={x} cy={720} rx={330} ry={230} fill="#A6E0F4" stroke="#FFFFFF" strokeWidth={14} />
      </Frame>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, translate: `${Math.sin(frame / 9) * 7}px 0px` }}>
        <Swan x={x} y={920} size={400} eyes="wide" />
      </div>
    </AbsoluteFill>
  );
};

/* 8 · A swan! */
export const SwanScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const looked = cue("and looked down");
  const back = cue("Looking back");
  const wings = cue("and wide white");
  const notDuck = cue("He wasn’t");
  const was = cue("He was a swan");
  const part = move(frame, was - 4, was + 18, 0, 1);
  return (
    <Camera from={1} to={1.07}>
      <Pond>
        <Swan x={move(frame, 0, looked, 300, 760)} y={SWIM - 20} size={560} swim scarf eyes={frame > was ? "happy" : frame > back ? "wide" : "open"} pose={frame > was + 10 ? "cheer" : "down"} />
        {part < 1 ? <Reeds x={move(frame, 0, looked, 420, 760)} part={part} /> : null}
        <Reflection x={1370} pop={frame < was ? popAt(frame, back, 14) : 0} />
        <Shout x={1360} y={400} text={{ en: "Who is that?", es: "¿Quién es ese?" }} pop={frame < was ? popAt(frame, wings, 10) : 0} color="#7A4FA8" size={110} />
        <Shout x={1360} y={330} text={{ en: "A swan!", es: "¡Un cisne!" }} pop={popAt(frame, was, 12)} size={200} />
        <Sparkles x={760} y={540} on={frame > was} r={340} size={70} />
        <Bubble x={1350} y={620} text={{ en: "That’s me?!", es: "¿¡Soy yo!?" }} pop={popAt(frame, was + 40, 12)} width={500} />
        <Shout x={1360} y={220} text={{ en: "Not a duck…", es: "No era un pato…" }} pop={frame < was ? popAt(frame, notDuck, 10) : 0} color="#2E6FB0" size={90} />
      </Pond>
    </Camera>
  );
};

/* 9 · All together */
export const FriendsScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const come = cue("“Come and");
  const even = cue("Even the ducklings");
  const wrong = cue("“We were");
  const smiled = cue("The young swan");
  const okay = cue("“That’s okay");
  const photo = cue("Let’s take");
  const glide = move(frame, 0, come + 20, 2200, 1360);
  const paddle = move(frame, even - 14, even + 34, -500, 0);
  const flash = interpolate(frame, [photo + 40, photo + 44, photo + 58], [0, 0.85, 0], clamp);
  return (
    <Camera from={1} to={1.04}>
      <Pond>
        <Swan x={glide} y={SWIM - 40} size={440} swim eyes="happy" pose={frame > come && frame < even ? "wave" : "down"} mouthOpen={talking(frame, come, even - 6)} />
        <Swan x={glide + 330} y={SWIM - 20} size={400} swim eyes="happy" seed={3} />
        <Swan x={900} y={SWIM + 40} size={540} swim scarf eyes={frame > smiled ? "happy" : "open"} pose={frame > photo ? "cheer" : "down"} mouthOpen={talking(frame, okay, okay + 100)} />
        {[0, 1, 2].map((i) => (
          <Duckling key={i} x={paddle + 130 + i * 195} y={SWIM + 30 + (i % 2) * 30} size={270} swim seed={i} eyes={frame > okay ? "happy" : frame > wrong ? "sad" : "wide"} mouthOpen={i === 1 ? talking(frame, wrong, smiled - 8) : 0} pose={frame > photo ? "cheer" : "down"} />
        ))}
        <Bubble x={1330} y={220} text={{ en: "Come and swim with us!", es: "¡Ven a nadar con nosotros!" }} pop={frame < even ? popAt(frame, come, 12) : 0} width={780} />
        <Bubble x={520} y={400} text={{ en: "We’re sorry.", es: "Perdón." }} pop={frame < smiled ? popAt(frame, wrong, 12) : 0} width={520} />
        <Bubble x={900} y={230} text={{ en: "That’s okay!", es: "¡Está bien!" }} pop={frame < photo ? popAt(frame, okay, 12) : 0} width={520} />
        <Photo x={550} y={70} pop={popAt(frame, photo + 44, 12)}>
          <Swan x={560} y={440} size={300} swim eyes="happy" />
          <Swan x={270} y={450} size={330} swim scarf eyes="happy" />
          {[0, 1, 2].map((i) => (
            <Duckling key={i} x={130 + i * 250} y={460} size={170} eyes="happy" seed={i} pose="cheer" />
          ))}
        </Photo>
        <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
      </Pond>
    </Camera>
  );
};

/* 10 · The moral */
export const MoralScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const t = useT();
  const card = interpolate(frame, [0, 18], [0, 1], { ...clamp, easing: easeOut });
  const body = interpolate(frame, [cue("being different"), cue("being different") + 16], [0, 1], clamp);
  const echo = interpolate(frame, [cue("Give yourself"), cue("Give yourself") + 16], [0, 1], clamp);
  const end = popAt(frame, cue("The end!"), 14);
  return (
    <Pond>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 70 }}>
        <div style={{ width: 1360, background: C.cream, borderRadius: 64, padding: "30px 80px", textAlign: "center", boxShadow: "0 16px 0 rgba(30,25,70,0.25)", scale: `${interpolate(card, [0, 1], [0.7, 1])}`, opacity: card }}>
          <div style={{ fontSize: 54, fontWeight: 700, color: "#D2446F", marginBottom: 10 }}>{t({ en: "The Moral of the Story", es: "La moraleja del cuento" })}</div>
          <div style={{ fontSize: 64, fontWeight: 600, color: C.ink, lineHeight: 1.2, textWrap: "balance", opacity: body }}>{t({ en: "Being different is not being less.", es: "Ser diferente no es ser menos." })}</div>
          <div style={{ marginTop: 12, fontSize: 42, fontWeight: 500, color: "#2E8C6A", opacity: echo, textWrap: "balance" }}>{t({ en: "Give yourself time to grow, and be kind to others who are still growing.", es: "Date tiempo para crecer, y sé amable con quienes siguen creciendo." })}</div>
        </div>
        <div style={{ marginTop: 10, fontSize: 100, fontWeight: 700, color: "#FFC93F", scale: `${interpolate(end, [0, 0.7, 1], [0, 1.15, 1])}`, rotate: `${Math.sin(frame / 12) * 3}deg`, WebkitTextStroke: `14px ${C.ink}`, paintOrder: "stroke fill" }}>{t({ en: "The End", es: "Fin" })}</div>
      </AbsoluteFill>
      <Turtle x={230} y={1040} size={320} eyes="happy" />
      <Duckling x={560} y={1030} size={260} eyes="happy" />
      <Swan x={960} y={1040} size={380} scarf eyes="happy" pose={end > 0 ? "cheer" : "down"} />
      <Mama x={1350} y={1040} size={330} eyes="happy" pose={end > 0 ? "wave" : "down"} />
      <Badger x={1700} y={1050} size={380} eyes="happy" pose={end > 0 ? "wave" : "down"} />
    </Pond>
  );
};
