"use client";

import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import TurningArrow from "@/modules/components/common/turning-arrow";
import { useReducedMotion } from "./use-reduced-motion";

export type CaseStudy = {
  slug: string;
  company: string;
  logo: string;
  topic: string;
  question: string;
  /** The middle part is highlighted. */
  answer: [before: string, highlight: string, after: string];
  tools: string[];
  moreTools: number;
};

const STEP_MS = 2500;

// These two files have blank space around the mark, so they are drawn larger
// and pulled back until the visible part lines up with the other logos.
const PADDED_LOGOS: Record<string, string> = {
  netflix: "-my-2 -ml-[11px] h-11",
  uber: "-my-4 -ml-5 h-15",
};
// These two are symbols only, so the name is written beside them.
const SYMBOL_LOGOS = ["airbnb", "spotify"];

// The diagram is laid out on a 1152 x 520 stage. Cards sit at these heights,
// three per side, and each wire runs from its card to the centre panel.
const ROWS = [
  { top: "14%", inset: "2.5%", cardX: 282, cardY: 73, panelY: 190 },
  { top: "50%", inset: "0%", cardX: 253, cardY: 260, panelY: 260 },
  { top: "86%", inset: "2.5%", cardX: 282, cardY: 447, panelY: 330 },
];
const PANEL_X = 346;

const placementOf = (index: number) => ({
  row: ROWS[index % ROWS.length],
  right: index >= ROWS.length,
});

function wirePath(index: number) {
  const { row, right } = placementOf(index);
  const x = (value: number) => (right ? 1152 - value : value);
  const middle = (row.cardX + PANEL_X) / 2;
  return `M${x(row.cardX)} ${row.cardY}C${x(middle)} ${row.cardY} ${x(middle)} ${row.panelY} ${x(PANEL_X)} ${row.panelY}`;
}

