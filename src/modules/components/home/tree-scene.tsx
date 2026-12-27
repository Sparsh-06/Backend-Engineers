import GlassScene, { glass } from "./glass-scene";
import styles from "./tree-scene.module.css";

const LEAVES = [
  { left: 4, keys: [12, 21], match: false },
  { left: 144, keys: [42, 51], match: true },
  { left: 284, keys: [70, 88], match: false },
];

const lit = "absolute -inset-px rounded-2xl border-2 border-[#ff4d00]";

/** Looking up 42 in a B-tree: only one branch is ever read. */
export default function TreeScene() {
  return (
    <GlassScene wide>
      <svg viewBox="0 0 400 176" fill="none" className="absolute inset-0">
        <path d="M160 56 60 116M240 56l100 60M200 56v60" stroke="#000" strokeOpacity=".28" strokeWidth="1.75" strokeDasharray="4 6" strokeLinecap="round" />
        <path d="M200 56v60" pathLength="1" className={styles.route} stroke="#ff4d00" strokeWidth="3" />
      </svg>

      <div className={`${glass} absolute left-[120px] top-1 flex h-[52px] w-[160px] items-center justify-between rounded-2xl px-4 text-lg font-semibold text-black/80`}>
        <span className={`${styles.top} ${lit}`} />
        <span>30</span>
        <span>60</span>
      </div>

      {LEAVES.map(({ left, keys, match }) => (
        <div key={left} style={{ left }} className={`${match ? "" : styles.skipped} absolute top-[116px]`}>
          <div className={`${glass} grid h-[52px] w-[112px] grid-cols-2 place-items-center rounded-2xl px-0.5 text-lg font-semibold text-black/80`}>
            {match && <span className={`${styles.match} ${lit}`} />}
            {keys.map((key) => (
              <span key={key}>{key}</span>
            ))}
          </div>
        </div>
      ))}

      <span className={`${styles.search} grid h-8 w-11 place-items-center rounded-lg bg-[#ff4d00] text-lg font-semibold text-black shadow-[0_6px_16px_rgb(255_77_0/0.35)]`}>
        42
      </span>
    </GlassScene>
  );
}
