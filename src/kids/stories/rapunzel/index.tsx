/** Rapunzel: wiring for the story video and its thumbnail. */

import React from "react";
import { StoryShell, ThumbnailFrame, storyAudioDefaults, type StoryAudioProps } from "../../kit";
import { Forest } from "./Backgrounds";
import { Bluebird, Koala, Pony } from "./Characters";
import { BooksScene, DoorScene, GrassScene, KitScene, MoralScene, TabletScene, ThistleScene, TitleScene, TowerScene, TownScene } from "./Scenes";
import { SCENES, type Scene, type SceneId } from "./story";

export const RAPUNZEL_COMPONENTS: Record<SceneId, React.FC<{ scene: Scene }>> = {
  title: TitleScene,
  tower: TowerScene,
  thistle: ThistleScene,
  books: BooksScene,
  kit: KitScene,
  tablet: TabletScene,
  door: DoorScene,
  grass: GrassScene,
  town: TownScene,
  moral: MoralScene,
};

export const defaultRapunzelStoryProps: StoryAudioProps = storyAudioDefaults("kids/rapunzel/music.mp3");

export const RapunzelStory: React.FC<StoryAudioProps> = (p) => <StoryShell scenes={SCENES} components={RAPUNZEL_COMPONENTS} {...p} />;

export const RapunzelThumbnail: React.FC = () => (
  <ThumbnailFrame lines={[{ en: "Rapunzel", es: "Rapunzel" }]} colors={["#7A4FA8"]} side="top">
    <Forest tower={false}>
      <Pony x={620} y={1080} size={820} eyes="wide" mouthOpen={0.8} pose="cheer" />
      <Koala x={1340} y={1080} size={720} eyes="happy" pose="wave" />
      <Bluebird x={1720} y={620} size={260} />
    </Forest>
  </ThumbnailFrame>
);
