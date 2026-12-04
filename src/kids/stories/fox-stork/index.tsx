/** The Fox and the Stork: wiring for the story video and its thumbnail. */

import React from "react";
import { StoryShell, ThumbnailFrame, storyAudioDefaults, type StoryAudioProps } from "../../kit";
import { GROUND_Y, Table, Wood } from "./Backgrounds";
import { FlatPlate, Fox, Stork } from "./Characters";
import { CookScene, DinnerScene, HomeScene, InviteScene, MoralScene, PicnicScene, SmoothieScene, StuckScene, TitleScene } from "./Scenes";
import { SCENES, type Scene, type SceneId } from "./story";

export const FOX_STORK_COMPONENTS: Record<SceneId, React.FC<{ scene: Scene }>> = {
  title: TitleScene,
  invite: InviteScene,
  cook: CookScene,
  dinner: DinnerScene,
  home: HomeScene,
  smoothie: SmoothieScene,
  stuck: StuckScene,
  picnic: PicnicScene,
  moral: MoralScene,
};

export const defaultFoxStorkStoryProps: StoryAudioProps = storyAudioDefaults("kids/fox-stork/music.mp3");

export const FoxStorkStory: React.FC<StoryAudioProps> = (p) => <StoryShell scenes={SCENES} components={FOX_STORK_COMPONENTS} {...p} />;

export const FoxStorkThumbnail: React.FC = () => (
  <ThumbnailFrame lines={[{ en: "The Fox", es: "El Zorro" }, { en: "and the Stork", es: "y la Cigüeña" }]} colors={["#E0784A", "#8E86B6"]} side="left">
    <Wood dusk={0.55} lights={1} house={false}>
      <Table x={1380} top={GROUND_Y - 60} w={700} />
      <Fox x={1000} y={GROUND_Y + 190} size={560} noseBottle={1} pose="drink" headTilt={-14} eyes="wide" />
      <FlatPlate x={1530} y={GROUND_Y - 56} w={240} soup={1} />
      <Stork x={1760} y={GROUND_Y + 190} size={720} flip pose="clap" eyes="happy" seed={2} />
    </Wood>
  </ThumbnailFrame>
);
