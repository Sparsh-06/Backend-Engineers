import GlassScene, { glass } from "./glass-scene";
import styles from "./cache-scene.module.css";

const panel = `${glass} absolute top-[44px] flex h-[88px] w-[92px] flex-col items-center justify-center gap-2 rounded-2xl text-lg font-semibold leading-6 text-black/80`;
const icon = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** The first trip goes to the far database; later ones stop at the nearby cache. */
export default function CacheScene() {
  return (
    <GlassScene wide>
      <svg viewBox="0 0 400 176" fill="none" className="absolute inset-0 overflow-visible">
        <path
          d="M46 44C107.6 -14 292.4 -14 354 44M46 44C76.8 2 169.2 2 200 44M354 132C323.2 184 230.8 184 200 132C169.2 184 76.8 184 46 132"
          stroke="#000"
          strokeOpacity=".28"
          strokeWidth="1.75"
          strokeDasharray="4 6"
          strokeLinecap="round"
        />
      </svg>

      {/* Comes before the panels, so it blurs as it passes behind their glass. */}
      <span className={`${styles.traveller} size-[22px] rounded-md bg-black shadow-[0_4px_12px_rgb(0_0_0/0.25)]`} />

      <div className={`${panel} left-0`}>
        <svg {...icon} className="size-8 text-black/75">
          <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
          <path d="M10.5 18.5h3" />
        </svg>
        App
      </div>
      <div className={`${panel} left-[154px]`}>
        <span className="size-8 rounded-lg bg-black/10">
          <span className={`${styles.copy} block size-full rounded-lg bg-[#ff4d00]`} />
        </span>
        Cache
      </div>
      <div className={`${panel} left-[308px]`}>
        <svg {...icon} className={`${styles.disk} size-8 text-black/75`}>
          <ellipse cx="12" cy="5.5" rx="7.5" ry="3" />
          <path d="M4.5 5.5v13c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-13M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" />
        </svg>
        Database
      </div>
    </GlassScene>
  );
}
