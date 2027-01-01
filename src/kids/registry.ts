/**
 * Every published kids' story. Add one entry per new story; `KidsCompositions`
 * registers its video composition (`<id>`) and thumbnail still (`<id>Thumbnail`).
 */

import type React from "react";
import type { StoryAudioProps, StoryScene } from "./kit";
import { CountryMouseStory, defaultCountryMouseStoryProps } from "../mouse/CountryMouseStory";
import { SCENES as COUNTRY_MOUSE_SCENES } from "../mouse/story";
import { CountryMouseThumbnail } from "../mouse/Thumbnail";
import { LionMouseStory, LionMouseThumbnail, defaultLionMouseStoryProps } from "./stories/lion-mouse";
import { SCENES as LION_MOUSE_SCENES } from "./stories/lion-mouse/story";
import { TortoiseHareStory, TortoiseHareThumbnail, defaultTortoiseHareStoryProps } from "./stories/tortoise-hare";
import { SCENES as TORTOISE_HARE_SCENES } from "./stories/tortoise-hare/story";
import { AntGrasshopperStory, AntGrasshopperThumbnail, defaultAntGrasshopperStoryProps } from "./stories/ant-grasshopper";
import { SCENES as ANT_GRASSHOPPER_SCENES } from "./stories/ant-grasshopper/story";
import { ThreePigsStory, ThreePigsThumbnail, defaultThreePigsStoryProps } from "./stories/three-pigs";
import { SCENES as THREE_PIGS_SCENES } from "./stories/three-pigs/story";
import { BoyWolfStory, BoyWolfThumbnail, defaultBoyWolfStoryProps } from "./stories/boy-wolf";
import { SCENES as BOY_WOLF_SCENES } from "./stories/boy-wolf/story";
import { RedHoodStory, RedHoodThumbnail, defaultRedHoodStoryProps } from "./stories/red-hood";
import { SCENES as RED_HOOD_SCENES } from "./stories/red-hood/story";
import { CrowPitcherStory, CrowPitcherThumbnail, defaultCrowPitcherStoryProps } from "./stories/crow-pitcher";
import { SCENES as CROW_PITCHER_SCENES } from "./stories/crow-pitcher/story";
import { GoldilocksStory, GoldilocksThumbnail, defaultGoldilocksStoryProps } from "./stories/goldilocks";
import { SCENES as GOLDILOCKS_SCENES } from "./stories/goldilocks/story";
import { NorthWindSunStory, NorthWindSunThumbnail, defaultNorthWindSunStoryProps } from "./stories/north-wind-sun";
import { SCENES as NORTH_WIND_SUN_SCENES } from "./stories/north-wind-sun/story";
import { HanselGretelStory, HanselGretelThumbnail, defaultHanselGretelStoryProps } from "./stories/hansel-gretel";
import { SCENES as HANSEL_GRETEL_SCENES } from "./stories/hansel-gretel/story";
import { FoxStorkStory, FoxStorkThumbnail, defaultFoxStorkStoryProps } from "./stories/fox-stork";
import { SCENES as FOX_STORK_SCENES } from "./stories/fox-stork/story";
import { JackBeanstalkStory, JackBeanstalkThumbnail, defaultJackBeanstalkStoryProps } from "./stories/jack-beanstalk";
import { SCENES as JACK_BEANSTALK_SCENES } from "./stories/jack-beanstalk/story";
import { LittleRedHenStory, LittleRedHenThumbnail, defaultLittleRedHenStoryProps } from "./stories/little-red-hen";
import { SCENES as LITTLE_RED_HEN_SCENES } from "./stories/little-red-hen/story";
import { SleepingBeautyStory, SleepingBeautyThumbnail, defaultSleepingBeautyStoryProps } from "./stories/sleeping-beauty";
import { SCENES as SLEEPING_BEAUTY_SCENES } from "./stories/sleeping-beauty/story";
import { BillyGoatsStory, BillyGoatsThumbnail, defaultBillyGoatsStoryProps } from "./stories/billy-goats";
import { SCENES as BILLY_GOATS_SCENES } from "./stories/billy-goats/story";
import { CinderellaStory, CinderellaThumbnail, defaultCinderellaStoryProps } from "./stories/cinderella";
import { SCENES as CINDERELLA_SCENES } from "./stories/cinderella/story";
import { StoneSoupStory, StoneSoupThumbnail, defaultStoneSoupStoryProps } from "./stories/stone-soup";
import { SCENES as STONE_SOUP_SCENES } from "./stories/stone-soup/story";
import { FrogPrinceStory, FrogPrinceThumbnail, defaultFrogPrinceStoryProps } from "./stories/frog-prince";
import { SCENES as FROG_PRINCE_SCENES } from "./stories/frog-prince/story";
import { ElvesShoemakerStory, ElvesShoemakerThumbnail, defaultElvesShoemakerStoryProps } from "./stories/elves-shoemaker";
import { SCENES as ELVES_SHOEMAKER_SCENES } from "./stories/elves-shoemaker/story";
import { RapunzelStory, RapunzelThumbnail, defaultRapunzelStoryProps } from "./stories/rapunzel";
import { SCENES as RAPUNZEL_SCENES } from "./stories/rapunzel/story";
import { UglyDucklingStory, UglyDucklingThumbnail, defaultUglyDucklingStoryProps } from "./stories/ugly-duckling";
import { SCENES as UGLY_DUCKLING_SCENES } from "./stories/ugly-duckling/story";
import { ThumbelinaStory, ThumbelinaThumbnail, defaultThumbelinaStoryProps } from "./stories/thumbelina";
import { SCENES as THUMBELINA_SCENES } from "./stories/thumbelina/story";
import { GingerbreadStory, GingerbreadThumbnail, defaultGingerbreadStoryProps } from "./stories/gingerbread";
import { SCENES as GINGERBREAD_SCENES } from "./stories/gingerbread/story";

