import type { CSSProperties, ReactNode } from "react";
import styles from "./tool-panels.module.css";

const vars = (values: Record<string, string | number>) => values as CSSProperties;

/** Sizes a drawing to its card and lets the browser skip it while off screen. */
function Scene({ width, height, max, children }: { width: number; height: number; max: string; children: ReactNode }) {
  return (
    <div style={{ aspectRatio: `${width} / ${height}` }} className={`${max} relative w-full`}>
      {/* The extra room keeps soft shadows from being cut off. */}
      <div className="absolute -inset-5 p-5 [content-visibility:auto]">
        <svg viewBox={`0 0 ${width} ${height}`} className={`${styles.scene} size-full overflow-visible`}>
          {children}
        </svg>
      </div>
    </div>
  );
}

// Face colours for the 3D blocks: top, left, right.
const tones = {
  white: ["#ffffff", "#ebe6df", "#d5cdc3"],
  black: ["#45403b", "#211e1c", "#0b0a09"],
  orange: ["#ff8a5e", "#ff4d00", "#cc3d00"],
};

/** A 3D block. x and y mark the middle of its top face, w is half its width. */
function Block({ x, y, w, h, tone }: { x: number; y: number; w: number; h: number; tone: keyof typeof tones }) {
  const [top, left, right] = tones[tone];
  const d = w / 2;
  return (
    <>
      <path fill={top} d={`M${x} ${y - d}L${x + w} ${y}L${x} ${y + d}L${x - w} ${y}Z`} />
      <path fill={left} d={`M${x - w} ${y}L${x} ${y + d}V${y + d + h}L${x - w} ${y + h}Z`} />
      <path fill={right} d={`M${x + w} ${y}L${x} ${y + d}V${y + d + h}L${x + w} ${y + h}Z`} />
    </>
  );
}

const Shadow = ({ x, y, rx }: { x: number; y: number; rx: number }) => (
  <ellipse cx={x} cy={y} rx={rx * 1.2} ry={Math.min(rx * 0.55, 16)} fill="url(#tool-shadow)" />
);

/** Shared by every scene. A gradient, because a live blur slows the animation. */
export const ShadowPaint = () => (
  <svg aria-hidden="true" className="absolute size-0">
    <radialGradient id="tool-shadow">
      <stop offset="0" stopOpacity=".28" />
      <stop offset=".55" stopOpacity=".14" />
      <stop offset="1" stopOpacity="0" />
    </radialGradient>
  </svg>
);

const levels = [
  { name: "SDE1", x: 66, y: 206 },
  { name: "SDE2", x: 170, y: 156 },
  { name: "SDE3+", x: 274, y: 106 },
];

/** A ball climbs from one level to the next, facing a question on each step. */
export function InterviewPanel() {
  return (
    <Scene width={340} height={300} max="max-w-[380px]">
      {levels.map(({ name, x, y }, index) => (
        <g key={name}>
          <Block x={x} y={y} w={50} h={262 - y} tone="white" />
          <path
            className={styles.lit}
            style={vars({ "--at": index })}
            fill="#ff8a5e"
            d={`M${x} ${y - 25}L${x + 50} ${y}L${x} ${y + 25}L${x - 50} ${y}Z`}
          />
          <text transform={`matrix(1 .5 0 1 ${x - 25} ${y + 33})`} textAnchor="middle" fontSize="14" fontWeight="700">
            {name}
          </text>
        </g>
      ))}
      <g className={styles.climbX}>
        <g className={styles.climbY}>
          <circle cx="66" cy="189" r="17" fill="#ff4d00" />
          <ellipse cx="60" cy="181" rx="6" ry="4" className="fill-white/60" transform="rotate(-35 60 181)" />
          <g className={styles.ask}>
            <path fill="#fff" d="M52 118h28a12 12 0 0 1 12 12v18a12 12 0 0 1-12 12h-7l-7 8-7-8h-7a12 12 0 0 1-12-12v-18a12 12 0 0 1 12-12Z" />
            <text x="66" y="148" textAnchor="middle" fontSize="24" fontWeight="700">?</text>
          </g>
          <g className={styles.solved}>
            <circle cx="66" cy="138" r="21" fill="#d9ff63" />
            <path d="m57 138 6.5 7 12-14" fill="none" stroke="#000" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      </g>
    </Scene>
  );
}

