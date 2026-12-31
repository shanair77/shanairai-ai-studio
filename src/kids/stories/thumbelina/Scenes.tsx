/**
 * Thumbelina: one component per story beat. Each runs inside its own <Sequence>, so
 * `useCurrentFrame()` is scene-local; beats are cued to phrases in the narration.
 */

import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Bubble, C, Camera, Heart, Sparkle, clamp, cueFrame, easeInOut, easeOut, popAt, useT, type Localized } from "../../kit";
import { Bloom, Burrow, Frame, Garden, LilyPad, Meadow, Pond, SkyRide, Windowsill } from "./Backgrounds";
import { Dot, Fish, Girl, Grandma, Mole, Swallow, Toad } from "./Characters";
import type { Scene } from "./story";

type SceneProps = { scene: Scene };

const useCue = (scene: Scene) => {
  const { fps } = useVideoConfig();
  return (p: string) => cueFrame(scene, p, fps);
};

const FEET = 870;
const talking = (frame: number, from: number, to: number) => (frame > from && frame < to ? 0.35 + Math.sin(frame / 2.4) * 0.3 : 0);
const move = (frame: number, a: number, b: number, from: number, to: number) => interpolate(frame, [a, b], [from, to], { ...clamp, easing: easeInOut });
/** 0→1→0 arcs for hops. */
const hops = (frame: number, a: number, b: number, n: number, h: number) => (frame > a && frame < b ? -Math.abs(Math.sin(((frame - a) / (b - a)) * Math.PI * n)) * h : 0);

/** Big wobbly word ("Beep!"). */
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

/** Little music notes drifting up from a singer. */
const Notes: React.FC<{ x: number; y: number; on: boolean }> = ({ x, y, on }) => {
  const frame = useCurrentFrame();
  if (!on) return null;
  return (
    <>
      {[0, 1, 2, 3].map((i) => {
        const p = ((frame + i * 14) % 56) / 56;
        return (
          <div key={i} style={{ position: "absolute", left: x + (i % 2 ? 1 : -1) * (60 + p * 90), top: y - p * 190, fontSize: 80, fontWeight: 700, color: ["#D2446F", "#2E6FB0", "#7A4FA8", "#2E8C6A"][i], opacity: 1 - p }}>
            {i % 2 ? "♪" : "♫"}
          </div>
        );
      })}
    </>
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

/** A screen shown big (garden camera, watch call). */
const Screen: React.FC<{ x: number; y: number; w: number; h: number; pop: number; frame?: string; bg?: string; children: React.ReactNode }> = ({ x, y, w, h, pop, frame = "#3E3560", bg = "#BFE6FA", children }) =>
  pop <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 56, background: frame, padding: 24, boxSizing: "border-box", scale: `${interpolate(pop, [0, 0.7, 1], [0, 1.06, 1])}`, rotate: "2deg" }}>
      <div style={{ position: "relative", width: w - 48, height: h - 48, borderRadius: 36, overflow: "hidden", background: bg }}>{children}</div>
    </div>
  );

const Title: React.FC = () => {
  const frame = useCurrentFrame();
  const t = useT();
  return (
    <div style={{ position: "absolute", left: 210, top: 120, width: 1500, display: "flex", justifyContent: "center" }}>
      <div style={{ background: C.cream, borderRadius: 64, padding: "26px 90px 36px", boxShadow: "0 16px 0 rgba(30,25,70,0.25)", scale: `${interpolate(frame, [0, 16], [0.6, 1], { ...clamp, easing: easeOut })}`, opacity: interpolate(frame, [0, 8], [0, 1], clamp), fontSize: 140, fontWeight: 700, color: "#7A4FA8", whiteSpace: "nowrap" }}>{t({ en: "Thumbelina", es: "Pulgarcita" })}</div>
    </div>
  );
};

