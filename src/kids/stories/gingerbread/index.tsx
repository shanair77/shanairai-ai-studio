/** The Gingerbread Man: wiring for the story video and its thumbnail. */

import React from "react";
import { StoryShell, ThumbnailFrame, storyAudioDefaults, type StoryAudioProps } from "../../kit";
import { FrontWater, River } from "./Backgrounds";
import { Ginger, SwimFox } from "./Characters";
import { BakeScene, MoralScene, MuffinsScene, RideScene, RiverScene, RunScene, StreetScene, ThinkScene, TitleScene } from "./Scenes";
import { SCENES, type Scene, type SceneId } from "./story";

export const GINGERBREAD_COMPONENTS: Record<SceneId, React.FC<{ scene: Scene }>> = {
  title: TitleScene,
  bake: BakeScene,
  run: RunScene,
  street: StreetScene,
  river: RiverScene,
  ride: RideScene,
  think: ThinkScene,
  muffins: MuffinsScene,
  moral: MoralScene,
};

export const defaultGingerbreadStoryProps: StoryAudioProps = storyAudioDefaults("kids/gingerbread/music.mp3");

export const GingerbreadStory: React.FC<StoryAudioProps> = (p) => <StoryShell scenes={SCENES} components={GINGERBREAD_COMPONENTS} {...p} />;

export const GingerbreadThumbnail: React.FC = () => (
  <ThumbnailFrame lines={[{ en: "Gingerbread", es: "El Hombrecito" }, { en: "Man", es: "de Jengibre" }]} colors={["#9C4A1C", "#D2446F"]} side="top">
    <River>
      <div style={{ position: "absolute", inset: 0, scale: "1.5", transformOrigin: "1400px 830px" }}>
        <SwimFox x={1380} y={820} eyes="happy" lick />
      </div>
      <FrontWater />
      <Ginger x={420} y={1060} size={700} eyes="wide" pose="cheer" mouthOpen={0.9} />
    </River>
  </ThumbnailFrame>
);
