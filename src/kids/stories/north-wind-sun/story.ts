/**
 * The North Wind and the Sun (Aesop), 2026 spin: high above a busy city park, the North Wind
 * and the Sun argue about who is strongest. Rosie, a little red panda on an e-scooter in her
 * favourite hoodie, is the test: whoever gets her to take off her hoodie wins. The Wind blows
 * (her smart watch beeps "Very windy!") and she zips up tighter; the Sun shines gently, the
 * park kiosk's solar panels light up, Rosie parks at the solar charging bench and takes her
 * hoodie off. Kind ending: the Wind learns to be gentle and helps everyone fly their kites.
 */

import type { StoryScene } from "../../kit";

export type SceneId = "title" | "sky" | "rosie" | "blow" | "tight" | "sun" | "hoodie" | "kites" | "moral";

export type Scene = StoryScene & { id: SceneId };

/** What the narrator is asked to say (with ElevenLabs v4 tags), per scene. */
export const NARRATION: Record<SceneId, { en: string; es: string }> = {
  title: { en: "[warmly] The North Wind... and the Sun.", es: "[warmly] El Viento del Norte... y el Sol." },
  sky: {
    en: '[warmly] High above a busy city park, the North Wind and the Sun were having a little argument. [blustery] "I\'m the strongest!" huffed the North Wind. [cheerfully] "Hmm, are you sure?" smiled the Sun. "Let\'s have a friendly contest!"',
    es: "[warmly] En lo alto de un parque de la ciudad, el Viento del Norte y el Sol tenían una pequeña discusión. [blustery] «¡Yo soy el más fuerte!», resopló el Viento del Norte. [cheerfully] «Mmm, ¿estás seguro?», sonrió el Sol. «¡Hagamos un concurso amistoso!»",
  },
  rosie: {
    en: 'Down below, a little red panda named Rosie came zooming along on her e-scooter, snug and cozy in her favourite hoodie. "Whoever can get Rosie to take off her hoodie," said the Sun, "is the winner!" [confidently] "Easy peasy!" said the North Wind.',
    es: "Allá abajo, una pequeña panda roja llamada Rosi venía zumbando en su scooter eléctrico, calentita y cómoda en su sudadera favorita. «Quien logre que Rosi se quite la sudadera», dijo el Sol, «¡gana!» [confidently] «¡Pan comido!», dijo el Viento del Norte.",
  },
  blow: {
    en: 'The North Wind took a great big breath and blew. [dramatically] Whoooosh! Leaves swirled, a kite zipped away, and hats went flying! Rosie\'s smart watch beeped. [robotic voice] "Brrr! Very windy!"',
    es: "El Viento del Norte tomó una gran bocanada de aire y sopló. [dramatically] ¡Fiuuuuu! Las hojas giraban, una cometa salió volando, ¡y los sombreros también! El reloj inteligente de Rosi hizo bip. [robotic voice] «¡Brrr! ¡Mucho viento!»",
  },
  tight: {
    en: 'But Rosie didn\'t take off her hoodie. She pulled up her hood, zipped it right up to her nose, and held on tight. The harder the North Wind blew, the tighter she hugged it. [panting] At last, the North Wind ran out of puff. "Phew... I give up!"',
    es: "Pero Rosi no se quitó la sudadera. Se puso la capucha, subió el cierre hasta la nariz, y se agarró fuerte. Mientras más soplaba el Viento del Norte, más fuerte la abrazaba ella. [panting] Al final, al Viento del Norte se le acabó el aire. «Uf... ¡me rindo!»",
  },
  sun: {
    en: '[warmly] Then it was the Sun\'s turn. She didn\'t push, and she didn\'t shout. She just peeked out from behind a cloud and shone, soft and warm. On the park kiosk, the solar panels lit up, one by one. Rosie\'s watch beeped. [robotic voice] "Sunny and warm!"',
    es: "[warmly] Entonces le tocó al Sol. No empujó, y no gritó. Solo se asomó detrás de una nube y brilló, suave y calientito. En el quiosco del parque, los paneles solares se encendieron, uno por uno. El reloj de Rosi hizo bip. [robotic voice] «¡Soleado y templado!»",
  },
  hoodie: {
    en: 'Rosie parked her scooter at the sunny charging bench. [happily] "Ahh, that\'s nice," she sighed. She unzipped her hoodie... and took it off! She tied it round her waist and sat in the sunshine, sipping cool lemonade.',
    es: "Rosi estacionó su scooter en la banca soleada para cargarlo. [happily] «Ahh, qué rico», suspiró. Se bajó el cierre de la sudadera... ¡y se la quitó! Se la amarró a la cintura y se sentó al sol, tomando una limonada fresquita.",
  },
  kites: {
    en: '[laughing] "You win!" puffed the North Wind. "But how?" [warmly] "I was gentle," said the Sun. So the North Wind tried being gentle too. He blew a soft, happy breeze, and helped everyone in the park fly their kites up high.',
    es: "[laughing] «¡Ganaste!», resopló el Viento del Norte. «¿Pero cómo?» [warmly] «Fui suave y amable», dijo el Sol. Así que el Viento del Norte también probó ser suave. Sopló una brisa suave y alegre, y ayudó a todos en el parque a volar sus cometas bien alto.",
  },
  moral: {
    en: "[warmly] And the moral of the story is: gentle and kind works better than rough and tough. A warm smile can do what huffing and puffing can't! The end!",
    es: "[warmly] Y la moraleja del cuento es: ser suave y amable funciona mejor que ser brusco. ¡Una sonrisa cálida logra lo que los soplidos no pueden! ¡Fin!",
  },
};

