/**
 * The Fox and the Stork (Aesop), 2026 spin: Finn the fox video-calls his new neighbour
 * Stella the stork to invite her to dinner, then serves his famous soup on trendy, very flat
 * plates. Her long beak just clinks on the plate. Stella invites him back by message and
 * serves berry smoothies in tall, skinny bottles; Finn's nose gets stuck (pop!) and he
 * understands how she felt. Kind ending: they both say sorry, and a little delivery robot
 * brings a picnic with a tall jar for Stella and a wide bowl for Finn.
 */

import type { StoryScene } from "../../kit";

export type SceneId = "title" | "invite" | "cook" | "dinner" | "home" | "smoothie" | "stuck" | "picnic" | "moral";

export type Scene = StoryScene & { id: SceneId };

/** What the narrator was asked to say (with ElevenLabs v4 tags), per scene. */
export const NARRATION: Record<SceneId, { en: string; es: string }> = {
  title: { en: "[warmly] The Fox... and the Stork.", es: "[warmly] El Zorro... y la Cigüeña." },
  invite: {
    en: '[warmly] In a cozy wood lived a clever fox named Finn. One evening, he video-called his new neighbour, Stella the Stork. [cheerfully] "Come to dinner tomorrow! I\'m making my famous soup!" [happily] "I\'d love to!" said Stella.',
    es: "[warmly] En un bosque acogedor vivía un zorro muy listo llamado Finn. Una tarde, le hizo una videollamada a su nueva vecina, Estela la Cigüeña. [cheerfully] «¡Ven a cenar mañana! ¡Voy a preparar mi famosa sopa!» [happily] «¡Me encantaría!», dijo Estela.",
  },
  cook: {
    en: 'Finn hummed as he cooked. He set the table with twinkly lights and his trendy new plates. They were very fancy... and very, very flat. [chuckles] He poured the soup right to the edges. "Perfect!" he said.',
    es: "Finn tarareaba mientras cocinaba. Puso la mesa con lucecitas y sus platos nuevos a la moda. Eran muy elegantes... y muy, muy planos. [chuckles] Sirvió la sopa hasta el borde. «¡Perfecto!», dijo.",
  },
  dinner: {
    en: 'Ding-dong! Stella arrived with flowers. "Dig in!" said Finn, and lap, lap, lap, he licked his plate clean. Stella tried to sip. Tap! Tap! Her long beak just clinked on the plate. [puzzled] "Not hungry?" asked Finn. [cheerfully] "More for me!"',
    es: "¡Din, don! Estela llegó con flores. «¡A comer!», dijo Finn, y lam, lam, lam, dejó su plato limpiecito. Estela intentó sorber. ¡Toc! ¡Toc! Su largo pico solo chocaba con el plato. [puzzled] «¿No tienes hambre?», preguntó Finn. [cheerfully] «¡Más para mí!»",
  },
  home: {
    en: '[sighs] Stella went home with a rumbly tummy. [thoughtfully] Then she had an idea. She sent Finn a message: "Come to my house tomorrow. I\'m making smoothies!" [playfully] And she smiled a little smile.',
    es: "[sighs] Estela volvió a casa con la pancita rugiendo. [thoughtfully] Entonces tuvo una idea. Le mandó un mensaje a Finn: «Ven a mi casa mañana. ¡Voy a preparar batidos!» [playfully] Y sonrió una sonrisita.",
  },
  smoothie: {
    en: 'The next evening, Finn hurried to Stella\'s house by the pond. It smelled of berries and honey! Stella poured the smoothies into two tall, skinny bottles. "Cheers!" she said, and sip, sip, sip, she drank hers right up.',
    es: "A la tarde siguiente, Finn llegó corriendo a la casa de Estela, junto al estanque. ¡Olía a moras y a miel! Estela sirvió los batidos en dos botellas altas y delgaditas. «¡Salud!», dijo, y sorbo, sorbo, sorbo, se tomó el suyo enterito.",
  },
  stuck: {
    en: 'Finn tried to drink. But his nose was too wide! He tilted the bottle this way, and that way... [laughs] Oops! His nose got stuck! Pop! "Not thirsty?" asked Stella. Finn\'s ears drooped. [softly] "Oh," he said. "Now I know how you felt."',
    es: "Finn intentó beber. ¡Pero su hocico era demasiado ancho! Inclinó la botella para un lado, y para el otro... [laughs] ¡Uy! ¡Se le atoró el hocico! ¡Pop! «¿No tienes sed?», preguntó Estela. Finn bajó las orejas. [softly] «Ah», dijo. «Ahora sé cómo te sentiste.»",
  },
  picnic: {
    en: '[warmly] "I\'m sorry, Stella," said Finn. "I only thought about my plates, not about your beak." "And I\'m sorry I tricked you back," said Stella. So, the next weekend, a little delivery robot brought them a picnic, with a tall jar for Stella and a wide bowl for Finn. [happily] Yum!',
    es: "[warmly] «Perdóname, Estela», dijo Finn. «Solo pensé en mis platos, y no en tu pico.» «Y perdóname tú por devolverte la broma», dijo Estela. Así que, el fin de semana siguiente, un pequeño robot de reparto les trajo un pícnic, con un frasco alto para Estela y un tazón ancho para Finn. [happily] ¡Qué rico!",
  },
  moral: {
    en: "[warmly] And the moral of the story is: treat others the way you'd like to be treated. And when friends come over, make sure everyone can join in! The end!",
    es: "[warmly] Y la moraleja del cuento es: trata a los demás como te gustaría que te trataran. ¡Y cuando vengan amigos, asegúrate de que todos puedan participar! ¡Fin!",
  },
};

