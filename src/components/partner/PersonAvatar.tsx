"use client";

import { Blobatar } from "@blobatar/react";
import type { Expression } from "blobatar/expression";
import { Heart } from "lucide-react";
import "blobatar/motion.css";

/**
 * Love palette. Hue and tone are pinned to lists, so every person still gets
 * their own colour (picked per seed), but only from pinks, roses, corals,
 * magentas and violets, and never the grey or ink swatches.
 * Values are 0-1 positions: hue position = degrees / 360 (OKLCH),
 * tone positions sit inside the pastel, mid, deep and bright swatches.
 */
const LOVE_TRAITS = {
  hue: [305 / 360, 330 / 360, 345 / 360, 355 / 360, 8 / 360, 22 / 360],
  tone: [0.1, 0.5, 0.7, 0.86],
};

interface PersonAvatarProps {
  /** Stable seed (user id). A placeholder renders while it is unknown. */
  seed: string | null | undefined;
  size: number;
  expression?: Expression;
  /** "always" for a hero/mascot, "hover" for a list item, omit for a static image. */
  animate?: "hover" | "always";
  /** Accessible name; without it the avatar is decorative. */
  title?: string;
  /** Small heart badge in the corner, for the one avatar a screen is about. */
  heart?: boolean;
  className?: string;
}

// The tile is ours rather than the library's squircle, so it can follow the
// light and dark themes; the library has no per-theme backdrop in 2.7.
const TILE =
  "relative inline-flex shrink-0 items-center justify-center rounded-[32%] border border-pink-200/70 bg-linear-to-br from-pink-50 via-rose-50 to-pink-100 shadow-[inset_0_1px_1px_rgba(255,255,255,.9),0_4px_12px_rgba(207,49,112,.12)] dark:border-pink-400/20 dark:from-pink-500/20 dark:via-rose-500/10 dark:to-fuchsia-500/15 dark:shadow-[inset_0_1px_1px_rgba(255,255,255,.08),0_4px_14px_rgba(0,0,0,.3)]";

export function PersonAvatar({
  seed,
  size,
  expression,
  animate,
  title,
  heart,
  className,
}: PersonAvatarProps) {
  const style = { width: size, height: size };

  if (!seed) {
    return <span aria-hidden className={`${TILE} animate-pulse ${className ?? ""}`} style={style} />;
  }

  const common = {
    name: seed,
    size,
    background: false as const,
    traits: LOVE_TRAITS,
    title,
    expression,
  };
  const badge = Math.max(14, Math.round(size * 0.3));

  return (
    <span className={`${TILE} ${className ?? ""}`} style={style}>
      {animate ? <Blobatar {...common} animate={animate} /> : <Blobatar {...common} />}
      {heart ? (
        <span
          aria-hidden
          className="absolute -right-1.5 -bottom-1.5 flex items-center justify-center rounded-full border-2 border-white bg-linear-to-br from-pink-400 to-rose-500 text-white shadow-[0_4px_10px_rgba(207,49,112,.35)] dark:border-zinc-900"
          style={{ width: badge, height: badge }}
        >
          <Heart className="fill-current" style={{ width: badge * 0.55, height: badge * 0.55 }} />
        </span>
      ) : null}
    </span>
  );
}