const n2 = (n: number) => String(n).padStart(2, "0");
const V = (n: number) => `kids/north-wind-sun/vo${n2(n)}.mp3`;
const E = (n: number) => `kids/north-wind-sun/es${n2(n)}.mp3`;

export const SCENES: Scene[] = [
  {
    id: "title",
    label: "Title",
    vo: V(1),
    voSeconds: 2.59,
    lead: 1.6,
    tail: 1.4,
    captions: [],
    spoken: "The North Wind... and the Sun.",
    es: { vo: E(1), voSeconds: 2.85, captions: [], spoken: "El Viento del Norte... y el Sol." },
  },
  {
    id: "sky",
    label: "Who is strongest?",
    vo: V(2),
    voSeconds: 13.95,
    lead: 0.6,
    tail: 1.2,
    captions: [
      "High above a busy city park, the North Wind and the Sun were having a little argument.",
      "“I’m the strongest!” huffed the North Wind.",
      "“Hmm, are you sure?” smiled the Sun. “Let’s have a friendly contest!”",
    ],
    es: {
      vo: E(2),
      voSeconds: 14.68,
      captions: [
        "En lo alto de un parque de la ciudad, el Viento del Norte y el Sol tenían una pequeña discusión.",
        "«¡Yo soy el más fuerte!», resopló el Viento del Norte.",
        "«Mmm, ¿estás seguro?», sonrió el Sol. «¡Hagamos un concurso amistoso!»",
      ],
    },
  },
  {
    id: "rosie",
    label: "Rosie on her scooter",
    vo: V(3),
    voSeconds: 15.73,
    lead: 0.5,
    tail: 1.2,
    captions: [
      "Down below, a little red panda named Rosie came zooming along on her e-scooter,",
      "snug and cozy in her favourite hoodie.",
      "“Whoever can get Rosie to take off her hoodie,” said the Sun, “is the winner!”",
      "“Easy peasy!” said the North Wind.",
    ],
    es: {
      vo: E(3),
      voSeconds: 16.27,
      captions: [
        "Allá abajo, una pequeña panda roja llamada Rosi venía zumbando en su scooter eléctrico,",
        "calentita y cómoda en su sudadera favorita.",
        "«Quien logre que Rosi se quite la sudadera», dijo el Sol, «¡gana!»",
        "«¡Pan comido!», dijo el Viento del Norte.",
      ],
    },
  },
  {
    id: "blow",
    label: "Whoooosh!",
    vo: V(4),
    voSeconds: 14.45,
    lead: 0.5,
    tail: 1.2,
    captions: [
      "The North Wind took a great big breath and blew. Whoooosh!",
      "Leaves swirled, a kite zipped away, and hats went flying!",
      "Rosie’s smart watch beeped. “Brrr! Very windy!”",
    ],
    es: {
      vo: E(4),
      voSeconds: 16.67,
      captions: [
        "El Viento del Norte tomó una gran bocanada de aire y sopló. ¡Fiuuuuu!",
        "Las hojas giraban, una cometa salió volando, ¡y los sombreros también!",
        "El reloj inteligente de Rosi hizo bip. «¡Brrr! ¡Mucho viento!»",
      ],
    },
  },
  {
    id: "tight",
    label: "Holding on tight",
    vo: V(5),
    voSeconds: 17.71,
    lead: 0.5,
    tail: 1.2,
    captions: [
      "But Rosie didn’t take off her hoodie.",
      "She pulled up her hood, zipped it right up to her nose, and held on tight.",
      "The harder the North Wind blew, the tighter she hugged it.",
      "At last, the North Wind ran out of puff. “Phew… I give up!”",
    ],
    es: {
      vo: E(5),
      voSeconds: 19.07,
      captions: [
        "Pero Rosi no se quitó la sudadera.",
        "Se puso la capucha, subió el cierre hasta la nariz, y se agarró fuerte.",
        "Mientras más soplaba el Viento del Norte, más fuerte la abrazaba ella.",
        "Al final, al Viento del Norte se le acabó el aire. «Uf… ¡me rindo!»",
      ],
    },
  },
  {
    id: "sun",
    label: "The Sun's turn",
    vo: V(6),
    voSeconds: 17.48,
    lead: 0.5,
    tail: 1.2,
    captions: [
      "Then it was the Sun’s turn. She didn’t push, and she didn’t shout.",
      "She just peeked out from behind a cloud and shone, soft and warm.",
      "On the park kiosk, the solar panels lit up, one by one.",
      "Rosie’s watch beeped. “Sunny and warm!”",
    ],
    es: {
      vo: E(6),
      voSeconds: 17.71,
      captions: [
        "Entonces le tocó al Sol. No empujó, y no gritó.",
        "Solo se asomó detrás de una nube y brilló, suave y calientito.",
        "En el quiosco del parque, los paneles solares se encendieron, uno por uno.",
        "El reloj de Rosi hizo bip. «¡Soleado y templado!»",
      ],
    },
  },
  {
    id: "hoodie",
    label: "Hoodie off!",
    vo: V(7),
    voSeconds: 14.29,
    lead: 0.5,
    tail: 1.3,
    captions: [
      "Rosie parked her scooter at the sunny charging bench. “Ahh, that’s nice,” she sighed.",
      "She unzipped her hoodie… and took it off!",
      "She tied it round her waist and sat in the sunshine, sipping cool lemonade.",
    ],
    es: {
      vo: E(7),
      voSeconds: 15.07,
      captions: [
        "Rosi estacionó su scooter en la banca soleada para cargarlo. «Ahh, qué rico», suspiró.",
        "Se bajó el cierre de la sudadera… ¡y se la quitó!",
        "Se la amarró a la cintura y se sentó al sol, tomando una limonada fresquita.",
      ],
    },
  },
  {
    id: "kites",
    label: "A gentle breeze",
    vo: V(8),
    voSeconds: 15.8,
    lead: 0.5,
    tail: 1.6,
    captions: [
      "“You win!” puffed the North Wind. “But how?”",
      "“I was gentle,” said the Sun.",
      "So the North Wind tried being gentle too.",
      "He blew a soft, happy breeze, and helped everyone in the park fly their kites up high.",
    ],
    es: {
      vo: E(8),
      voSeconds: 18.05,
      captions: [
        "«¡Ganaste!», resopló el Viento del Norte. «¿Pero cómo?»",
        "«Fui suave y amable», dijo el Sol.",
        "Así que el Viento del Norte también probó ser suave.",
        "Sopló una brisa suave y alegre, y ayudó a todos en el parque a volar sus cometas bien alto.",
      ],
    },
  },
  {
    id: "moral",
    label: "The moral",
    vo: V(9),
    voSeconds: 9.56,
    lead: 0.6,
    tail: 2.6,
    captions: [],
    spoken: "And the moral of the story is: gentle and kind works better than rough and tough. A warm smile can do what huffing and puffing can't! The end!",
    es: {
      vo: E(9),
      voSeconds: 9.87,
      captions: [],
      spoken: "Y la moraleja del cuento es: ser suave y amable funciona mejor que ser brusco. ¡Una sonrisa cálida logra lo que los soplidos no pueden! ¡Fin!",
    },
  },
];
