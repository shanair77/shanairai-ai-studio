/**
 * Cinderella (Perrault), 2026 spin: the ball invitation pings on the family tablet, the pumpkin
 * becomes a self-driving electric carriage, a smart watch alarm buzzes at midnight, and Prince
 * Theo (a puppy) searches the town by bicycle. Kind ending: the stepsisters say sorry and
 * everyone does the chores together. All our own designs.
 */

import type { StoryScene } from "../../kit";

export type SceneId = "title" | "home" | "invite" | "godmother" | "magic" | "ball" | "midnight" | "search" | "try" | "kind" | "moral";

export type Scene = StoryScene & { id: SceneId };

const n2 = (n: number) => String(n).padStart(2, "0");
const V = (n: number) => `kids/cinderella/vo${n2(n)}.mp3`;
const E = (n: number) => `kids/cinderella/es${n2(n)}.mp3`;

export const SCENES: Scene[] = [
  {
    id: "title", label: "Title", vo: V(1), voSeconds: 1.57, lead: 1.6, tail: 1.6,
    captions: [], spoken: "Cinderella.",
    es: { vo: E(1), voSeconds: 1.72, captions: [], spoken: "La Cenicienta." },
  },
  {
    id: "home", label: "At home", vo: V(2), voSeconds: 17.71, lead: 0.6, tail: 1.2,
    captions: ["Once upon a time, a kind cat named Cinderella lived with her stepmother", "and two stepsisters, Tilly and Dot.", "While they lounged on big soft cushions, Cinderella swept, and scrubbed, and cooked.", "Her only helper was a tiny mouse named Nib."],
    es: { vo: E(2), voSeconds: 18.05, captions: ["Había una vez una gatita muy buena llamada Cenicienta, que vivía con su madrastra", "y sus dos hermanastras, Tita y Lola.", "Mientras ellas descansaban en cojines blanditos, Cenicienta barría, fregaba y cocinaba.", "Su único ayudante era un ratoncito llamado Miga."] },
  },
  {
    id: "invite", label: "The invitation", vo: V(3), voSeconds: 13.95, lead: 0.5, tail: 1.3,
    captions: ["One morning, the family tablet went ping!", "“The palace is having a ball tonight, and everyone is invited!”", "“Everyone except you,” said her stepmother. “You have chores.”", "And off they went to get dressed."],
    es: { vo: E(3), voSeconds: 13.4, captions: ["Una mañana, la tableta de la casa hizo ¡ping!", "«¡Esta noche hay un baile en el palacio, y todos están invitados!»", "«Todos menos tú», dijo su madrastra. «Tienes quehaceres».", "Y se fueron a arreglarse."] },
  },
  {
    id: "godmother", label: "The fairy godmother", vo: V(4), voSeconds: 14.45, lead: 0.5, tail: 1.3,
    captions: ["Cinderella sat down by the window and sighed.", "Whoosh! In fluttered her fairy godmother, a round old owl with a sparkly wand.", "“Everyone means everyone,” she hooted.", "“Now, bring me a pumpkin!”"],
    es: { vo: E(4), voSeconds: 15.73, captions: ["Cenicienta se sentó junto a la ventana y suspiró.", "¡Fiuuu! Entró volando su hada madrina, una lechuza viejita y redondita con una varita brillante.", "«Todos quiere decir todos», ululó.", "«¡Ahora, tráeme una calabaza!»"] },
  },
  {
    id: "magic", label: "The magic", vo: V(5), voSeconds: 18.68, lead: 0.5, tail: 1.4,
    captions: ["Tap, tap, swirl! The pumpkin grew into a shiny electric carriage that could drive itself.", "Her apron turned into a golden gown, and on her feet were two little glass slippers.", "“Be home by midnight,” said the owl. “That’s when the magic ends.”", "So Cinderella set an alarm on her watch."],
    es: { vo: E(5), voSeconds: 19.49, captions: ["¡Toc, toc, y a girar! La calabaza se convirtió en una carroza eléctrica que se manejaba sola.", "Su delantal se volvió un vestido dorado, y en sus pies aparecieron dos zapatillas de cristal.", "«Vuelve a la medianoche», dijo la lechuza. «Ahí termina la magia».", "Así que Cenicienta puso una alarma en su reloj."] },
  },
  {
    id: "ball", label: "The ball", vo: V(6), voSeconds: 14.21, lead: 0.5, tail: 1.3,
    captions: ["At the palace, the lanterns glowed and the music played.", "Prince Theo, a friendly young pup, asked her to dance.", "They twirled, and laughed, and talked about their favorite books.", "Cinderella had never had so much fun."],
    es: { vo: E(6), voSeconds: 15.39, captions: ["En el palacio, los farolitos brillaban y sonaba la música.", "El príncipe Teo, un perrito muy amable, la invitó a bailar.", "Dieron vueltas, se rieron y hablaron de sus libros favoritos.", "Cenicienta nunca se había divertido tanto."] },
  },
  {
    id: "midnight", label: "Midnight", vo: V(7), voSeconds: 14.92, lead: 0.5, tail: 1.4,
    captions: ["Beep! Beep! Beep! Her watch was buzzing. Midnight! “I have to go!”", "She hurried down the steps, and one glass slipper slipped right off.", "Pop! The carriage was a pumpkin again,", "so she ran all the way home, giggling."],
    es: { vo: E(7), voSeconds: 16.77, captions: ["¡Bip! ¡Bip! ¡Bip! Su reloj estaba sonando. ¡Medianoche! «¡Me tengo que ir!»", "Bajó corriendo las escaleras, y una zapatilla de cristal se le salió del pie.", "¡Plop! La carroza volvió a ser calabaza,", "así que corrió hasta su casa, muerta de risa."] },
  },
  {
    id: "search", label: "The search", vo: V(8), voSeconds: 10.84, lead: 0.5, tail: 1.5,
    captions: ["The next day, Prince Theo rode all over town on his bicycle,", "with the slipper in the basket. “I want to find my new friend,” he said.", "And he knocked on every single door."],
    es: { vo: E(8), voSeconds: 12.51, captions: ["Al día siguiente, el príncipe Teo recorrió todo el pueblo en su bicicleta,", "con la zapatilla en la canasta. «Quiero encontrar a mi nueva amiga», dijo.", "Y tocó en todas y cada una de las puertas."] },
  },
  {
    id: "try", label: "The slipper fits", vo: V(9), voSeconds: 14.76, lead: 0.5, tail: 1.5,
    captions: ["At last, he came to Cinderella’s house.", "Tilly squeezed, and Dot squished, but the slipper would not fit.", "Then Cinderella tried it on. It fit perfectly!", "And from her apron pocket, she took out the other one."],
    es: { vo: E(9), voSeconds: 14.84, captions: ["Por fin, llegó a la casa de Cenicienta.", "Tita apretó y Lola empujó, pero la zapatilla no les entraba.", "Entonces Cenicienta se la probó. ¡Le quedaba perfecta!", "Y del bolsillo de su delantal, sacó la otra."] },
  },
  {
    id: "kind", label: "Kindness", vo: V(10), voSeconds: 14.29, lead: 0.5, tail: 1.5,
    captions: ["Tilly and Dot hung their heads. “We’re sorry we were unkind,” they said.", "Cinderella smiled. “You can come to the next ball,” she said.", "“But first, let’s all do the chores together.”", "And from then on, they did."],
    es: { vo: E(10), voSeconds: 14.92, captions: ["Tita y Lola bajaron la cabeza. «Perdón por portarnos tan mal», dijeron.", "Cenicienta sonrió. «Pueden venir al próximo baile», dijo.", "«Pero primero, hagamos los quehaceres entre todas».", "Y desde entonces, así lo hicieron."] },
  },
  {
    id: "moral", label: "The moral", vo: V(11), voSeconds: 10.03, lead: 0.6, tail: 2.6,
    captions: [], spoken: "And the moral of the story is: kindness shines brighter than any gown. And when your bedtime alarm goes beep, it’s time to go to sleep. The end!",
    es: { vo: E(11), voSeconds: 9.72, captions: [], spoken: "Y la moraleja del cuento es: la bondad brilla más que cualquier vestido. Y cuando suene tu alarma de dormir, es hora de ir a la cama. ¡Fin!" },
  },
];
