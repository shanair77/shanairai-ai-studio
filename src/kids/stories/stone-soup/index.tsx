/** Stone Soup: wiring for the story video and its thumbnail. */

import React from "react";
import { StoryShell, ThumbnailFrame, storyAudioDefaults, type StoryAudioProps } from "../../kit";
import { Pot, Stone, Street, Veg } from "./Backgrounds";
import { Critter } from "./Characters";
import { ArriveScene, CarrotScene, DoorsScene, EveryoneScene, FeastScene, MoralScene, PotatoScene, StoneScene, TitleScene } from "./Scenes";
import { SCENES, type Scene, type SceneId } from "./story";

export const STONE_SOUP_COMPONENTS: Record<SceneId, React.FC<{ scene: Scene }>> = {
  title: TitleScene,
  arrive: ArriveScene,
  doors: DoorsScene,
  stone: StoneScene,
  carrot: CarrotScene,
  potato: PotatoScene,
  everyone: EveryoneScene,
  feast: FeastScene,
  moral: MoralScene,
};

export const defaultStoneSoupStoryProps: StoryAudioProps = storyAudioDefaults("kids/stone-soup/music.mp3");

export const StoneSoupStory: React.FC<StoryAudioProps> = (p) => <StoryShell scenes={SCENES} components={STONE_SOUP_COMPONENTS} {...p} />;

export const StoneSoupThumbnail: React.FC = () => (
  <ThumbnailFrame lines={[{ en: "Stone Soup", es: "Sopa de Piedra" }]} colors={["#D2446F"]} side="top">
    <Street>
      <Critter species="raccoon" x={520} y={1090} size={820} eyes="wide" pose="cheer" mouthOpen={0.8} />
      <Pot x={1230} y={1070} size={780} soup={0} />
      <Stone x={1230} y={680} size={300} />
      <Critter species="rabbit" x={1720} y={1080} size={520} eyes="wide" mouthOpen={0.6} seed={2} />
      <Veg kind="carrot" x={1600} y={640} size={190} rot={20} />
    </Street>
  </ThumbnailFrame>
);