/** The big tulip she sits in; `open` 0 → 1 spreads the front petals. */
const Tulip: React.FC<{ x: number; y: number; open: number; layer: "back" | "front" }> = ({ x, y, open, layer }) => {
  const petal = (rot: number, color: string) => (
    <path d={`M ${x} ${y} C ${x - 150} ${y - 60} ${x - 130} ${y - 290} ${x} ${y - 360} C ${x + 130} ${y - 290} ${x + 150} ${y - 60} ${x} ${y} Z`} fill={color} transform={`rotate(${rot} ${x} ${y})`} />
  );
  return (
    <Frame>
      {layer === "back" ? (
        <>
          <path d={`M ${x} ${y} L ${x} ${y + 130}`} stroke="#4E9B52" strokeWidth={34} />
          <ellipse cx={x - 130} cy={y + 80} rx={130} ry={40} fill="#5FB060" transform={`rotate(24 ${x - 130} ${y + 80})`} />
          {petal(-38 * open - 4, "#C9466F")}
          {petal(38 * open + 4, "#C9466F")}
          {petal(0, "#D95580")}
        </>
      ) : (
        <>
          {petal(-12 - 62 * open, "#F2668F")}
          {petal(12 + 62 * open, "#F2668F")}
          <g opacity={1 - open}>{petal(0, "#F27BA6")}</g>
        </>
      )}
    </Frame>
  );
};

/* 1 · Title */
export const TitleScene: React.FC<SceneProps> = () => (
  <Camera from={1} to={1.05}>
    <Garden>
      <Title />
      <Tulip x={960} y={760} open={1} layer="back" />
      <Girl x={960} y={800} size={420} pose="wave" eyes="happy" />
      <Tulip x={960} y={830} open={1} layer="front" />
      <Dot x={1450} y={620} size={300} />
      <Grandma x={400} y={950} size={520} eyes="happy" />
    </Garden>
  </Camera>
);

/* 2 · The flower */
export const BloomScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const planted = cue("planted one");
  const watered = cue("She watered");
  const camera = cue("on her garden camera");
  const beep = cue("beep, beep");
  const opened = cue("The flower opened");
  const inside = cue("And inside");
  const grow = move(frame, watered, beep - 6, 0.15, 1);
  const open = move(frame, opened, opened + 26, 0, 1);
  const seedY = move(frame, planted, planted + 22, 420, 868);
  const sprouted = frame > watered + 14;
  return (
    <Camera from={1} to={1.07}>
      <Garden>
        <Grandma x={430} y={950} size={620} eyes={frame > inside ? "wide" : "happy"} pose={frame > inside + 20 ? "cheer" : frame < watered ? "wave" : "down"} />
        {sprouted ? (
          <div style={{ position: "absolute", inset: 0, scale: `${grow}`, transformOrigin: "1100px 890px" }}>
            <Tulip x={1100} y={760} open={open} layer="back" />
            {open > 0.05 ? <Girl x={1100} y={780} size={330 * open} eyes={frame > inside + 24 ? "happy" : "wide"} pose={frame > inside + 30 ? "wave" : "down"} /> : null}
            <Tulip x={1100} y={800} open={open} layer="front" />
          </div>
        ) : frame > planted ? (
          <Frame>
            <ellipse cx={1100} cy={seedY} rx={26} ry={34} fill="#FFD84A" />
            <ellipse cx={1100} cy={892} rx={110} ry={24} fill="#8E5E3E" />
          </Frame>
        ) : null}
        <Sparkles x={1100} y={560} on={frame > opened && frame < inside + 50} r={260} />
        {frame > watered && frame < watered + 40
          ? [0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} style={{ position: "absolute", left: 1040 + i * 24, top: 640 + (((frame - watered) * 14 + i * 37) % 230), width: 14, height: 30, borderRadius: 10, background: "#4FB3DA" }} />
            ))
          : null}
        <Screen x={1420} y={130} w={430} h={330} pop={frame < inside ? popAt(frame, camera, 12) : 0}>
          <div style={{ position: "absolute", left: 160, top: 60, width: 90, height: 130, borderRadius: "50% 50% 45% 45%", background: "#F2668F" }} />
          <div style={{ position: "absolute", left: 200, top: 180, width: 12, height: 110, background: "#4E9B52" }} />
          <div style={{ position: "absolute", left: 24, top: 24, width: 34, height: 34, borderRadius: 17, background: "#E5533D", opacity: Math.floor(frame / 12) % 2 ? 1 : 0.3 }} />
        </Screen>
        <Shout x={1430} y={560} text={{ en: "Beep, beep!", es: "¡Bip, bip!" }} pop={frame < opened ? popAt(frame, beep, 9) : 0} color="#2E6FB0" size={110} />
        <Shout x={1100} y={230} text={{ en: "So tiny!", es: "¡Qué chiquita!" }} pop={popAt(frame, cue("no bigger"), 10)} color="#7A4FA8" size={130} />
      </Garden>
    </Camera>
  );
};

