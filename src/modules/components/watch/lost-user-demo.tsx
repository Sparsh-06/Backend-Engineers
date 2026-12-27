"use client";

import { useEffect, useState } from "react";

type Mode = "global" | "als";
type Name = "Asha" | "Ravi" | "Meera";

const people: { name: Name; color: string; tint: string }[] = [
  { name: "Asha", color: "#e14a0c", tint: "#fde3d8" },
  { name: "Ravi", color: "#1d55cf", tint: "#dbe6fc" },
  { name: "Meera", color: "#0c7a4c", tint: "#d5eee2" },
];
const byName = (name: Name) => people.find((person) => person.name === name)!;

/**
 * Everyone arrives before anyone's payment comes back. This is the real order
 * Node produces when the three payments take 30ms, 10ms and 20ms.
 */
const timeline: { who: Name; what: "arrives" | "fails" }[] = [
  { who: "Asha", what: "arrives" },
  { who: "Ravi", what: "arrives" },
  { who: "Meera", what: "arrives" },
  { who: "Ravi", what: "fails" },
  { who: "Meera", what: "fails" },
  { who: "Asha", what: "fails" },
];

const STEP_MS = 850;

function caption(mode: Mode, step: number): string {
  if (step === 0) return "Three people are about to pay at the same moment.";
  if (step === timeline.length) {
    return mode === "global"
      ? "Three failures, one name. Asha and Ravi are missing from your logs."
      : "Three failures, three correct names. Same thread, same order.";
  }
  const { who, what } = timeline[step - 1];
  if (what === "arrives") {
    return mode === "global"
      ? `${who} arrives. currentUser is now ${who}, then the code waits for the payment.`
      : `${who} arrives and gets a ticket, then the code waits for the payment.`;
  }
  return mode === "global"
    ? `${who}'s payment fails. The logger reads currentUser and finds Meera.`
    : `${who}'s payment fails. Node reads the ticket and puts ${who}'s data back.`;
}

/** Press Pay three times at once, and watch who the logs blame. */
export default function LostUserDemo() {
  const [mode, setMode] = useState<Mode>("global");
  const [step, setStep] = useState(0);
  const running = step > 0 && step < timeline.length;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setStep((value) => value + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [running, step]);

  const done = timeline.slice(0, step);
  const arrived = done.filter((event) => event.what === "arrives").map((event) => event.who);
  const failed = done.filter((event) => event.what === "fails").map((event) => event.who);
  const currentUser = arrived.at(-1);
  const active = step > 0 ? timeline[step - 1].who : null;

  function choose(next: Mode) {
    setMode(next);
    setStep(0);
  }

  return (
    <figure className="my-10 rounded-2xl border border-black/15 bg-white/40 p-5 sm:p-6">
      <figcaption className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#ff4d00]">
            Try it
          </span>
          <span className="mt-1.5 block text-lg font-semibold tracking-tight text-black">
            Who do the logs blame?
          </span>
        </div>
        <div
          role="group"
          aria-label="Where the current user is stored"
          className="flex rounded-full border border-black/15 bg-white/60 p-1 text-xs font-semibold"
        >
          {(
            [
              ["global", "Global variable"],
              ["als", "AsyncLocalStorage"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={mode === value}
              onClick={() => choose(value)}
              className={`cursor-pointer rounded-none px-3 py-1.5 transition ${
                mode === value ? "bg-black text-[#EEE9E3]" : "text-black/60 hover:text-black"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </figcaption>

      <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
        {people.map(({ name, color, tint }) => {
          const here = arrived.includes(name);
          const over = failed.includes(name);
          return (
            <div
              key={name}
              className="rounded-xl border-2 bg-white px-2 py-4 text-center transition duration-300"
              style={{
                borderColor: here ? color : "rgba(0,0,0,0.12)",
                transform: active === name && running ? "translateY(-4px)" : undefined,
              }}
            >
              <span
                className="mx-auto grid h-10 w-10 place-items-center rounded-full text-sm font-bold"
                style={{ backgroundColor: tint, color }}
              >
                {name[0]}
              </span>
              <span className="mt-2 block text-sm font-semibold text-black">{name}</span>
              <span className="block text-xs text-black/50">₹1,499</span>
              <span
                className="mt-2 block text-xs font-semibold"
                style={{ color: over ? "#b91c1c" : "rgba(0,0,0,0.5)" }}
              >
                {over ? "Failed" : here ? "Waiting..." : "Ready"}
              </span>
              <span
                className="mx-auto mt-2 block w-fit rounded border border-dashed px-2 py-0.5 font-mono text-[10px] font-semibold transition-opacity duration-300"
                style={{ borderColor: color, color, opacity: mode === "als" && here ? 1 : 0 }}
                aria-hidden="true"
              >
                ticket
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-[180px_1fr]">
        <div className="rounded-xl border border-black/15 bg-white p-4 text-center">
          <span className="block font-mono text-[11px] text-black/50">
            {mode === "global" ? "currentUser" : "getStore().user"}
          </span>
          <span
            className="mt-1 block text-xl font-semibold tracking-tight"
            style={{
              color:
                mode === "global"
                  ? currentUser
                    ? byName(currentUser).color
                    : "rgba(0,0,0,0.35)"
                  : active
                    ? byName(active).color
                    : "rgba(0,0,0,0.35)",
            }}
          >
            {(mode === "global" ? currentUser : active) ?? "undefined"}
          </span>
        </div>
        <div className="min-h-27 rounded-xl bg-[#111] p-4 font-mono text-xs leading-6 text-white/80">
          {failed.length === 0 && <span className="text-white/35">production.log is empty</span>}
          {failed.map((who) => {
            const logged = mode === "global" ? currentUser! : who;
            return (
              <span key={who} className="block">
                <span className="text-[#ff7b72]">ERROR</span> payment failed user=
                <span className={logged === who ? "text-[#7ee2a8]" : "text-[#ff8051] underline decoration-wavy underline-offset-4"}>
                  {logged}
                </span>
              </span>
            );
          })}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="button"
          onClick={() => setStep(1)}
          disabled={running}
          className="rounded-none bg-black px-5 py-2.5 text-sm font-semibold text-[#EEE9E3] transition enabled:cursor-pointer enabled:hover:bg-[#ff4d00] disabled:opacity-40"
        >
          {step === timeline.length ? "Run it again" : "All three press Pay"}
        </button>
        <span className="min-w-56 flex-1 text-sm leading-relaxed text-black/65" aria-live="polite">
          {caption(mode, step)}
        </span>
      </div>
    </figure>
  );
}
