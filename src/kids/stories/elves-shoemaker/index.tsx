/** The Elves and the Shoemaker: wiring for the story video and its thumbnail. */

import React from "react";
import { StoryShell, ThumbnailFrame, storyAudioDefaults, type StoryAudioProps } from "../../kit";
import { BENCH_Y, Bench, Shop } from "./Backgrounds";
import { Elf, Mo, Pair } from "./Characters";
import { ElvesScene, GiftScene, HideScene, MoralScene, MorningScene, NightsScene, ShopScene, SoldScene, TitleScene } from "./Scenes";
import { SCENES, type Scene, type SceneId } from "./story";

export const ELVES_SHOEMAKER_COMPONENTS: Record<SceneId, React.FC<{ scene: Scene }>> = {
  title: TitleScene,
  shop: ShopScene,
  morning: MorningScene,
  sold: SoldScene,
  nights: NightsScene,
  hide: HideScene,
  elves: ElvesScene,
  gift: GiftScene,
  moral: MoralScene,
};

export const defaultElvesShoemakerStoryProps: StoryAudioProps = storyAudioDefaults("kids/elves-shoemaker/music.mp3");

export const ElvesShoemakerStory: React.FC<StoryAudioProps> = (p) => <StoryShell scenes={SCENES} components={ELVES_SHOEMAKER_COMPONENTS} {...p} />;

export const ElvesShoemakerThumbnail: React.FC = () => (
  <ThumbnailFrame lines={[{ en: "The Elves & the", es: "Los Duendes y" }, { en: "Shoemaker", es: "el Zapatero" }]} colors={["#D2446F", "#3F5FB0"]} side="top">
    <Shop time="night" clock={false}>
      <Bench x={960} w={1700} />
      <Elf who="tilly" x={350} y={BENCH_Y + 350} size={700} eyes="happy" pose="cheer" />
      <Elf who="tock" x={1570} y={BENCH_Y + 350} size={700} eyes="wide" mouthOpen={0.8} pose="cheer" flip />
      <Mo x={960} y={BENCH_Y + 200} size={450} eyes="wide" mouthOpen={0.6} />
      <Pair x={960} y={BENCH_Y + 355} size={330} glow />
    </Shop>
  </ThumbnailFrame>
);