// Lines between the machines, as start point and distance.
const wires = [
  { x: 48, y: 112, dx: 90, dy: -52 },
  { x: 48, y: 112, dx: 90, dy: 52 },
  { x: 138, y: 60, dx: 92, dy: 52 },
  { x: 138, y: 164, dx: 92, dy: -52 },
];

/** A server is dragged in, traffic flows, and the database overheats and cracks. */
export function CanvasPanel() {
  return (
    <Scene width={280} height={226} max="max-w-[290px]">
      <g className="fill-black/20">
        {Array.from({ length: 48 }, (_, dot) => (
          <circle key={dot} cx={17 + (dot % 8) * 35} cy={18 + Math.floor(dot / 8) * 38} r="1.5" />
        ))}
      </g>
      {wires.map(({ x, y, dx, dy }, index) => (
        <path
          key={index}
          className={index % 2 ? styles.newWire : undefined}
          d={`M${x} ${y}l${dx} ${dy}`}
          stroke="#000"
          strokeOpacity=".35"
          strokeWidth="2"
          strokeDasharray="4 5"
        />
      ))}
      <g className={styles.traffic}>
        {wires.flatMap(({ x, y, dx, dy }, index) =>
          [0, 0.45].map((delay) => (
            <circle
              key={`${index}-${delay}`}
              cx={x}
              cy={y}
              r="4.5"
              fill="#ff4d00"
              className={styles.request}
              style={vars({ "--dx": `${dx}px`, "--dy": `${dy}px`, animationDelay: `${-delay}s` })}
            />
          )),
        )}
      </g>
      <Shadow x={48} y={136} rx={28} />
      <Block x={48} y={104} w={27} h={20} tone="black" />
      <Shadow x={138} y={84} rx={28} />
      <Block x={138} y={48} w={27} h={26} tone="white" />
      <g className={styles.dragged}>
        <Shadow x={138} y={188} rx={28} />
        <Block x={138} y={152} w={27} h={26} tone="white" />
        <path className={styles.cursor} d="m150 164 6 27 7-9 12-2Z" fill="#000" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
      </g>
      <g className={styles.database}>
        <Shadow x={230} y={142} rx={30} />
        <path fill="#e4ddd4" d="M202 88v46c0 7 12.5 12 28 12s28-5 28-12V88Z" />
        <g className={styles.heat}>
          <path fill="#ff4d00" d="M202 88v46c0 7 12.5 12 28 12s28-5 28-12V88Z" />
        </g>
        <ellipse cx="230" cy="88" rx="28" ry="11" fill="#fff" />
        <path fill="none" stroke="#000" strokeOpacity=".25" strokeWidth="2" d="M202 104c0 7 12.5 12 28 12s28-5 28-12M202 120c0 7 12.5 12 28 12s28-5 28-12" />
        <path className={styles.crack} fill="none" stroke="#000" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" pathLength="1" d="m234 98-9 13 11 7-8 12 6 14" />
      </g>
      <g className={styles.warning}>
        <circle cx="230" cy="52" r="17" fill="#000" />
        <path d="M230 43v11M230 61v.1" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      </g>
    </Scene>
  );
}

const teeth = Array.from({ length: 8 }, (_, tooth) => tooth * 45);

/** A long link rolls into the machine and comes out short. */
export function BuildPanel() {
  return (
    <Scene width={280} height={210} max="max-w-[290px]">
      <defs>
        <clipPath id="tool-in"><path d="M-30 0h170v210H-30z" /></clipPath>
        <clipPath id="tool-out"><path d="M140 0h170v210H140z" /></clipPath>
      </defs>
      <Shadow x={140} y={190} rx={120} />
      {/* Conveyor belt */}
      <rect x="6" y="154" width="268" height="26" rx="13" fill="#211e1c" />
      <path className={styles.belt} d="M20 156h240" stroke="#fff" strokeOpacity=".4" strokeWidth="3" strokeDasharray="8 12" />
      {[20, 80, 140, 200, 260].map((x) => (
        <circle key={x} cx={x} cy="168" r="6" fill="#8d8072" />
      ))}
      <g clipPath="url(#tool-in)">
        <g className={styles.longLink}>
          <rect x="-86" y="122" width="178" height="30" rx="8" fill="#fff" />
          <text x="3" y="142" textAnchor="middle" fontSize="13" fontWeight="600">/topics/nodejs-event-loop</text>
        </g>
      </g>
      <g clipPath="url(#tool-out)">
        <g className={styles.shortLink}>
          <rect x="201" y="116" width="66" height="36" rx="9" fill="#d9ff63" />
          <text x="234" y="140" textAnchor="middle" fontSize="18" fontWeight="700">/4C9i</text>
        </g>
      </g>
      <g className={styles.machine}>
        <path d="M118 44V26h14v18" fill="#8d8072" />
        <circle className={styles.puff} cx="125" cy="16" r="8" fill="#fff" />
        <rect x="94" y="42" width="92" height="112" rx="16" fill="#0b0a09" />
        <rect x="94" y="42" width="84" height="112" rx="16" fill="#2b2724" />
        <circle cx="136" cy="90" r="31" fill="#f4f0ea" />
        <g className={styles.gear}>
          {teeth.map((angle) => (
            <rect key={angle} x="131" y="66" width="10" height="12" rx="2" fill="#ff4d00" transform={`rotate(${angle} 136 90)`} />
          ))}
          <circle cx="136" cy="90" r="17" fill="#ff4d00" />
          <circle cx="136" cy="90" r="7" fill="#f4f0ea" />
        </g>
        <path d="M108 136h34" stroke="#fff" strokeOpacity=".35" strokeWidth="5" strokeLinecap="round" />
        <circle className={styles.lamp} cx="162" cy="136" r="5" fill="#d9ff63" />
      </g>
    </Scene>
  );
}

