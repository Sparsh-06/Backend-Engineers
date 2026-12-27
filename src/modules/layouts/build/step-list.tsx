"use client";

import type { GuideStep } from "@/lib/build-guide";
import { stepKey, useProgress } from "@/lib/progress";
import CheckMark from "@/modules/components/common/check-mark";

type Props = { project: string; steps: GuideStep[]; compact?: boolean };

/** All steps of a project, with ticks for the ones that work. */
export default function StepList({ project, steps, compact = false }: Props) {
  const { steps: done } = useProgress();

  return (
    <ol className={compact ? "grid gap-1" : "border-t border-black/15"}>
      {steps.map((step) => {
        const works = done.includes(stepKey(project, step.n));
        return (
          <li key={step.n}>
            <a
              href={`#step-${step.n}`}
              className={`group flex gap-3 ${compact ? "py-1.5 text-[13px] leading-snug" : "gap-4 border-b border-black/15 py-4"}`}
            >
              <span
                className={`grid shrink-0 place-items-center rounded-full border border-black font-semibold ${
                  compact ? "h-5 w-5 text-[10px]" : "h-8 w-8 text-sm"
                } ${works ? "bg-black text-[#d9ff63]" : ""}`}
              >
                {works ? <CheckMark size={compact ? 9 : 13} /> : step.n}
                {works && <span className="sr-only">Works:</span>}
              </span>
              <span className={compact ? "pt-px text-black/60 group-hover:text-black" : "pt-0.5"}>
                {compact ? (
                  step.title
                ) : (
                  <>
                    <span className="block font-semibold tracking-tight group-hover:underline">{step.title}</span>
                    <span className="mt-0.5 block text-[15px] leading-relaxed text-black/60">{step.goal}</span>
                  </>
                )}
              </span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}
