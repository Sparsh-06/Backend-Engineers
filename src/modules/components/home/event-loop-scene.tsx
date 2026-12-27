import GlassScene, { glass } from "./glass-scene";
import styles from "./event-loop-scene.module.css";

const TASKS = [
  { name: "2", route: styles.quickA, color: "bg-black text-white" },
  { name: "3", route: styles.quickB, color: "bg-black text-white" },
  { name: "1", route: styles.slow, color: "bg-[#ff4d00] text-black" },
];

/** A slow task waits at the side while quicker ones go round the loop and finish. */
export default function EventLoopScene() {
  return (
    <GlassScene>
      <div className="absolute inset-0 -translate-x-[7px]">
        {/* The loop: a glass disc with its middle cut away, leaving a track. */}
        <div className={`${glass} absolute left-[14px] top-[22px] size-[140px] rounded-full`}>
          <div className={`${styles.sweep} absolute inset-0 rounded-full`} />
          <div className="absolute inset-[27px] grid place-items-center rounded-full bg-background shadow-[inset_0_4px_12px_rgb(0_0_0/0.12)]">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-8 text-black/70">
              <path d="M20 12a8 8 0 1 1-2.6-5.9M20 3.5V8h-4.5" />
            </svg>
          </div>
        </div>

        <div className={`${glass} absolute left-[176px] top-1 h-[68px] w-[88px] rounded-2xl px-2.5 pt-2`}>
          <p className="text-sm font-semibold leading-5 text-black/75">Waiting</p>
          <span className="absolute left-[34px] right-3 top-[45px] h-1.5 overflow-hidden rounded-full bg-black/10">
            <span className={`${styles.progress} block size-full rounded-full bg-[#ff4d00] motion-reduce:hidden`} />
          </span>
        </div>

        <div className={`${glass} absolute left-[176px] top-24 h-[68px] w-[88px] rounded-2xl px-2.5 pt-2`}>
          <p className="text-sm font-semibold leading-5 text-black/75">Done</p>
          {[7, 32, 57].map((left) => (
            <span key={left} style={{ left }} className="absolute top-[36px] size-[22px] rounded-md bg-black/8" />
          ))}
        </div>

        {TASKS.map((task) => (
          <span
            key={task.name}
            className={`${styles.task} ${task.route} ${task.color} grid size-[22px] place-items-center rounded-md text-sm font-semibold shadow-[0_4px_12px_rgb(0_0_0/0.22)]`}
          >
            {task.name}
          </span>
        ))}
      </div>
    </GlassScene>
  );
}