const Walnut: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <Frame>
    <path d={`M ${x - 230} ${y - 90} Q ${x - 200} ${y + 70} ${x} ${y + 70} Q ${x + 200} ${y + 70} ${x + 230} ${y - 90} Z`} fill="#A36F4A" />
    <path d={`M ${x - 180} ${y - 30} Q ${x} ${y + 20} ${x + 180} ${y - 30} M ${x - 90} ${y + 20} L ${x - 60} ${y + 62} M ${x + 90} ${y + 20} L ${x + 60} ${y + 62}`} stroke="#7A4F33" strokeWidth={10} fill="none" />
  </Frame>
);

/* 3 · Home */
export const HomeScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const slept = cue("She slept");
  const day = cue("All day");
  const sing = cue("singing la");
  const wrist = cue("And on her");
  const call = cue("so she could");
  if (frame >= slept && frame < day) {
    return (
      <Camera from={1} to={1.06}>
        <Windowsill night>
          <Girl x={960} y={880} size={470} eyes="closed" headTilt={10} watch={false} />
          <Walnut x={960} y={840} />
          <Frame>
            <path d="M 760 760 Q 960 690 1160 760 Q 1200 850 1100 860 Q 960 900 820 860 Q 720 850 760 760 Z" fill="#F27BA6" />
          </Frame>
          <Shout x={1400} y={520} text={{ en: "Zzz…", es: "Zzz…" }} pop={popAt(frame, slept + 16, 10)} color="#7A4FA8" />
        </Windowsill>
      </Camera>
    );
  }
  const boat = move(frame, day, wrist, 700, 1180);
  const bob = Math.sin(frame / 9) * 8;
  const onWater = frame >= day && frame < wrist;
  return (
    <Camera from={1} to={1.05}>
      <Windowsill>
        {onWater ? (
          <>
            <Frame>
              <ellipse cx={960} cy={770} rx={700} ry={130} fill="#FFF8EE" />
              <ellipse cx={960} cy={756} rx={620} ry={96} fill="#63BFE0" />
            </Frame>
            <Girl x={boat} y={730 + bob} size={400} eyes="happy" pose="wave" mouthOpen={talking(frame, sing, wrist)} />
            <Frame>
              <path d={`M ${boat - 210} ${680 + bob} Q ${boat - 150} ${795 + bob} ${boat} ${790 + bob} Q ${boat + 150} ${795 + bob} ${boat + 210} ${680 + bob} Q ${boat + 70} ${725 + bob} ${boat} ${720 + bob} Q ${boat - 70} ${725 + bob} ${boat - 210} ${680 + bob} Z`} fill="#E0668C" />
            </Frame>
            <Notes x={boat} y={500} on={frame > sing} />
            <Shout x={1450} y={240} text={{ en: "La, la, la!", es: "¡La, la, la!" }} pop={popAt(frame, sing, 10)} />
          </>
        ) : (
          <>
            {frame < slept ? <Grandma x={1400} y={900} size={600} eyes="happy" pose="wave" /> : null}
            <Girl x={680} y={890} size={470} eyes="happy" pose={frame < slept ? "cheer" : "wave"} />
            {frame >= wrist ? <Sparkles x={590} y={730} on r={120} size={50} /> : null}
            <Screen x={1040} y={90} w={520} h={420} pop={popAt(frame, call, 12)}>
              <Grandma x={236} y={392} size={360} eyes="happy" pose="wave" />
            </Screen>
            <Heart x={960} y={430} size={170} beat={frame > call + 12 ? Math.abs(Math.sin(frame / 8)) : 0} />
          </>
        )}
      </Windowsill>
    </Camera>
  );
};

