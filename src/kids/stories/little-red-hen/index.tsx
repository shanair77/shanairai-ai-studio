/** The Little Red Hen: wiring for the story video and its thumbnail. */

import React from "react";
import { StoryShell, ThumbnailFrame, storyAudioDefaults, type StoryAudioProps } from "../../kit";
import { GROUND_Y, Rooftop, WheatBed } from "./Backgrounds";
import { Friend, Hen, RC } from "./Characters";
import { BakeScene, GrowScene, MoralScene, PlantScene, RooftopScene, ShareScene, SmellScene, TitleScene, TogetherScene } from "./Scenes";
import { SCENES, type Scene, type SceneId } from "./story";

export const LITTLE_RED_HEN_COMPONENTS: Record<SceneId, React.FC<{ scene: Scene }>> = {
  title: TitleScene,
  rooftop: RooftopScene,
  plant: PlantScene,
  grow: GrowScene,
  bake: BakeScene,
  smell: SmellScene,
  share: ShareScene,
  together: TogetherScene,
  moral: MoralScene,
};

export const defaultLittleRedHenStoryProps: StoryAudioProps = storyAudioDefaults("kids/little-red-hen/music.mp3");

export const LittleRedHenStory: React.FC<StoryAudioProps> = (p) => <StoryShell scenes={SCENES} components={LITTLE_RED_HEN_COMPONENTS} {...p} />;

export const LittleRedHenThumbnail: React.FC = () => (
  <ThumbnailFrame lines={[{ en: "The Little", es: "La Gallinita" }, { en: "Red Hen", es: "Roja" }]} colors={[RC.apronDark, RC.henDark]} side="left">
    <Rooftop lights={1} set={<WheatBed grow={1} />}>
      <Hen x={1120} y={GROUND_Y + 160} size={640} pose="hold" holding="pizza" eyes="happy" />
      <Friend species="dog" x={1720} y={GROUND_Y + 180} size={560} holding="controller" pose="game" eyes="wide" look={{ x: -0.8, y: 0 }} mouthOpen={0.5} />
    </Rooftop>
  </ThumbnailFrame>
);
