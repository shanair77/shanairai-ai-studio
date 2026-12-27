/**
 * Stone Soup (European folk tale), 2026 spin: Ollie, a travelling raccoon on a cargo bike,
 * cooks a stone on a little solar stove and posts "Stone soup tonight!" on the neighborhood
 * board. Phones ping all down the street and every neighbor adds one thing. All our own designs.
 */

import type { StoryScene } from "../../kit";

export type SceneId = "title" | "arrive" | "doors" | "stone" | "carrot" | "potato" | "everyone" | "feast" | "moral";

export type Scene = StoryScene & { id: SceneId };

const n2 = (n: number) => String(n).padStart(2, "0");
const V = (n: number) => `kids/stone-soup/vo${n2(n)}.mp3`;
const E = (n: number) => `kids/stone-soup/es${n2(n)}.mp3`;

export const SCENES: Scene[] = [
  {
    id: "title", label: "Title", vo: V(1), voSeconds: 1.8, lead: 1.6, tail: 1.6,
    captions: [], spoken: "Stone Soup.",
    es: { vo: E(1), voSeconds: 1.88, captions: [], spoken: "La Sopa de Piedra." },
  },
  {
    id: "arrive", label: "Ollie arrives", vo: V(2), voSeconds: 15.07, lead: 0.6, tail: 1.2,
    captions: ["One chilly evening, a friendly raccoon named Ollie rolled into Maple Street on his little cargo bike.", "He had a big pot, a wooden spoon, and one smooth, round stone.", "But his tummy was rumbling, and he had nothing to eat."],
    es: { vo: E(2), voSeconds: 16.12, captions: ["Una tarde fresquita, un mapache muy simpático llamado Oli llegó a la Calle del Arce en su bici de carga.", "Traía una olla grande, una cuchara de madera y una piedra redonda y lisita.", "Pero su pancita hacía ruido, y no tenía nada que comer."] },
  },
  {
    id: "doors", label: "Closed doors", vo: V(3), voSeconds: 17.48, lead: 0.5, tail: 1.3,
    captions: ["Ollie rang the first doorbell. “Sorry,” said Mrs. Rabbit. “I only have carrots.”", "“Sorry,” said Mr. Bear. “I only have potatoes.”", "“Sorry,” said little Frog. “I only have one tomato.”", "And click, click, click, every door stayed shut."],
    es: { vo: E(3), voSeconds: 18.83, captions: ["Oli tocó el primer timbre. «Lo siento», dijo la señora Coneja. «Solo tengo zanahorias».", "«Lo siento», dijo el señor Oso. «Solo tengo papas».", "«Lo siento», dijo la ranita. «Solo tengo un tomate».", "Y clic, clic, clic, todas las puertas se quedaron cerradas."] },
  },
  {
    id: "stone", label: "The stone goes in", vo: V(4), voSeconds: 17.32, lead: 0.5, tail: 1.3,
    captions: ["“Then I’ll make stone soup!” said Ollie.", "He filled his pot with water, set it on his little solar stove, and plopped in the stone.", "Then he posted on the neighborhood board: “Stone soup tonight! Come and see!”", "Ping! Ping! Ping! went phones all down the street."],
    es: { vo: E(4), voSeconds: 19.07, captions: ["«¡Entonces haré sopa de piedra!», dijo Oli.", "Llenó la olla de agua, la puso en su estufita solar y, ¡plop!, echó la piedra.", "Luego escribió en el tablero del barrio: «¡Esta noche, sopa de piedra! ¡Vengan a ver!»", "¡Ping! ¡Ping! ¡Ping!, sonaron los teléfonos por toda la calle."] },
  },
  {
    id: "carrot", label: "Carrots", vo: V(5), voSeconds: 16.77, lead: 0.5, tail: 1.3,
    captions: ["Mrs. Rabbit peeked out first. Ollie took a sip and smiled.", "“Mmm, it’s almost perfect,” he said. “It would be even better with a carrot.”", "“I have carrots!” said Mrs. Rabbit, and she hopped home to get them.", "Plip, plop, into the pot!"],
    es: { vo: E(5), voSeconds: 19.15, captions: ["La señora Coneja fue la primera en asomarse. Oli probó un sorbito y sonrió.", "«Mmm, está casi perfecta», dijo. «Quedaría todavía mejor con una zanahoria».", "«¡Yo tengo zanahorias!», dijo la señora Coneja, y se fue saltando a buscarlas.", "¡Plip, plop, a la olla!"] },
  },
  {
    id: "potato", label: "Potatoes and more", vo: V(6), voSeconds: 16.59, lead: 0.5, tail: 1.3,
    captions: ["Next came Mr. Bear. “Mmm,” said Ollie. “A potato would make it lovely and thick.”", "Mr. Bear stomped home and came back with a whole basket.", "Then little Frog brought the tomato,", "and a delivery robot rolled up with a pinch of salt."],
    es: { vo: E(6), voSeconds: 18.36, captions: ["Después llegó el señor Oso. «Mmm», dijo Oli. «Una papa la dejaría espesita y rica».", "El señor Oso fue a su casa, pum, pum, y volvió con una canasta llena.", "Luego la ranita trajo su tomate,", "y un robot repartidor llegó rodando con una pizca de sal."] },
  },
  {
    id: "everyone", label: "The whole street", vo: V(7), voSeconds: 14.68, lead: 0.5, tail: 1.3,
    captions: ["Soon the whole street was there.", "One brought corn, another brought peas, and someone brought fresh bread.", "Even shy old Turtle brought one tiny sprig of parsley.", "Everyone took a turn stirring, and the soup smelled wonderful."],
    es: { vo: E(7), voSeconds: 15.96, captions: ["Pronto llegó toda la calle.", "Uno trajo maíz, otro trajo chícharos, y alguien trajo pan calentito.", "Hasta doña Tortuga, que era muy tímida, trajo una ramita de perejil.", "Todos revolvieron por turnos, y la sopa olía de maravilla."] },
  },
  {
    id: "feast", label: "The feast", vo: V(8), voSeconds: 17.95, lead: 0.5, tail: 1.5,
    captions: ["They set up a long table under the twinkly lights.", "“The best soup I’ve ever tasted!” said Mr. Bear. “All that from a stone?” asked Frog.", "Ollie winked and gave Frog the stone.", "“The stone just got us started,” he said. “You all made the soup.”"],
    es: { vo: E(8), voSeconds: 18.99, captions: ["Pusieron una mesa larga bajo las lucecitas.", "«¡La sopa más rica que he probado!», dijo el señor Oso. «¿Todo eso con una piedra?», preguntó la ranita.", "Oli guiñó un ojo y le regaló la piedra.", "«La piedra solo nos ayudó a empezar», dijo. «La sopa la hicieron entre todos»."] },
  },
  {
    id: "moral", label: "The moral", vo: V(9), voSeconds: 9.48, lead: 0.6, tail: 2.6,
    captions: [], spoken: "And the moral of the story is: when everyone shares a little, there’s plenty for all. So if you only have one carrot, bring it along! The end!",
    es: { vo: E(9), voSeconds: 9.72, captions: [], spoken: "Y la moraleja del cuento es: cuando todos comparten un poquito, alcanza para todos. Así que, si solo tienes una zanahoria, ¡tráela! ¡Fin!" },
  },
];
