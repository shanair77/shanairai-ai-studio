/**
 * Thumbelina (Hans Christian Andersen), 2026 spin: Grandma Bea's garden camera sees the flower
 * open, Thumbelina wears a tiny watch for calling home, and Dot the dragonfly is as big as a toy
 * drone. Gentle: the toad is only grumpy, Mr. Mole is kind, and she finds friends, not a husband.
 */

import type { StoryScene } from "../../kit";

export type SceneId = "title" | "bloom" | "home" | "toad" | "fish" | "mole" | "swallow" | "flight" | "meadow" | "call" | "moral";

export type Scene = StoryScene & { id: SceneId };

const n2 = (n: number) => String(n).padStart(2, "0");
const V = (n: number) => `kids/thumbelina/vo${n2(n)}.mp3`;
const E = (n: number) => `kids/thumbelina/es${n2(n)}.mp3`;

export const SCENES: Scene[] = [
  {
    id: "title", label: "Title", vo: V(1), voSeconds: 1.49, lead: 1.6, tail: 1.6,
    captions: [], spoken: "Thumbelina.",
    es: { vo: E(1), voSeconds: 1.49, captions: [], spoken: "Pulgarcita." },
  },
  {
    id: "bloom", label: "The flower", vo: V(2), voSeconds: 16.43, lead: 0.6, tail: 1.3,
    captions: ["In a sunny flower garden, Grandma Bea planted one very special seed.", "She watered it, and watched over it on her garden camera.", "Then one morning, beep, beep! The flower opened.", "And inside sat a girl no bigger than your thumb!"],
    es: { vo: E(2), voSeconds: 16.85, captions: ["En un soleado jardín de flores, la Abuela Bea sembró una semilla muy especial.", "La regó, y la cuidaba con la cámara del jardín.", "Hasta que una mañana, ¡bip, bip! La flor se abrió.", "¡Y dentro había una niña no más grande que tu pulgar!"] },
  },
  {
    id: "home", label: "Home", vo: V(3), voSeconds: 16.77, lead: 0.5, tail: 1.3,
    captions: ["Grandma called her Thumbelina.", "She slept in a walnut shell, under a rose petal blanket.", "All day, she paddled around a soup bowl in a tulip petal boat, singing la, la, la!", "And on her wrist, she wore a tiny watch, so she could always call Grandma."],
    es: { vo: E(3), voSeconds: 17.24, captions: ["La abuela la llamó Pulgarcita.", "Dormía en una cáscara de nuez, con un pétalo de rosa como manta.", "De día, paseaba por un plato sopero en un barquito de tulipán, cantando ¡la, la, la!", "Y en la muñeca llevaba un relojito, para llamar siempre a su abuela."] },
  },
  {
    id: "toad", label: "The toad", vo: V(4), voSeconds: 17.32, lead: 0.5, tail: 1.3,
    captions: ["One evening, plop! A big, grumpy toad heard her song.", "“What a lovely voice,” he grumbled.", "“Now you can sing for me, all day, every day!”", "And hop, hop, hop, he carried her off to a lily pad, in the middle of the pond."],
    es: { vo: E(4), voSeconds: 19.15, captions: ["Una tarde, ¡plop! Un sapo grande y gruñón escuchó su canción.", "«Qué linda voz», refunfuñó.", "«¡Ahora vas a cantar para mí, todo el día, todos los días!».", "Y salto, salto, salto, se la llevó a una hoja de lirio, en medio del estanque."] },
  },
  {
    id: "fish", label: "Fish and Dot", vo: V(5), voSeconds: 18.29, lead: 0.5, tail: 1.4,
    captions: ["But Thumbelina did not give up.", "“Little fish,” she called, “can you help me, please?”", "Nibble, nibble, snap! The lily stem broke.", "Then along zoomed Dot, a dragonfly as big as a toy drone, and towed her far, far away. “Wheee!”"],
    es: { vo: E(5), voSeconds: 18.76, captions: ["Pero Pulgarcita no se rindió.", "«Pececitos», llamó, «¿me ayudan, por favor?».", "Ñam, ñam, ¡crac! El tallo se rompió.", "Entonces llegó zumbando Puntito, una libélula tan grande como un dron de juguete, y la remolcó muy, muy lejos. «¡Yupiii!»."] },
  },
  {
    id: "mole", label: "Mr. Mole", vo: V(6), voSeconds: 16.12, lead: 0.5, tail: 1.4,
    captions: ["When the autumn winds blew, kind Mr. Mole let her into his cosy burrow.", "“Stay forever,” he said. “It’s warm down here. No wind, and no sun.”", "But deep underground, her watch had no signal, and she missed the sky."],
    es: { vo: E(6), voSeconds: 17.24, captions: ["Cuando soplaron los vientos de otoño, el amable Don Topo la invitó a su calientita madriguera.", "«Quédate para siempre», le dijo. «Aquí abajo hace calor. No hay viento, ni sol».", "Pero bajo tierra su reloj no tenía señal, y ella extrañaba el cielo."] },
  },
  {
    id: "swallow", label: "The swallow", vo: V(7), voSeconds: 17.63, lead: 0.5, tail: 1.4,
    captions: ["Then, in a dark tunnel, she found a little swallow, shivering with cold.", "She tucked a soft leaf around him, and brought him seeds, day after day.", "At last, he opened one eye.", "“Chirp! You kept me warm,” he said. “Thank you!”"],
    es: { vo: E(7), voSeconds: 17.71, captions: ["Un día, en un túnel oscuro, encontró una golondrina que temblaba de frío.", "La arropó con una hoja suave, y le llevó semillas, día tras día.", "Por fin, la golondrina abrió un ojo.", "«¡Pío! Me diste calor», dijo. «¡Gracias!»."] },
  },
  {
    id: "flight", label: "Up, up, up!", vo: V(8), voSeconds: 13.79, lead: 0.5, tail: 1.4,
    captions: ["When spring came, Thumbelina thanked Mr. Mole, and waved goodbye.", "She climbed onto the swallow’s back. Up, up, up!", "Over the pond, over the rooftops, with Dot the dragonfly buzzing right beside them."],
    es: { vo: E(8), voSeconds: 15.65, captions: ["Cuando llegó la primavera, Pulgarcita le dio las gracias a Don Topo y se despidió.", "Se subió a la espalda de la golondrina. ¡Arriba, arriba, arriba!", "Sobre el estanque, sobre los techos, con Puntito la libélula zumbando a su lado."] },
  },
  {
    id: "meadow", label: "Tiny people", vo: V(9), voSeconds: 16.12, lead: 0.5, tail: 1.4,
    captions: ["They landed in a meadow full of flowers.", "And in the flowers lived tiny people, just her size!", "“Welcome!” they cheered.", "A girl named Posy gave her a pair of shimmery wings. Flutter, flutter. Thumbelina could fly!"],
    es: { vo: E(9), voSeconds: 17.01, captions: ["Aterrizaron en un prado lleno de flores.", "¡Y en las flores vivía gente pequeñita, justo de su tamaño!", "«¡Bienvenida!», gritaron.", "Una niña llamada Flor le regaló unas alas brillantes. Flap, flap. ¡Pulgarcita podía volar!"] },
  },
  {
    id: "call", label: "Calling Grandma", vo: V(10), voSeconds: 13.56, lead: 0.5, tail: 1.5,
    captions: ["Then she tapped her watch. “Grandma! I found where I belong.”", "Grandma Bea smiled on the screen.", "“I’m so happy,” she said. “And you’ll always have a home with me, too.”", "“Then I’ll visit on Sunday!”"],
    es: { vo: E(10), voSeconds: 13.87, captions: ["Luego tocó su reloj. «¡Abuela! Encontré mi lugar».", "La Abuela Bea sonrió en la pantalla.", "«Qué alegría», le dijo. «Y conmigo también tendrás siempre un hogar».", "«¡Entonces te visito el domingo!»."] },
  },
  {
    id: "moral", label: "The moral", vo: V(11), voSeconds: 9.8, lead: 0.6, tail: 2.6,
    captions: [], spoken: "And the moral of the story is: a kind heart can carry you a long way. Keep looking for where you belong, and call home when you find it. The end!",
    es: { vo: E(11), voSeconds: 10.61, captions: [], spoken: "Y la moraleja del cuento es: un corazón bondadoso te puede llevar muy lejos. Sigue buscando tu lugar, y cuando lo encuentres, llama a casa. ¡Fin!" },
  },
];
