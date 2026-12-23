/**
 * Sleeping Beauty / Briar Rose (Grimm / Perrault), 2026 spin: the party invitations are sent
 * from the royal tablet, but one gets stuck "sending", so grumpy old Fairy Bramble is left out.
 * A hundred years later Prince Oliver (an otter) finds the rose-covered castle with his drone,
 * wakes Briar Rose with a gentle "Good morning" (no kiss), shows her video calls and delivery
 * robots, and this time Bramble's invitation arrives. Everyone eats cake. All our own designs.
 */

import type { StoryScene } from "../../kit";

export type SceneId = "title" | "party" | "gifts" | "grumpy" | "wheel" | "asleep" | "drone" | "wake" | "wonders" | "sorry" | "moral";

export type Scene = StoryScene & { id: SceneId };

const n2 = (n: number) => String(n).padStart(2, "0");
const V = (n: number) => `kids/sleeping-beauty/vo${n2(n)}.mp3`;
const E = (n: number) => `kids/sleeping-beauty/es${n2(n)}.mp3`;

export const SCENES: Scene[] = [
  {
    id: "title", label: "Title", vo: V(1), voSeconds: 1.88, lead: 1.6, tail: 1.6,
    captions: [], spoken: "Sleeping Beauty.",
    es: { vo: E(1), voSeconds: 1.96, captions: [], spoken: "La Bella Durmiente." },
  },
  {
    id: "party", label: "The invitations", vo: V(2), voSeconds: 14.45, lead: 0.6, tail: 1.2,
    captions: ["Once upon a time, in a castle full of roses,", "a king and queen had a baby girl. They named her Briar Rose.", "They were so happy that they sent party invitations", "to all the fairies, right from the royal tablet."],
    es: { vo: E(2), voSeconds: 13.95, captions: ["Había una vez, en un castillo lleno de rosas,", "un rey y una reina que tuvieron una niña. La llamaron Rosa.", "Estaban tan felices que mandaron invitaciones de fiesta", "a todas las hadas, desde la tableta real."] },
  },
  {
    id: "gifts", label: "The fairy gifts", vo: V(3), voSeconds: 14.84, lead: 0.5, tail: 1.2,
    captions: ["At the party, the fairies gave her gifts.", "“You will be kind,” said the pink fairy. “You will be brave,” said the blue fairy.", "But one invitation never arrived.", "It was still stuck on the tablet, spinning and spinning."],
    es: { vo: E(3), voSeconds: 15.07, captions: ["En la fiesta, las hadas le dieron regalos.", "«Serás bondadosa», dijo el hada rosada. «Serás valiente», dijo el hada azul.", "Pero una invitación nunca llegó.", "Seguía atascada en la tableta, dando vueltas y vueltas."] },
  },
  {
    id: "grumpy", label: "Fairy Bramble", vo: V(4), voSeconds: 22.83, lead: 0.5, tail: 1.2,
    captions: ["Puff! In flew old Fairy Bramble, very grumpy indeed.", "“No invitation? No cake for me? Humph!", "One day, the princess will touch a spinning wheel, and fall fast asleep!”", "But the little green fairy still had one gift. “Only for a hundred years,” she said.", "“And everyone will nap with her, so she won’t wake up lonely.”"],
    es: { vo: E(4), voSeconds: 23.17, captions: ["¡Puf! Entró volando la vieja hada Zarza, muy, muy gruñona.", "«¿Sin invitación? ¿Sin pastel para mí? ¡Hum!", "¡Un día, la princesa tocará una rueca y se quedará dormida!»", "Pero a la pequeña hada verde aún le quedaba un regalo. «Solo por cien años», dijo.", "«Y todos dormirán la siesta con ella, para que no despierte solita»."] },
  },
  {
    id: "wheel", label: "The spinning wheel", vo: V(5), voSeconds: 18.68, lead: 0.5, tail: 1.3,
    captions: ["Briar Rose grew up clever and kind.", "One day, at the top of a tall tower, she found a dusty old spinning wheel.", "“What does this do?” she asked. She gave it a touch,", "and it went round, and round, and round.", "And she gave a great big yawn."],
    es: { vo: E(5), voSeconds: 18.52, captions: ["Rosa creció lista y bondadosa.", "Un día, en lo alto de una torre, encontró una vieja rueca llena de polvo.", "«¿Para qué sirve esto?», preguntó. La tocó,", "y la rueda dio vueltas, y vueltas, y vueltas.", "Y dio un bostezo enorme."] },
  },
  {
    id: "asleep", label: "A hundred years", vo: V(6), voSeconds: 17.55, lead: 0.5, tail: 1.4,
    captions: ["Soon she was fast asleep.", "So were the king and the queen, the cook and the cat, and even the royal dog.", "Outside, a hedge of roses grew up and up, until the whole castle was hidden.", "Shhh. A hundred years went by."],
    es: { vo: E(6), voSeconds: 16.51, captions: ["Muy pronto se quedó dormida.", "También el rey y la reina, el cocinero y el gato, y hasta el perro real.", "Afuera, un seto de rosas creció y creció, hasta esconder todo el castillo.", "Shhh. Pasaron cien años."] },
  },
  {
    id: "drone", label: "Prince Oliver", vo: V(7), voSeconds: 16.51, lead: 0.5, tail: 1.4,
    captions: ["Now it was 2026!", "A friendly young prince named Oliver was flying his little drone over the forest.", "“A castle, hidden in the roses?” It had been exactly one hundred years.", "The roses bloomed, and opened a path just for him."],
    es: { vo: E(7), voSeconds: 18.29, captions: ["¡Ya era el año 2026!", "Un joven príncipe muy amable, llamado Oliver, volaba su pequeño dron sobre el bosque.", "«¿Un castillo escondido entre las rosas?» Habían pasado exactamente cien años.", "Las rosas florecieron y abrieron un camino solo para él."] },
  },
  {
    id: "wake", label: "Good morning", vo: V(8), voSeconds: 17.87, lead: 0.5, tail: 1.3,
    captions: ["Up in the tower, Oliver found Briar Rose.", "He didn’t shake her. He just said softly, “Good morning.”", "She opened her eyes. “Good morning!” she said.", "Downstairs, the king yawned, the cook stirred, and the cat had a great long stretch."],
    es: { vo: E(8), voSeconds: 18.44, captions: ["En lo alto de la torre, Oliver encontró a Rosa.", "No la sacudió. Solo le dijo bajito, «Buenos días».", "Ella abrió los ojos. «¡Buenos días!», contestó.", "Abajo, el rey bostezó, el cocinero se movió, y el gato se estiró largo, largo."] },
  },
  {
    id: "wonders", label: "Everything is new", vo: V(9), voSeconds: 16.27, lead: 0.5, tail: 1.3,
    captions: ["Everything was new to Briar Rose.", "“What is that buzzing bird?” It was a drone.", "“Why is your mom inside that tiny window?” It was a video call!", "“And who is that little box on wheels?” A delivery robot, bringing breakfast!"],
    es: { vo: E(9), voSeconds: 15.07, captions: ["Todo era nuevo para Rosa.", "«¿Qué es ese pájaro que zumba?» Era un dron.", "«¿Por qué está tu mamá dentro de esa ventanita?» ¡Era una videollamada!", "«¿Y quién es esa cajita con ruedas?» ¡Un robot repartidor, que traía el desayuno!"] },
  },
  {
    id: "sorry", label: "One more invitation", vo: V(10), voSeconds: 15.57, lead: 0.5, tail: 1.4,
    captions: ["Then Briar Rose sent one more invitation,", "and this time, she made sure it arrived. Fairy Bramble came to breakfast.", "“I’m sorry about the long nap,” she said.", "“Come and have some cake,” said Briar Rose. And they all ate it together."],
    es: { vo: E(10), voSeconds: 15.39, captions: ["Entonces Rosa mandó una invitación más,", "y esta vez se aseguró de que llegara. El hada Zarza vino a desayunar.", "«Perdón por la siesta tan larga», dijo.", "«Ven a comer pastel», dijo Rosa. Y todos lo comieron juntos."] },
  },
  {
    id: "moral", label: "The moral", vo: V(11), voSeconds: 9.17, lead: 0.6, tail: 2.6,
    captions: [], spoken: "And the moral of the story is: be kind, and don’t leave anyone out. And when it’s bedtime, let your screens go to sleep too. The end!",
    es: { vo: E(11), voSeconds: 9.8, captions: [], spoken: "Y la moraleja del cuento es: sé bondadoso y no dejes a nadie fuera. Y a la hora de dormir, deja que las pantallas también descansen. ¡Fin!" },
  },
];
