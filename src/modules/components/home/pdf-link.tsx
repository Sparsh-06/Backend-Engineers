"use client";

import type { ReactNode } from "react";
import { trackEvent } from "@/modules/components/common/analytics-beacon";

type Props = { slug: string; href: string; className?: string; children: ReactNode };

/** Opens a page of a Shelf PDF and counts it the same way ShelfActions does. */
export default function PdfLink({ slug, href, className, children }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className={className}
      onClick={() => trackEvent("shelf_download", { slug, action: "open", placement: "home-resources" })}
    >
      {children}
    </a>
  );
}
