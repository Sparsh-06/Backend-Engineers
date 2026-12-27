import type { ReactNode } from "react";

function Row({ label, tag, strong = false }: { label: string; tag: string; strong?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3 py-2.5">
      <span>{label}</span>
      <span
        className={`min-w-20 rounded-md px-2.5 py-1 text-center text-sm font-semibold ${
          strong ? "bg-black text-white" : "bg-[#ff4d00]/12 text-black"
        }`}
      >
        {tag}
      </span>
    </div>
  );
}

function Panel({ children }: { children: ReactNode }) {
  return (
    <div className="w-full max-w-sm rounded-xl bg-white px-4 py-2 text-[15px] font-medium text-black/80 shadow-[0_8px_24px_rgb(0_0_0/0.08)]">
      {children}
    </div>
  );
}

const RequestVisual = () => (
  <div className="flex w-full max-w-sm flex-col gap-3 text-[15px] font-semibold text-black">
    <div className="mr-auto rounded-xl rounded-bl-sm bg-white px-4 py-3 shadow-[0_8px_24px_rgb(0_0_0/0.08)]">
      <span className="block text-sm font-medium text-black/65">Browser asks</span>
      GET /profile
    </div>
    <div className="ml-auto rounded-xl rounded-br-sm bg-black px-4 py-3 text-white">
      <span className="block text-sm font-medium text-white/70">Server answers</span>
      <span className="mr-2 inline-block size-2 rounded-full bg-[#ff4d00] align-middle" />
      200 OK
    </div>
  </div>
);

const EventLoopVisual = () => (
  <Panel>
    <div className="divide-y divide-black/10">
      <Row label="Read a big file" tag="Waiting" strong />
      <Row label="Answer Maya" tag="Done" />
      <Row label="Answer Leo" tag="Done" />
    </div>
  </Panel>
);

const RateLimitVisual = () => (
  <Panel>
    <div className="flex items-center gap-4 py-2">
      <svg viewBox="0 0 88 88" className="size-22 shrink-0">
        <circle cx="44" cy="44" r="37" fill="none" stroke="#ff4d00" strokeWidth="9" />
        <text x="44" y="46" textAnchor="middle" className="fill-black text-[22px] font-semibold">
          100
        </text>
        <text x="44" y="60" textAnchor="middle" className="fill-black/65 text-[12px] font-medium">
          of 100
        </text>
      </svg>
      <div className="grow divide-y divide-black/10">
        <Row label="100th" tag="Allowed" />
        <Row label="101st" tag="Blocked" strong />
      </div>
    </div>
  </Panel>
);

// Looking up 42 in a B-tree: the orange route is the only one that gets read.
const TREE_NODES = [
  { x: 150, y: 6, keys: ["30", "60"], hit: true },
  { x: 24, y: 72, keys: ["12", "21"], hit: false },
  { x: 150, y: 72, keys: ["42", "51"], hit: true },
  { x: 276, y: 72, keys: ["70", "88"], hit: false },
];

const TreeVisual = () => (
  <svg viewBox="0 0 400 116" className="w-full max-w-md">
    <path d="M200 44 74 72M200 44 326 72" stroke="#000" strokeOpacity=".25" strokeWidth="1.5" strokeDasharray="4 5" />
    <path d="M200 44V72" stroke="#ff4d00" strokeWidth="3" />
    {TREE_NODES.map((node) => (
      <g key={node.keys[0]} transform={`translate(${node.x} ${node.y})`}>
        <rect
          width="100"
          height="38"
          rx="9"
          fill="#fff"
          stroke={node.hit ? "#ff4d00" : "none"}
          strokeWidth="2"
        />
        {node.keys[0] === "42" && <rect x="5" y="5" width="44" height="28" rx="6" fill="#ff4d00" fillOpacity=".16" />}
        <path d="M50 8v22" stroke="#000" strokeOpacity=".15" />
        {node.keys.map((key, index) => (
          <text
            key={key}
            x={27 + index * 47}
            y="24.5"
            textAnchor="middle"
            className={`text-[15px] font-semibold ${node.hit ? "fill-black" : "fill-black/60"}`}
          >
            {key}
          </text>
        ))}
      </g>
    ))}
  </svg>
);

const CacheVisual = () => (
  <div className="w-full max-w-md rounded-xl bg-white p-4 text-[15px] font-medium text-black/80 shadow-[0_8px_24px_rgb(0_0_0/0.08)]">
    <div className="flex justify-between">
      <span>From the cache</span>
      <span className="font-semibold text-black">Quick</span>
    </div>
    <div className="mt-1.5 h-2.5 rounded-full bg-background">
      <div className="h-full w-[12%] rounded-full bg-[#ff4d00]" />
    </div>
    <div className="mt-3.5 flex justify-between">
      <span>From the database</span>
      <span className="font-semibold text-black">Slower</span>
    </div>
    <div className="mt-1.5 h-2.5 rounded-full bg-background">
      <div className="h-full w-[86%] rounded-full bg-black" />
    </div>
  </div>
);

export const topicVisuals: Record<string, { label: string; visual: ReactNode }> = {
  "backend-fundamentals": { label: "Request and response", visual: <RequestVisual /> },
  "language-runtimes": { label: "Event loop", visual: <EventLoopVisual /> },
  "protocols-and-apis": { label: "Rate limiting", visual: <RateLimitVisual /> },
  "algorithms-in-backend": { label: "Finding 42 in a B-tree", visual: <TreeVisual /> },
  "data-storage": { label: "Caching", visual: <CacheVisual /> },
};
