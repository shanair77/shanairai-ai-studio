/**
 * Looks — how strongly the shared pastel art is "turned up".
 *
 *   pastel  the original soft bedtime look (no change)
 *   bright  "bright pastel": livelier colour and a soft ink outline round characters and props
 *   bold    near-cartoon: strong colour and a thicker outline
 *
 * A look is applied as a layer over a scene, so every story (old and new) can switch without
 * redrawing: colour via a CSS filter on the scene, outlines via the `--char-outline` variable
 * that `place()` reads (only things positioned with `place()` — characters and props — get one;
 * backgrounds stay clean). Captions and titles sit outside the layer and are never filtered.
 */

import React from "react";
import { AbsoluteFill } from "remotion";

export type LookName = "pastel" | "bright" | "bold";

/** The look new videos use unless a composition is given another. */
export const DEFAULT_LOOK: LookName = "bright"; // owner chose "bright pastel" on 2026-12-03

type LookSpec = { filter: string; outline: { width: number; color: string } | null };

export const LOOKS: Record<LookName, LookSpec> = {
  pastel: { filter: "none", outline: null },
  bright: { filter: "saturate(1.6) contrast(1.06)", outline: { width: 3, color: "#4E3D60" } },
  bold: { filter: "saturate(2.3) contrast(1.28) brightness(0.93)", outline: { width: 5, color: "#3B2C4A" } },
};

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
      {children}
    </AbsoluteFill>
  );
};