const terms = [
  { term: "Sharding", meaning: ["One database, split", "across many machines"] },
  { term: "Cold start", meaning: ["The wait while a", "function wakes up"] },
  { term: "Idempotency", meaning: ["Do it twice, get the", "same result as once"] },
];

const rightPage = "M140 172c22-13 56-16 92-9v46c-36-7-70-4-92 9Z";
const leftPage = "M140 172c-22-13-56-16-92-9v46c36-7 70-4 92 9Z";

/** Pages turn and a term rises out of the book with its plain meaning. */
export function GlossaryPanel() {
  return (
    <Scene width={280} height={232} max="max-w-[290px]">
      <Shadow x={140} y={216} rx={104} />
      <path fill="#0b0a09" d="M140 180c-24-13-60-15-100-8v48c38-7 74-5 94 6h12c20-11 56-13 94-6v-48c-40-7-76-5-100 8Z" />
      <path fill="#fff" d={leftPage} />
      <path fill="#efe9e1" d={rightPage} />
      <g fill="none" stroke="#000" strokeOpacity=".22" strokeWidth="3" strokeLinecap="round">
        <path d="M62 174c22-3 44-1 62 6M62 186c22-3 44-1 62 6M62 198c14-2 28-1 40 2" />
        <path d="M218 174c-22-3-44-1-62 6M218 186c-22-3-44-1-62 6M218 198c-14-2-28-1-40 2" />
      </g>
      <path className={styles.page} fill="#fff" stroke="#000" strokeOpacity=".12" d={rightPage} />
      {terms.map(({ term, meaning }, index) => (
        <g key={term} className={styles.term} style={vars({ "--step": index })}>
          <path fill="#fff" stroke="#000" strokeOpacity=".08" d="M54 14h172a16 16 0 0 1 16 16v78a16 16 0 0 1-16 16h-74l-12 13-12-13H54a16 16 0 0 1-16-16V30a16 16 0 0 1 16-16Z" />
          <rect x="56" y="33" width="6" height="22" rx="3" fill="#ff4d00" />
          <text x="72" y="51" fontSize="21" fontWeight="700">{term}</text>
          <text fontSize="15" fontWeight="500" fillOpacity=".75">
            <tspan x="56" y="80">{meaning[0]}</tspan>
            <tspan x="56" y="101">{meaning[1]}</tspan>
          </text>
        </g>
      ))}
    </Scene>
  );
}

const clouds = [
  { provider: "AWS", service: "EC2", x: 54, y: 122 },
  { provider: "GCP", service: "Compute Engine", x: 140, y: 88 },
  { provider: "Azure", service: "Virtual Machines", x: 226, y: 122 },
];

