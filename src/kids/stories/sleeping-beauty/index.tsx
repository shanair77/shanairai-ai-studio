/** Sleeping Beauty: wiring for the story video and its thumbnail. */

import React from "react";
import { StoryShell, ThumbnailFrame, storyAudioDefaults, type StoryAudioProps } from "../../kit";
import { Hedge, Outside, Tablet } from "./Backgrounds";
import { Deer, Fairy, SB } from "./Characters";
import { AsleepScene, DroneScene, GiftsScene, GrumpyScene, MoralScene, PartyScene, SorryScene, TitleScene, WakeScene, WheelScene, WondersScene } from "./Scenes";
import { SCENES, type Scene, type SceneId } from "./story";

export const SLEEPING_BEAUTY_COMPONENTS: Record<SceneId, React.FC<{ scene: Scene }>> = {
  title: TitleScene,
  party: PartyScene,
  gifts: GiftsScene,
  grumpy: GrumpyScene,
  wheel: WheelScene,
  asleep: AsleepScene,
  drone: DroneScene,
  wake: WakeScene,
  wonders: WondersScene,
  sorry: SorryScene,
  moral: MoralScene,
};

export const defaultSleepingBeautyStoryProps: StoryAudioProps = storyAudioDefaults("kids/sleeping-beauty/music.mp3");

export const SleepingBeautyStory: React.FC<StoryAudioProps> = (p) => <StoryShell scenes={SCENES} components={SLEEPING_BEAUTY_COMPONENTS} {...p} />;

export const SleepingBeautyThumbnail: React.FC = () => (
  <ThumbnailFrame lines={[{ en: "Sleeping", es: "La Bella" }, { en: "Beauty", es: "Durmiente" }]} colors={[SB.roseDark, SB.dressDark]} side="left">
    <Outside grow={0}>
      <Hedge grow={1} height={0.3} open={0.6} />
      <Deer x={1220} y={1140} size={820} eyes="closed" headTilt={10} />
      <Fairy x={1680} y={900} size={480} color={SB.plum} old eyes="grumpy" frown />
      <Tablet x={340} y={1080} size={380} spinner />
    </Outside>
  </ThumbnailFrame>
);
