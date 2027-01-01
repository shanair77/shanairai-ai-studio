/**
 * How each story is packaged for the channel, on top of `registry.ts` (what the story is):
 * scene components (for Shorts and compilations), the Short cut, translated title,
 * playlist, and the compilations. Add one `PACKAGING` entry per new story.
 */

import type React from "react";
import type { Localized, ShortSpec, StoryScene } from "./kit";
import { SCENE_COMPONENTS as COUNTRY_MOUSE_COMPONENTS } from "../mouse/CountryMouseStory";
import { LION_MOUSE_COMPONENTS } from "./stories/lion-mouse";
import { TORTOISE_HARE_COMPONENTS } from "./stories/tortoise-hare";
import { ANT_GRASSHOPPER_COMPONENTS } from "./stories/ant-grasshopper";
import { THREE_PIGS_COMPONENTS } from "./stories/three-pigs";
import { BOY_WOLF_COMPONENTS } from "./stories/boy-wolf";
import { RED_HOOD_COMPONENTS } from "./stories/red-hood";
import { CROW_PITCHER_COMPONENTS } from "./stories/crow-pitcher";
import { GOLDILOCKS_COMPONENTS } from "./stories/goldilocks";
import { NORTH_WIND_SUN_COMPONENTS } from "./stories/north-wind-sun";
import { HANSEL_GRETEL_COMPONENTS } from "./stories/hansel-gretel";
import { FOX_STORK_COMPONENTS } from "./stories/fox-stork";
import { JACK_BEANSTALK_COMPONENTS } from "./stories/jack-beanstalk";
import { LITTLE_RED_HEN_COMPONENTS } from "./stories/little-red-hen";
import { SLEEPING_BEAUTY_COMPONENTS } from "./stories/sleeping-beauty";
import { BILLY_GOATS_COMPONENTS } from "./stories/billy-goats";
import { CINDERELLA_COMPONENTS } from "./stories/cinderella";
import { STONE_SOUP_COMPONENTS } from "./stories/stone-soup";
import { FROG_PRINCE_COMPONENTS } from "./stories/frog-prince";
import { ELVES_SHOEMAKER_COMPONENTS } from "./stories/elves-shoemaker";
import { RAPUNZEL_COMPONENTS } from "./stories/rapunzel";
import { UGLY_DUCKLING_COMPONENTS } from "./stories/ugly-duckling";
import { THUMBELINA_COMPONENTS } from "./stories/thumbelina";
import { GINGERBREAD_COMPONENTS } from "./stories/gingerbread";

/** Playlists on the channel (YouTube playlist ids live in `docs/kids-stories/QUEUE.md`). */
export type PlaylistKey = "fables" | "fairy-tales";

export type StoryPackaging = {
  /** Video title (without the " | Bedtime Story for Kids" suffix), per language. */
  title: Localized;
  /** One component per scene id: the same map the story's main composition uses. */
  components: Record<string, React.FC<{ scene: StoryScene }>>;
  /** Music bed (public/-relative). */
  music: string;
  /** The vertical Short cut from this story. */
  short: ShortSpec;
  playlist: PlaylistKey;
};

