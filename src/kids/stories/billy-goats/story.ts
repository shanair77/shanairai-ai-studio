/**
 * The Three Billy Goats Gruff (Norwegian folk tale), 2026 spin: the goats ride scooters,
 * Big Gruff checks the map on a tablet, and Grumbo the troll keeps a talking toll gate that
 * waits for the magic words. Little and Middle guess silly ones; Big says hello and please.
 * Gentle ending: the lonely troll joins the picnic and paints "Friends cross free!".
 */

import type { StoryScene } from "../../kit";

export type SceneId = "title" | "hill" | "troll" | "little" | "middle" | "big" | "please" | "picnic" | "moral";

export type Scene = StoryScene & { id: SceneId };

const n2 = (n: number) => String(n).padStart(2, "0");
const V = (n: number) => `kids/billy-goats/vo${n2(n)}.mp3`;
const E = (n: number) => `kids/billy-goats/es${n2(n)}.mp3`;

export const SCENES: Scene[] = [
  {
    id: "title",
    label: "Title",
    vo: V(1),
    voSeconds: 2.51,
    lead: 1.6,
    tail: 1.6,
    captions: [], spoken: "The Three Billy Goats Gruff.",
    es: { vo: E(1), voSeconds: 2.12, captions: [], spoken: "Los tres chivitos Gruff.", },
  },
  {
    id: "hill",
    label: "The nibbled hill",
    vo: V(2),
    voSeconds: 19.15,
    lead: 0.6,
    tail: 1.2,
    captions: ["On a rocky little hill lived three billy goats named Gruff: Little, Middle and Big.", "They had nibbled all their grass away.", "But across the stream grew the juiciest meadow ever!", "Big Gruff checked the map on his tablet.", "There was only one way over: the old wooden bridge."],
    es: { vo: E(2), voSeconds: 20.77, captions: ["En una pequeña colina de piedras vivían tres chivitos llamados Gruff: el Pequeño, el Mediano y el Grande.", "Ya se habían comido todo su pasto.", "¡Pero al otro lado del arroyo crecía la pradera más jugosa del mundo!", "El Grande miró el mapa en su tableta.", "Solo había un camino: el viejo puente de madera."], },
  },
  {
    id: "troll",
    label: "Grumbo",
    vo: V(3),
    voSeconds: 12.83,
    lead: 0.5,
    tail: 1.3,
    captions: ["Under that bridge lived a grumpy troll called Grumbo.", "He had a shiny new toll gate with a little speaker on top.", "“Nobody crosses my bridge,” said Grumbo,", "“without the magic words!”"],
    es: { vo: E(3), voSeconds: 13.79, captions: ["Debajo del puente vivía un trol gruñón llamado Grumbo.", "Tenía una barrera nueva y brillante, con una bocina pequeñita encima.", "«¡Nadie cruza mi puente», dijo Grumbo,", "«sin las palabras mágicas!»"], },
  },
  {
    id: "little",
    label: "Little Gruff",
    vo: V(4),
    voSeconds: 18.05,
    lead: 0.5,
    tail: 1.4,
    captions: ["Little Gruff zoomed up on his scooter.", "Trip, trap, trip, trap!", "“Who’s that trip-trapping over my bridge?” “It’s me, Little Gruff!”", "“What are the magic words?” “Um... abracadabra?”", "“Wrong!” “My brother’s coming. He knows more words than me!”", "“Hmph. Off you go.”"],
    es: { vo: E(4), voSeconds: 17.71, captions: ["El Chivito Pequeño llegó en su patinete.", "¡Trip, trap, trip, trap!", "«¿Quién hace trip-trap en mi puente?» «¡Soy yo, el Pequeño!»", "«¿Cuáles son las palabras mágicas?» «Mmm... ¿abracadabra?»", "«¡No!» «Ya viene mi hermano. ¡Él sabe más palabras que yo!»", "«Bah. Pasa, anda.»"], },
  },
  {
    id: "middle",
    label: "Middle Gruff",
    vo: V(5),
    voSeconds: 15.23,
    lead: 0.5,
    tail: 1.4,
    captions: ["Next came Middle Gruff. Trip, trap, trip, trap!", "“What are the magic words?” “Er... sizzling sausages?”", "“Wrong!” “My big brother’s coming. He’s very clever!”", "“Hmph. Off you go, too.”"],
    es: { vo: E(5), voSeconds: 14.68, captions: ["Después llegó el Chivito Mediano. ¡Trip, trap, trip, trap!", "«¿Cuáles son las palabras mágicas?» «Eh... ¿salchichas chispeantes?»", "«¡No!» «Ya viene mi hermano mayor. ¡Es muy listo!»", "«Bah. Pasa tú también.»"], },
  },
  {
    id: "big",
    label: "May we cross, please?",
    vo: V(6),
    voSeconds: 17.01,
    lead: 0.5,
    tail: 1.4,
    captions: ["Then... TRIP! TRAP! The whole bridge wobbled. It was Big Gruff!", "“WHO’S THAT?” cried Grumbo.", "Big Gruff stopped. He took off his helmet, smiled, and said,", "“Hello! May we cross, please?”", "Ding! Up went the gate."],
    es: { vo: E(6), voSeconds: 18.05, captions: ["Y entonces... ¡TRIP! ¡TRAP! Todo el puente tembló. ¡Era el Chivito Grande!", "«¿QUIÉN ANDA AHÍ?», gritó Grumbo.", "El Grande se detuvo. Se quitó el casco, sonrió y dijo:", "«¡Hola! ¿Podemos cruzar, por favor?»", "¡Din! La barrera se levantó."], },
  },
  {
    id: "please",
    label: "You said please",
    vo: V(7),
    voSeconds: 17.87,
    lead: 0.5,
    tail: 1.3,
    captions: ["Grumbo blinked. “You said please,” he whispered.", "“Everybody just zooms right past me.", "Nobody ever stops to say hello.” His big ears drooped.", "“Then come and picnic with us,” said Big Gruff.", "“Thank you,” said Grumbo, and he almost smiled."],
    es: { vo: E(7), voSeconds: 18.36, captions: ["Grumbo parpadeó. «Dijiste por favor», susurró.", "«Todos pasan a toda prisa.", "Nadie se detiene nunca a decirme hola.» Sus grandes orejas se cayeron.", "«Entonces ven de picnic con nosotros», dijo el Chivito Grande.", "«Gracias», dijo Grumbo, y casi sonrió."], },
  },
  {
    id: "picnic",
    label: "The picnic",
    vo: V(8),
    voSeconds: 14.29,
    lead: 0.5,
    tail: 1.6,
    captions: ["So they all crossed over to the meadow.", "They munched, they played, and Grumbo poured lemonade for everyone.", "Then he painted a new sign: “Friends cross free!”", "And from that day on, every trip-trap came with a cheery hello."],
    es: { vo: E(8), voSeconds: 15.07, captions: ["Así que todos cruzaron a la pradera.", "Comieron, jugaron, y Grumbo sirvió limonada para todos.", "Luego pintó un letrero nuevo: «¡Los amigos cruzan gratis!»", "Y desde ese día, cada trip-trap venía con un alegre hola."], },
  },
  {
    id: "moral",
    label: "The moral",
    vo: V(9),
    voSeconds: 10.61,
    lead: 0.6,
    tail: 2.6,
    captions: [], spoken: "And the moral of the story is: kind words open more gates than grumbles do. So look up, say hello, and don’t forget your please and thank you! The end!",
    es: { vo: E(9), voSeconds: 11.89, captions: [], spoken: "Y la moraleja del cuento es: las palabras amables abren más puertas que los gruñidos. Así que levanta la mirada, di hola, ¡y no olvides decir por favor y gracias! ¡Fin!", },
  },
];