/* 4 · The toad */
export const ToadScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const plop = cue("plop!");
  const heard = cue("heard her");
  const voice = cue("“What a");
  const now = cue("“Now you");
  const hop = cue("And hop");
  const pad = cue("to a lily");
  const middle = cue("in the middle");
  const tx = frame < hop ? move(frame, plop - 6, plop + 14, 2200, 1360) : move(frame, hop, pad + 20, 1360, 900);
  const ty = 930 + hops(frame, plop - 6, plop + 14, 1, 260) + hops(frame, hop, pad + 20, 3, 200);
  const carried = frame > hop + 6;
  if (frame < pad + 20) {
    return (
      <Camera from={1} to={1.05}>
        <Pond evening>
          <Frame>
            <path d="M 0 880 Q 960 840 1920 880 L 1920 1080 L 0 1080 Z" fill="#7FA860" />
          </Frame>
          <Girl x={carried ? tx - 30 : 560} y={carried ? ty - 270 : 920} size={380} eyes={frame > voice ? "wide" : "happy"} pose={carried ? "cheer" : "wave"} mouthOpen={frame < heard ? talking(frame, 0, plop) : 0} />
          <Toad x={tx} y={ty} size={560} mouthOpen={talking(frame, voice, hop - 6)} />
          <Notes x={560} y={520} on={frame < plop + 20} />
          <Shout x={1360} y={360} text={{ en: "PLOP!", es: "¡PLOP!" }} pop={frame < voice ? popAt(frame, plop + 8, 9) : 0} color="#2F6B3C" size={150} />
          <Bubble x={1180} y={450} text={{ en: "Sing for me all day!", es: "¡Canta para mí todo el día!" }} pop={frame < hop ? popAt(frame, now, 12) : 0} width={820} tail="right" />
          <Shout x={480} y={300} text={{ en: "Hop, hop, hop!", es: "¡Salto, salto!" }} pop={popAt(frame, hop, 9)} color="#2F6B3C" />
        </Pond>
      </Camera>
    );
  }
  return (
    <Camera from={1} to={1.08}>
      <Pond evening>
        <Frame>
          <LilyPad x={960} y={780} w={820} stem={200} />
        </Frame>
        <Girl x={760} y={790} size={380} eyes="sad" />
        <Toad x={1140} y={810} size={420} grumpy={false} eyes="happy" />
        <Shout x={960} y={240} text={{ en: "Oh no!", es: "¡Ay, no!" }} pop={popAt(frame, middle, 10)} color="#7A4FA8" size={140} />
      </Pond>
    </Camera>
  );
};

