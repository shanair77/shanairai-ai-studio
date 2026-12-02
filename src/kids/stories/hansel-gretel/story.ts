/**
 * Hansel and Gretel (Brothers Grimm), 2026 spin, softened for ages 3–7: two little hedgehog
 * siblings go on forest walks with their dad, a woodcutter. The first time they get lost,
 * Gretel's glow-in-the-dark pebbles light the way home; the second time the birds eat
 * Hansel's breadcrumbs and Gretel's smart watch has no signal. They find a gingerbread
 * cottage, nibble the windowsill, and grumpy Granny Gumdrop sets them a never-ending chore
 * list on her tablet. Gretel asks Granny's smart speaker for "the sleepiest song", Granny
 * dozes off in her rocking chair, and the children tiptoe away. A white duck ferries them
 * over the stream, the watch finds a signal and maps the way home. Kind ending: a delivery
 * drone brings a gingerbread "sorry" heart from Granny. No oven, no cage, nobody is eaten.
 */

import type { StoryScene } from "../../kit";

export type SceneId = "title" | "walk" | "pebbles" | "crumbs" | "cottage" | "chores" | "lullaby" | "duck" | "home" | "moral";

export type Scene = StoryScene & { id: SceneId };

/** What the narrator was asked to say (with ElevenLabs v4 tags), per scene. */
export const NARRATION: Record<SceneId, { en: string; es: string }> = {
  title: { en: "[warmly] Hansel... and Gretel.", es: "[warmly] Hansel... y Gretel." },
  walk: {
    en: '[warmly] At the edge of a big, green forest lived two little hedgehogs, Hansel and Gretel, with their dad, a woodcutter. One sunny morning, they all went on a forest walk. Gretel filled her pockets with glow-in-the-dark pebbles. [playfully] "Just in case," she said.',
    es: "[warmly] A la orilla de un gran bosque verde vivían dos pequeños erizos, Hansel y Gretel, con su papá, un leñador. Una mañana soleada, salieron todos a pasear por el bosque. Gretel se llenó los bolsillos de piedritas que brillan en la oscuridad. [playfully] «Por si acaso», dijo.",
  },
  pebbles: {
    en: 'Deep in the woods, they chased a sparkly butterfly... and suddenly, they couldn\'t see Dad anywhere! [gasps] "We\'re lost!" said Hansel. But Gretel had dropped her pebbles all along the path. When the moon came up, they glowed, and led them all the way home. [happily] "There you are!" cried Dad, with a great big hug.',
    es: "En lo profundo del bosque, persiguieron una mariposa brillante... ¡y de pronto ya no veían a papá por ninguna parte! [gasps] «¡Estamos perdidos!», dijo Hansel. Pero Gretel había dejado caer sus piedritas por todo el camino. Cuando salió la luna, brillaron, y los guiaron hasta su casa. [happily] «¡Aquí están!», gritó papá, con un abrazo enorme.",
  },
  crumbs: {
    en: 'The next week, they went walking again. This time, Hansel dropped breadcrumbs to mark the way. But the hungry birds gobbled up every crumb! [chirpy] "Thank you!" they tweeted. Gretel checked her smart watch. [robotic voice] "No signal." [worried] Oh dear. They were lost again.',
    es: "A la semana siguiente, salieron a pasear otra vez. Esta vez, Hansel fue dejando migas de pan para marcar el camino. ¡Pero los pajaritos hambrientos se comieron todas las migas! [chirpy] «¡Gracias!», piaron. Gretel miró su reloj inteligente. [robotic voice] «Sin señal.» [worried] Ay, no. Se habían perdido otra vez.",
  },
  cottage: {
    en: 'Then they smelled something sweet. [amazed] In a clearing stood a little cottage made of gingerbread, with a frosting roof and lollipop flowers! Hansel nibbled the windowsill. [sing-song] "Nibble, nibble, little mouse, who is nibbling at my house?" called a voice. The door creaked open...',
    es: "Entonces olieron algo dulce. [amazed] En un claro había una casita hecha de pan de jengibre, ¡con techo de glaseado y flores de paleta! Hansel mordisqueó la ventana. [sing-song] «Mordisquito, mordisquito, ¿quién muerde mi casita?», dijo una voz. La puerta se abrió despacito...",
  },
  chores: {
    en: '[grumpy] "Nibblers!" grumbled Granny Gumdrop. "You ate my windowsill! Now you must do all my chores. Forever!" [warmly] Her chore list scrolled down her tablet, all the way to the floor. Sweep the floor. Wash the bowls. Stir the fudge. Polish the gumdrops. [tired] Hansel and Gretel worked all afternoon.',
    es: "[grumpy] «¡Mordisqueadores!», refunfuñó la abuela Gominola. «¡Se comieron mi ventana! Ahora tendrán que hacer todas mis tareas. ¡Para siempre!» [warmly] Su lista de tareas bajaba por su tableta, hasta llegar al suelo. Barrer el piso. Lavar los platos. Revolver el dulce. Pulir las gomitas. [tired] Hansel y Gretel trabajaron toda la tarde.",
  },
  lullaby: {
    en: '[whispering] Then Gretel had a clever idea. She tapped Granny\'s smart speaker. "Play the sleepiest song!" [softly] A soft lullaby filled the cottage. Granny yawned... and yawned... and sat down in her rocking chair. Soon she was snoring. [whispering] Hansel and Gretel tiptoed out the door.',
    es: "[whispering] Entonces Gretel tuvo una idea muy lista. Tocó el altavoz inteligente de la abuela. «¡Pon la canción más dormilona!» [softly] Una canción de cuna suave llenó la casita. La abuela bostezó... y bostezó... y se sentó en su mecedora. Pronto estaba roncando. [whispering] Hansel y Gretel salieron de puntitas por la puerta.",
  },
  duck: {
    en: 'They ran until they reached a wide stream. [kindly] "Hop on!" quacked a friendly white duck, and she paddled them safely across. On the other side, Gretel\'s watch beeped. [robotic voice] "Signal found! Home is this way." [warmly] A little arrow on the map pointed through the trees.',
    es: "Corrieron hasta llegar a un arroyo ancho. [kindly] «¡Súbanse!», graznó una amable pata blanca, y los llevó nadando sanos y salvos al otro lado. Allí, el reloj de Gretel hizo bip. [robotic voice] «¡Señal encontrada! Tu casa está por aquí.» [warmly] Una flechita en el mapa señalaba entre los árboles.",
  },
  home: {
    en: '[happily] There was their house, and there was Dad, waving his flashlight! "You\'re home!" he cried, and hugged them tight. [warmly] The next morning, a little delivery drone buzzed up to the door, with a gingerbread heart from Granny Gumdrop. It said, "Sorry for being grumpy. Come for cookies, no chores!"',
    es: "[happily] ¡Ahí estaba su casa, y ahí estaba papá, saludando con su linterna! «¡Ya están en casa!», gritó, y los abrazó fuerte. [warmly] A la mañana siguiente, un pequeño dron de reparto llegó zumbando a la puerta, con un corazón de pan de jengibre de la abuela Gominola. Decía: «Perdón por ser gruñona. Vengan por galletas, ¡sin tareas!»",
  },
  moral: {
    en: "[warmly] And the moral of the story is: when you stick together and stay calm, you can find your way through anything. And always stay close to your grown-ups! The end!",
    es: "[warmly] Y la moraleja del cuento es: cuando se mantienen juntos y con calma, pueden encontrar el camino en cualquier situación. ¡Y siempre quédense cerca de sus mayores! ¡Fin!",
  },
};