const n2 = (n: number) => String(n).padStart(2, "0");
const V = (n: number) => `kids/fox-stork/vo${n2(n)}.mp3`;
const E = (n: number) => `kids/fox-stork/es${n2(n)}.mp3`;

export const SCENES: Scene[] = [
  {
    id: "title",
    label: "Title",
    vo: V(1),
    voSeconds: 2.59,
    lead: 1.6,
    tail: 1.4,
    captions: [],
    spoken: "The Fox... and the Stork.",
    es: { vo: E(1), voSeconds: 2.69, captions: [], spoken: "El Zorro... y la Cigüeña." },
  },
  {
    id: "invite",
    label: "The video call",
    vo: V(2),
    voSeconds: 12.83,
    lead: 0.6,
    tail: 1.2,
    captions: [
      "In a cozy wood lived a clever fox named Finn.",
      "One evening, he video-called his new neighbour, Stella the Stork.",
      "“Come to dinner tomorrow! I’m making my famous soup!”",
      "“I’d love to!” said Stella.",
    ],
    es: {
      vo: E(2),
      voSeconds: 15.57,
      captions: [
        "En un bosque acogedor vivía un zorro muy listo llamado Finn.",
        "Una tarde, le hizo una videollamada a su nueva vecina, Estela la Cigüeña.",
        "«¡Ven a cenar mañana! ¡Voy a preparar mi famosa sopa!»",
        "«¡Me encantaría!», dijo Estela.",
      ],
    },
  },
  {
    id: "cook",
    label: "Very flat plates",
    vo: V(3),
    voSeconds: 14.45,
    lead: 0.5,
    tail: 1.2,
    captions: [
      "Finn hummed as he cooked.",
      "He set the table with twinkly lights and his trendy new plates.",
      "They were very fancy… and very, very flat.",
      "He poured the soup right to the edges. “Perfect!” he said.",
    ],
    es: {
      vo: E(3),
      voSeconds: 14.84,
      captions: [
        "Finn tarareaba mientras cocinaba.",
        "Puso la mesa con lucecitas y sus platos nuevos a la moda.",
        "Eran muy elegantes… y muy, muy planos.",
        "Sirvió la sopa hasta el borde. «¡Perfecto!», dijo.",
      ],
    },
  },
  {
    id: "dinner",
    label: "Soup on a flat plate",
    vo: V(4),
    voSeconds: 17.63,
    lead: 0.5,
    tail: 1.3,
    captions: [
      "Ding-dong! Stella arrived with flowers.",
      "“Dig in!” said Finn, and lap, lap, lap, he licked his plate clean.",
      "Stella tried to sip. Tap! Tap! Her long beak just clinked on the plate.",
      "“Not hungry?” asked Finn. “More for me!”",
    ],
    es: {
      vo: E(4),
      voSeconds: 18.52,
      captions: [
        "¡Din, don! Estela llegó con flores.",
        "«¡A comer!», dijo Finn, y lam, lam, lam, dejó su plato limpiecito.",
        "Estela intentó sorber. ¡Toc! ¡Toc! Su largo pico solo chocaba con el plato.",
        "«¿No tienes hambre?», preguntó Finn. «¡Más para mí!»",
      ],
    },
  },
  {
    id: "home",
    label: "Stella's idea",
    vo: V(5),
    voSeconds: 12.93,
    lead: 0.5,
    tail: 1.2,
    captions: [
      "Stella went home with a rumbly tummy. Then she had an idea.",
      "She sent Finn a message: “Come to my house tomorrow. I’m making smoothies!”",
      "And she smiled a little smile.",
    ],
    es: {
      vo: E(5),
      voSeconds: 13.32,
      captions: [
        "Estela volvió a casa con la pancita rugiendo. Entonces tuvo una idea.",
        "Le mandó un mensaje a Finn: «Ven a mi casa mañana. ¡Voy a preparar batidos!»",
        "Y sonrió una sonrisita.",
      ],
    },
  },
  {
    id: "smoothie",
    label: "Tall, skinny bottles",
    vo: V(6),
    voSeconds: 15.49,
    lead: 0.5,
    tail: 1.2,
    captions: [
      "The next evening, Finn hurried to Stella’s house by the pond.",
      "It smelled of berries and honey!",
      "Stella poured the smoothies into two tall, skinny bottles.",
      "“Cheers!” she said, and sip, sip, sip, she drank hers right up.",
    ],
    es: {
      vo: E(6),
      voSeconds: 18.13,
      captions: [
        "A la tarde siguiente, Finn llegó corriendo a la casa de Estela, junto al estanque.",
        "¡Olía a moras y a miel!",
        "Estela sirvió los batidos en dos botellas altas y delgaditas.",
        "«¡Salud!», dijo, y sorbo, sorbo, sorbo, se tomó el suyo enterito.",
      ],
    },
  },
  {
    id: "stuck",
    label: "Nose stuck!",
    vo: V(7),
    voSeconds: 19.57,
    lead: 0.5,
    tail: 1.3,
    captions: [
      "Finn tried to drink. But his nose was too wide!",
      "He tilted the bottle this way, and that way…",
      "Oops! His nose got stuck! Pop!",
      "“Not thirsty?” asked Stella. Finn’s ears drooped.",
      "“Oh,” he said. “Now I know how you felt.”",
    ],
    es: {
      vo: E(7),
      voSeconds: 19.72,
      captions: [
        "Finn intentó beber. ¡Pero su hocico era demasiado ancho!",
        "Inclinó la botella para un lado, y para el otro…",
        "¡Uy! ¡Se le atoró el hocico! ¡Pop!",
        "«¿No tienes sed?», preguntó Estela. Finn bajó las orejas.",
        "«Ah», dijo. «Ahora sé cómo te sentiste.»",
      ],
    },
  },
  {
    id: "picnic",
    label: "A picnic for everyone",
    vo: V(8),
    voSeconds: 18.99,
    lead: 0.5,
    tail: 1.6,
    captions: [
      "“I’m sorry, Stella,” said Finn. “I only thought about my plates, not about your beak.”",
      "“And I’m sorry I tricked you back,” said Stella.",
      "So, the next weekend, a little delivery robot brought them a picnic,",
      "with a tall jar for Stella and a wide bowl for Finn. Yum!",
    ],
    es: {
      vo: E(8),
      voSeconds: 20.11,
      captions: [
        "«Perdóname, Estela», dijo Finn. «Solo pensé en mis platos, y no en tu pico.»",
        "«Y perdóname tú por devolverte la broma», dijo Estela.",
        "Así que, el fin de semana siguiente, un pequeño robot de reparto les trajo un pícnic,",
        "con un frasco alto para Estela y un tazón ancho para Finn. ¡Qué rico!",
      ],
    },
  },
  {
    id: "moral",
    label: "The moral",
    vo: V(9),
    voSeconds: 9.17,
    lead: 0.6,
    tail: 2.6,
    captions: [],
    spoken: "And the moral of the story is: treat others the way you’d like to be treated. And when friends come over, make sure everyone can join in! The end!",
    es: {
      vo: E(9),
      voSeconds: 9.8,
      captions: [],
      spoken: "Y la moraleja del cuento es: trata a los demás como te gustaría que te trataran. ¡Y cuando vengan amigos, asegúrate de que todos puedan participar! ¡Fin!",
    },
  },
];
