/** The Frog Prince: wiring for the story video and its thumbnail. */

import React from "react";
import { StoryShell, ThumbnailFrame, storyAudioDefaults, type StoryAudioProps } from "../../kit";
import { Garden, WaterFront } from "./Backgrounds";
import { Ball, Frog, Poppy } from "./Characters";
import { DealScene, FriendsScene, GardenScene, MagicScene, MoralScene, RanScene, SplashScene, SupperScene, TitleScene } from "./Scenes";
import { SCENES, type Scene, type SceneId } from "./story";

export const FROG_PRINCE_COMPONENTS: Record<SceneId, React.FC<{ scene: Scene }>> = {
  title: TitleScene,
  garden: GardenScene,
  splash: SplashScene,
  deal: DealScene,
  ran: RanScene,
  supper: SupperScene,
  friends: FriendsScene,
  magic: MagicScene,
  moral: MoralScene,
};

export const defaultFrogPrinceStoryProps: StoryAudioProps = storyAudioDefaults("kids/frog-prince/music.mp3");

export const FrogPrinceStory: React.FC<StoryAudioProps> = (p) => <StoryShell scenes={SCENES} components={FROG_PRINCE_COMPONENTS} {...p} />;

export const FrogPrinceThumbnail: React.FC = () => (
  <ThumbnailFrame lines={[{ en: "The Frog Prince", es: "El Príncipe Rana" }]} colors={["#2E8C6A"]} side="top">
    <Garden>
      <Poppy x={480} y={1080} size={800} eyes="wide" mouthOpen={0.8} pose="cheer" />
      <Frog x={1360} y={1040} size={820} eyes="wide" mouthOpen={0.5} />
      <Ball x={1360} y={415} size={230} />
      <WaterFront x={1360} y={950} w={470} />
    </Garden>
  </ThumbnailFrame>
);