function Wires({ count, active, moving }: { count: number; active: number; moving: boolean }) {
  return (
    <svg
      viewBox="0 0 1152 520"
      fill="none"
      aria-hidden="true"
      className="absolute inset-0 hidden size-full lg:block"
    >
      {Array.from({ length: count }, (_, index) => {
        const path = wirePath(index);
        const lit = index === active;
        return (
          <g key={index}>
            <path d={path} stroke="#000" strokeOpacity=".22" strokeWidth="1.5" strokeDasharray="5 6" />
            <path
              d={path}
              pathLength="1"
              stroke="#ff4d00"
              strokeWidth="2.5"
              strokeDasharray="1 1"
              style={{ strokeDashoffset: lit ? 0 : 1, opacity: lit ? 1 : 0 }}
              className="transition-[stroke-dashoffset,opacity] duration-300 ease-out motion-reduce:transition-none"
            />
            {lit && moving && (
              <circle r="5" fill="#ff4d00">
                <animateMotion dur="1s" repeatCount="indefinite" path={path} />
              </circle>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export default function CaseStudyMap({ studies }: { studies: CaseStudy[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  // Held while someone is pointing at or tabbing through the diagram; stopped
  // for good once they have tapped a company.
  const [held, setHeld] = useState(false);
  const [stopped, setStopped] = useState(false);
  const cycling = inView && !held && !stopped && !reducedMotion;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[entries.length - 1].isIntersecting),
      { threshold: 0.3 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!cycling) return;
    const timer = setTimeout(() => setActive((active + 1) % studies.length), STEP_MS);
    return () => clearTimeout(timer);
  }, [cycling, active, studies.length]);

  return (
    <div
      ref={rootRef}
      onPointerEnter={(event) => event.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={(event) => event.pointerType === "mouse" && setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      className="relative mt-12 lg:mt-14 lg:aspect-[1152/520]"
    >
      <Wires count={studies.length} active={active} moving={inView && !reducedMotion} />

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:contents">
        {studies.map((study, index) => {
          const { row, right } = placementOf(index);
          const lit = index === active;
          return (
            <li
              key={study.slug}
              style={{ "--top": row.top, "--inset": row.inset } as CSSProperties}
              className={`relative lg:absolute lg:top-(--top) lg:w-[22%] lg:-translate-y-1/2 ${
                right ? "lg:right-(--inset)" : "lg:left-(--inset)"
              }`}
            >
              {/* Pointing or tabbing to a card previews it and a click opens it.
                  On touch there is no pointing, so the first tap previews. */}
              <Link
                href={`/architecture/${study.slug}`}
                onPointerEnter={(event) => event.pointerType === "mouse" && setActive(index)}
                onFocus={(event) => event.target.matches(":focus-visible") && setActive(index)}
                onClick={(event) => {
                  if (lit) return;
                  event.preventDefault();
                  setActive(index);
                  setStopped(true);
                }}
                className={`block h-full rounded-xl bg-white p-4 transition-shadow duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black lg:px-5 ${
                  lit
                    ? "shadow-[0_0_0_2px_#ff4d00,0_0_0_7px_rgb(255_77_0/0.14)]"
                    : "shadow-[0_8px_24px_rgb(0_0_0/0.07)]"
                }`}
              >
                <span className="flex h-7 items-center gap-2.5">
                  <Image
                    src={study.logo}
                    alt={SYMBOL_LOGOS.includes(study.slug) ? "" : study.company}
                    width={120}
                    height={28}
                    className={`w-auto max-w-28 object-contain object-left ${PADDED_LOGOS[study.slug] ?? "h-7"}`}
                  />
                  {SYMBOL_LOGOS.includes(study.slug) && (
                    <span className="text-lg font-semibold tracking-tight text-black">
                      {study.company}
                    </span>
                  )}
                </span>
                <span className="mt-2.5 block text-[15px] font-medium leading-5 text-black/75">
                  {study.topic}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Every answer stays in the page, stacked, so the panel never changes height. */}
      <div className="mt-4 grid rounded-2xl bg-white shadow-[0_24px_64px_rgb(0_0_0/0.12)] lg:absolute lg:left-[30%] lg:top-1/2 lg:mt-0 lg:w-[40%] lg:-translate-y-1/2">
        {studies.map((study, index) => (
          <article
            key={study.slug}
            className={`col-start-1 row-start-1 flex flex-col p-5 transition-[opacity,visibility] duration-300 motion-reduce:transition-none sm:p-6 ${
              index === active ? "visible opacity-100" : "invisible opacity-0"
            }`}
          >
            <h3 className="ml-auto max-w-[90%] text-pretty rounded-2xl rounded-br-sm bg-background px-4 py-3 text-base font-semibold leading-6 text-black">
              {study.question}
            </h3>
            <div className="mt-5 flex gap-3">
              <span
                aria-hidden="true"
                className="mt-1 grid size-8 shrink-0 place-items-center rounded-lg bg-black"
              >
                <span className="size-2 rounded-full bg-[#ff4d00]" />
              </span>
              <p className="text-pretty text-lg leading-[1.7] text-black/80">
                {study.answer[0]}
                <mark className="bg-[#ff4d00]/12 box-decoration-clone px-0.5 font-semibold text-black underline decoration-[#ff4d00] decoration-2 underline-offset-4">
                  {study.answer[1]}
                </mark>
                {study.answer[2]}
              </p>
            </div>
            <div className="mt-auto pt-6">
              <ul className="flex flex-wrap items-center gap-2 text-sm font-medium text-black/80">
                {study.tools.map((tool) => (
                  <li key={tool} className="rounded-md bg-background px-2.5 py-1">
                    {tool}
                  </li>
                ))}
                {study.moreTools > 0 && (
                  <li className="px-1 text-black/65">+{study.moreTools} more</li>
                )}
              </ul>
              <Link
                href={`/architecture/${study.slug}`}
                className="group mt-5 inline-flex h-11 items-center gap-2 rounded-none bg-black px-5 text-base font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                Read how {study.company} does it
                <TurningArrow />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
