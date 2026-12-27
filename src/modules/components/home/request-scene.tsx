import type { CSSProperties } from "react";
import GlassScene, { glass } from "./glass-scene";
import styles from "./request-scene.module.css";

const step = (index: number) => ({ "--i": index }) as CSSProperties;

const PAGE_LINES = ["w-16", "w-12"];
const PAGE_BLOCKS = ["w-full", "w-4/5"];

/** A frosted browser asks a frosted server for a page, and the reply fills it in. */
export default function RequestScene() {
  return (
    <GlassScene>
      <svg viewBox="0 0 260 176" fill="none" className="absolute inset-0 overflow-visible">
        <path d="M66 66C96 6 166 2 216 58M216 78C196 160 128 176 66 118" stroke="#000" strokeOpacity=".28" strokeWidth="1.5" strokeDasharray="3 5" strokeLinecap="round" />
      </svg>

      <div className={`${styles.browser} absolute left-0 top-9`}>
        <div className={`${glass} h-[124px] w-[142px] -rotate-3 rounded-2xl p-3`}>
          <div className="flex items-center gap-1">
            <span className="size-1.5 rounded-full bg-black/30" />
            <span className="size-1.5 rounded-full bg-black/30" />
            <span className="ml-1.5 h-3 grow rounded-full bg-black/8" />
          </div>
          <div className="mt-3.5 flex items-center gap-2.5">
            <span className="size-8 shrink-0 rounded-full bg-black/8">
              <span className={`${styles.pop} block size-full rounded-full bg-[#ff4d00]`} />
            </span>
            <span className="grid gap-1.5">
              {PAGE_LINES.map((width, index) => (
                <span key={width} className={`${width} h-2 overflow-hidden rounded-full bg-black/8`}>
                  <span style={step(index)} className={`${styles.fill} block size-full rounded-full bg-black/80`} />
                </span>
              ))}
            </span>
          </div>
          <div className="mt-3.5 grid gap-1.5">
            {PAGE_BLOCKS.map((width, index) => (
              <span key={width} className={`${width} h-2 overflow-hidden rounded-full bg-black/8`}>
                <span style={step(index + 2)} className={`${styles.fill} block size-full rounded-full bg-black/35`} />
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className={`${styles.server} absolute right-0 top-4 grid rotate-3 gap-1.5`}>
        {[0, 1, 2].map((index) => (
          <div key={index} style={step(index)} className={styles.slab}>
            <div className={`${glass} flex h-9 w-[88px] items-center gap-2 rounded-xl px-3`}>
              <span className={`${styles.light} size-2 rounded-full`} />
              <span className="h-1.5 grow rounded-full bg-black/20" />
            </div>
          </div>
        ))}
      </div>

      <span className={`${styles.packet} ${styles.request} rounded-lg bg-[#ff4d00] px-2.5 py-1 text-sm font-semibold text-black shadow-[0_6px_18px_rgb(255_77_0/0.5)]`}>
        GET
      </span>
      <span className={`${styles.packet} ${styles.reply} rounded-lg bg-black px-2.5 py-1 text-sm font-semibold text-white shadow-[0_6px_18px_rgb(0_0_0/0.35)]`}>
        200 OK
      </span>
    </GlassScene>
  );
}
