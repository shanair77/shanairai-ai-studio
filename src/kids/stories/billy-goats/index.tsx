/** The Three Billy Goats Gruff: wiring for the story video and its thumbnail. */

import React from "react";
import { StoryShell, ThumbnailFrame, storyAudioDefaults, type StoryAudioProps } from "../../kit";
import { FEET, StreamWorld, TollGate } from "./Backgrounds";
import { Goat, Troll } from "./Characters";
import { BigScene, HillScene, LittleScene, MiddleScene, MoralScene, PicnicScene, PleaseScene, TitleScene, TrollScene } from "./Scenes";
import { SCENES, type Scene, type SceneId } from "./story";

export const BILLY_GOATS_COMPONENTS: Record<SceneId, React.FC<{ scene: Scene }>> = {
  title: TitleScene,
  hill: HillScene,
  troll: TrollScene,
  little: LittleScene,
  middle: MiddleScene,
  big: BigScene,
  please: PleaseScene,
  picnic: PicnicScene,
  moral: MoralScene,
};

export const defaultBillyGoatsStoryProps: StoryAudioProps = storyAudioDefaults("kids/billy-goats/music.mp3");

export const BillyGoatsStory: React.FC<StoryAudioProps> = (p) => <StoryShell scenes={SCENES} components={BILLY_GOATS_COMPONENTS} {...p} />;

export const BillyGoatsThumbnail: React.FC = () => (
  <ThumbnailFrame lines={[{ en: "Billy Goats", es: "Los Tres" }, { en: "Gruff", es: "Chivitos" }]} colors={["#3F8C76", "#D84A74"]} side="left">
    <StreamWorld>
      <Goat kind="big" x={640} y={FEET + 150} size={680} eyes="wide" />
      <Troll x={1620} y={FEET + 150} size={720} mood="grumpy" talk={0.6} />
      <div style={{ position: "absolute", inset: 0, translate: "-250px 0px" }}>
        <TollGate />
      </div>
    </StreamWorld>
  </ThumbnailFrame>
);
