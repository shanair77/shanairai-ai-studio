/**
 * Look previews: render any story's scene, thumbnail or Short cover in any look (see kit/look.tsx),
 * to compare styles before switching the channel over. Not uploaded anywhere.
 *
 *   npx remotion still src/kids/index.ts LookPreviewScene out.png --frame=240 --props='{"storyId":"CrowPitcherStory","sceneId":"pebbles","look":"bright"}'
 */

import React from "react";
import { AbsoluteFill, type CalculateMetadataFunction } from "remotion";
import { C, Captions, FPS, LangProvider, LookLayer, StoryShort, STORY_FONT, sceneFrames, useStoryFont, type LookName } from "./kit";
import type { Localized } from "./kit";
import { STORIES } from "./registry";
import { PACKAGING } from "./series";

const story = (id: string) => {
  const s = STORIES.find((x) => x.id === id);
  if (!s) throw new Error(`Unknown story ${id}`);
  return s;
};

export type LookPreviewProps = { storyId: string; sceneId: string; look: LookName };

const findScene = (storyId: string, sceneId: string) => {
  const scene = story(storyId).scenes.find((s) => s.id === sceneId);
  if (!scene) throw new Error(`Unknown scene ${sceneId}`);
  return scene;
};

/** The scene's own length, so its animations play exactly as in the story (render one frame with --frame). */
export const lookPreviewSceneMetadata: CalculateMetadataFunction<LookPreviewProps> = ({ props }) => ({
  durationInFrames: sceneFrames(findScene(props.storyId, props.sceneId), FPS),
});

export const LookPreviewScene: React.FC<LookPreviewProps> = ({ storyId, sceneId, look }) => {
  useStoryFont();
  const scene = findScene(storyId, sceneId);
  const Comp = PACKAGING[storyId].components[sceneId];
  return (
    <LangProvider lang="en">
      <AbsoluteFill style={{ backgroundColor: C.cream, fontFamily: STORY_FONT }}>
        <LookLayer look={look}>
          <Comp scene={scene} />
        </LookLayer>
        <Captions scene={scene} />
      </AbsoluteFill>
    </LangProvider>
  );
};

export const LookPreviewThumb: React.FC<{ storyId: string; look: LookName }> = ({ storyId, look }) => {
  const Thumb = story(storyId).Thumbnail;
  return (
    <LookLayer look={look}>
      <Thumb />
    </LookLayer>
  );
};

export const LookPreviewShort: React.FC<{ storyId: string; look: LookName; hook?: Localized }> = ({ storyId, look, hook }) => {
  const s = story(storyId);
  const pack = PACKAGING[storyId];
  return (
    <StoryShort
      scenes={s.scenes}
      components={pack.components}
      spec={{ ...pack.short, hook: hook ?? pack.short.hook }}
      title={pack.title}
      Thumbnail={s.Thumbnail}
      music={null}
      lang="en"
      look={look}
    />
  );
};