/* 5 · Fish and Dot */
export const FishScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const little = cue("“Little fish");
  const help = cue("“can you");
  const nibble = cue("Nibble, nibble");
  const snap = cue("snap!");
  const along = cue("Then along");
  const towed = cue("and towed");
  const whee = cue("“Wheee");
  const away = move(frame, towed, scene.lead * 30 + scene.voSeconds * 30 + 30, 0, 560);
  const drift = frame > snap ? move(frame, snap, snap + 30, 0, 60) : 0;
  const px = 760 + drift + away;
  const bob = Math.sin(frame / 9) * 7;
  const fishX = (i: number) => (frame < snap + 16 ? move(frame, help - 10 + i * 6, nibble + i * 6, i ? 2150 : -220, i ? 1000 : 560) : move(frame, snap + 16, towed, i ? 1000 : 560, i ? 1800 : 140));
  const nib = frame > nibble && frame < snap ? Math.sin(frame / 2) * 18 : 0;
  const dx = frame < towed ? move(frame, along, along + 26, 2150, px + 560) : px + 560;
  return (
    <Camera from={1} to={1.04}>
      <Pond>
        <Frame>
          <LilyPad x={px} y={690 + bob} w={660} stem={frame < snap ? 240 : 0} />
          {frame >= snap ? <path d="M 760 830 Q 730 900 760 950" stroke="#3F8F55" strokeWidth={20} fill="none" strokeLinecap="round" /> : null}
          {frame >= towed ? <path d={`M ${px + 300} ${685 + bob} Q ${px + 430} ${650} ${dx - 40} ${540}`} stroke="#E5533D" strokeWidth={10} fill="none" /> : null}
        </Frame>
        <Girl x={px} y={698 + bob} size={350} eyes={frame > snap ? "happy" : frame > little ? "open" : "sad"} pose={frame > whee ? "cheer" : frame > little && frame < nibble ? "wave" : "down"} mouthOpen={talking(frame, little, nibble)} />
        <Fish x={fishX(0) - (nib > 0 ? 0 : 14)} y={890 + nib} size={300} flip={frame < snap + 16} eyes="happy" seed={1} />
        <Fish x={fishX(1)} y={890 - nib} size={300} flip={frame >= snap + 16} color="#F27BA6" eyes="happy" seed={4} />
        {frame > along ? <Dot x={dx} y={680} size={360} mouthOpen={talking(frame, whee, whee + 40)} /> : null}
        <Bubble x={820} y={330} text={{ en: "Can you help me?", es: "¿Me ayudan?" }} pop={frame < nibble ? popAt(frame, help, 12) : 0} width={620} />
        <Shout x={960} y={200} text={{ en: "Nibble, nibble!", es: "¡Ñam, ñam!" }} pop={frame < snap ? popAt(frame, nibble, 9) : 0} color="#D9702A" />
        <Shout x={760} y={200} text={{ en: "SNAP!", es: "¡CRAC!" }} pop={frame < along ? popAt(frame, snap, 8) : 0} size={180} />
        <Shout x={1300} y={220} text={{ en: "Here's Dot!", es: "¡Es Puntito!" }} pop={frame < whee ? popAt(frame, cue("zoomed"), 10) : 0} color="#14827E" />
        <Shout x={720} y={200} text={{ en: "Wheee!", es: "¡Yupiii!" }} pop={popAt(frame, whee, 9)} color="#7A4FA8" size={150} />
      </Pond>
    </Camera>
  );
};

/* 6 · Mr. Mole */
export const MoleScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const let_ = cue("kind Mr. Mole");
  const stay = cue("“Stay");
  const under = cue("But deep");
  const signal = cue("had no signal");
  const sky = cue("she missed");
  if (frame < let_) {
    return (
      <Camera from={1} to={1.06}>
        <Garden>
          <AbsoluteFill style={{ background: "#E8793A", opacity: 0.22 }} />
          <Frame>
            {Array.from({ length: 30 }).map((_, i) => {
              const x = ((i * 211 + frame * 16) % 2100) - 90;
              const y = ((i * 97 + frame * 3) % 900) + 40;
              return <ellipse key={i} cx={x} cy={y} rx={22} ry={12} fill={["#E8793A", "#F2B33D", "#C9502E"][i % 3]} transform={`rotate(${frame * 6 + i * 40} ${x} ${y})`} />;
            })}
          </Frame>
          <Girl x={960} y={880} size={420} eyes="wide" headTilt={-8} />
          <Shout x={960} y={300} text={{ en: "Brrr!", es: "¡Brrr!" }} pop={popAt(frame, 8, 10)} color="#2E6FB0" size={160} />
        </Garden>
      </Camera>
    );
  }
  return (
    <Camera from={1} to={1.06}>
      <Burrow>
        <Mole x={1320} y={FEET + 10} size={560} eyes="happy" pose={frame < stay ? "wave" : "down"} mouthOpen={talking(frame, stay, under - 10)} />
        <Girl x={700} y={FEET} size={440} eyes={frame > under ? "sad" : "happy"} headTilt={frame > sky ? -10 : 0} />
        <Bubble x={1240} y={330} text={{ en: "Stay forever!", es: "¡Quédate siempre!" }} pop={frame < under ? popAt(frame, stay, 12) : 0} width={620} tail="right" />
        <Screen x={160} y={110} w={420} h={360} pop={popAt(frame, signal - 8, 12)} bg="#E4FBFF">
          <div style={{ position: "absolute", left: 70, bottom: 70, display: "flex", gap: 22, alignItems: "flex-end" }}>
            {[50, 100, 150, 200].map((h) => (
              <div key={h} style={{ width: 46, height: h, borderRadius: 12, background: "#C9C7DA" }} />
            ))}
          </div>
          <div style={{ position: "absolute", left: 210, top: 10, fontSize: 130, fontWeight: 700, color: "#E5533D" }}>✕</div>
        </Screen>
        <Screen x={800} y={90} w={420} h={320} pop={popAt(frame, sky, 14)} frame="#FFF8EE" bg="#9FD6F7">
          <div style={{ position: "absolute", right: 40, top: 30, width: 90, height: 90, borderRadius: 45, background: "#FFD84A" }} />
          <div style={{ position: "absolute", left: 40, top: 150, width: 190, height: 62, borderRadius: 40, background: "#fff" }} />
          <div style={{ position: "absolute", left: 80, top: 118, width: 90, height: 90, borderRadius: 45, background: "#fff" }} />
        </Screen>
      </Burrow>
    </Camera>
  );
};

