import type { CSSProperties } from "react";
import GlassScene, { glass } from "./glass-scene";
import styles from "./rate-limit-scene.module.css";

const SLOTS = [7, 32, 57];
// How far each allowed request travels: the first one takes the farthest slot.
const DISTANCES = ["231px", "206px", "181px"];

const request =
  "absolute left-[3px] top-[91px] grid size-[22px] place-items-center rounded-md shadow-[0_4px_12px_rgb(0_0_0/0.22)]";

const RequestIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="size-3">
    <path d="M4 12h16M13 5l7 7-7 7" />
  </svg>
);

/** Three requests get through a glass gate; the fourth is over the limit and bounces off. */
export default function RateLimitScene() {
  return (
    <GlassScene>
      <div className="absolute inset-0 -translate-x-[5px]">
        <div className={`${glass} absolute left-[176px] top-[54px] h-[68px] w-[88px] rounded-2xl px-2.5 pt-2`}>
          <p className="text-sm font-semibold leading-5 text-black/75">Allowed</p>
          {SLOTS.map((left) => (
            <span key={left} style={{ left }} className="absolute top-[36px] size-[22px] rounded-md bg-black/8" />
          ))}
        </div>

        {/* These come before the gate so its glass blurs them as they pass. */}
        <div>
          {DISTANCES.map((to) => (
            <span key={to} style={{ "--to": to } as CSSProperties} className={`${styles.allowed} ${request} bg-black text-white`}>
              <RequestIcon />
            </span>
          ))}
        </div>

        <div className={`${styles.gate} absolute left-[98px] top-[14px]`}>
          <div className={`${glass} h-[148px] w-[56px] rounded-2xl pt-2.5 text-center`}>
            <p className="text-sm font-semibold leading-5 text-black/75">Limit</p>
            <div className="mt-3 grid justify-items-center gap-2.5">
              {SLOTS.map((slot) => (
                <span key={slot} className={`${styles.lamp} size-[18px] rounded-full`} />
              ))}
            </div>
          </div>
        </div>

        <span className={`${styles.blocked} ${request} bg-[#ff4d00] text-black`}>
          <RequestIcon />
        </span>
        <span className={`${styles.note} absolute left-[8px] top-[54px] rounded-lg bg-black px-2.5 py-1 text-sm font-semibold text-white shadow-[0_6px_18px_rgb(0_0_0/0.25)]`}>
          Blocked
        </span>
      </div>
    </GlassScene>
  );
}