const n2 = (n: number) => String(n).padStart(2, "0");
const V = (n: number) => `kids/hansel-gretel/vo${n2(n)}.mp3`;
const E = (n: number) => `kids/hansel-gretel/es${n2(n)}.mp3`;

export const SCENES: Scene[] = [
  {
    id: "title",
    label: "Title",
    vo: V(1),
    voSeconds: 2.35,
    lead: 1.6,
    tail: 1.4,
    captions: [],
    spoken: "Hansel... and Gretel.",
    es: { vo: E(1), voSeconds: 2.12, captions: [], spoken: "Hansel... y Gretel." },
  },
  {
    id: "walk",
    label: "A forest walk",
    vo: V(2),
    voSeconds: 16.04,
    lead: 0.6,
    tail: 1.2,
    captions: [
      "At the edge of a big, green forest lived two little hedgehogs, Hansel and Gretel,",
      "with their dad, a woodcutter. One sunny morning, they all went on a forest walk.",
      "Gretel filled her pockets with glow-in-the-dark pebbles.",
      "“Just in case,” she said.",
    ],
    es: {
      vo: E(2),
      voSeconds: 17.32,
      captions: [
        "A la orilla de un gran bosque verde vivían dos pequeños erizos, Hansel y Gretel,",
        "con su papá, un leñador. Una mañana soleada, salieron todos a pasear por el bosque.",
        "Gretel se llenó los bolsillos de piedritas que brillan en la oscuridad.",
        "«Por si acaso», dijo.",
      ],
    },
  },
  {
    id: "pebbles",
    label: "Glowing pebbles",
    vo: V(3),
    voSeconds: 21.08,
    lead: 0.5,
    tail: 1.3,
    captions: [
      "Deep in the woods, they chased a sparkly butterfly…",
      "and suddenly, they couldn’t see Dad anywhere! “We’re lost!” said Hansel.",
      "But Gretel had dropped her pebbles all along the path.",
      "When the moon came up, they glowed, and led them all the way home.",
      "“There you are!” cried Dad, with a great big hug.",
    ],
    es: {
      vo: E(3),
      voSeconds: 23.88,
      captions: [
        "En lo profundo del bosque, persiguieron una mariposa brillante…",
        "¡y de pronto ya no veían a papá por ninguna parte! «¡Estamos perdidos!», dijo Hansel.",
        "Pero Gretel había dejado caer sus piedritas por todo el camino.",
        "Cuando salió la luna, brillaron, y los guiaron hasta su casa.",
        "«¡Aquí están!», gritó papá, con un abrazo enorme.",
      ],
    },
  },
  {
    id: "crumbs",
    label: "Breadcrumbs",
    vo: V(4),
    voSeconds: 17.55,
    lead: 0.5,
    tail: 1.2,
    captions: [
      "The next week, they went walking again. This time, Hansel dropped breadcrumbs to mark the way.",
      "But the hungry birds gobbled up every crumb! “Thank you!” they tweeted.",
      "Gretel checked her smart watch. “No signal.”",
      "Oh dear. They were lost again.",
    ],
    es: {
      vo: E(4),
      voSeconds: 19.88,
      captions: [
        "A la semana siguiente, salieron a pasear otra vez. Esta vez, Hansel fue dejando migas de pan para marcar el camino.",
        "¡Pero los pajaritos hambrientos se comieron todas las migas! «¡Gracias!», piaron.",
        "Gretel miró su reloj inteligente. «Sin señal.»",
        "Ay, no. Se habían perdido otra vez.",
      ],
    },
  },
  {
    id: "cottage",
    label: "The gingerbread cottage",
    vo: V(5),
    voSeconds: 18.21,
    lead: 0.5,
    tail: 1.4,
    captions: [
      "Then they smelled something sweet.",
      "In a clearing stood a little cottage made of gingerbread, with a frosting roof and lollipop flowers!",
      "Hansel nibbled the windowsill.",
      "“Nibble, nibble, little mouse, who is nibbling at my house?” called a voice.",
      "The door creaked open…",
    ],
    es: {
      vo: E(5),
      voSeconds: 18.99,
      captions: [
        "Entonces olieron algo dulce.",
        "En un claro había una casita hecha de pan de jengibre, ¡con techo de glaseado y flores de paleta!",
        "Hansel mordisqueó la ventana.",
        "«Mordisquito, mordisquito, ¿quién muerde mi casita?», dijo una voz.",
        "La puerta se abrió despacito…",
      ],
    },
  },
  {
    id: "chores",
    label: "Granny Gumdrop's chores",
    vo: V(6),
    voSeconds: 20.69,
    lead: 0.5,
    tail: 1.2,
    captions: [
      "“Nibblers!” grumbled Granny Gumdrop. “You ate my windowsill!",
      "Now you must do all my chores. Forever!”",
      "Her chore list scrolled down her tablet, all the way to the floor.",
      "Sweep the floor. Wash the bowls. Stir the fudge. Polish the gumdrops.",
      "Hansel and Gretel worked all afternoon.",
    ],
    es: {
      vo: E(6),
      voSeconds: 22.44,
      captions: [
        "«¡Mordisqueadores!», refunfuñó la abuela Gominola. «¡Se comieron mi ventana!",
        "Ahora tendrán que hacer todas mis tareas. ¡Para siempre!»",
        "Su lista de tareas bajaba por su tableta, hasta llegar al suelo.",
        "Barrer el piso. Lavar los platos. Revolver el dulce. Pulir las gomitas.",
        "Hansel y Gretel trabajaron toda la tarde.",
      ],
    },
  },
  {
    id: "lullaby",
    label: "The sleepiest song",
    vo: V(7),
    voSeconds: 19.23,
    lead: 0.5,
    tail: 1.3,
    captions: [
      "Then Gretel had a clever idea. She tapped Granny’s smart speaker.",
      "“Play the sleepiest song!” A soft lullaby filled the cottage.",
      "Granny yawned… and yawned… and sat down in her rocking chair.",
      "Soon she was snoring. Hansel and Gretel tiptoed out the door.",
    ],
    es: {
      vo: E(7),
      voSeconds: 22.05,
      captions: [
        "Entonces Gretel tuvo una idea muy lista. Tocó el altavoz inteligente de la abuela.",
        "«¡Pon la canción más dormilona!» Una canción de cuna suave llenó la casita.",
        "La abuela bostezó… y bostezó… y se sentó en su mecedora.",
        "Pronto estaba roncando. Hansel y Gretel salieron de puntitas por la puerta.",
      ],
    },
  },
  {
    id: "duck",
    label: "The friendly duck",
    vo: V(8),
    voSeconds: 16.43,
    lead: 0.5,
    tail: 1.3,
    captions: [
      "They ran until they reached a wide stream.",
      "“Hop on!” quacked a friendly white duck, and she paddled them safely across.",
      "On the other side, Gretel’s watch beeped. “Signal found! Home is this way.”",
      "A little arrow on the map pointed through the trees.",
    ],
    es: {
      vo: E(8),
      voSeconds: 18.68,
      captions: [
        "Corrieron hasta llegar a un arroyo ancho.",
        "«¡Súbanse!», graznó una amable pata blanca, y los llevó nadando sanos y salvos al otro lado.",
        "Allí, el reloj de Gretel hizo bip. «¡Señal encontrada! Tu casa está por aquí.»",
        "Una flechita en el mapa señalaba entre los árboles.",
      ],
    },
  },
  {
    id: "home",
    label: "Home again",
    vo: V(9),
    voSeconds: 18.05,
    lead: 0.5,
    tail: 1.6,
    captions: [
      "There was their house, and there was Dad, waving his flashlight!",
      "“You’re home!” he cried, and hugged them tight.",
      "The next morning, a little delivery drone buzzed up to the door, with a gingerbread heart from Granny Gumdrop.",
      "It said, “Sorry for being grumpy. Come for cookies, no chores!”",
    ],
    es: {
      vo: E(9),
      voSeconds: 21.79,
      captions: [
        "¡Ahí estaba su casa, y ahí estaba papá, saludando con su linterna!",
        "«¡Ya están en casa!», gritó, y los abrazó fuerte.",
        "A la mañana siguiente, un pequeño dron de reparto llegó zumbando a la puerta, con un corazón de pan de jengibre de la abuela Gominola.",
        "Decía: «Perdón por ser gruñona. Vengan por galletas, ¡sin tareas!»",
      ],
    },
  },
  {
    id: "moral",
    label: "The moral",
    vo: V(10),
    voSeconds: 10.03,
    lead: 0.6,
    tail: 2.6,
    captions: [],
    spoken: "And the moral of the story is: when you stick together and stay calm, you can find your way through anything. And always stay close to your grown-ups! The end!",
    es: {
      vo: E(10),
      voSeconds: 10.68,
      captions: [],
      spoken: "Y la moraleja del cuento es: cuando se mantienen juntos y con calma, pueden encontrar el camino en cualquier situación. ¡Y siempre quédense cerca de sus mayores! ¡Fin!",
    },
  },
];
