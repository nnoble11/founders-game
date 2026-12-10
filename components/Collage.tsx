import Image from "next/image";
import type { CSSProperties } from "react";

export type CollageTile = {
  src: string;
  alt: string;
  /** Grid lines on the 12×12 square, start inclusive, end exclusive. */
  col: [number, number];
  row: [number, number];
  /** The photo is portrait (9:16). Landscape (16:9) otherwise. */
  tall?: boolean;
  /** object-position, for tiles that crop away the subject at center. */
  focus?: string;
};

const GRID = 12;
// Widest rendered collage from lg up: half of the max-w-7xl content column
// (1280 − 2×40 padding − 32 gap) / 2.
const DESKTOP_WIDTH = 584;

/**
 * object-cover fills the tile, so the photo has to be at least as wide as the
 * tile and as wide as the tile's height at the photo's own aspect ratio.
 */
function sizesFor({ col, row, tall }: CollageTile) {
  const cols = col[1] - col[0];
  const rows = row[1] - row[0];
  const span = Math.min(GRID, Math.max(cols, rows * (tall ? 9 / 16 : 16 / 9)));
  return `(min-width: 1024px) ${Math.ceil((span / GRID) * DESKTOP_WIDTH)}px, ${Math.ceil((span / GRID) * 100)}vw`;
}

/** Hover growth scaled to the tile's short side, so small and large tiles grow by a similar amount. */
function growFor({ col, row }: CollageTile) {
  const shortSide = Math.min(col[1] - col[0], row[1] - row[0]);
  return Math.min(1.12, 1 + 0.24 / shortSide).toFixed(3);
}

/** Photos packed unevenly into a square. Hover behaviour lives in globals.css (.collage). */
export default function Collage({ tiles }: { tiles: CollageTile[] }) {
  return (
    <div className="collage grid aspect-square grid-cols-12 grid-rows-12 gap-1 sm:gap-1.5">
      {tiles.map((tile) => (
        <div
          key={tile.src}
          className="collage-tile"
          style={
            {
              gridColumn: `${tile.col[0]} / ${tile.col[1]}`,
              gridRow: `${tile.row[0]} / ${tile.row[1]}`,
              "--grow": growFor(tile),
            } as CSSProperties
          }
        >
          <Image
            src={tile.src}
            alt={tile.alt}
            fill
            sizes={sizesFor(tile)}
            className="object-cover"
            style={tile.focus ? { objectPosition: tile.focus } : undefined}
          />
        </div>
      ))}
    </div>
  );
}
