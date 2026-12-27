/*
 * Small isometric illustrations built from blocks, matching the hero tower.
 * Boxes are painted in array order, so list them back to front, bottom to top.
 */

export type BlockTone = "ink" | "hot" | "ghost";

export type Block = {
  at: [x: number, y: number, z: number];
  size: [width: number, depth: number, height: number];
  tone?: BlockTone;
};

const TONES: Record<BlockTone, { top: string; left: string; right: string }> = {
  ink: { top: "#34312e", left: "#141312", right: "#000000" },
  hot: { top: "#ff8051", left: "#ff4d00", right: "#d43e00" },
  ghost: { top: "#fbf9f6", left: "#ded7ce", right: "#cfc7bd" },
};

const point = (x: number, y: number, z: number) => [(x - y) * 0.866, (x + y) * 0.5 - z] as const;

function facesOf({ at: [x, y, z], size: [w, d, h] }: Block) {
  const near = point(x + w, y + d, z);
  const nearTop = point(x + w, y + d, z + h);
  const leftTop = point(x, y + d, z + h);
  const rightTop = point(x + w, y, z + h);
  return {
    left: [point(x, y + d, z), near, nearTop, leftTop],
    right: [point(x + w, y, z), near, nearTop, rightTop],
    top: [point(x, y, z + h), rightTop, nearTop, leftTop],
  };
}

/** `width` and `height` are the visible area in block units, centred on the art. */
export function BlockArt({
  blocks,
  width,
  height,
  className,
}: {
  blocks: Block[];
  width: number;
  height: number;
  className?: string;
}) {
  const drawn = blocks.map((block) => ({ tone: block.tone ?? "ink", faces: facesOf(block) }));
  const points = drawn.flatMap(({ faces }) => [...faces.left, ...faces.right, ...faces.top]);
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  const left = (Math.min(...xs) + Math.max(...xs) - width) / 2;
  const top = (Math.min(...ys) + Math.max(...ys) - height) / 2;

  return (
    <svg
      viewBox={`${left.toFixed(3)} ${top.toFixed(3)} ${width} ${height}`}
      aria-hidden="true"
      className={className}
    >
      {drawn.map(({ tone, faces }, index) =>
        (["left", "right", "top"] as const).map((side) => (
          <polygon
            key={`${index}-${side}`}
            points={faces[side].map((pair) => pair.map((n) => n.toFixed(3)).join(",")).join(" ")}
            strokeWidth="0.02"
            strokeLinejoin="round"
            style={{ fill: TONES[tone][side], stroke: TONES[tone][side] }}
            className="transition-[fill,stroke] duration-300 motion-reduce:transition-none"
          />
        )),
      )}
    </svg>
  );
}

export type ArtName =
  | "build"
  | "interview"
  | "canvas"
  | "deepdive"
  | "architecture"
  | "concepts"
  | "cloud"
  | "notes"
  | "watch"
  | "happened";

const cube = (x: number, y: number, z: number, tone?: BlockTone): Block => ({
  at: [x, y, z],
  size: [1, 1, 1],
  tone,
});

const ART: Record<ArtName, Block[]> = {
  // A structure with its last block being placed.
  build: [
    cube(0, 0, 0), cube(1, 0, 0), cube(0, 1, 0), cube(1, 1, 0),
    cube(0, 0, 1), cube(1, 0, 1), cube(0, 1, 1),
    cube(1, 1, 1.7, "hot"),
  ],
  // Three rising levels.
  interview: [
    { at: [0, 0, 0], size: [1, 1.6, 1.65], tone: "hot" },
    { at: [1, 0, 0], size: [1, 1.6, 1.1] },
    { at: [2, 0, 0], size: [1, 1.6, 0.55] },
  ],
  // Components wired together.
  canvas: [
    { at: [0.9, 0.42, 0.08], size: [1.6, 0.16, 0.08], tone: "ghost" },
    { at: [0.42, 0.9, 0.08], size: [0.16, 1.6, 0.08], tone: "ghost" },
    { at: [0, 0, 0], size: [1, 1, 1], tone: "hot" },
    { at: [2.3, 0, 0], size: [1, 1, 0.6] },
    { at: [0, 2.3, 0], size: [1, 1, 0.6] },
  ],
  // Layers pulled apart, down to the deepest one.
  deepdive: [
    { at: [0, 0, 0], size: [2, 2, 0.4], tone: "hot" },
    { at: [0, 0, 0.85], size: [2, 2, 0.4] },
    { at: [0, 0, 1.7], size: [2, 2, 0.4] },
  ],
  // A skyline.
  architecture: [
    { at: [0, 0, 0], size: [1, 1, 2] },
    { at: [1.25, 0, 0], size: [1, 1, 1.3], tone: "hot" },
    { at: [0, 1.25, 0], size: [1, 1, 1] },
    { at: [1.25, 1.25, 0], size: [1, 1, 0.5] },
  ],
  // One term lifted out of the grid.
  concepts: [
    ...[0, 1, 2].flatMap((x) =>
      [0, 1, 2].map((y): Block => ({
        at: [x * 0.95, y * 0.95, 0],
        size: [0.82, 0.82, 0.35],
        tone: x === 1 && y === 1 ? "ghost" : "ink",
      })),
    ),
    { at: [0.95, 0.95, 1.1], size: [0.82, 0.82, 0.35], tone: "hot" },
  ],
  // Three providers floating over the ground.
  cloud: [
    { at: [0, 0, 0], size: [2.5, 2.5, 0.15], tone: "ghost" },
    { at: [0.2, 0.2, 0.9], size: [0.95, 0.95, 0.7] },
    { at: [1.35, 0.2, 1.2], size: [0.95, 0.95, 0.7], tone: "hot" },
    { at: [0.2, 1.35, 0.7], size: [0.95, 0.95, 0.7] },
  ],
  // A screen with its play block lit.
  watch: [
    { at: [0, 0, 0], size: [2.4, 0.9, 0.2], tone: "ghost" },
    { at: [0, 0.3, 0.2], size: [2.4, 0.3, 1.7] },
    { at: [0.8, 0.6, 0.65], size: [0.8, 0.3, 0.8], tone: "hot" },
  ],
  // A stack with the one broken layer pushed out.
  happened: [
    { at: [0, 0, 0], size: [1.7, 1.7, 0.5] },
    { at: [0.7, 0.35, 0.6], size: [1.7, 1.7, 0.5], tone: "hot" },
    { at: [0, 0, 1.2], size: [1.7, 1.7, 0.5] },
  ],
  notes: [
    { at: [0, 0, 0], size: [1.7, 2.2, 0.3] },
    { at: [0.12, 0.12, 0.3], size: [1.7, 2.2, 0.2], tone: "ghost" },
    { at: [0, 0, 0.5], size: [1.7, 2.2, 0.3], tone: "hot" },
  ],
};

export function NavArt({ name, className }: { name: ArtName; className?: string }) {
  return <BlockArt blocks={ART[name]} width={5.6} height={4.3} className={className} />;
}
