/** The Ugly Duckling: wiring for the story video and its thumbnail. */

import React from "react";
import { StoryShell, ThumbnailFrame, storyAudioDefaults, type StoryAudioProps } from "../../kit";
import { Pond } from "./Backgrounds";
import { Duckling, Grey, Swan } from "./Characters";
import { AutumnScene, FriendsScene, HatchScene, MoralScene, PhotoScene, ShedScene, SwanScene, TitleScene, WalkScene, WinterScene } from "./Scenes";
import { SCENES, type Scene, type SceneId } from "./story";

export const UGLY_DUCKLING_COMPONENTS: Record<SceneId, React.FC<{ scene: Scene }>> = {
  title: TitleScene,
  hatch: HatchScene,
  photo: PhotoScene,
  walk: WalkScene,
  autumn: AutumnScene,
  winter: WinterScene,
  shed: ShedScene,
  swan: SwanScene,
  friends: FriendsScene,
  moral: MoralScene,
};

export const defaultUglyDucklingStoryProps: StoryAudioProps = storyAudioDefaults("kids/ugly-duckling/music.mp3");

export const UglyDucklingStory: React.FC<StoryAudioProps> = (p) => <StoryShell scenes={SCENES} components={UGLY_DUCKLING_COMPONENTS} {...p} />;

export const UglyDucklingThumbnail: React.FC = () => (
  <ThumbnailFrame lines={[{ en: "The Ugly Duckling", es: "El Patito Feo" }]} colors={["#7A4FA8"]} side="top">
    <Pond>
      <Grey x={520} y={1060} size={720} eyes="wide" mouthOpen={0.7} />
      <Swan x={1380} y={1060} size={740} eyes="happy" />
      <Duckling x={950} y={1070} size={330} eyes="wide" />
    </Pond>
  </ThumbnailFrame>
);
