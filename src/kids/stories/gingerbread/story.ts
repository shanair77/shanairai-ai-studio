/**
 * The Gingerbread Man (folk tale), 2026 spin: a smart speaker announces the bake, the chase
 * runs down Food Truck Street past a delivery robot, and a delivery drone gets him off the
 * fox's nose. Kind ending: nobody is eaten; the hungry fox gets muffins. All our own designs.
 */

import type { StoryScene } from "../../kit";

export type SceneId = "title" | "bake" | "run" | "street" | "river" | "ride" | "think" | "muffins" | "moral";

export type Scene = StoryScene & { id: SceneId };

const n2 = (n: number) => String(n).padStart(2, "0");
const V = (n: number) => `kids/gingerbread/vo${n2(n)}.mp3`;
const E = (n: number) => `kids/gingerbread/es${n2(n)}.mp3`;

export const SCENES: Scene[] = [
  {
    id: "title", label: "Title", vo: V(1), voSeconds: 2.12, lead: 1.6, tail: 1.4,
    captions: [], spoken: "The Gingerbread Man.",
    es: { vo: E(1), voSeconds: 2.12, captions: [], spoken: "El Hombrecito de Jengibre." },
  },
  {
    id: "bake", label: "Out of the oven", vo: V(2), voSeconds: 17.01, lead: 0.6, tail: 1.2,
    captions: ["In a little yellow bakery, Baker Mabel rolled out some sweet, spicy dough.", "She made a little man, with raisin eyes and three candy buttons.", "Ding! said the smart speaker. “Your gingerbread is ready!”", "But when Mabel opened the oven, out he jumped!"],
    es: { vo: E(2), voSeconds: 19.49, captions: ["En una panadería amarilla, la panadera Mabel estiró una masa dulce y con especias.", "Hizo un hombrecito, con ojos de pasas y tres botones de caramelo.", "¡Din!, dijo la bocina inteligente. «¡Tu galleta de jengibre está lista!».", "Pero cuando Mabel abrió el horno, ¡él saltó fuera!"] },
  },
  {
    id: "run", label: "Run, run!", vo: V(3), voSeconds: 14.03, lead: 0.5, tail: 1.2,
    captions: ["“Wheee!” he laughed, and zipped out of the door.", "“Stop, little cookie!” called Mabel. “You’re still warm!”", "But he sang, “Run, run, as fast as you can!", "You can’t catch me, I’m the Gingerbread Man!”"],
    es: { vo: E(3), voSeconds: 15.23, captions: ["«¡Yupiii!», rio, y salió corriendo por la puerta.", "«¡Espera, galletita!», gritó Mabel. «¡Todavía estás caliente!».", "Pero él cantó: «¡Corre, corre, todo lo que quieras!", "¡No me atraparás, soy el Hombrecito de Jengibre!»."] },
  },
  {
    id: "street", label: "Food Truck Street", vo: V(4), voSeconds: 17.16, lead: 0.5, tail: 1.2,
    captions: ["He dashed down Food Truck Street, past the noodle van and the taco truck.", "“Yum, a cookie!” said Pig, hopping on a scooter.", "Beep-boop! The delivery robot rolled after him too, saying, “Snack on the loose!”", "But nobody could catch the Gingerbread Man."],
    es: { vo: E(4), voSeconds: 19.88, captions: ["Pasó volando por la Calle de los Camiones de Comida, junto a los fideos y los tacos.", "«¡Mmm, una galleta!», dijo Cerdito, y se subió a su patineta.", "¡Bip, bup! El robot repartidor también lo siguió, diciendo: «¡Merienda suelta!».", "Pero nadie podía atrapar al Hombrecito de Jengibre."] },
  },
  {
    id: "river", label: "The river", vo: V(5), voSeconds: 16.59, lead: 0.5, tail: 1.2,
    captions: ["Then he came to a wide, blue river, and he had to stop.", "“Oh dear,” he said. “If I get wet, I’ll go all soggy!”", "Just then, up strolled a fox with a very big smile.", "“Hop on my tail,” said Fox. “I’ll take you across.”"],
    es: { vo: E(5), voSeconds: 17.24, captions: ["Entonces llegó a un río ancho y azul, y tuvo que parar.", "«Ay, no», dijo. «¡Si me mojo, me pondré todo blandito!».", "Justo entonces apareció un zorro con una sonrisa muy grande.", "«Súbete a mi cola», dijo el Zorro. «Yo te cruzo»."] },
  },
  {
    id: "ride", label: "Across the river", vo: V(6), voSeconds: 14.76, lead: 0.5, tail: 1.5,
    captions: ["So the Gingerbread Man hopped on, and Fox began to swim.", "“The water’s deep,” said Fox. “Climb up on my back.”", "A little later, he said, “Now come and sit on my nose.”", "Then the Gingerbread Man saw Fox lick his lips."],
    es: { vo: E(6), voSeconds: 16.35, captions: ["Así que el Hombrecito de Jengibre se subió, y el Zorro empezó a nadar.", "«El agua está honda», dijo el Zorro. «Sube a mi lomo».", "Un poco después, dijo: «Ahora ven a sentarte en mi nariz».", "Entonces el Hombrecito de Jengibre vio que el Zorro se relamía."] },
  },
  {
    id: "think", label: "Time to think", vo: V(7), voSeconds: 17.48, lead: 0.5, tail: 1.3,
    captions: ["“Hmm,” he thought. “I’ve been running all day, but I haven’t been thinking!”", "Buzz! A delivery drone was flying by with an empty basket.", "“Over here!” he called, and with one big jump, he hopped right in.", "Up, up and away, safe and dry!"],
    es: { vo: E(7), voSeconds: 16.77, captions: ["«Mmm», pensó. «¡He corrido todo el día, pero no me he puesto a pensar!».", "¡Bzzz! Un dron repartidor pasaba volando con una canasta vacía.", "«¡Aquí!», gritó, y de un gran salto, se metió dentro.", "¡Arriba, arriba, sano y seco!"] },
  },
  {
    id: "muffins", label: "Muffins for all", vo: V(8), voSeconds: 20.61, lead: 0.5, tail: 1.3,
    captions: ["Back at the bakery, Mabel hugged him tight.", "Soon, a very wet, very sorry fox knocked at the door.", "“I skipped lunch,” said Fox, “and my tummy would not stop grumbling.”", "So Mabel shared a big basket of warm muffins.", "And the Gingerbread Man promised to ask before running off again."],
    es: { vo: E(8), voSeconds: 22.52, captions: ["De vuelta en la panadería, Mabel lo abrazó muy fuerte.", "Pronto, un zorro muy mojado y muy arrepentido tocó a la puerta.", "«No almorcé», dijo el Zorro, «y mi pancita no paraba de gruñir».", "Así que Mabel compartió una canasta grande de muffins calientitos.", "Y el Hombrecito de Jengibre prometió avisar antes de volver a salir corriendo."] },
  },
  {
    id: "moral", label: "Moral", vo: V(9), voSeconds: 10.27, lead: 0.6, tail: 2.6,
    captions: [], spoken: "Stop and think before you accept a ride from someone you don’t know. And in 2026, even the fastest runner should pause, and check with a grown-up. The end!",
    es: { vo: E(9), voSeconds: 11.31, captions: [], spoken: "Detente y piensa antes de aceptar un paseo de alguien que no conoces. Y en 2026, hasta el corredor más veloz debe hacer una pausa y preguntarle a un adulto. ¡Fin!" },
  },
];
