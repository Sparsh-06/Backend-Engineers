"use client";

import { useState } from "react";
import { trackEvent } from "@/modules/components/common/analytics-beacon";

/** A command you copy by clicking anywhere on it. */
export default function CopyLine({ text, placement }: { text: string; placement: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return; // No clipboard access. The text can still be selected by hand.
    }
    trackEvent("happened_copy", { placement });
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="group flex max-w-full cursor-pointer items-center gap-4 rounded-none bg-black py-3.5 pl-5 pr-3.5 text-left font-mono text-[13px] leading-snug text-[#EEE9E3]"
    >
      <span className="min-w-0 select-text break-words">{text}</span>
      <span
        aria-live="polite"
        className={`shrink-0 rounded-full px-3 py-1.5 font-sans text-xs font-semibold transition ${
          copied ? "bg-[#d9ff63] text-black" : "bg-white/12 group-hover:bg-[#ff4d00]"
        }`}
      >
        {copied ? "Copied" : "Copy"}
      </span>
    </button>
  );
}
