/**
 * The Ugly Duckling (Hans Christian Andersen), 2026 spin: a city park pond with joggers and
 * bikes, a phone group photo, and a park camera that pings Ranger Bo's tablet in the snow.
 * Gentle: no one is chased or hurt; the ducklings say sorry.
 */

import type { StoryScene } from "../../kit";

export type SceneId = "title" | "hatch" | "photo" | "walk" | "autumn" | "winter" | "shed" | "swan" | "friends" | "moral";

export type Scene = StoryScene & { id: SceneId };

const n2 = (n: number) => String(n).padStart(2, "0");
const V = (n: number) => `kids/ugly-duckling/vo${n2(n)}.mp3`;
const E = (n: number) => `kids/ugly-duckling/es${n2(n)}.mp3`;

export const SCENES: Scene[] = [
  {
    id: "title", label: "Title", vo: V(1), voSeconds: 1.96, lead: 1.6, tail: 1.6,
    captions: [], spoken: "The Ugly Duckling.",
    es: { vo: E(1), voSeconds: 1.72, captions: [], spoken: "El Patito Feo." },
  },
  {
    id: "hatch", label: "Crack!", vo: V(2), voSeconds: 15.88, lead: 0.6, tail: 1.3,
    captions: ["One sunny spring morning, at a pond in the middle of the city, Mama Duck’s eggs began to crack.", "Pop! Pop! Pop! Three little yellow ducklings.", "And then, crack! Out tumbled one more, big, grey, and very fluffy."],
    es: { vo: E(2), voSeconds: 16.51, captions: ["Una soleada mañana de primavera, en un estanque en medio de la ciudad, los huevos de Mamá Pata empezaron a romperse.", "¡Pop! ¡Pop! ¡Pop! Tres patitos amarillos.", "Y entonces, ¡crac! Salió uno más, grande, gris y muy esponjoso."] },
  },
  {
    id: "photo", label: "Group photo", vo: V(3), voSeconds: 16.27, lead: 0.5, tail: 1.4,
    captions: ["“Group photo!” said the ducklings, holding up their phone.", "“Hmm. You’re too big, and too grey. You don’t match.”", "The little grey one looked down.", "Mama Duck hugged him close. “You’re mine,” she said, “and that’s plenty.”"],
    es: { vo: E(3), voSeconds: 18.36, captions: ["«¡Foto de grupo!», dijeron los patitos, levantando su teléfono.", "«Mmm. Eres muy grande y muy gris. No combinas».", "El patito gris bajó la mirada.", "Mamá Pata lo abrazó fuerte. «Eres mío», le dijo, «y eso es más que suficiente»."] },
  },
  {
    id: "walk", label: "On his own", vo: V(4), voSeconds: 14.45, lead: 0.5, tail: 1.3,
    captions: ["Still, he felt different.", "So one day, he waddled off to explore.", "Past the joggers, past the bikes, and under the old stone bridge.", "“Is there anyone,” he sighed, “who looks like me?”"],
    es: { vo: E(4), voSeconds: 15.88, captions: ["Aun así, se sentía diferente.", "Así que un día salió a explorar, caminando como pato.", "Pasó junto a los corredores, junto a las bicicletas y bajo el viejo puente de piedra.", "«¿Habrá alguien», suspiró, «que se parezca a mí?»."] },
  },
  {
    id: "autumn", label: "Autumn", vo: V(5), voSeconds: 17.24, lead: 0.5, tail: 1.4,
    captions: ["Summer turned into autumn.", "He made a friend, a wise old turtle named Tilda.", "“Growing takes time,” said Tilda. “Be kind to yourself while you wait.”", "Then, high above, big white birds flew by, and his heart went flutter, flutter."],
    es: { vo: E(5), voSeconds: 18.91, captions: ["El verano se volvió otoño.", "Hizo una amiga, una vieja y sabia tortuga llamada Tula.", "«Crecer lleva tiempo», dijo Tula. «Sé bueno contigo mientras esperas».", "Entonces, muy arriba, pasaron unas grandes aves blancas, y su corazón hizo tucu, tucu."] },
  },
  {
    id: "winter", label: "Winter", vo: V(6), voSeconds: 13.48, lead: 0.5, tail: 1.4,
    captions: ["Then came winter.", "Snow covered the park, and the pond turned to ice.", "The little grey one shivered under a bench.", "But a tiny park camera spotted him, and, beep beep! It pinged Ranger Bo’s tablet."],
    es: { vo: E(6), voSeconds: 14.52, captions: ["Luego llegó el invierno.", "La nieve cubrió el parque y el estanque se convirtió en hielo.", "El patito gris temblaba bajo una banca.", "Pero una camarita del parque lo vio y, ¡bip, bip!, le avisó a la tableta del guardabosques Beto."] },
  },
  {
    id: "shed", label: "Warm boathouse", vo: V(7), voSeconds: 15.07, lead: 0.5, tail: 1.4,
    captions: ["Ranger Bo, a big friendly badger, hurried over with a soft red scarf.", "All winter long, the little one stayed in the cosy boathouse,", "eating oats, and reading picture books, and growing, and growing, and growing."],
    es: { vo: E(7), voSeconds: 17.08, captions: ["Beto, un tejón grande y amable, llegó corriendo con una suave bufanda roja.", "Todo el invierno, el pequeño se quedó en la acogedora casita de los botes,", "comiendo avena, mirando libros con dibujos, y creciendo, y creciendo, y creciendo."] },
  },
  {
    id: "swan", label: "A swan!", vo: V(8), voSeconds: 14.84, lead: 0.5, tail: 1.5,
    captions: ["When spring came back, he paddled out onto the sparkling pond, and looked down into the water.", "Looking back at him was a long white neck, and wide white wings.", "He wasn’t a funny-looking duck at all.", "He was a swan!"],
    es: { vo: E(8), voSeconds: 14.6, captions: ["Cuando volvió la primavera, salió nadando al estanque brillante y miró el agua.", "Desde ahí lo miraba un largo cuello blanco y unas grandes alas blancas.", "No era un pato raro, para nada.", "¡Era un cisne!"] },
  },
  {
    id: "friends", label: "All together", vo: V(9), voSeconds: 15.8, lead: 0.5, tail: 1.4,
    captions: ["The other swans glided over. “Come and swim with us!”", "Even the ducklings, all grown up, paddled close.", "“We were wrong,” they said. “We’re sorry.”", "The young swan smiled. “That’s okay. Let’s take a new photo, all together!”"],
    es: { vo: E(9), voSeconds: 16.67, captions: ["Los otros cisnes se acercaron deslizándose. «¡Ven a nadar con nosotros!».", "Hasta los patitos, ya grandes, se acercaron.", "«Nos equivocamos», dijeron. «Perdón».", "El joven cisne sonrió. «Está bien. ¡Vamos a tomar una foto nueva, todos juntos!»."] },
  },
  {
    id: "moral", label: "The moral", vo: V(10), voSeconds: 9.87, lead: 0.6, tail: 2.6,
    captions: [], spoken: "And the moral of the story is: being different is not being less. Give yourself time to grow, and be kind to everyone who is still growing. The end!",
    es: { vo: E(10), voSeconds: 10.37, captions: [], spoken: "Y la moraleja del cuento es: ser diferente no es ser menos. Date tiempo para crecer, y sé amable con todos los que todavía están creciendo. ¡Fin!" },
  },
];
