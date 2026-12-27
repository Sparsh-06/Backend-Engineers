import type { CSSProperties } from "react";
import { glass } from "./glass-scene";
import styles from "./tool-panels.module.css";

const step = (index: number) => ({ "--step": index }) as CSSProperties;
const label = "text-xs font-semibold uppercase tracking-[0.1em] text-black/70";

const questions = [
  { text: "Why rate-limit an API?", level: "SDE1" },
  { text: "Fixed or sliding window?", level: "SDE2" },
  { text: "Limit across many servers", level: "SDE3+" },
];

/** One topic asked at three levels, with the highlight moving down the list. */
export function InterviewPanel() {
  return (
    <div className="w-full max-w-[340px]">
      <div className={`${styles.dark} ${styles.float} ml-auto flex w-fit items-center gap-3 rounded-2xl py-2.5 pl-2.5 pr-5`}>
        <span className="grid size-9 place-items-center rounded-lg bg-black text-white">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="size-4">
            <path d="M5 19v-5M12 19V9M19 19V4" />
          </svg>
        </span>
        <span className="text-[15px] font-semibold">Pick your level</span>
      </div>
      <div className={`${styles.dark} mt-3 rounded-3xl p-4`}>
        <p className="px-2 pb-2 pt-1 text-lg font-semibold tracking-tight">Rate limiting</p>
        <ul>
          {questions.map((question, index) => (
            <li key={question.level} style={step(index)} className={`${styles.row} relative`}>
              <span className={`${styles.mark} absolute inset-0 rounded-xl bg-white`} />
              <span className="relative flex items-center justify-between gap-2 px-2 py-3">
                <span className="text-[15px] font-medium leading-snug">{question.text}</span>
                <span className="rounded-md bg-black px-2 py-1 text-xs font-semibold text-white">{question.level}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const loads = [
  { name: "App servers", load: 0.55 },
  { name: "Cache", load: 0.4 },
  { name: "Database", load: 1 },
];

/** Traffic climbs until the database gives out. */
export function CanvasPanel() {
  return (
    <div className={`${glass} w-full max-w-[250px] rounded-2xl p-4`}>
      <p className={label}>Load test</p>
      <ul className="mt-3 grid gap-3">
        {loads.map(({ name, load }) => (
          <li key={name}>
            <span className="text-[15px] font-medium">{name}</span>
            <span className="mt-1.5 block h-2 overflow-hidden rounded-full bg-black/10">
              <span
                style={{ "--load": load } as CSSProperties}
                className={`${styles.bar} block h-full rounded-full ${load === 1 ? "bg-[#ff4d00]" : "bg-black"}`}
              />
            </span>
          </li>
        ))}
      </ul>
      <p className={`${styles.alert} mt-4 rounded-lg bg-black px-3 py-2 text-sm font-semibold text-white`}>
        Database breaks first
      </p>
    </div>
  );
}

/** A long address goes in, a short one comes out. */
export function BuildPanel() {
  return (
    <div className={`${glass} w-full max-w-[250px] rounded-2xl p-4`}>
      <p className={label}>URL shortener</p>
      <p className="mt-3 truncate rounded-lg bg-black/8 px-3 py-2.5 text-sm font-medium text-black/75">
        /topics/nodejs-event-loop
      </p>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mx-auto my-2.5 size-5 text-[#ff4d00]">
        <path d="M12 4v16M5 13l7 7 7-7" />
      </svg>
      <p className={`${styles.short} flex items-center justify-between rounded-lg bg-black px-3 py-2.5 text-white`}>
        <span className="text-lg font-semibold leading-6">/4C9i</span>
        <span className="text-sm font-medium text-white/75">302</span>
      </p>
    </div>
  );
}

const terms = [
  { term: "Idempotency", meaning: "Do it twice, get the same result as once." },
  { term: "Cold start", meaning: "The wait while a sleeping function wakes up." },
  { term: "Sharding", meaning: "Splitting one database across many machines." },
];

/** Three glossary entries, one after another. */
export function GlossaryPanel() {
  return (
    <div className="relative w-full max-w-[250px]">
      <div className={`${glass} absolute inset-x-5 -top-3 h-full rounded-2xl opacity-60`} />
      <div className={`${glass} relative h-[150px] rounded-2xl`}>
        {terms.map(({ term, meaning }, index) => (
          <div key={term} style={step(index)} className={`${styles.term} absolute inset-0 p-5`}>
            <p className="text-xl font-semibold tracking-tight">{term}</p>
            <p className="mt-2 text-pretty text-[15px] leading-normal text-black/75">{meaning}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const machines = [
  { provider: "AWS", name: "EC2" },
  { provider: "GCP", name: "Compute Engine" },
  { provider: "Azure", name: "Virtual Machines" },
];

/** The same service under its three names. */
export function CloudPanel() {
  return (
    <div className={`${glass} w-full max-w-[250px] rounded-2xl p-4`}>
      <p className={label}>Rent a server</p>
      <ul className="mt-2">
        {machines.map(({ provider, name }, index) => (
          <li key={provider} style={step(index)} className={`${styles.row} relative`}>
            <span className={`${styles.mark} absolute inset-x-[-6px] inset-y-0 rounded-lg bg-white`} />
            <span className="relative flex items-center justify-between gap-2 px-1 py-2.5 text-[15px]">
              <span className="text-black/70">{provider}</span>
              <span className="font-semibold">{name}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const hops = [
  { name: "Your laptop", icon: "M4 6h16v10H4zM2 20h20" },
  { name: "VPN server", icon: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" },
  { name: "The website", icon: "M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18" },
];

/** A request travelling through a VPN. */
export function DeepDivePanel() {
  return (
    <div className="relative w-full max-w-[250px]">
      <span className="absolute bottom-8 left-1/2 top-8 border-l-2 border-dashed border-black/30" />
      <span className={`${styles.packet} absolute left-1/2 top-7 z-0 -ml-[7px] size-4 rounded bg-[#ff4d00] shadow-[0_4px_12px_rgb(0_0_0/0.22)]`} />
      <ul className="relative grid gap-[38px]">
        {hops.map(({ name, icon }) => (
          <li key={name} className={`${glass} flex h-16 items-center gap-3 rounded-2xl px-3`}>
            <span className="grid size-10 place-items-center rounded-lg bg-black text-white">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-5">
                <path d={icon} />
              </svg>
            </span>
            <span className="text-base font-semibold">{name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
