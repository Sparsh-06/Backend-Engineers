import type { ReactNode } from "react";

type Props = { title: string; accent: string; children: ReactNode };

/** The top of every index page: a short title with one word in orange, then one or two lines. */
export default function PageIntro({ title, accent, children }: Props) {
  return (
    <header>
      <h1 className="max-w-4xl text-balance text-5xl font-semibold leading-[.94] tracking-[-.06em] sm:text-7xl">
        {title} <em className="font-serif font-normal text-[#ff4d00]">{accent}</em>
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-black/60">{children}</p>
    </header>
  );
}
