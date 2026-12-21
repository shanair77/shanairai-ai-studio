/**
 * The Little Red Hen (English folk tale), 2026 spin: the Hen grows wheat in her rooftop
 * garden in the big city. Each time she asks for help in the group chat (or down the
 * stairs), her friends Cat, Dog and Duck are busy with a video game on their sofa: "Not I!"
 * Her solar sprinkler waters the wheat, she pedals her cargo bike to the mill, and she
 * bakes a pizza in the rooftop oven. When the smell floats downstairs, everyone wants to
 * help eat it. She shares the first pizza with her three chicks; the friends say sorry, and
 * next spring they all help, make the biggest pizza on the rooftop, and play the game together.
 */

import type { StoryScene } from "../../kit";

export type SceneId = "title" | "rooftop" | "plant" | "grow" | "bake" | "smell" | "share" | "together" | "moral";

export type Scene = StoryScene & { id: SceneId };

/** What the narrator was asked to say (with ElevenLabs v4 tags), per scene. */
export const NARRATION: Record<SceneId, { en: string; es: string }> = {
  title: { en: "[warmly] The Little Red Hen.", es: "[warmly] La Gallinita Roja." },
  rooftop: {
    en: "[warmly] High up on a sunny rooftop in the big city, there was a little garden. It belonged to the Little Red Hen and her three little chicks. Her friends, Cat, Dog and Duck, lived downstairs, and they loved playing video games on their comfy sofa.",
    es: "[warmly] En lo alto de una azotea soleada de la gran ciudad, había un pequeño huerto. Era de la Gallinita Roja y sus tres pollitos. Sus amigos, el Gato, el Perro y el Pato, vivían abajo, y les encantaba jugar videojuegos en su sofá.",
  },
  plant: {
    en: 'One morning, the Hen found some wheat seeds. She sent a message to the group chat: "Who will help me plant these seeds?" [lazily] "Not I," said the Cat. "Not I," said the Dog. "Not I," quacked the Duck. [cheerfully] "Then I\'ll do it myself," said the Little Red Hen. And she did!',
    es: "Una mañana, la Gallinita encontró unas semillas de trigo. Mandó un mensaje al chat del grupo: «¿Quién me ayuda a sembrar estas semillas?» [lazily] «Yo no», dijo el Gato. «Yo no», dijo el Perro. «Yo no», graznó el Pato. [cheerfully] «Entonces lo haré yo misma», dijo la Gallinita Roja. ¡Y así lo hizo!",
  },
  grow: {
    en: 'Her little solar sprinkler watered the seeds every day, and the wheat grew tall and golden. "Who will help me cut the wheat?" called the Hen down the stairs. "Not I! We\'re on level ten!" said the friends. [chuckles] So the Hen snipped the wheat all by herself, snip, snip, snip!',
    es: "Su pequeño aspersor solar regaba las semillas todos los días, y el trigo creció alto y dorado. «¿Quién me ayuda a cortar el trigo?», preguntó la Gallinita por la escalera. «¡Yo no! ¡Vamos en el nivel diez!», dijeron los amigos. [chuckles] Así que la Gallinita cortó el trigo ella solita, ¡chas, chas, chas!",
  },
  bake: {
    en: 'She pedaled her cargo bike to the mill, and came home with a sack of soft flour. Then she had a yummy idea: pizza! "Who will help me make the dough?" [yawning] "Not I," yawned the friends. So she mixed and kneaded, added tomato and cheese, and slid it into the rooftop oven.',
    es: "Pedaleó en su bici de carga hasta el molino, y volvió a casa con un saco de harina suavecita. Entonces tuvo una idea deliciosa: ¡pizza! «¿Quién me ayuda a hacer la masa?» [yawning] «Yo no», bostezaron los amigos. Así que ella mezcló y amasó, le puso tomate y queso, y la metió en el horno de la azotea.",
  },
  smell: {
    en: '[dreamily] Mmm! The smell of hot pizza floated all the way downstairs. The game was paused. Up the stairs came Cat, Dog and Duck. "Who will help me eat this pizza?" asked the Hen. [excitedly] "I will!" "I will!" "I will!"',
    es: "[dreamily] ¡Mmm! El olor a pizza calentita bajó por toda la escalera. Pausaron el juego. Por la escalera subieron el Gato, el Perro y el Pato. «¿Quién me ayuda a comer esta pizza?», preguntó la Gallinita. [excitedly] «¡Yo!» «¡Yo!» «¡Yo!»",
  },
  share: {
    en: '[gently] "Hmm," said the Hen. "Who helped me plant? Who helped me cut? Who helped me bake?" The friends looked down at their feet. [softly] "Not us," whispered the Duck. So the Hen shared the pizza with her three little chicks. "We\'re sorry," said the friends. "Next time, we\'ll help!"',
    es: "[gently] «Mmm», dijo la Gallinita. «¿Quién me ayudó a sembrar? ¿Quién me ayudó a cortar? ¿Quién me ayudó a hornear?» Los amigos se miraron las patas. [softly] «Nosotros no», susurró el Pato. Así que la Gallinita compartió la pizza con sus tres pollitos. «Lo sentimos», dijeron los amigos. «¡La próxima vez, te ayudaremos!»",
  },
  together: {
    en: "[happily] And they did! In the spring, they all worked together. Cat planted, Dog watered, and Duck snipped the wheat. Their next pizza was the biggest, yummiest pizza on the whole rooftop, with a slice for everyone! And after, they all played the game together.",
    es: "[happily] ¡Y así fue! En la primavera, todos trabajaron juntos. El Gato sembró, el Perro regó y el Pato cortó el trigo. ¡Su siguiente pizza fue la más grande y rica de toda la azotea, con una porción para cada uno! Y después, todos jugaron juntos al videojuego.",
  },
  moral: {
    en: "[warmly] And the moral of the story is: if you want to share the treat, help with the work. And when everyone pitches in, there's more fun for all! The end!",
    es: "[warmly] Y la moraleja del cuento es: si quieres compartir el premio, ayuda con el trabajo. ¡Y cuando todos ayudan, hay más diversión para todos! ¡Fin!",
  },
};