export type KidsStory = {
  /** Composition id (letters, digits, hyphens). */
  id: string;
  title: string;
  component: React.FC<StoryAudioProps>;
  defaultProps: StoryAudioProps;
  scenes: StoryScene[];
  Thumbnail: React.FC;
};

export const STORIES: KidsStory[] = [
  {
    id: "CountryMouseStory",
    title: "The Country Mouse and the City Mouse",
    component: CountryMouseStory,
    defaultProps: defaultCountryMouseStoryProps,
    scenes: COUNTRY_MOUSE_SCENES,
    Thumbnail: CountryMouseThumbnail,
  },
  {
    id: "LionMouseStory",
    title: "The Lion and the Mouse",
    component: LionMouseStory,
    defaultProps: defaultLionMouseStoryProps,
    scenes: LION_MOUSE_SCENES,
    Thumbnail: LionMouseThumbnail,
  },
  {
    id: "TortoiseHareStory",
    title: "The Tortoise and the Hare (2026 Edition)",
    component: TortoiseHareStory,
    defaultProps: defaultTortoiseHareStoryProps,
    scenes: TORTOISE_HARE_SCENES,
    Thumbnail: TortoiseHareThumbnail,
  },
  {
    id: "AntGrasshopperStory",
    title: "The Ant and the Grasshopper",
    component: AntGrasshopperStory,
    defaultProps: defaultAntGrasshopperStoryProps,
    scenes: ANT_GRASSHOPPER_SCENES,
    Thumbnail: AntGrasshopperThumbnail,
  },
  {
    id: "ThreePigsStory",
    title: "The Three Little Pigs",
    component: ThreePigsStory,
    defaultProps: defaultThreePigsStoryProps,
    scenes: THREE_PIGS_SCENES,
    Thumbnail: ThreePigsThumbnail,
  },
  {
    id: "BoyWolfStory",
    title: "The Boy Who Cried Wolf",
    component: BoyWolfStory,
    defaultProps: defaultBoyWolfStoryProps,
    scenes: BOY_WOLF_SCENES,
    Thumbnail: BoyWolfThumbnail,
  },
  {
    id: "RedHoodStory",
    title: "Little Red Riding Hood",
    component: RedHoodStory,
    defaultProps: defaultRedHoodStoryProps,
    scenes: RED_HOOD_SCENES,
    Thumbnail: RedHoodThumbnail,
  },
  {
    id: "CrowPitcherStory",
    title: "The Crow and the Pitcher",
    component: CrowPitcherStory,
    defaultProps: defaultCrowPitcherStoryProps,
    scenes: CROW_PITCHER_SCENES,
    Thumbnail: CrowPitcherThumbnail,
  },
  {
    id: "GoldilocksStory",
    title: "Goldilocks and the Three Bears",
    component: GoldilocksStory,
    defaultProps: defaultGoldilocksStoryProps,
    scenes: GOLDILOCKS_SCENES,
    Thumbnail: GoldilocksThumbnail,
  },
  {
    id: "NorthWindSunStory",
    title: "The North Wind and the Sun",
    component: NorthWindSunStory,
    defaultProps: defaultNorthWindSunStoryProps,
    scenes: NORTH_WIND_SUN_SCENES,
    Thumbnail: NorthWindSunThumbnail,
  },
  {
    id: "HanselGretelStory",
    title: "Hansel and Gretel",
    component: HanselGretelStory,
    defaultProps: defaultHanselGretelStoryProps,
    scenes: HANSEL_GRETEL_SCENES,
    Thumbnail: HanselGretelThumbnail,
  },
  {
    id: "FoxStorkStory",
    title: "The Fox and the Stork",
    component: FoxStorkStory,
    defaultProps: defaultFoxStorkStoryProps,
    scenes: FOX_STORK_SCENES,
    Thumbnail: FoxStorkThumbnail,
  },
  {
    id: "JackBeanstalkStory",
    title: "Jack and the Beanstalk",
    component: JackBeanstalkStory,
    defaultProps: defaultJackBeanstalkStoryProps,
    scenes: JACK_BEANSTALK_SCENES,
    Thumbnail: JackBeanstalkThumbnail,
  },
  {
    id: "LittleRedHenStory",
    title: "The Little Red Hen",
    component: LittleRedHenStory,
    defaultProps: defaultLittleRedHenStoryProps,
    scenes: LITTLE_RED_HEN_SCENES,
    Thumbnail: LittleRedHenThumbnail,
  },
  {
    id: "SleepingBeautyStory",
    title: "Sleeping Beauty",
    component: SleepingBeautyStory,
    defaultProps: defaultSleepingBeautyStoryProps,
    scenes: SLEEPING_BEAUTY_SCENES,
    Thumbnail: SleepingBeautyThumbnail,
  },
  {
    id: "BillyGoatsStory",
    title: "The Three Billy Goats Gruff",
    component: BillyGoatsStory,
    defaultProps: defaultBillyGoatsStoryProps,
    scenes: BILLY_GOATS_SCENES,
    Thumbnail: BillyGoatsThumbnail,
  },
  {
    id: "CinderellaStory",
    title: "Cinderella",
    component: CinderellaStory,
    defaultProps: defaultCinderellaStoryProps,
    scenes: CINDERELLA_SCENES,
    Thumbnail: CinderellaThumbnail,
  },
  {
    id: "StoneSoupStory",
    title: "Stone Soup",
    component: StoneSoupStory,
    defaultProps: defaultStoneSoupStoryProps,
    scenes: STONE_SOUP_SCENES,
    Thumbnail: StoneSoupThumbnail,
  },
  {
    id: "FrogPrinceStory",
    title: "The Frog Prince",
    component: FrogPrinceStory,
    defaultProps: defaultFrogPrinceStoryProps,
    scenes: FROG_PRINCE_SCENES,
    Thumbnail: FrogPrinceThumbnail,
  },
  {
    id: "ElvesShoemakerStory",
    title: "The Elves and the Shoemaker",
    component: ElvesShoemakerStory,
    defaultProps: defaultElvesShoemakerStoryProps,
    scenes: ELVES_SHOEMAKER_SCENES,
    Thumbnail: ElvesShoemakerThumbnail,
  },
  {
    id: "RapunzelStory",
    title: "Rapunzel",
    component: RapunzelStory,
    defaultProps: defaultRapunzelStoryProps,
    scenes: RAPUNZEL_SCENES,
    Thumbnail: RapunzelThumbnail,
  },
  {
    id: "UglyDucklingStory",
    title: "The Ugly Duckling",
    component: UglyDucklingStory,
    defaultProps: defaultUglyDucklingStoryProps,
    scenes: UGLY_DUCKLING_SCENES,
    Thumbnail: UglyDucklingThumbnail,
  },
  {
    id: "ThumbelinaStory",
    title: "Thumbelina",
    component: ThumbelinaStory,
    defaultProps: defaultThumbelinaStoryProps,
    scenes: THUMBELINA_SCENES,
    Thumbnail: ThumbelinaThumbnail,
  },
  {
    id: "GingerbreadStory",
    title: "The Gingerbread Man",
    component: GingerbreadStory,
    defaultProps: defaultGingerbreadStoryProps,
    scenes: GINGERBREAD_SCENES,
    Thumbnail: GingerbreadThumbnail,
  },
];
