/**
 * The Frog Prince (Brothers Grimm), 2026 spin: the robot helper can't swim, Poppy saves her
 * promise on her watch (which pings at supper), and she zooms off on a scooter. Kind ending:
 * no throwing, she keeps her promise, says sorry, and the silly spell breaks.
 */

import type { StoryScene } from "../../kit";

export type SceneId = "title" | "garden" | "splash" | "deal" | "ran" | "supper" | "friends" | "magic" | "moral";

export type Scene = StoryScene & { id: SceneId };

const n2 = (n: number) => String(n).padStart(2, "0");
const V = (n: number) => `kids/frog-prince/vo${n2(n)}.mp3`;
const E = (n: number) => `kids/frog-prince/es${n2(n)}.mp3`;

export const SCENES: Scene[] = [
  {
    id: "title", label: "Title", vo: V(1), voSeconds: 2.04, lead: 1.6, tail: 1.6,
    captions: [], spoken: "The Frog Prince.",
    es: { vo: E(1), voSeconds: 1.88, captions: [], spoken: "El Príncipe Rana." },
  },
  {
    id: "garden", label: "The golden ball", vo: V(2), voSeconds: 13.24, lead: 0.6, tail: 1.2,
    captions: ["Once upon a time, Princess Poppy loved to play in the castle garden.", "Her favorite toy was a shiny golden ball.", "She tossed it up, and up, and up, right beside the deep green pond."],
    es: { vo: E(2), voSeconds: 16.51, captions: ["Había una vez una princesa llamada Amapola, a quien le encantaba jugar en el jardín del castillo.", "Su juguete favorito era una pelota dorada y brillante.", "La lanzaba arriba, arriba, arriba, justo al lado del estanque verde y hondo."] },
  },
  {
    id: "splash", label: "Splash!", vo: V(3), voSeconds: 13.56, lead: 0.5, tail: 1.3,
    captions: ["Then, splash! The ball went into the water.", "“Oh no!” cried Poppy.", "Her robot helper rolled over, but robots can't swim.", "“Beep,” said the robot. “Sorry!”"],
    es: { vo: E(3), voSeconds: 14.03, captions: ["Y de pronto, ¡splash!, la pelota cayó al agua.", "«¡Ay, no!», gritó Amapola.", "Su robot ayudante llegó rodando, pero los robots no saben nadar.", "«Bip», dijo el robot. «¡Lo siento!»"] },
  },
  {
    id: "deal", label: "The promise", vo: V(4), voSeconds: 12.04, lead: 0.5, tail: 1.4,
    captions: ["Up popped a little green frog named Fergus.", "“I can get it,” he said, “if you promise to be my friend, and share your supper.”", "“I promise!” said Poppy,", "and she tapped it into her watch."],
    es: { vo: E(4), voSeconds: 12.59, captions: ["Entonces salió una ranita verde llamada Fermín.", "«Yo la puedo sacar», dijo, «si me prometes ser mi amiga y compartir tu cena».", "«¡Lo prometo!», dijo Amapola,", "y lo anotó en su reloj."] },
  },
  {
    id: "ran", label: "Zoom!", vo: V(5), voSeconds: 11.96, lead: 0.5, tail: 1.4,
    captions: ["Down dove Fergus. Up came the golden ball.", "Poppy grabbed it, hopped on her scooter, and zoomed home.", "“Wait for me!” called Fergus.", "But Poppy did not look back."],
    es: { vo: E(5), voSeconds: 13.87, captions: ["Fermín se zambulló. Y salió con la pelota dorada.", "Amapola la agarró, se subió a su patineta y se fue a casa a toda velocidad.", "«¡Espérame!», gritó Fermín.", "Pero Amapola no miró atrás."] },
  },
  {
    id: "supper", label: "Ping at supper", vo: V(6), voSeconds: 13.48, lead: 0.5, tail: 1.3,
    captions: ["At supper time, her watch went ping! “Promise: share supper with Fergus.”", "Then came a tiny knock, knock, knock.", "The King smiled kindly.", "“A promise is a promise,” he said."],
    es: { vo: E(6), voSeconds: 15.07, captions: ["A la hora de cenar, su reloj hizo ¡ping! «Promesa: compartir la cena con Fermín».", "Luego se oyó un toc, toc, toc muy chiquito.", "El Rey sonrió con cariño.", "«Una promesa es una promesa», dijo."] },
  },
  {
    id: "friends", label: "New friends", vo: V(7), voSeconds: 13.64, lead: 0.5, tail: 1.3,
    captions: ["So Poppy opened the door.", "She gave Fergus a cushion and half of her noodles.", "He told funny pond jokes, and he sang a ribbit song.", "Soon Poppy was giggling so much, she forgot to be grumpy."],
    es: { vo: E(7), voSeconds: 14.6, captions: ["Así que Amapola abrió la puerta.", "Le dio a Fermín un cojín y la mitad de sus fideos.", "Él contó chistes del estanque y cantó una canción de croac.", "Pronto Amapola se reía tanto, que se le olvidó estar enojada."] },
  },
  {
    id: "magic", label: "The spell breaks", vo: V(8), voSeconds: 13.71, lead: 0.5, tail: 1.6,
    captions: ["“I'm sorry I left you behind,” said Poppy. “You're my friend.”", "Whoosh! Sparkles swirled, and there stood a prince!", "A silly old spell had broken,", "all because of a promise kept."],
    es: { vo: E(8), voSeconds: 13.79, captions: ["«Perdón por dejarte atrás», dijo Amapola. «Eres mi amigo».", "¡Fuuush! Las chispitas giraron, ¡y apareció un príncipe!", "Un viejo hechizo muy tonto se había roto,", "gracias a una promesa cumplida."] },
  },
  {
    id: "moral", label: "The moral", vo: V(9), voSeconds: 8.91, lead: 0.6, tail: 2.6,
    captions: [], spoken: "And the moral of the story is: always keep your promises. And a kind heart might find a friend in a surprising place. The end!",
    es: { vo: E(9), voSeconds: 9.64, captions: [], spoken: "Y la moraleja del cuento es: cumple siempre tus promesas. Y un corazón bondadoso puede encontrar un amigo en un lugar inesperado. ¡Fin!" },
  },
];
