"use client";

import { useState } from "react";
import CodeBlock from "@/modules/components/mdx/code-block";
import { backendCode, frontends } from "@/data/happened";

const codeClass = "overflow-x-auto p-5 font-mono text-[13px] leading-relaxed text-white/85";

/** Two pastes: one in the server, one in the page. */
export default function SetupSteps() {
  const [index, setIndex] = useState(0);
  const frontend = frontends[index];
  const extra = {
    "data-language": frontend.name === "Plain HTML" ? "html" : "js",
  };

  return (
    <ol className="grid gap-12 lg:grid-cols-2 lg:gap-10">
      <li className="min-w-0">
        <h3 className="text-xl font-semibold tracking-tight">1. In your Express server</h3>
        <p className="mt-2 text-sm text-black/60">Near the top, before you add your routes.</p>
        <CodeBlock className={codeClass} {...{ "data-language": "js" }}>
          {backendCode}
        </CodeBlock>
      </li>
      <li className="min-w-0">
        <h3 className="text-xl font-semibold tracking-tight">2. In your page</h3>
        <div role="group" aria-label="Your frontend" className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
          {frontends.map((item, i) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className={`cursor-pointer border-b-2 pb-0.5 text-sm font-semibold transition ${
                i === index ? "border-[#ff4d00] text-black" : "border-transparent text-black/50 hover:text-black"
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>
        <CodeBlock key={frontend.name} className={codeClass} {...extra}>
          {frontend.code}
        </CodeBlock>
        <p className="-mt-3 text-sm leading-relaxed text-black/60">
          Goes in: <span className="font-semibold text-black/80">{frontend.file}</span>.{" "}
          {frontend.note ?? "Use your own backend's address."}
        </p>
      </li>
    </ol>
  );
}
