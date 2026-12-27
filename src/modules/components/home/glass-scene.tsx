import type { ReactNode } from "react";
import styles from "./glass-scene.module.css";

export const glass = styles.glass;

/** Backdrop and 260 x 176 stage shared by the animated topic pictures. */
export default function GlassScene({ children }: { children: ReactNode }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Soft beige shades give the glass something to blur. */}
      <div className={`${styles.shadeA} absolute -left-6 top-20 size-44 rounded-full bg-[#cfc5b8]/70 blur-2xl`} />
      <div className={`${styles.shadeB} absolute -right-8 top-2 size-40 rounded-full bg-white/80 blur-2xl`} />
      <div className="absolute left-1/2 top-[54px] h-[176px] w-[260px] -translate-x-1/2 xl:scale-110">
        {children}
      </div>
    </div>
  );
}