/** The leaf blanket laid over the swallow. */
const Leaf: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <Frame>
    <path d={`M ${x - 250} ${y} Q ${x - 60} ${y - 160} ${x + 250} ${y - 20} Q ${x + 40} ${y + 110} ${x - 250} ${y} Z`} fill="#6FBF6A" />
    <path d={`M ${x - 250} ${y} Q ${x} ${y - 40} ${x + 250} ${y - 20}`} stroke="#3F8F55" strokeWidth={9} fill="none" />
  </Frame>
);

/* 7 · The swallow */
export const SwallowScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const found = cue("a little swallow");
  const shiver = cue("shivering");
  const tucked = cue("She tucked");
  const seeds = cue("and brought him");
  const eye = cue("At last");
  const chirp = cue("“Chirp");
  const thanks = cue("“Thank");
  const gx = frame < tucked ? move(frame, 0, found, -200, 560) : frame >= seeds && frame < eye ? 560 + Math.sin(((frame - seeds) / 40) * Math.PI) * 90 : 600;
  const leafY = move(frame, tucked, tucked + 24, 300, 785);
  return (
    <Camera from={1.02} to={1.09}>
      <Burrow tunnel>
        <Swallow x={1180} y={875} size={600} eyes={frame > eye + 24 ? "happy" : "closed"} shiver={frame < tucked + 20} headTilt={frame < eye ? -12 : 0} mouthOpen={talking(frame, chirp, chirp + 100)} />
        {frame > tucked ? <Leaf x={1260} y={leafY} /> : null}
        <Frame>
          {[0, 1, 2, 3, 4].map((i) => (frame > seeds + i * 12 ? <ellipse key={i} cx={780 + i * 46} cy={855 + (i % 2) * 12} rx={18} ry={25} fill="#FFD84A" /> : null))}
        </Frame>
        <Girl x={gx} y={880} size={400} eyes={frame > chirp ? "happy" : frame > tucked ? "open" : "wide"} pose={frame > thanks ? "cheer" : frame >= tucked && frame < eye ? "hold" : "down"} />
        <Shout x={1300} y={330} text={{ en: "Shiver…", es: "Brrr…" }} pop={frame < tucked ? popAt(frame, shiver, 10) : 0} color="#BFE6FA" />
        <Bubble x={1050} y={440} text={{ en: "Chirp! Thank you!", es: "¡Pío! ¡Gracias!" }} pop={popAt(frame, chirp, 12)} width={660} />
        <Heart x={780} y={350} size={180} beat={frame > thanks ? Math.abs(Math.sin(frame / 8)) : 0} />
      </Burrow>
    </Camera>
  );
};

