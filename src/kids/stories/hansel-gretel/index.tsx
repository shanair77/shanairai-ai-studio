/** Hansel and Gretel: wiring for the story video and its thumbnail. */

import React from "react";
import { StoryShell, ThumbnailFrame, storyAudioDefaults, type StoryAudioProps } from "../../kit";
import { Clearing, GROUND_Y } from "./Backgrounds";
import { Hog } from "./Characters";
import { ChoresScene, CottageScene, CrumbsScene, DuckScene, HomeScene, LullabyScene, MoralScene, PebblesScene, TitleScene, WalkScene } from "./Scenes";
import { SCENES, type Scene, type SceneId } from "./story";

export const HANSEL_GRETEL_COMPONENTS: Record<SceneId, React.FC<{ scene: Scene }>> = {
  title: TitleScene,
  walk: WalkScene,
  pebbles: PebblesScene,
  crumbs: CrumbsScene,
  cottage: CottageScene,
  chores: ChoresScene,
  lullaby: LullabyScene,
  duck: DuckScene,
  home: HomeScene,
  moral: MoralScene,
};

export const defaultHanselGretelStoryProps: StoryAudioProps = storyAudioDefaults("kids/hansel-gretel/music.mp3");

export const HanselGretelStory: React.FC<StoryAudioProps> = (p) => <StoryShell scenes={SCENES} components={HANSEL_GRETEL_COMPONENTS} {...p} />;

export const HanselGretelThumbnail: React.FC = () => (
  <ThumbnailFrame lines={[{ en: "Hansel", es: "Hansel" }, { en: "and Gretel", es: "y Gretel" }]} colors={["#73ACE0", "#EE8DAA"]} side="left">
    <Clearing cottageX={1420} glow={0.6} warm={0.2}>
      <Hog who="hansel" x={1060} y={GROUND_Y + 150} size={470} pose="wave" eyes="happy" />
      <Hog who="gretel" x={1500} y={GROUND_Y + 170} size={470} pose="hold" hold="pebble" eyes="wide" seed={2} />
    </Clearing>
  </ThumbnailFrame>
);
