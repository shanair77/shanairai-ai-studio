/** Thumbelina: wiring for the story video and its thumbnail. */

import React from "react";
import { StoryShell, ThumbnailFrame, storyAudioDefaults, type StoryAudioProps } from "../../kit";
import { Garden } from "./Backgrounds";
import { Dot, Girl, Swallow, Toad } from "./Characters";
import { BloomScene, CallScene, FishScene, FlightScene, HomeScene, MeadowScene, MoleScene, MoralScene, SwallowScene, TitleScene, ToadScene } from "./Scenes";
import { SCENES, type Scene, type SceneId } from "./story";

export const THUMBELINA_COMPONENTS: Record<SceneId, React.FC<{ scene: Scene }>> = {
  title: TitleScene,
  bloom: BloomScene,
  home: HomeScene,
  toad: ToadScene,
  fish: FishScene,
  mole: MoleScene,
  swallow: SwallowScene,
  flight: FlightScene,
  meadow: MeadowScene,
  call: CallScene,
  moral: MoralScene,
};

export const defaultThumbelinaStoryProps: StoryAudioProps = storyAudioDefaults("kids/thumbelina/music.mp3");

export const ThumbelinaStory: React.FC<StoryAudioProps> = (p) => <StoryShell scenes={SCENES} components={THUMBELINA_COMPONENTS} {...p} />;

export const ThumbelinaThumbnail: React.FC = () => (
  <ThumbnailFrame lines={[{ en: "Thumbelina", es: "Pulgarcita" }]} colors={["#7A4FA8"]} side="top">
    <Garden>
      <Toad x={420} y={1070} size={620} />
      <Girl x={1000} y={1060} size={780} pose="wave" eyes="wide" mouthOpen={0.6} />
      <Swallow x={1580} y={1060} size={560} eyes="happy" />
      <Dot x={1500} y={600} size={380} />
    </Garden>
  </ThumbnailFrame>
);