export const PACKAGING: Record<string, StoryPackaging> = {
  CountryMouseStory: {
    title: { en: "The Country Mouse and the City Mouse", es: "El Ratón de Campo y el Ratón de Ciudad" },
    components: COUNTRY_MOUSE_COMPONENTS as Record<string, React.FC<{ scene: StoryScene }>>,
    music: "mouse/music.mp3",
    playlist: "fables",
    short: {
      segments: [
        { scene: "feast", from: 6, focusX: [1150, 760], panAt: [3.5, 5] },
        { scene: "cat", focusX: [450, 1450], panAt: [8, 9.8] },
        { scene: "dog", zoom: 1, focusX: [1000, 1300], panAt: [8, 10] },
        { scene: "moral", to: 10.3, zoom: 0.75, focusX: 960 },
      ],
    },
  },
  LionMouseStory: {
    title: { en: "The Lion and the Mouse", es: "El León y el Ratón" },
    components: LION_MOUSE_COMPONENTS as Record<string, React.FC<{ scene: StoryScene }>>,
    music: "kids/lion-mouse/music.mp3",
    playlist: "fables",
    short: {
      segments: [
        { scene: "scooter", from: 3, focusX: [500, 1200], panAt: [2, 10] },
        { scene: "caught", from: 3.5, zoom: 1, focusX: 1150 },
        { scene: "rescue", focusX: [1150, 900], panAt: [2, 6] },
        { scene: "moral", to: 11.5, zoom: 0.75, focusX: 960 },
      ],
    },
  },
  TortoiseHareStory: {
    title: { en: "The Tortoise and the Hare (2026 Edition)", es: "La Tortuga y la Liebre (Edición 2026)" },
    components: TORTOISE_HARE_COMPONENTS as Record<string, React.FC<{ scene: StoryScene }>>,
    music: "kids/tortoise-hare/music.mp3",
    playlist: "fables",
    short: {
      segments: [
        { scene: "selfie", from: 3, focusX: 1250 },
        { scene: "nap", from: 6, focusX: [1100, 600], panAt: [1, 6] },
        { scene: "finish", from: 4, zoom: 1, focusX: 1050 },
        { scene: "moral", to: 11, zoom: 0.75, focusX: 960 },
      ],
    },
  },
  AntGrasshopperStory: {
    title: { en: "The Ant and the Grasshopper", es: "La Hormiga y el Saltamontes" },
    components: ANT_GRASSHOPPER_COMPONENTS as Record<string, React.FC<{ scene: StoryScene }>>,
    music: "kids/ant-grasshopper/music.mp3",
    playlist: "fables",
    short: {
      segments: [
        { scene: "winter", from: 0.5, focusX: [860, 1100], panAt: [5, 7] },
        { scene: "knock", from: 4, focusX: [950, 1250], panAt: [7, 9] },
        { scene: "party", from: 3, zoom: 1, focusX: [1150, 700], panAt: [4, 7] },
        { scene: "moral", to: 11.5, zoom: 0.75, focusX: 960 },
      ],
    },
  },
  ThreePigsStory: {
    title: { en: "The Three Little Pigs", es: "Los Tres Cerditos" },
    components: THREE_PIGS_COMPONENTS as Record<string, React.FC<{ scene: StoryScene }>>,
    music: "kids/three-pigs/music.mp3",
    playlist: "fables",
    short: {
      segments: [
        { scene: "wolfStraw", from: 9.6, to: 18.5, focusX: [870, 1350], panAt: [3.2, 6] },
        { scene: "wolfSticks", focusX: [870, 1350], panAt: [5.5, 8] },
        { scene: "doorbell", to: 20.2, zoom: 1, focusX: [1250, 1050], panAt: [6, 9.5] },
        { scene: "moral", to: 12.8, zoom: 0.75, focusX: 960 },
      ],
    },
  },
  BoyWolfStory: {
    title: { en: "The Boy Who Cried Wolf", es: "El Pastorcito Mentiroso" },
    components: BOY_WOLF_COMPONENTS as Record<string, React.FC<{ scene: StoryScene }>>,
    music: "kids/boy-wolf/music.mp3",
    playlist: "fables",
    short: {
      segments: [
        { scene: "trick1", from: 0.4, focusX: [780, 1300], panAt: [9.5, 12] },
        { scene: "realWolf", from: 3, focusX: [1350, 780], panAt: [5.5, 7.5] },
        { scene: "nobody", from: 9.6, zoom: 1, focusX: [760, 1300], panAt: [1, 3.5] },
        { scene: "moral", to: 12.8, zoom: 0.75, focusX: 960 },
      ],
    },
  },
  RedHoodStory: {
    title: { en: "Little Red Riding Hood", es: "Caperucita Roja" },
    components: RED_HOOD_COMPONENTS as Record<string, React.FC<{ scene: StoryScene }>>,
    music: "kids/red-hood/music.mp3",
    playlist: "fairy-tales",
    short: {
      segments: [
        { scene: "bed", from: 6.3, zoom: 1, focusX: 800 },
        { scene: "teeth", zoom: 1, focusX: 760 },
        { scene: "woodcutter", to: 15.8, zoom: 1, focusX: 640 },
        { scene: "moral", to: 10.5, zoom: 0.75, focusX: 960 },
      ],
    },
  },
  CrowPitcherStory: {
    title: { en: "The Crow and the Pitcher", es: "El Cuervo y la Jarra" },
    components: CROW_PITCHER_COMPONENTS as Record<string, React.FC<{ scene: StoryScene }>>,
    music: "kids/crow-pitcher/music.mp3",
    playlist: "fables",
    short: {
      segments: [
        { scene: "pitcher", from: 9.2, to: 16.5, zoom: 1, focusX: 1020 },
        { scene: "poster", from: 11.3, focusX: [470, 1100], panAt: [2.5, 4] },
        { scene: "pebbles", from: 4.7, zoom: 1, focusX: [930, 700], panAt: [10.5, 11.5] },
        { scene: "drink", from: 1.8, to: 7.6, zoom: 1, focusX: 960 },
        { scene: "moral", to: 11, zoom: 0.75, focusX: 960 },
      ],
    },
  },
  GoldilocksStory: {
    title: { en: "Goldilocks and the Three Bears", es: "Ricitos de Oro y los Tres Osos" },
    components: GOLDILOCKS_COMPONENTS as Record<string, React.FC<{ scene: StoryScene }>>,
    music: "kids/goldilocks/music.mp3",
    playlist: "fairy-tales",
    short: {
      segments: [
        { scene: "chairs", from: 8.2, to: 19.5, zoom: 1, focusX: 1380 },
        { scene: "home", from: 2.3, zoom: 0.85, focusX: [880, 1400], panAt: [12.4, 13.6] },
        { scene: "found", from: 2.2, zoom: 1, focusX: [880, 1450], panAt: [3.6, 5] },
        { scene: "moral", to: 11, zoom: 0.75, focusX: 960 },
      ],
    },
  },
  NorthWindSunStory: {
    title: { en: "The North Wind and the Sun", es: "El Viento del Norte y el Sol" },
    components: NORTH_WIND_SUN_COMPONENTS as Record<string, React.FC<{ scene: StoryScene }>>,
    music: "kids/north-wind-sun/music.mp3",
    playlist: "fables",
    short: {
      segments: [
        { scene: "blow", from: 0.5, zoom: 0.85, focusX: 940 },
        { scene: "tight", from: 2, zoom: 0.85, focusX: 900 },
        { scene: "hoodie", from: 4.3, to: 14.6, zoom: 1, focusX: 1000 },
        { scene: "moral", to: 11, zoom: 0.75, focusX: 960 },
      ],
    },
  },
  HanselGretelStory: {
    title: { en: "Hansel and Gretel", es: "Hansel y Gretel" },
    components: HANSEL_GRETEL_COMPONENTS as Record<string, React.FC<{ scene: StoryScene }>>,
    music: "kids/hansel-gretel/music.mp3",
    playlist: "fairy-tales",
    short: {
      segments: [
        { scene: "crumbs", from: 7.2, zoom: 1, focusX: [880, 1150], panAt: [4, 5.6] },
        { scene: "chores", from: 0.3, to: 13, zoom: 1, focusX: [620, 820], panAt: [6.5, 8] },
        { scene: "lullaby", from: 2.7, zoom: 0.85, focusX: [820, 1200], panAt: [13, 15] },
        { scene: "moral", to: 11.3, zoom: 0.75, focusX: 960 },
      ],
    },
  },
  FoxStorkStory: {
    title: { en: "The Fox and the Stork", es: "El Zorro y la Cigüeña" },
    components: FOX_STORK_COMPONENTS as Record<string, React.FC<{ scene: StoryScene }>>,
    music: "kids/fox-stork/music.mp3",
    playlist: "fables",
    short: {
      hook: { en: "NOSE STUCK?!", es: "¡HOCICO ATORADO!" },
      segments: [
        { scene: "stuck", from: 0.3, to: 13.8, zoom: 0.85, focusX: 900 },
        { scene: "dinner", from: 3.6, to: 18.4, zoom: 0.85, focusX: 1000 },
        { scene: "smoothie", from: 6.8, zoom: 1, focusX: [900, 1150], panAt: [3, 5] },
        { scene: "moral", to: 10.3, zoom: 0.75, focusX: 960 },
      ],
    },
  },
  JackBeanstalkStory: {
    title: { en: "Jack and the Beanstalk (2026 Edition)", es: "Juan y los Frijoles Mágicos (Edición 2026)" },
    components: JACK_BEANSTALK_COMPONENTS as Record<string, React.FC<{ scene: StoryScene }>>,
    music: "kids/jack-beanstalk/music.mp3",
    playlist: "fairy-tales",
    short: {
      hook: { en: "WHO LIVES UP THERE?!", es: "¿QUIÉN VIVE ARRIBA?" },
      segments: [
        { scene: "giant", from: 3.2, zoom: 0.7, focusX: 1230 },
        { scene: "grow", from: 3.8, focusX: [700, 900], panAt: [0, 6] },
        { scene: "escape", from: 10, zoom: 0.85, focusX: [760, 820], panAt: [0, 7] },
        { scene: "moral", to: 10.6, zoom: 0.75, focusX: 960 },
      ],
    },
  },
  LittleRedHenStory: {
    title: { en: "The Little Red Hen (2026 Edition)", es: "La Gallinita Roja (Edición 2026)" },
    components: LITTLE_RED_HEN_COMPONENTS as Record<string, React.FC<{ scene: StoryScene }>>,
    music: "kids/little-red-hen/music.mp3",
    playlist: "fables",
    short: {
      hook: { en: "WHO WILL HELP?!", es: "¿QUIÉN AYUDA?" },
      segments: [
        { scene: "grow", from: 5.8, zoom: 1, focusX: [560, 1050], panAt: [4.6, 5.8] },
        { scene: "share", from: 0.3, zoom: 1, focusX: [1250, 800], panAt: [8, 10] },
        { scene: "together", from: 8, to: 14, zoom: 0.85, focusX: 960 },
        { scene: "moral", to: 10.5, zoom: 0.75, focusX: 960 },
      ],
    },
  },
  SleepingBeautyStory: {
    title: { en: "Sleeping Beauty (2026 Edition)", es: "La Bella Durmiente (Edición 2026)" },
    components: SLEEPING_BEAUTY_COMPONENTS as Record<string, React.FC<{ scene: StoryScene }>>,
    music: "kids/sleeping-beauty/music.mp3",
    playlist: "fairy-tales",
    short: {
      hook: { en: "100-YEAR NAP?!", es: "¿¡100 AÑOS DORMIDA!?" },
      segments: [
        { scene: "grumpy", from: 0.2, to: 13.6, zoom: 0.85, focusX: 1000 },
        { scene: "wheel", from: 10.4, zoom: 0.85, focusX: 960 },
        { scene: "wonders", from: 6, zoom: 0.75, focusX: 1100 },
        { scene: "moral", to: 10.3, zoom: 0.75, focusX: 960 },
      ],
    },
  },
  BillyGoatsStory: {
    title: { en: "The Three Billy Goats Gruff (2026 Edition)", es: "Los Tres Chivitos (Edición 2026)" },
    components: BILLY_GOATS_COMPONENTS as Record<string, React.FC<{ scene: StoryScene }>>,
    music: "kids/billy-goats/music.mp3",
    playlist: "fairy-tales",
    short: {
      hook: { en: "MAGIC WORDS?!", es: "¿¡PALABRAS MÁGICAS!?" },
      segments: [
        { scene: "little", from: 7.4, to: 15, zoom: 0.75, focusX: 960 },
        { scene: "big", from: 0.4, zoom: 0.82, focusX: 1010 },
        { scene: "please", from: 1, to: 11.4, zoom: 0.85, focusX: 990 },
        { scene: "moral", to: 10.5, zoom: 0.75, focusX: 960 },
      ],
    },
  },
  CinderellaStory: {
    title: { en: "Cinderella (2026 Edition)", es: "La Cenicienta (Edición 2026)" },
    components: CINDERELLA_COMPONENTS as Record<string, React.FC<{ scene: StoryScene }>>,
    music: "kids/cinderella/music.mp3",
    playlist: "fairy-tales",
    short: {
      hook: { en: "IT'S MIDNIGHT?!", es: "¿¡LAS DOCE!?" },
      segments: [
        { scene: "midnight", from: 0.2, to: 11.4, zoom: 0.65, focusX: 960 },
        { scene: "magic", from: 0.4, to: 12.5, zoom: 0.66, focusX: 890 },
        { scene: "try", from: 3.5, zoom: 0.62, focusX: 990 },
        { scene: "moral", to: 10.5, zoom: 0.62, focusX: 1020 },
      ],
    },
  },
  StoneSoupStory: {
    title: { en: "Stone Soup (2026 Edition)", es: "La Sopa de Piedra (Edición 2026)" },
    components: STONE_SOUP_COMPONENTS as Record<string, React.FC<{ scene: StoryScene }>>,
    music: "kids/stone-soup/music.mp3",
    playlist: "fairy-tales",
    short: {
      hook: { en: "SOUP FROM A ROCK?!", es: "¿¡SOPA DE PIEDRA!?" },
      segments: [
        { scene: "stone", from: 0.3, zoom: 0.66, focusX: 960 },
        { scene: "carrot", from: 8.2, zoom: 0.66, focusX: 960 },
        { scene: "feast", from: 10.5, zoom: 0.62, focusX: 960 },
        { scene: "moral", to: 9, zoom: 0.62, focusX: 960 },
      ],
    },
  },
  FrogPrinceStory: {
    title: { en: "The Frog Prince (2026 Edition)", es: "El Príncipe Rana (Edición 2026)" },
    components: FROG_PRINCE_COMPONENTS as Record<string, React.FC<{ scene: StoryScene }>>,
    music: "kids/frog-prince/music.mp3",
    playlist: "fairy-tales",
    short: {
      hook: { en: "A TALKING FROG?!", es: "¿¡UNA RANA HABLA!?" },
      segments: [
        { scene: "splash", from: 0.2, to: 11, zoom: 0.58, focusX: 960 },
        { scene: "deal", from: 0.1, zoom: 0.66, focusX: 960 },
        { scene: "magic", from: 4.6, zoom: 0.66, focusX: 920 },
        { scene: "moral", to: 9, zoom: 0.62, focusX: 960 },
      ],
    },
  },
  ElvesShoemakerStory: {
    title: { en: "The Elves and the Shoemaker (2026 Edition)", es: "Los Duendes y el Zapatero (Edición 2026)" },
    components: ELVES_SHOEMAKER_COMPONENTS as Record<string, React.FC<{ scene: StoryScene }>>,
    music: "kids/elves-shoemaker/music.mp3",
    playlist: "fairy-tales",
    short: {
      hook: { en: "WHO MADE THESE?!", es: "¿¡QUIÉN LOS HIZO?!" },
      segments: [
        { scene: "morning", from: 0.3, to: 13.4, zoom: 0.66, focusX: 820 },
        { scene: "elves", from: 0.2, to: 16.6, zoom: 0.62, focusX: 900 },
        { scene: "gift", from: 9.6, to: 18.3, zoom: 0.66, focusX: 850 },
        { scene: "moral", to: 10.5, zoom: 0.58, focusX: 960 },
      ],
    },
  },
  RapunzelStory: {
    title: { en: "Rapunzel (2026 Edition)", es: "Rapunzel (Edición 2026)" },
    components: RAPUNZEL_COMPONENTS as Record<string, React.FC<{ scene: StoryScene }>>,
    music: "kids/rapunzel/music.mp3",
    playlist: "fairy-tales",
    short: {
      hook: { en: "SO MUCH HAIR?!", es: "¿¡TANTO PELO!?" },
      segments: [
        { scene: "tower", from: 8, zoom: 0.66, focusX: 1040 },
        { scene: "kit", from: 0.2, to: 15, zoom: 0.66, focusX: 1040 },
        { scene: "door", from: 3.5, zoom: 0.66, focusX: 1000 },
        { scene: "moral", to: 10, zoom: 0.58, focusX: 960 },
      ],
    },
  },
  UglyDucklingStory: {
    title: { en: "The Ugly Duckling (2026 Edition)", es: "El Patito Feo (Edición 2026)" },
    components: UGLY_DUCKLING_COMPONENTS as Record<string, React.FC<{ scene: StoryScene }>>,
    music: "kids/ugly-duckling/music.mp3",
    playlist: "fairy-tales",
    short: {
      hook: { en: "WHOSE EGG IS THAT?!", es: "¿¡DE QUIÉN ES ESE HUEVO!?" },
      segments: [
        { scene: "hatch", from: 6, zoom: 0.62, focusX: 915 },
        { scene: "winter", from: 6, zoom: 0.66, focusX: 1100 },
        { scene: "swan", from: 3, zoom: 0.66, focusX: 1050 },
        { scene: "moral", to: 10.5, zoom: 0.58, focusX: 960 },
      ],
    },
  },
  ThumbelinaStory: {
    title: { en: "Thumbelina (2026 Edition)", es: "Pulgarcita (Edición 2026)" },
    components: THUMBELINA_COMPONENTS as Record<string, React.FC<{ scene: StoryScene }>>,
    music: "kids/thumbelina/music.mp3",
    playlist: "fairy-tales",
    short: {
      hook: { en: "A GIRL IN A FLOWER?!", es: "¿¡UNA NIÑA EN UNA FLOR!?" },
      segments: [
        { scene: "bloom", from: 9, zoom: 0.66, focusX: 1150 },
        { scene: "toad", to: 14, zoom: 0.66, focusX: 960 },
        { scene: "fish", from: 6, zoom: 0.62, focusX: 1100 },
        { scene: "moral", to: 10, zoom: 0.58, focusX: 960 },
      ],
    },
  },
  GingerbreadStory: {
    title: { en: "The Gingerbread Man (2026 Edition)", es: "El Hombrecito de Jengibre (Edición 2026)" },
    components: GINGERBREAD_COMPONENTS as Record<string, React.FC<{ scene: StoryScene }>>,
    music: "kids/gingerbread/music.mp3",
    playlist: "fairy-tales",
    short: {
      hook: { en: "CATCH THAT COOKIE!", es: "¡ATRAPEN ESA GALLETA!" },
      segments: [
        { scene: "bake", from: 13, zoom: 0.66, focusX: 1010 },
        { scene: "street", from: 4, to: 16, zoom: 0.62, focusX: 960 },
        { scene: "ride", from: 6, zoom: 0.66, focusX: 1060 },
        { scene: "moral", to: 11, zoom: 0.58, focusX: 960 },
      ],
    },
  },
};


