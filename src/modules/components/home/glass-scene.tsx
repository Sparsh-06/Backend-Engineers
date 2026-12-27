import type { ReactNode } from "react";
import styles from "./glass-scene.module.css";

export const glass = styles.glass;

// Narrow stages are 260 x 176. Wide ones are drawn at 400 x 176 and scaled to
// the card, so they fill the two bigger cards and still fit a phone.
const NARROW = "top-[54px] h-[176px] w-[260px] xl:scale-110";
const WIDE =
  "top-[142px] h-[176px] w-[400px] -translate-y-1/2 scale-[.66] @min-[300px]:scale-[.72] @min-[350px]:scale-[.84] @min-[480px]:scale-110";

/** Backdrop and stage shared by the animated topic pictures. */
export default function GlassScene({ wide = false, children }: { wide?: boolean; children: ReactNode }) {
  return (
    <div className="@container absolute inset-0 overflow-hidden">
      {/* Soft beige shades give the glass something to blur. */}
      <div className={`${styles.shadeA} absolute -left-6 top-20 size-44 rounded-full bg-[#cfc5b8]/70 blur-2xl`} />
      <div className={`${styles.shadeB} absolute -right-8 top-2 size-40 rounded-full bg-white/80 blur-2xl`} />
      <div className={`absolute left-1/2 -translate-x-1/2 ${wide ? WIDE : NARROW}`}>{children}</div>
    </div>
  );
}