/** One server hops across three clouds and changes its name on each. */
export function CloudPanel() {
  return (
    <Scene width={280} height={226} max="max-w-[290px]">
      {clouds.map(({ provider, x, y }, index) => (
        <g key={provider} className={styles.cloud} style={vars({ "--step": index })}>
          <Shadow x={x} y={y + 46} rx={34} />
          <path
            fill={index === 1 ? "#fff" : "#f7f3ee"}
            transform={`translate(${x - 42} ${y - 14})`}
            d="M18 54a18 18 0 0 1-3-35.7A24 24 0 0 1 58 10a20 20 0 0 1 10 44Z"
          />
          <text x={x} y={y + 28} textAnchor="middle" fontSize="15" fontWeight="700">{provider}</text>
        </g>
      ))}
      <g className={styles.hopX}>
        <g className={styles.hopY}>
          <Block x={54} y={76} w={21} h={26} tone="orange" />
          <path d="m38 90 10 5M38 98l10 5" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      </g>
      <rect x="54" y="184" width="172" height="36" rx="10" fill="#0b0a09" />
      {clouds.map(({ service }, index) => (
        <text key={service} className={styles.service} style={vars({ "--step": index })} x="140" y="208" textAnchor="middle" fontSize="16" fontWeight="600" fill="#fff">
          {service}
        </text>
      ))}
    </Scene>
  );
}

const Eye = ({ x }: { x: number }) => (
  <g>
    <g className={styles.eye}>
      <path d={`M${x - 26} 180q26-30 52 0q-26 30-52 0Z`} fill="#fff" />
      <g className={styles.pupil}>
        <circle cx={x} cy="180" r="10" fill="#0b0a09" />
        <circle cx={x + 3} cy="176" r="3" fill="#fff" />
      </g>
    </g>
  </g>
);

/** A request goes through a VPN tunnel, out of sight, and reaches the web. */
export function DeepDivePanel() {
  return (
    <Scene width={300} height={326} max="max-w-[320px]">
      <defs>
        <clipPath id="tool-globe"><circle cx="150" cy="62" r="54" /></clipPath>
        <linearGradient id="tool-tunnel" x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".95" />
          <stop offset=".35" stopColor="#fff" stopOpacity=".45" />
          <stop offset="1" stopColor="#fff" stopOpacity=".85" />
        </linearGradient>
      </defs>
      <path d="M150 116v148" stroke="#000" strokeOpacity=".3" strokeWidth="2" strokeDasharray="4 5" />
      <Eye x={62} />
      <Eye x={238} />

      {/* Laptop */}
      <Shadow x={150} y={312} rx={84} />
      <rect x="100" y="246" width="100" height="58" rx="8" fill="#0b0a09" />
      <rect x="107" y="253" width="86" height="45" rx="3" fill="#f4f0ea" />
      <path d="M82 304h136l-7 10a6 6 0 0 1-5 2H94a6 6 0 0 1-5-2Z" fill="#45403b" />

      <g className={styles.parcel}>
        <rect x="138" y="264" width="24" height="24" rx="6" fill="#ff4d00" />
        <path d="M144 276h11m-4-4 4 4-4 4" transform="rotate(-90 150 276)" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Tunnel */}
      <ellipse cx="150" cy="226" rx="32" ry="10" fill="#cfc5b8" />
      <path d="M118 138v88c0 6 14 10 32 10s32-4 32-10v-88Z" fill="url(#tool-tunnel)" stroke="#fff" strokeWidth="1.5" />
      <ellipse cx="150" cy="138" rx="32" ry="10" fill="#fff" />
      <ellipse cx="150" cy="138" rx="23" ry="6" fill="#45403b" />
      <g className={styles.padlock}>
        <path d="M141 180v-7a9 9 0 0 1 18 0v7" fill="none" stroke="#0b0a09" strokeWidth="5" />
        <rect x="134" y="179" width="32" height="26" rx="7" fill="#0b0a09" />
        <circle cx="150" cy="191" r="4" fill="#d9ff63" />
      </g>

      {/* Globe */}
      <circle className={styles.ring} cx="150" cy="62" r="54" fill="none" stroke="#ff4d00" strokeWidth="3" />
      <circle cx="150" cy="62" r="54" fill="#0b0a09" />
      <g clipPath="url(#tool-globe)">
        <g className={styles.lands} fill="#f4f0ea">
          {[0, 150].map((shift) => (
            <g key={shift} transform={`translate(${shift} 0)`}>
              <path d="M98 34q18-16 38-8t14 20q-14 4-16 16t-14 6-22-34Z" />
              <path d="M136 78q18-8 26 6t-6 32q-12-4-20-38Z" />
              <path d="M176 26q22-10 40 6t6 28q-22 2-30-10t-16-24Z" />
              <path d="M200 82q16-6 22 6t-10 16q-14-6-12-22Z" />
            </g>
          ))}
        </g>
        <circle cx="168" cy="78" r="66" fill="none" stroke="#000" strokeOpacity=".22" strokeWidth="26" />
      </g>
    </Scene>
  );
}
