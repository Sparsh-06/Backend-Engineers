"use client";

import { setStep, stepKey, useProgress } from "@/lib/progress";
import { trackEvent } from "@/modules/components/common/analytics-beacon";
import CheckMark from "@/modules/components/common/check-mark";

/** The tick at the end of a build step. */
export default function StepDone({ project, n }: { project: string; n: number }) {
  const done = useProgress().steps.includes(stepKey(project, n));

  function toggle() {
    if (!done) trackEvent("build_step_done", { slug: project, step: n });
    setStep(project, n, !done);
  }

  return (
    <button
      type="button"
      aria-pressed={done}
      aria-label={`Step ${n} works`}
      onClick={toggle}
      className={`mt-3 flex cursor-pointer items-center gap-3 rounded-none border border-black py-2 pl-2 pr-5 text-sm font-semibold text-black transition ${
        done ? "bg-[#d9ff63]" : "hover:bg-white"
      }`}
    >
      <span className={`grid h-7 w-7 place-items-center rounded-full border border-black ${done ? "bg-black text-[#d9ff63]" : ""}`}>
        {done && <CheckMark />}
      </span>
      {done ? "It works" : "Mark as working"}
    </button>
  );
}
