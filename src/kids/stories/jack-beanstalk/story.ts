/**
 * Jack and the Beanstalk (English folk tale), 2026 spin: Jack is a little squirrel on a tiny
 * farm with an empty fridge. He swaps Daisy the cow (who trots off happily to a sunny farm) for
 * five magic beans from a twinkly old badger. The beanstalk grows past the clouds; Jack climbs
 * in his helmet until his step-counter watch beeps "Ten thousand steps!". In the cloud castle a
 * bus-sized robot vacuum zooms about, and a golden hen and a self-playing harp sit on the table.
 * The giant (a big, grumpy, lonely elephant) eats pancakes and snores; the hen and harp ask Jack
 * to take them to the sunshine. Gentle ending: the beanstalk bends and sets the giant down on the
 * grass, he says sorry, and he becomes the family's Sunday-pancakes neighbour. Nobody falls.
 */

import type { StoryScene } from "../../kit";

export type SceneId = "title" | "farm" | "beans" | "grow" | "castle" | "giant" | "escape" | "friends" | "moral";

export type Scene = StoryScene & { id: SceneId };

const n2 = (n: number) => String(n).padStart(2, "0");
const V = (n: number) => `kids/jack-beanstalk/vo${n2(n)}.mp3`;
const E = (n: number) => `kids/jack-beanstalk/es${n2(n)}.mp3`;

