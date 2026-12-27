"use client";

import { useId, useState } from "react";

type Faq = { question: string; answer: string };

/** Expandable questions. Opening one closes the last. */
export default function FaqList({ faqs }: { faqs: Faq[] }) {
  const id = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <ul className="mt-10 grid gap-3 sm:mt-12 sm:gap-4">
      {faqs.map(({ question, answer }, index) => {
        const open = index === openIndex;
        const panelId = `${id}-${index}`;
        return (
          <li key={question} className="rounded-2xl bg-white shadow-[0_8px_24px_rgb(0_0_0/0.05)] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-black">
            <h3>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : index)}
                className="group flex w-full cursor-pointer items-center justify-between gap-5 rounded-2xl px-5 py-5 text-left text-lg font-medium leading-snug tracking-tight text-black outline-none sm:px-8 sm:py-7 sm:text-2xl"
              >
                {question}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  aria-hidden="true"
                  className={`size-7 shrink-0 text-[#ff4d00] transition-transform duration-300 ease-in-out motion-reduce:transition-none ${
                    open ? "rotate-45" : "group-hover:rotate-90"
                  }`}
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 8v8M8 12h8" />
                </svg>
              </button>
            </h3>
            {/* Closed answers stay in the page for search engines, but can't be tabbed to or read out. */}
            <div
              id={panelId}
              className={`grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-in-out motion-reduce:transition-none ${
                open ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl text-pretty px-5 pb-6 text-base leading-relaxed text-black/70 sm:px-8 sm:pb-8 sm:text-lg">
                  {answer}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
