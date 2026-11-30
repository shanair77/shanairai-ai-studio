/** The North Wind and the Sun: wiring for the story video and its thumbnail. */

import React from "react";
import { StoryShell, ThumbnailFrame, storyAudioDefaults, type StoryAudioProps } from "../../kit";
import { GROUND_Y, Park } from "./Backgrounds";
import { Gust, NorthWind, Rosie, SunFace, toScene } from "./Characters";
import { BlowScene, HoodieScene, KitesScene, MoralScene, RosieScene, SkyScene, SunScene, TightScene, TitleScene } from "./Scenes";
import { SCENES, type Scene, type SceneId } from "./story";

export const NORTH_WIND_SUN_COMPONENTS: Record<SceneId, React.FC<{ scene: Scene }>> = {
  title: TitleScene,
  sky: SkyScene,
  rosie: RosieScene,
  blow: BlowScene,
  tight: TightScene,
  sun: SunScene,
  hoodie: HoodieScene,
  kites: KitesScene,
  moral: MoralScene,
};

export const defaultNorthWindSunStoryProps: StoryAudioProps = storyAudioDefaults("kids/north-wind-sun/music.mp3");

export const NorthWindSunStory: React.FC<StoryAudioProps> = (p) => <StoryShell scenes={SCENES} components={NORTH_WIND_SUN_COMPONENTS} {...p} />;

const TW = { x: 1130, y: 700, size: 440 };
const thumbMouth = toScene(TW, { x: 200, y: 274 });

export const NorthWindSunThumbnail: React.FC = () => (
  <ThumbnailFrame
    lines={[{ en: "The North", es: "El Viento" }, { en: "Wind and", es: "del Norte" }, { en: "the Sun", es: "y el Sol" }]}
    colors={["#7FA6E0", "#EFA3C0", "#F2A93B"]}
    side="left"
  >
    <Park sunny={0.6} wind={0.6} backdrop={false} kioskX={null} trees={[1840]} lamps={false}>
      <SunFace x={1620} y={520} size={500} eyes="happy" glow={0.8} />
      <Gust x={thumbMouth.x + 20} y={thumbMouth.y} strength={0.7} length={700} spread={220} />
      <NorthWind {...TW} mood="blow" blow={1} />
      <Rosie x={1560} y={GROUND_Y + 180} size={500} hoodie="zipped" pose="hug" eyes="squint" />
    </Park>
  </ThumbnailFrame>
);