const n2 = (n: number) => String(n).padStart(2, "0");
const V = (n: number) => `kids/little-red-hen/vo${n2(n)}.mp3`;
const E = (n: number) => `kids/little-red-hen/es${n2(n)}.mp3`;

export const SCENES: Scene[] = [
  {
    id: "title",
    label: "Title",
    vo: V(1),
    voSeconds: 1.96,
    lead: 1.6,
    tail: 1.6,
    captions: [],
    spoken: "The Little Red Hen.",
    es: { vo: E(1), voSeconds: 1.96, captions: [], spoken: "La Gallinita Roja." },
  },
  {
    id: "rooftop",
    label: "The rooftop garden",
    vo: V(2),
    voSeconds: 15.39,
    lead: 0.6,
    tail: 1.2,
    captions: [
      "High up on a sunny rooftop in the big city, there was a little garden.",
      "It belonged to the Little Red Hen and her three little chicks.",
      "Her friends, Cat, Dog and Duck, lived downstairs,",
      "and they loved playing video games on their comfy sofa.",
    ],
    es: {
      vo: E(2),
      voSeconds: 15.49,
      captions: [
        "En lo alto de una azotea soleada de la gran ciudad, había un pequeño huerto.",
        "Era de la Gallinita Roja y sus tres pollitos.",
        "Sus amigos, el Gato, el Perro y el Pato, vivían abajo,",
        "y les encantaba jugar videojuegos en su sofá.",
      ],
    },
  },
  {
    id: "plant",
    label: "Who will help me plant?",
    vo: V(3),
    voSeconds: 18.05,
    lead: 0.5,
    tail: 1.2,
    captions: [
      "One morning, the Hen found some wheat seeds.",
      "She sent a message to the group chat: “Who will help me plant these seeds?”",
      "“Not I,” said the Cat. “Not I,” said the Dog. “Not I,” quacked the Duck.",
      "“Then I’ll do it myself,” said the Little Red Hen. And she did!",
    ],
    es: {
      vo: E(3),
      voSeconds: 19.41,
      captions: [
        "Una mañana, la Gallinita encontró unas semillas de trigo.",
        "Mandó un mensaje al chat del grupo: «¿Quién me ayuda a sembrar estas semillas?»",
        "«Yo no», dijo el Gato. «Yo no», dijo el Perro. «Yo no», graznó el Pato.",
        "«Entonces lo haré yo misma», dijo la Gallinita Roja. ¡Y así lo hizo!",
      ],
    },
  },
  {
    id: "grow",
    label: "Level ten!",
    vo: V(4),
    voSeconds: 18.36,
    lead: 0.5,
    tail: 1.2,
    captions: [
      "Her little solar sprinkler watered the seeds every day,",
      "and the wheat grew tall and golden.",
      "“Who will help me cut the wheat?” called the Hen down the stairs.",
      "“Not I! We’re on level ten!” said the friends.",
      "So the Hen snipped the wheat all by herself, snip, snip, snip!",
    ],
    es: {
      vo: E(4),
      voSeconds: 21.16,
      captions: [
        "Su pequeño aspersor solar regaba las semillas todos los días,",
        "y el trigo creció alto y dorado.",
        "«¿Quién me ayuda a cortar el trigo?», preguntó la Gallinita por la escalera.",
        "«¡Yo no! ¡Vamos en el nivel diez!», dijeron los amigos.",
        "Así que la Gallinita cortó el trigo ella solita, ¡chas, chas, chas!",
      ],
    },
  },
  {
    id: "bake",
    label: "To the mill, then pizza",
    vo: V(5),
    voSeconds: 19.49,
    lead: 0.5,
    tail: 1.3,
    captions: [
      "She pedaled her cargo bike to the mill, and came home with a sack of soft flour.",
      "Then she had a yummy idea: pizza!",
      "“Who will help me make the dough?” “Not I,” yawned the friends.",
      "So she mixed and kneaded, added tomato and cheese, and slid it into the rooftop oven.",
    ],
    es: {
      vo: E(5),
      voSeconds: 22.67,
      captions: [
        "Pedaleó en su bici de carga hasta el molino, y volvió a casa con un saco de harina suavecita.",
        "Entonces tuvo una idea deliciosa: ¡pizza!",
        "«¿Quién me ayuda a hacer la masa?» «Yo no», bostezaron los amigos.",
        "Así que ella mezcló y amasó, le puso tomate y queso, y la metió en el horno de la azotea.",
      ],
    },
  },
  {
    id: "smell",
    label: "I will!",
    vo: V(6),
    voSeconds: 15.8,
    lead: 0.5,
    tail: 1.3,
    captions: [
      "Mmm! The smell of hot pizza floated all the way downstairs.",
      "The game was paused. Up the stairs came Cat, Dog and Duck.",
      "“Who will help me eat this pizza?” asked the Hen.",
      "“I will!” “I will!” “I will!”",
    ],
    es: {
      vo: E(6),
      voSeconds: 15.88,
      captions: [
        "¡Mmm! El olor a pizza calentita bajó por toda la escalera.",
        "Pausaron el juego. Por la escalera subieron el Gato, el Perro y el Pato.",
        "«¿Quién me ayuda a comer esta pizza?», preguntó la Gallinita.",
        "«¡Yo!» «¡Yo!» «¡Yo!»",
      ],
    },
  },
  {
    id: "share",
    label: "Who helped?",
    vo: V(7),
    voSeconds: 18.99,
    lead: 0.5,
    tail: 1.3,
    captions: [
      "“Hmm,” said the Hen. “Who helped me plant? Who helped me cut? Who helped me bake?”",
      "The friends looked down at their feet. “Not us,” whispered the Duck.",
      "So the Hen shared the pizza with her three little chicks.",
      "“We’re sorry,” said the friends. “Next time, we’ll help!”",
    ],
    es: {
      vo: E(7),
      voSeconds: 21.32,
      captions: [
        "«Mmm», dijo la Gallinita. «¿Quién me ayudó a sembrar? ¿Quién me ayudó a cortar? ¿Quién me ayudó a hornear?»",
        "Los amigos se miraron las patas. «Nosotros no», susurró el Pato.",
        "Así que la Gallinita compartió la pizza con sus tres pollitos.",
        "«Lo sentimos», dijeron los amigos. «¡La próxima vez, te ayudaremos!»",
      ],
    },
  },
  {
    id: "together",
    label: "All together",
    vo: V(8),
    voSeconds: 16.59,
    lead: 0.5,
    tail: 1.6,
    captions: [
      "And they did! In the spring, they all worked together.",
      "Cat planted, Dog watered, and Duck snipped the wheat.",
      "Their next pizza was the biggest, yummiest pizza on the whole rooftop, with a slice for everyone!",
      "And after, they all played the game together.",
    ],
    es: {
      vo: E(8),
      voSeconds: 17.32,
      captions: [
        "¡Y así fue! En la primavera, todos trabajaron juntos.",
        "El Gato sembró, el Perro regó y el Pato cortó el trigo.",
        "¡Su siguiente pizza fue la más grande y rica de toda la azotea, con una porción para cada uno!",
        "Y después, todos jugaron juntos al videojuego.",
      ],
    },
  },
  {
    id: "moral",
    label: "The moral",
    vo: V(9),
    voSeconds: 9.4,
    lead: 0.6,
    tail: 2.6,
    captions: [],
    spoken: "And the moral of the story is: if you want to share the treat, help with the work. And when everyone pitches in, there’s more fun for all! The end!",
    es: {
      vo: E(9),
      voSeconds: 9.64,
      captions: [],
      spoken: "Y la moraleja del cuento es: si quieres compartir el premio, ayuda con el trabajo. ¡Y cuando todos ayudan, hay más diversión para todos! ¡Fin!",
    },
  },
];
