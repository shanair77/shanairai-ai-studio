/**
 * The Elves and the Shoemaker (Brothers Grimm), 2026 spin: Mo the mole makes sneakers, the
 * elves use a little 3D printer for the soles, and a delivery robot picks up orders. Mo stays
 * up to see who is helping, then sews tiny sneakers and hoodies to say thank you.
 */

import type { StoryScene } from "../../kit";

export type SceneId = "title" | "shop" | "morning" | "sold" | "nights" | "hide" | "elves" | "gift" | "moral";

export type Scene = StoryScene & { id: SceneId };

const n2 = (n: number) => String(n).padStart(2, "0");
const V = (n: number) => `kids/elves-shoemaker/vo${n2(n)}.mp3`;
const E = (n: number) => `kids/elves-shoemaker/es${n2(n)}.mp3`;

export const SCENES: Scene[] = [
  {
    id: "title", label: "Title", vo: V(1), voSeconds: 2.69, lead: 1.6, tail: 1.4,
    captions: [], spoken: "The Elves and the Shoemaker.",
    es: { vo: E(1), voSeconds: 2.59, captions: [], spoken: "Los Duendes y el Zapatero." },
  },
  {
    id: "shop", label: "One last pair", vo: V(2), voSeconds: 15.8, lead: 0.6, tail: 1.2,
    captions: ["Once upon a time, a kind old mole named Mo made sneakers in a tiny shop.", "Business was slow.", "One evening, he had just enough cloth left for one last pair.", "He cut the pieces, yawned, and went to bed."],
    es: { vo: E(2), voSeconds: 15.31, captions: ["Había una vez un topo viejito y bondadoso llamado Mateo, que hacía tenis en una tienda chiquita.", "Casi nadie venía.", "Una noche, le quedaba tela para un solo par.", "Cortó las piezas, bostezó y se fue a dormir."] },
  },
  {
    id: "morning", label: "A surprise", vo: V(3), voSeconds: 12.83, lead: 0.5, tail: 1.3,
    captions: ["In the morning, there on the table stood the most beautiful sneakers!", "They were bright as a rainbow, with soles that twinkled.", "“My goodness!” said Mo.", "“Who made these?”"],
    es: { vo: E(3), voSeconds: 13.09, captions: ["Por la mañana, ¡sobre la mesa estaban los tenis más bonitos del mundo!", "Brillaban como un arcoíris, con suelas que parpadeaban.", "«¡Cielos!», dijo Mateo.", "«¿Quién los hizo?»"] },
  },
  {
    id: "sold", label: "Sold!", vo: V(4), voSeconds: 12.2, lead: 0.5, tail: 1.4,
    captions: ["A runner saw them in the window and bought them right away.", "With the coins, Mo bought cloth for two pairs.", "Next morning, two new pairs were waiting!", "And a delivery robot came to pick up an order."],
    es: { vo: E(4), voSeconds: 14.6, captions: ["Una corredora los vio en la vitrina y los compró enseguida.", "Con las monedas, Mateo compró tela para dos pares.", "A la mañana siguiente, ¡lo esperaban dos pares nuevos!", "Y un robot repartidor llegó a recoger un pedido."] },
  },
  {
    id: "nights", label: "Night after night", vo: V(5), voSeconds: 13.17, lead: 0.5, tail: 1.2,
    captions: ["Night after night, it happened again.", "Red sneakers, blue sneakers, sneakers with stripes!", "Soon the little shop was full of happy customers,", "and Mo had a warm supper every evening."],
    es: { vo: E(5), voSeconds: 13.09, captions: ["Noche tras noche, pasaba lo mismo.", "¡Tenis rojos, tenis azules, tenis con rayas!", "Pronto la tiendita se llenó de clientes felices,", "y Mateo tenía una cena calientita cada noche."] },
  },
  {
    id: "hide", label: "Hiding", vo: V(6), voSeconds: 12.36, lead: 0.5, tail: 1.2,
    captions: ["“I must say thank you,” said Mo.", "So that night, he did not go to bed.", "He hid behind a tall stack of shoe boxes, and waited.", "Tick, tock. Tick, tock."],
    es: { vo: E(6), voSeconds: 12.43, captions: ["«Tengo que dar las gracias», dijo Mateo.", "Así que esa noche no se fue a dormir.", "Se escondió detrás de una torre de cajas de zapatos y esperó.", "Tic, tac. Tic, tac."] },
  },
  {
    id: "elves", label: "Two tiny elves", vo: V(7), voSeconds: 16.04, lead: 0.5, tail: 1.3,
    captions: ["At midnight, in danced two tiny elves!", "Tilly tapped the little 3D printer, and out came bouncy soles.", "Tock stitched as fast as a hummingbird. They sang while they worked.", "But their feet were bare, and their noses were pink from the chill."],
    es: { vo: E(7), voSeconds: 17.87, captions: ["A medianoche, ¡entraron bailando dos duendes diminutos!", "Tili tocó la pequeña impresora 3D, y salieron suelas saltarinas.", "Toc cosía rápido como un colibrí. Cantaban mientras trabajaban.", "Pero tenían los pies descalzos y la nariz rosada de frío."] },
  },
  {
    id: "gift", label: "A thank-you gift", vo: V(8), voSeconds: 16.43, lead: 0.5, tail: 1.5,
    captions: ["“They helped me,” Mo whispered, “now I can help them.”", "All day he sewed two teeny pairs of sneakers and two cozy hoodies.", "That night, the elves squealed with joy!", "They danced on the table and gave Mo a great big hug."],
    es: { vo: E(8), voSeconds: 18.52, captions: ["«Ellos me ayudaron», susurró Mateo, «ahora yo puedo ayudarlos».", "Todo el día cosió dos pares de tenis chiquititos y dos sudaderas calentitas.", "Esa noche, ¡los duendes gritaron de alegría!", "Bailaron sobre la mesa y le dieron a Mateo un gran abrazo."] },
  },
  {
    id: "moral", label: "The moral", vo: V(9), voSeconds: 10.61, lead: 0.6, tail: 2.6,
    captions: [], spoken: "And the moral of the story is: when someone is kind to you, be kind right back. And a thank you made with your own hands is the best kind of all. The end!",
    es: { vo: E(9), voSeconds: 11.08, captions: [], spoken: "Y la moraleja del cuento es: cuando alguien es bondadoso contigo, sé bondadoso también. Y un «gracias» hecho con tus propias manos es el mejor de todos. ¡Fin!" },
  },
];
