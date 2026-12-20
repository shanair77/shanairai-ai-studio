/**
 * Looks — how strongly the shared pastel art is "turned up".
 *
 *   pastel  the original soft bedtime look (no change)
 *   bright  "bright pastel": livelier colour and a soft ink outline round characters and props
 *   bold    near-cartoon: strong colour and a thicker outline
 *   storybook  "storybook bright" (the default): deepens pale fills into rich mid-tones with a tone
 *              curve (whites stay white, so it never goes muddy), plus a firmer outline
 *
 * A look is applied as a layer over a scene, so every story (old and new) can switch without
 * redrawing: colour via a CSS filter on the scene, outlines via the `--char-outline` variable
 * that `place()` reads (only things positioned with `place()` — characters and props — get one;
 * backgrounds stay clean). Captions and titles sit outside the layer and are never filtered.
 */

import React from "react";
import { AbsoluteFill } from "remotion";

export type LookName = "pastel" | "bright" | "bold" | "storybook";

/** The look new videos use unless a composition is given another. */
export const DEFAULT_LOOK: LookName = "storybook"; // owner chose "storybook bright" on 2026-12-20 (was "bright" from 2026-12-03)

type LookSpec = { filter: string; outline: { width: number; color: string } | null };

export const LOOKS: Record<LookName, LookSpec> = {
  pastel: { filter: "none", outline: null },
  bright: { filter: "saturate(1.6) contrast(1.06)", outline: { width: 3, color: "#4E3D60" } },
  bold: { filter: "saturate(2.3) contrast(1.28) brightness(0.93)", outline: { width: 5, color: "#3B2C4A" } },
  storybook: { filter: "url(#kids-storybook-curve) saturate(1.45)", outline: { width: 4, color: "#3E2F50" } },
};

/** Per-channel gamma: pulls pastels toward their full colour while 0 and 1 (black, white) stay put. */
const StorybookCurve: React.FC = () => (
  <svg width={0} height={0} style={{ position: "absolute" }}>
    <filter id="kids-storybook-curve" colorInterpolationFilters="sRGB">
      <feComponentTransfer>
        <feFuncR type="gamma" amplitude={1} exponent={1.9} offset={0} />
        <feFuncG type="gamma" amplitude={1} exponent={1.75} offset={0} />
        <feFuncB type="gamma" amplitude={1} exponent={1.6} offset={0} />
      </feComponentTransfer>
    </filter>
  </svg>
);

const outlineFilter = (o: LookSpec["outline"]) =>
  o
    ? [
        `drop-shadow(${o.width}px 0 0 ${o.color})`,
        `drop-shadow(-${o.width}px 0 0 ${o.color})`,
        `drop-shadow(0 ${o.width}px 0 ${o.color})`,
        `drop-shadow(0 -${o.width}px 0 ${o.color})`,
      ].join(" ")
    : "none";

/** Wrap scene art (never captions) in a look. */
export const LookLayer: React.FC<{ look?: LookName; children: React.ReactNode }> = ({ look = DEFAULT_LOOK, children }) => {
  const spec = LOOKS[look];
  if (look === "pastel") return <>{children}</>;
  return (
    <AbsoluteFill
      style={{ filter: spec.filter, ["--char-outline" as string]: outlineFilter(spec.outline) } as React.CSSProperties}
    >
      {look === "storybook" ? <StorybookCurve /> : null}
      {children}
    </AbsoluteFill>
  );
};
