"use client";

import Link from "next/link";
import type { GlossaryTerm } from "@/data/glossary";
import { toWords, useFilter } from "@/lib/url-state";
import FilterBox from "@/modules/components/common/filter-box";

export default function GlossaryList({ terms }: { terms: GlossaryTerm[] }) {
  const [query, setQuery] = useFilter();
  const words = toWords(query);
  const found = terms
    .filter((term) => words.every((word) => `${term.term} ${term.definition}`.toLowerCase().includes(word)))
    .sort((a, b) => a.term.localeCompare(b.term));
  // The first word of each letter gets the jump link.
  const letters = new Map<string, string>();
  for (const term of found) {
    const letter = term.term[0].toUpperCase();
    if (!letters.has(letter)) letters.set(letter, term.slug);
  }

  return (
    <>
      <FilterBox label="Filter words" value={query} onChange={setQuery} className="mt-10 max-w-sm" />
      {found.length === 0 && (
        <p role="status" className="mt-14 text-black/60">
          Nothing for &ldquo;{query}&rdquo; yet. Try a shorter word.
        </p>
      )}
      {!query && (
        <nav aria-label="Jump to a letter" className="mt-6 flex flex-wrap gap-1">
          {[...letters].map(([letter, slug]) => (
            <a
              key={letter}
              href={`#${slug}`}
              className="grid h-10 w-10 place-items-center rounded-full text-sm font-semibold transition hover:bg-black hover:text-[#EEE9E3]"
            >
              {letter}
            </a>
          ))}
        </nav>
      )}
      <dl className="mt-8 border-t border-black/15">
        {found.map((term) => (
          <div
            key={term.slug}
            id={term.slug}
            className="grid scroll-mt-24 gap-x-12 gap-y-2 border-b border-black/15 py-6 target:bg-[#d9ff63]/50 md:grid-cols-[250px_minmax(0,1fr)]"
          >
            <dt className="text-xl font-semibold leading-tight tracking-tight">{term.term}</dt>
            <dd className="max-w-2xl leading-relaxed text-black/65">
              {term.definition}{" "}
              {term.relatedTopicSlug && (
                <Link
                  href={`/topics/${term.relatedTopicSlug}`}
                  className="whitespace-nowrap font-semibold text-black underline decoration-black/25 underline-offset-4 hover:decoration-black"
                >
                  Read the lesson
                </Link>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}