export type CompilationSpec = {
  /** Composition id (letters, digits, hyphens). */
  id: string;
  title: Localized;
  /** Story composition ids, in order. */
  storyIds: string[];
};

/**
 * Compilations: after every 5 new stories, add one (see the kids-story skill).
 * The scheduled run appends entries here.
 */
export const COMPILATIONS: CompilationSpec[] = [
  {
    id: "Compilation01",
    title: { en: "Bedtime Stories for Kids: Collection 1", es: "Cuentos para dormir: Colección 1" },
    storyIds: ["CountryMouseStory", "TortoiseHareStory", "LionMouseStory", "AntGrasshopperStory", "ThreePigsStory"],
  },
  {
    id: "Compilation02",
    title: { en: "Bedtime Stories for Kids: Collection 2", es: "Cuentos para dormir: Colección 2" },
    storyIds: ["BoyWolfStory", "RedHoodStory", "CrowPitcherStory", "GoldilocksStory", "NorthWindSunStory"],
  },
  {
    id: "Compilation03",
    title: { en: "Bedtime Stories for Kids: Collection 3", es: "Cuentos para dormir: Colección 3" },
    storyIds: ["HanselGretelStory", "FoxStorkStory", "JackBeanstalkStory", "LittleRedHenStory", "SleepingBeautyStory"],
  },
  {
    id: "Compilation04",
    title: { en: "Bedtime Stories for Kids: Collection 4", es: "Cuentos para dormir: Colección 4" },
    storyIds: ["BillyGoatsStory", "CinderellaStory", "StoneSoupStory", "FrogPrinceStory", "ElvesShoemakerStory"],
  },
];
