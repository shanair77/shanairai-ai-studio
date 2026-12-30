/**
 * Rapunzel (Brothers Grimm), 2026 spin: books and bluebirds in the tower, a library-delivery
 * koala on a bike, a video tablet that shows the wide world, and a forgotten door under the ivy.
 * Gentle: no one climbs the braid, nothing is cut, and Mrs. Thistle learns to let go.
 */

import type { StoryScene } from "../../kit";

export type SceneId = "title" | "tower" | "thistle" | "books" | "kit" | "tablet" | "door" | "grass" | "town" | "moral";

export type Scene = StoryScene & { id: SceneId };

const n2 = (n: number) => String(n).padStart(2, "0");
const V = (n: number) => `kids/rapunzel/vo${n2(n)}.mp3`;
const E = (n: number) => `kids/rapunzel/es${n2(n)}.mp3`;

export const SCENES: Scene[] = [
  {
    id: "title", label: "Title", vo: V(1), voSeconds: 1.57, lead: 1.6, tail: 1.6,
    captions: [], spoken: "Rapunzel.",
    es: { vo: E(1), voSeconds: 1.65, captions: [], spoken: "Rapunzel." },
  },
  {
    id: "tower", label: "The tall tower", vo: V(2), voSeconds: 13.32, lead: 0.6, tail: 1.2,
    captions: ["Once upon a time, in a deep green forest, stood a tall, tall tower.", "At the very top lived Rapunzel,", "a little pony with a golden braid so long, it could reach the ground."],
    es: { vo: E(2), voSeconds: 12.93, captions: ["Había una vez, en un bosque verde y profundo, una torre alta, muy alta.", "Arriba del todo vivía Rapunzel,", "una pony con una trenza dorada tan larga que llegaba hasta el suelo."] },
  },
  {
    id: "thistle", label: "Mrs. Thistle", vo: V(3), voSeconds: 14.99, lead: 0.5, tail: 1.4,
    captions: ["Old Mrs. Thistle, a goose, looked after her.", "The world, she said, was far too big and noisy.", "Every evening she called, “Rapunzel, Rapunzel, let down your hair!”", "And up went a basket of soup."],
    es: { vo: E(3), voSeconds: 16.59, captions: ["La cuidaba Doña Cardo, una gansa viejita.", "El mundo, decía ella, era demasiado grande y ruidoso.", "Cada tarde la llamaba: «¡Rapunzel, Rapunzel, deja caer tu trenza!».", "Y allá arriba subía una canasta con sopa."] },
  },
  {
    id: "books", label: "Books and birds", vo: V(4), voSeconds: 13.71, lead: 0.5, tail: 1.3,
    captions: ["But Rapunzel was never bored.", "She read every book she had, about oceans, and mountains, and bicycles.", "She chatted with two little bluebirds.", "“I wonder,” she said, “what grass feels like.”"],
    es: { vo: E(4), voSeconds: 13.64, captions: ["Pero Rapunzel nunca se aburría.", "Leía todos sus libros, sobre mares, montañas y bicicletas.", "Y platicaba con dos pajaritos azules.", "«Me pregunto», decía, «cómo se sentirá el pasto»."] },
  },
  {
    id: "kit", label: "Ding, ding!", vo: V(5), voSeconds: 14.37, lead: 0.5, tail: 1.3,
    captions: ["One morning, ding, ding! A young koala named Kit rode by, delivering library books.", "Kit heard Rapunzel singing, and waved.", "“Hello up there! Would you like a new book?”", "Down came the braid, and up went the book."],
    es: { vo: E(5), voSeconds: 14.6, captions: ["Una mañana, ¡rin, rin! Pasó Quique, un koala que repartía libros de la biblioteca.", "Quique oyó cantar a Rapunzel y saludó.", "«¡Hola, allá arriba! ¿Quieres un libro nuevo?».", "Bajó la trenza, y subió el libro."] },
  },
  {
    id: "tablet", label: "The wide world", vo: V(6), voSeconds: 15.73, lead: 0.5, tail: 1.4,
    captions: ["Kit came back every day.", "One day, Kit sent up a little tablet, and showed her the wide world:", "a busy market, a splashing fountain, a puppy flying a kite.", "Rapunzel gasped. “I want to see it for myself!”"],
    es: { vo: E(6), voSeconds: 18.68, captions: ["Quique volvía todos los días.", "Un día le mandó una tableta, y le mostró el ancho mundo:", "un mercado lleno de gente, una fuente que salpicaba, un perrito volando una cometa.", "Rapunzel se quedó boquiabierta. «¡Quiero verlo con mis propios ojos!»."] },
  },
  {
    id: "door", label: "The hidden door", vo: V(7), voSeconds: 15.39, lead: 0.5, tail: 1.4,
    captions: ["Then, in an old book about towers, she found a clue.", "“Every tower has a door!”", "Down below, Kit pulled away the ivy, leaf by leaf.", "And there it was: a little round door, with stairs winding all the way up."],
    es: { vo: E(7), voSeconds: 14.68, captions: ["Luego, en un viejo libro sobre torres, encontró una pista.", "«¡Toda torre tiene una puerta!».", "Abajo, Quique apartó la hiedra, hoja por hoja.", "Y ahí estaba: una puertita redonda, con una escalera que subía hasta arriba."] },
  },
  {
    id: "grass", label: "Soft grass", vo: V(8), voSeconds: 13.56, lead: 0.5, tail: 1.5,
    captions: ["Rapunzel skipped down, and felt the soft grass under her toes.", "Mrs. Thistle came hurrying over.", "“But the world is so big!” she cried.", "Rapunzel gave her a hug. “Then come and see it with me.”"],
    es: { vo: E(8), voSeconds: 13.87, captions: ["Rapunzel bajó dando saltitos, y sintió el pasto suave bajo sus pies.", "Doña Cardo llegó corriendo.", "«¡Pero el mundo es tan grande!», exclamó.", "Rapunzel la abrazó. «Entonces ven a verlo conmigo»."] },
  },
  {
    id: "town", label: "Off they went", vo: V(9), voSeconds: 11.31, lead: 0.5, tail: 1.4,
    captions: ["So off they all went.", "They splashed in the fountain, and shared strawberry ice cream.", "Even Mrs. Thistle smiled.", "And Rapunzel came home every night, full of stories to tell."],
    es: { vo: E(9), voSeconds: 11.81, captions: ["Y así se fueron todos.", "Chapotearon en la fuente y compartieron helado de fresa.", "Hasta Doña Cardo sonrió.", "Y Rapunzel volvía a casa cada noche, llena de historias que contar."] },
  },
  {
    id: "moral", label: "The moral", vo: V(10), voSeconds: 8.36, lead: 0.6, tail: 2.6,
    captions: [], spoken: "And the moral of the story is: be curious, and be brave. And when you love someone, help them grow. The end!",
    es: { vo: E(10), voSeconds: 8.12, captions: [], spoken: "Y la moraleja del cuento es: sé curioso y sé valiente. Y cuando quieras a alguien, ayúdalo a crecer. ¡Fin!" },
  },
];