/* 8 · Up, up, up! */
export const FlightScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const bye = cue("and waved");
  const climbed = cue("She climbed");
  const up = cue("Up, up");
  const over = cue("Over the pond");
  const dot = cue("with Dot");
  if (frame < climbed) {
    return (
      <Camera from={1} to={1.05}>
        <Garden>
          <Frame>
            <ellipse cx={1480} cy={925} rx={200} ry={66} fill="#8E5E3E" />
            <ellipse cx={1480} cy={925} rx={110} ry={36} fill="#3A2942" />
          </Frame>
          <Mole x={1480} y={930} size={420} eyes="happy" pose={frame > bye ? "wave" : "down"} />
          <Girl x={780} y={930} size={420} eyes="happy" pose={frame > bye ? "wave" : "down"} />
          <Swallow x={360} y={930} size={460} flip eyes="happy" />
          <Shout x={960} y={300} text={{ en: "Thank you! Bye!", es: "¡Gracias! ¡Adiós!" }} pop={popAt(frame, cue("thanked"), 10)} color="#7A4FA8" />
        </Garden>
      </Camera>
    );
  }
  const rise = move(frame, up, up + 50, 260, 0);
  const sy = 720 + rise + Math.sin(frame / 14) * 24;
  const scroll = Math.max(0, frame - up) * 5;
  return (
    <Camera from={1} to={1.05}>
      <SkyRide scroll={scroll}>
        <Swallow x={940} y={sy} size={620} flip fly eyes="happy" />
        <Girl x={830} y={sy - 215} size={330} eyes="happy" pose={frame > up && frame < over ? "cheer" : "wave"} />
        {frame > dot - 10 ? <Dot x={move(frame, dot - 10, dot + 24, -220, 420)} y={680 + Math.sin(frame / 11) * 40} size={320} flip /> : null}
        <Shout x={960} y={180} text={{ en: "Up, up, up!", es: "¡Arriba, arriba!" }} pop={frame < over ? popAt(frame, up, 10) : 0} color="#2E6FB0" size={140} />
      </SkyRide>
    </Camera>
  );
};

/* 9 · Tiny people */
export const MeadowScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const lived = cue("lived tiny");
  const welcome = cue("“Welcome");
  const posy = cue("A girl named");
  const flutter = cue("Flutter");
  const fly = cue("Thumbelina could");
  const up = move(frame, fly, fly + 40, 0, -270);
  const wings = frame > posy + 30;
  const friend = (i: number) => popAt(frame, lived + i * 9, 12);
  return (
    <Camera from={1} to={1.06}>
      <Meadow>
        <Frame>
          <Bloom x={960} y={940} h={90} petal="#FFF8EE" r={110} />
        </Frame>
        {friend(0) > 0 ? <Girl x={360} y={FEET} size={330 * friend(0)} dress="#2FA36B" dress2="#FFD43B" hair="#1F1A2E" skin="#8A5A3C" watch={false} wings eyes="happy" pose={frame > welcome ? "wave" : "down"} seed={1} /> : null}
        {friend(1) > 0 ? <Girl x={1590} y={FEET} size={330 * friend(1)} dress="#2E6FB0" dress2="#F2668F" hair="#C9502E" skin="#F2C49B" watch={false} wings eyes="happy" pose={frame > welcome ? "cheer" : "down"} seed={2} /> : null}
        {friend(2) > 0 ? <Girl x={move(frame, posy - 8, posy + 20, 1360, 1220)} y={FEET} size={380 * friend(2)} dress="#F2668F" dress2="#FFE27A" hair="#E0A030" skin="#E0A878" watch={false} wings eyes="happy" pose={frame > posy && frame < flutter ? "hold" : "wave"} seed={3} /> : null}
        <Girl x={820} y={FEET + up + (frame > fly ? Math.sin(frame / 8) * 22 : 0)} size={420} wings={wings} eyes="happy" pose={frame > fly ? "cheer" : "down"} />
        <Sparkles x={820} y={690} on={frame > posy + 26 && frame < flutter + 30} r={220} />
        <Shout x={960} y={250} text={{ en: "Welcome!", es: "¡Bienvenida!" }} pop={frame < posy ? popAt(frame, welcome, 10) : 0} size={150} />
        <Shout x={420} y={320} text={{ en: "Flutter, flutter!", es: "¡Flap, flap!" }} pop={popAt(frame, flutter, 10)} color="#2E6FB0" />
      </Meadow>
    </Camera>
  );
};

