/** Cinderella: wiring for the story video and its thumbnail. */

import React from "react";
import { StoryShell, ThumbnailFrame, storyAudioDefaults, type StoryAudioProps } from "../../kit";
import { Carriage, Garden, Slipper } from "./Backgrounds";
import { Cat, Owl } from "./Characters";
import { BallScene, GodmotherScene, HomeScene, InviteScene, KindScene, MagicScene, MidnightScene, MoralScene, SearchScene, TitleScene, TryScene } from "./Scenes";
import { SCENES, type Scene, type SceneId } from "./story";

export const CINDERELLA_COMPONENTS: Record<SceneId, React.FC<{ scene: Scene }>> = {
  title: TitleScene,
  home: HomeScene,
  invite: InviteScene,
  godmother: GodmotherScene,
  magic: MagicScene,
  ball: BallScene,
  midnight: MidnightScene,
  search: SearchScene,
  try: TryScene,
  kind: KindScene,
  moral: MoralScene,
};

export const defaultCinderellaStoryProps: StoryAudioProps = storyAudioDefaults("kids/cinderella/music.mp3");

export const CinderellaStory: React.FC<StoryAudioProps> = (p) => <StoryShell scenes={SCENES} components={CINDERELLA_COMPONENTS} {...p} />;

export const CinderellaThumbnail: React.FC = () => (
  <ThumbnailFrame lines={[{ en: "Cinderella", es: "La Cenicienta" }]} colors={["#D2446F"]} side="top">
    <Garden night>
      <Carriage x={430} y={1060} size={640} />
      <Cat x={1060} y={1090} size={820} gown eyes="wide" mouthOpen={0.8} />
      <Owl x={1620} y={1000} size={520} flying eyes="happy" />
      <Slipper x={1420} y={1010} size={230} rot={-10} />
    </Garden>
  </ThumbnailFrame>
);
