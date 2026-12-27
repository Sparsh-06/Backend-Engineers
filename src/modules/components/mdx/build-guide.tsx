import type { ReactNode } from "react";
import StepDone from "./step-done";

/** A row of boxes with arrows: who talks to whom. */
export function Flow({ items, note }: { items: string[]; note?: string }) {
  return (
    <figure className="my-9 rounded-4xl border border-black/15 bg-white/50 p-6 sm:p-8">
      <ol className="!m-0 flex list-none flex-col gap-2 !p-0 sm:flex-row sm:items-stretch">
        {items.map((item, index) => (
          <li key={item} className="!m-0 flex flex-col gap-2 !p-0 sm:flex-1 sm:flex-row sm:items-center">
            {index > 0 && (
              <span aria-hidden="true" className="rotate-90 self-center font-semibold text-[#ff4d00] sm:rotate-0">→</span>
            )}
            <span className="grid h-full flex-1 place-items-center rounded-2xl border border-black bg-[#EEE9E3] px-3 py-3 text-center text-sm font-semibold leading-snug text-black">
              {item}
            </span>
          </li>
        ))}
      </ol>
      {note && <figcaption className="mt-5 text-sm leading-relaxed text-black/60">{note}</figcaption>}
    </figure>
  );
}

type StepProps = { project: string; n: number; title: string; goal: string; children: ReactNode };

export function Step({ project, n, title, goal, children }: StepProps) {
  return (
    <section aria-labelledby={`step-${n}`} className="mt-14 border-t border-black pt-7">
      <p className="!mb-0 text-sm font-semibold !text-[#c2410c]">Step {n}</p>
      <h2 id={`step-${n}`} className="!mt-2 scroll-mt-28">{title}</h2>
      <p className="!text-black/60">
        <span className="font-semibold text-black">At the end:</span> {goal}
      </p>
      {children}
      <StepDone project={project} n={n} />
    </section>
  );
}

export function Expect({ note, manual, children }: { note?: string; manual?: boolean; children: ReactNode }) {
  return (
    <div className="expect">
      <p className="expect-label">{manual ? "Your terminal should say" : "You should see"}</p>
      {children}
      {note && <p className="expect-note">{note}</p>}
    </div>
  );
}

export function Stuck({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="disclosure">
      <summary>
        <span className="text-black/55">Stuck?</span> {title}
      </summary>
      <div className="px-5 pb-1">{children}</div>
    </details>
  );
}

export function FinishedFile({ name, children }: { name: string; children: ReactNode }) {
  return (
    <details className="disclosure">
      <summary className="font-mono">{name}</summary>
      {children}
    </details>
  );
}

export function YourTurn({ children }: { children: ReactNode }) {
  return (
    <section className="my-12 rounded-4xl border border-black bg-[#d9ff63] p-7 text-black sm:p-9">
      <h2 id="your-turn" className="!mt-0 scroll-mt-28">Your turn</h2>
      <p className="!mb-0">No steps this time. You know enough to work these out.</p>
      <div className="[&_code]:!bg-black/10 [&_code]:!text-black [&_li]:marker:!text-black [&_ul]:!mb-0 [&_ul]:list-disc">{children}</div>
    </section>
  );
}