/* 10 · Calling Grandma */
export const CallScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const found = cue("“Grandma! I");
  const smiled = cue("Grandma Bea smiled");
  const happy = cue("“I’m so happy");
  const home = cue("“And you’ll");
  const sunday = cue("“Then I’ll");
  return (
    <Camera from={1} to={1.04}>
      <Meadow>
        <Girl x={470} y={FEET + 30} size={520} wings eyes="happy" pose={frame > sunday ? "cheer" : "wave"} mouthOpen={Math.max(talking(frame, found, smiled - 6), talking(frame, sunday, sunday + 50))} />
        <Screen x={890} y={90} w={880} h={620} pop={popAt(frame, 10, 14)} bg="#FBD9B8">
          <Grandma x={416} y={600} size={560} eyes="happy" pose={frame > smiled && frame < home ? "wave" : "down"} mouthOpen={talking(frame, happy, sunday - 8)} />
        </Screen>
        <Bubble x={420} y={350} text={{ en: "I found my place!", es: "¡Encontré mi lugar!" }} pop={frame < smiled ? popAt(frame, found, 12) : 0} width={640} />
        <Bubble x={470} y={350} text={{ en: "See you Sunday!", es: "¡El domingo te visito!" }} pop={popAt(frame, sunday, 12)} width={640} />
        <Heart x={860} y={780} size={180} beat={frame > home ? Math.abs(Math.sin(frame / 8)) : 0} />
      </Meadow>
    </Camera>
  );
};

/* 11 · Moral */
export const MoralScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cue = useCue(scene);
  const t = useT();
  const card = interpolate(frame, [0, 18], [0, 1], { ...clamp, easing: easeOut });
  const body = interpolate(frame, [cue("a kind heart"), cue("a kind heart") + 16], [0, 1], clamp);
  const echo = interpolate(frame, [cue("Keep looking"), cue("Keep looking") + 16], [0, 1], clamp);
  const end = popAt(frame, cue("The end!"), 14);
  return (
    <Meadow>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 70 }}>
        <div style={{ width: 1360, background: C.cream, borderRadius: 64, padding: "30px 80px", textAlign: "center", boxShadow: "0 16px 0 rgba(30,25,70,0.25)", scale: `${interpolate(card, [0, 1], [0.7, 1])}`, opacity: card }}>
          <div style={{ fontSize: 54, fontWeight: 700, color: "#D2446F", marginBottom: 10 }}>{t({ en: "The Moral of the Story", es: "La moraleja del cuento" })}</div>
          <div style={{ fontSize: 64, fontWeight: 600, color: C.ink, lineHeight: 1.2, textWrap: "balance", opacity: body }}>{t({ en: "A kind heart can carry you a long way.", es: "Un corazón bondadoso te puede llevar muy lejos." })}</div>
          <div style={{ marginTop: 12, fontSize: 42, fontWeight: 500, color: "#2E8C6A", opacity: echo, textWrap: "balance" }}>{t({ en: "Keep looking for where you belong, and call home when you find it.", es: "Sigue buscando tu lugar, y cuando lo encuentres, llama a casa." })}</div>
        </div>
        <div style={{ marginTop: 10, fontSize: 100, fontWeight: 700, color: "#FFC93F", scale: `${interpolate(end, [0, 0.7, 1], [0, 1.15, 1])}`, rotate: `${Math.sin(frame / 12) * 3}deg`, WebkitTextStroke: `14px ${C.ink}`, paintOrder: "stroke fill" }}>{t({ en: "The End", es: "Fin" })}</div>
      </AbsoluteFill>
      <Grandma x={260} y={1050} size={360} eyes="happy" pose={end > 0 ? "wave" : "down"} />
      <Mole x={600} y={1040} size={300} eyes="happy" pose={end > 0 ? "wave" : "down"} />
      <Girl x={960} y={1045} size={380} wings eyes="happy" pose={end > 0 ? "cheer" : "down"} />
      <Swallow x={1320} y={1045} size={330} eyes="happy" />
      <Dot x={1690} y={1020} size={320} />
    </Meadow>
  );
};
