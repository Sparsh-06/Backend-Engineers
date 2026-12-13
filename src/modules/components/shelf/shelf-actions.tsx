"use client";

import { trackEvent } from "@/modules/components/common/analytics-beacon";

type Props = {
  slug: string;
  file: string;
  /** Filename the browser saves it as, e.g. Backend-Engineering-Zero-to-One-v1.0.pdf */
  downloadName: string;
  fileSize?: string;
  /** Where on the site the click came from, e.g. "shelf-page", "lesson", "home". */
  placement: string;
  /** Dark backgrounds get light buttons. */
  dark?: boolean;
  /** Hide the "read in browser" link where space is tight. */
  compact?: boolean;
};

/**
 * Download + read-online buttons for a shelf item. Both fire a
 * `shelf_download` event so the analytics dashboard can show which
 * placements actually get people to the PDF.
 */
export default function ShelfActions({
  slug,
  file,
  downloadName,
  fileSize,
  placement,
  dark,
  compact,
}: Props) {
  const primary = dark
    ? "bg-[#d9ff63] text-black hover:bg-white"
    : "bg-black text-[#EEE9E3] hover:bg-[#ff4d00]";
  const secondary = dark
    ? "border-white/25 text-white/80 hover:border-white hover:text-white"
    : "border-black/20 text-black/70 hover:border-black hover:text-black";

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={file}
        download={downloadName}
        onClick={() => trackEvent("shelf_download", { slug, action: "download", placement })}
        className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition ${primary}`}
      >
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
          <path
            d="M8 2v8m0 0L4.5 6.5M8 10l3.5-3.5M3 13h10"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Download PDF
        {fileSize && <span className="font-normal opacity-60">· {fileSize}</span>}
      </a>
      {!compact && (
        <a
          href={file}
          target="_blank"
          rel="noopener"
          onClick={() => trackEvent("shelf_download", { slug, action: "open", placement })}
          className={`inline-flex items-center rounded-full border px-5 py-3 text-sm font-semibold transition ${secondary}`}
        >
          Read in browser ↗
        </a>
      )}
    </div>
  );
}
