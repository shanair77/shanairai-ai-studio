/** Jack and the Beanstalk: wiring for the story video and its thumbnail. */

import React from "react";
import { StoryShell, ThumbnailFrame, storyAudioDefaults, type StoryAudioProps } from "../../kit";
import { Farm, GROUND_Y } from "./Backgrounds";
import { Giant, Squirrel } from "./Characters";
import { BeansScene, CastleScene, EscapeScene, FarmScene, FriendsScene, GiantScene, GrowScene, MoralScene, TitleScene } from "./Scenes";
import { SCENES, type Scene, type SceneId } from "./story";

export const JACK_BEANSTALK_COMPONENTS: Record<SceneId, React.FC<{ scene: Scene }>> = {
  title: TitleScene,
  farm: FarmScene,
  beans: BeansScene,
  grow: GrowScene,
  castle: CastleScene,
  giant: GiantScene,
  escape: EscapeScene,
  friends: FriendsScene,
  moral: MoralScene,
};

export const defaultJackBeanstalkStoryProps: StoryAudioProps = storyAudioDefaults("kids/jack-beanstalk/music.mp3");

export const JackBeanstalkStory: React.FC<StoryAudioProps> = (p) => <StoryShell scenes={SCENES} components={JACK_BEANSTALK_COMPONENTS} {...p} />;

export const JackBeanstalkThumbnail: React.FC = () => (
  <ThumbnailFrame lines={[{ en: "Jack and the", es: "Juan y los" }, { en: "Beanstalk", es: "Frijoles Mágicos" }]} colors={["#D98446", "#5FB35E"]} side="left">
    <Farm cottageX={null} stalk={{ x: 1420, grow: 1 }}>
      <Squirrel x={1450} y={GROUND_Y - 60} size={480} pose="climb" helmet watch pack="empty" eyes="wide" headTilt={-16} mouthOpen={0.5} />
      <Giant x={1800} y={GROUND_Y + 380} size={720} flip pose="wave" eyes="happy" />
    </Farm>
  </ThumbnailFrame>
);
