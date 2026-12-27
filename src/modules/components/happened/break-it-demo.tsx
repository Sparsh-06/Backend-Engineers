"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { trackEvent } from "@/modules/components/common/analytics-beacon";
import { breakages, type Breakage } from "@/data/happened";
import Stage, { WIRES, type Phase } from "./stage";

/**
 * A tiny broken shop next to a replica of the tool's panel. It starts on a
 * finished story, so the page explains itself before anyone clicks.
 */
export default function BreakItDemo() {
  const [current, setCurrent] = useState<Breakage>(breakages[0]);
  const [phase, setPhase] = useState<Phase>("done");
  const [fixOpen, setFixOpen] = useState(false);
  const [mover, setMover] = useState("");
  const moverRef = useRef<SVGGElement>(null);
  // Each press bumps this, which cancels whatever was still playing.
  const run = useRef(0);

  useEffect(() => {
    return () => {
      run.current = -1;
    };
  }, []);

  async function press(breakage: Breakage) {
    trackEvent("happened_demo", { id: breakage.id });
    const mine = run.current + 1;
    run.current = mine;
    const alive = () => run.current === mine;

    setCurrent(breakage);
    setFixOpen(false);
    setMover("");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done");
      return;
    }

    const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
    const travel = async (wire: keyof typeof WIRES, label: string, ms: number, until = 1) => {
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", WIRES[wire]);
      const length = path.getTotalLength();
      setMover(label);
      const began = performance.now();
      while (alive()) {
        const now = await new Promise<number>((resolve) => requestAnimationFrame(resolve));
        const k = Math.min(1, Math.max(0, (now - began) / ms));
        const eased = k < 0.5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2;
        const point = path.getPointAtLength(length * until * eased);
        moverRef.current?.setAttribute("transform", `translate(${point.x} ${point.y})`);
        if (k >= 1) break;
      }
      if (alive()) setMover("");
    };

    const steps: [Phase, () => Promise<unknown>][] = [
      ["tap", () => wait(350)],
      ["ask", () => travel("ask", breakage.kind === "stuck" ? "GET" : "POST", 650)],
      ["server", () => wait(breakage.kind === "stuck" ? 1300 : 550)],
    ];
    if (breakage.kind === "crash") steps.push(["answer", () => travel("answer", "500", 600, 0.6)]);
    if (breakage.kind === "cookie") {
      steps.push(["answer", () => travel("answer", "200", 600)]);
      steps.push(["cookie", () => travel("cookie", "session", 750, 0.85)]);
    }
    for (const [next, action] of steps) {
      if (!alive()) return;
      setPhase(next);
      await action();
    }
    if (alive()) setPhase("done");
  }

  const done = phase === "done";

  return (
    <div className="grid overflow-hidden rounded-4xl border border-black/15 bg-white md:grid-cols-[0.82fr_1fr]">
      {/* The shop */}
      <div className="relative flex flex-col p-7 pb-24 sm:p-10 sm:pb-28">
        <p className="text-sm text-black/50">Your app, on localhost</p>
        <p className="mt-8 text-4xl font-semibold tracking-[-.03em] sm:text-5xl">Desk lamp</p>
        <p className="mt-2 text-lg text-black/55">₹1,499</p>
        <div className="mt-7 flex flex-wrap gap-2.5" role="group" aria-label="Buttons in the broken shop">
          {breakages.map((breakage) => {
            const selected = breakage.id === current.id;
            return (
              <button
                key={breakage.id}
                type="button"
                aria-pressed={selected}
                onClick={() => press(breakage)}
                className={`cursor-pointer rounded-none border px-4 py-3 text-sm font-semibold transition active:scale-95 ${
                  selected
                    ? "border-black bg-black text-white"
                    : "border-black/20 text-black hover:border-black"
                }`}
              >
                {breakage.button}
              </button>
            );
          })}
        </div>
        <p className="mt-5 max-w-xs text-sm leading-relaxed text-black/55">
          All three buttons are broken, and the page tells you nothing. Press one.
        </p>

        {/* The lamp. It lights up when nothing is broken, so: never. */}
        <svg
          viewBox="0 0 220 240"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-6 hidden h-60 md:block lg:right-10"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M150 226L172 134L102 78" stroke="#0a0a0a" strokeWidth="7" />
          <circle cx="172" cy="134" r="8" fill="#ff4d00" />
          <path d="M118 52L40 86Q34 122 62 142L136 92Q142 66 118 52Z" fill="#0a0a0a" />
          <path d="M40 86Q34 122 62 142Q64 108 40 86Z" fill="#d5cec5" />
          <path d="M108 228Q110 214 126 214H176Q192 214 194 228Z" fill="#0a0a0a" />
          <path d="M20 230H214" stroke="#0a0a0a" strokeWidth="3" />
        </svg>

        <span
          aria-hidden="true"
          className={`absolute bottom-7 left-7 grid h-11 w-11 place-items-center rounded-full shadow-lg shadow-black/20 transition-colors duration-300 sm:left-10 ${
            done ? "bg-[#ff4d00]" : "bg-black"
          }`}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" stroke={done ? "#000" : "#fff"} strokeWidth="2.4" strokeLinecap="round">
            <path d="M5 8v8M19 8v8" />
            <circle cx="12" cy="12" r="2.6" fill={done ? "#000" : "#fff"} stroke="none" />
          </svg>
        </span>
      </div>

      {/* The panel */}
      <div
        className="flex min-h-[35rem] flex-col border-t border-black/15 bg-[#eee9e3] md:border-l md:border-t-0"
        style={{
          backgroundImage: "radial-gradient(circle, #cfc7bd 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      >
        <div className="flex items-center gap-1.5 border-b border-black/10 bg-[#eee9e3] px-6 py-4 text-sm font-bold tracking-tight">
          What Just <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d00]" /> Happened
        </div>
        <div className="flex flex-1 flex-col px-5 pb-7 pt-5 sm:px-8">
          <p className="text-center text-sm font-semibold">You clicked &ldquo;{current.button}&rdquo;</p>
          <Stage
            breakage={current}
            phase={phase}
            moverRef={moverRef}
            moverLabel={mover}
            className="mx-auto mt-2 w-full max-w-96"
          />

          <div aria-live="polite" className="mt-3 flex flex-1 flex-col items-center text-center">
            {done && (
              <>
                <span className="rounded-full bg-[#ff4d00] px-3 py-1 text-xs font-bold text-black">
                  It broke here
                </span>
                <p className="mt-3 text-balance text-xl font-semibold leading-tight tracking-[-.03em] sm:text-2xl">
                  {current.title}
                </p>
                <p className="mt-2.5 max-w-md bg-[#eee9e3] text-sm leading-relaxed text-black/65">{current.why}</p>
                {current.where && (
                  <span className="mt-3 rounded-md bg-[#e0d9d0] px-2.5 py-1 text-xs font-semibold">
                    {current.where}
                  </span>
                )}
                {fixOpen ? (
                  <div className="mt-4 w-full max-w-md rounded-2xl bg-[#f7f3ef] p-4 text-left">
                    <p className="text-sm font-semibold leading-relaxed">{current.fix}</p>
                    {current.code && (
                      <pre className="mt-3 overflow-x-auto rounded-lg bg-[#e4ded6] p-3 font-mono text-xs leading-relaxed">
                        {current.code}
                      </pre>
                    )}
                    <Link
                      href={`/topics/${current.lesson.slug}`}
                      className="mt-3 inline-block text-sm underline decoration-black/30 underline-offset-4 hover:decoration-black"
                    >
                      Free lesson: {current.lesson.title}
                    </Link>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setFixOpen(true)}
                    className="mt-4 cursor-pointer rounded-none bg-black px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#ff4d00] hover:text-black"
                  >
                    How do I fix it?
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