export const SCENES: Scene[] = [
  {
    id: "title",
    label: "Title",
    vo: V(1),
    voSeconds: 2.77,
    lead: 1.6,
    tail: 1.4,
    captions: [],
    spoken: "Jack... and the Beanstalk.",
    es: { vo: E(1), voSeconds: 3.08, captions: [], spoken: "Juan... y los Frijoles Mágicos." },
  },
  {
    id: "farm",
    label: "The tiny farm",
    vo: V(2),
    voSeconds: 15.39,
    lead: 0.6,
    tail: 1.2,
    captions: [
      "Once upon a time, a little squirrel named Jack",
      "lived on a tiny farm with his mum and Daisy the cow.",
      "But the fridge was nearly empty.",
      "“Jack,” said Mum, “please take Daisy to the market,",
      "and sell her for a good price.”",
    ],
    es: {
      vo: E(2),
      voSeconds: 17.08,
      captions: [
        "Había una vez una ardillita llamada Juan,",
        "que vivía en una granja chiquita con su mamá y con Margarita, la vaca.",
        "Pero el refrigerador estaba casi vacío.",
        "«Juan», dijo Mamá, «por favor, lleva a Margarita al mercado",
        "y véndela a buen precio.»",
      ],
    },
  },
  {
    id: "beans",
    label: "Five magic beans",
    vo: V(3),
    voSeconds: 20.35,
    lead: 0.5,
    tail: 1.2,
    captions: [
      "On the way, Jack met a twinkly old badger with a little seed cart.",
      "“I’ll swap you five magic beans for your cow!”",
      "“Deal!” said Jack.",
      "Daisy trotted off happily to the badger’s sunny farm.",
      "But Mum just sighed.",
      "“Beans? Oh, Jack!” And she tossed them out the window.",
    ],
    es: {
      vo: E(3),
      voSeconds: 22.83,
      captions: [
        "En el camino, Juan conoció a un viejo tejón muy sonriente con un carrito de semillas.",
        "«¡Te cambio cinco frijoles mágicos por tu vaca!»",
        "«¡Trato hecho!», dijo Juan.",
        "Margarita se fue trotando feliz a la granja soleada del tejón.",
        "Pero Mamá solo suspiró.",
        "«¿Frijoles? ¡Ay, Juan!» Y los tiró por la ventana.",
      ],
    },
  },
  {
    id: "grow",
    label: "Up, up, up!",
    vo: V(4),
    voSeconds: 15.39,
    lead: 0.5,
    tail: 1.2,
    captions: [
      "That night, the beans began to glow…",
      "By morning, a giant beanstalk stretched up, up, up, past the clouds!",
      "Jack put on his helmet and climbed and climbed,",
      "until his step-counter watch beeped: “Ten thousand steps!”",
    ],
    es: {
      vo: E(4),
      voSeconds: 17.4,
      captions: [
        "Esa noche, los frijoles empezaron a brillar…",
        "¡Por la mañana, una mata de frijol gigante",
        "subía, y subía, y subía, más allá de las nubes!",
        "Juan se puso su casco y trepó y trepó,",
        "hasta que su reloj contador de pasos pitó: «¡Diez mil pasos!»",
      ],
    },
  },
  {
    id: "castle",
    label: "The cloud castle",
    vo: V(5),
    voSeconds: 13.71,
    lead: 0.5,
    tail: 1.3,
    captions: [
      "At the top stood a castle as big as a mountain.",
      "Vroom! A robot vacuum as big as a bus zoomed by.",
      "On the table sat a golden hen,",
      "and a little harp that played songs all by itself.",
    ],
    es: {
      vo: E(5),
      voSeconds: 15.8,
      captions: [
        "Arriba había un castillo tan grande como una montaña.",
        "¡Brrrum! Una aspiradora robot tan grande como un autobús pasó zumbando.",
        "Sobre la mesa había una gallina de oro,",
        "y un arpa pequeñita que tocaba canciones ella sola.",
      ],
    },
  },
  {
    id: "giant",
    label: "Fee-fi-fo-fum!",
    vo: V(6),
    voSeconds: 18.52,
    lead: 0.5,
    tail: 1.3,
    captions: [
      "Thump! Thump! The giant was coming home!",
      "Jack hid inside a teacup.",
      "“Fee-fi-fo-fum! Who’s been nibbling my crumbs?”",
      "The giant ate a mountain of pancakes,",
      "asked the harp for a sleepy song,",
      "and soon… he was snoring.",
    ],
    es: {
      vo: E(6),
      voSeconds: 18.76,
      captions: [
        "¡Pum! ¡Pum! ¡El gigante volvía a casa!",
        "Juan se escondió dentro de una taza de té.",
        "«¡Fi, fai, fo, fum! ¿Quién se comió mis migas, a ver, quién?»",
        "El gigante se comió una montaña de panqueques,",
        "le pidió al arpa una canción de cuna,",
        "y pronto… estaba roncando.",
      ],
    },
  },
  {
    id: "escape",
    label: "Whoosh!",
    vo: V(7),
    voSeconds: 18.76,
    lead: 0.5,
    tail: 1.3,
    captions: [
      "“Psst, Jack!” clucked the golden hen. “Take us with you!",
      "The giant never lets us see the sunshine!”",
      "So Jack tucked them in his backpack and ran.",
      "But the harp sang out, “La-la-la!”",
      "The giant woke up! “Hey! Come back!”",
      "Jack slid down the beanstalk, whoosh!",
    ],
    es: {
      vo: E(7),
      voSeconds: 20.19,
      captions: [
        "«¡Psst, Juan!», cloqueó la gallina de oro. «¡Llévanos contigo!",
        "¡El gigante nunca nos deja ver el sol!»",
        "Así que Juan las guardó en su mochila y corrió.",
        "Pero el arpa cantó: «¡La, la, la!»",
        "¡El gigante se despertó! «¡Oigan! ¡Vuelvan!»",
        "Juan se deslizó por la mata de frijol, ¡fiuuu!",
      ],
    },
  },
  {
    id: "friends",
    label: "A new neighbour",
    vo: V(8),
    voSeconds: 23.95,
    lead: 0.5,
    tail: 1.6,
    captions: [
      "The giant climbed down after them. The beanstalk wobbled…",
      "and bent down gently, setting him on the grass. Bump!",
      "“I’m sorry,” said the giant. “I was just lonely up there.”",
      "“Then come and be our neighbour!” said Mum.",
      "So the hen laid golden eggs for the whole village,",
      "the harp played at every party,",
      "and the giant came for pancakes every Sunday.",
    ],
    es: {
      vo: E(8),
      voSeconds: 27.79,
      captions: [
        "El gigante bajó detrás de ellos. La mata de frijol se tambaleó…",
        "y se dobló con cuidado, hasta dejarlo sobre el pasto. ¡Pum!",
        "«Perdón», dijo el gigante. «Es que allá arriba me sentía muy solo.»",
        "«¡Entonces ven a ser nuestro vecino!», dijo Mamá.",
        "Y así, la gallina puso huevos de oro para todo el pueblo,",
        "el arpa tocó en cada fiesta,",
        "y el gigante venía a comer panqueques todos los domingos.",
      ],
    },
  },
  {
    id: "moral",
    label: "The moral",
    vo: V(9),
    voSeconds: 10.27,
    lead: 0.6,
    tail: 2.6,
    captions: [],
    spoken: "And the moral of the story is: being brave is good, but being kind is even better. And sometimes, a grumpy neighbour just needs a friend! The end!",
    es: {
      vo: E(9),
      voSeconds: 10.92,
      captions: [],
      spoken: "Y la moraleja del cuento es: ser valiente está muy bien, pero ser amable es todavía mejor. ¡Y a veces, un vecino gruñón solo necesita un amigo! ¡Fin!",
    },
  },
];
