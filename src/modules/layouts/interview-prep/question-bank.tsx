"use client";

import Link from "next/link";
import { useState } from "react";
import { LEVEL_LABELS, type InterviewLevel, type InterviewQuestion } from "@/data/interview-questions";
import { toWords, useFilter } from "@/lib/url-state";
import FilterBox from "@/modules/components/common/filter-box";

type TopicMeta = { slug: string; title: string };
type Props = { questions: InterviewQuestion[]; topics: TopicMeta[] };

const LEVELS: (InterviewLevel | "all")[] = ["all", "SDE1", "SDE2", "SDE3+"];

export default function QuestionBank({ questions, topics }: Props) {
  const [query, setQuery] = useFilter();
  const [level, setLevel] = useState<InterviewLevel | "all">("all");
  const words = toWords(query);

  const groups = topics
    .map((topic) => ({
      topic,
      questions: questions.filter((item) => {
        if (item.topicSlug !== topic.slug || (level !== "all" && item.level !== level)) return false;
        const text = `${item.question} ${topic.title}`.toLowerCase();
        return words.every((word) => text.includes(word));
      }),
    }))
    .filter((group) => group.questions.length > 0);

  return (
    <>
      <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Your level">
          {LEVELS.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={level === item}
              onClick={() => setLevel(item)}
              className={`cursor-pointer rounded-none border px-4 py-2.5 text-sm font-semibold transition ${
                level === item ? "border-black bg-black text-[#EEE9E3]" : "border-black/15 text-black/65 hover:border-black/50 hover:text-black"
              }`}
            >
              {item === "all" ? "All levels" : LEVEL_LABELS[item]}
            </button>
          ))}
        </div>
        <FilterBox label="Filter questions" value={query} onChange={setQuery} className="md:w-72" />
      </div>

      {groups.length === 0 && (
        <p role="status" className="mt-14 text-black/60">
          No questions match. Try another level or a shorter word.
        </p>
      )}
      <div className="mt-6">
        {groups.map(({ topic, questions: items }) => (
          <section key={topic.slug} id={topic.slug} className="grid scroll-mt-24 gap-x-12 gap-y-4 border-b border-black/15 py-9 lg:grid-cols-[250px_minmax(0,1fr)]">
            <div>
              <h2 className="text-xl font-semibold leading-tight tracking-tight">{topic.title}</h2>
              <Link
                href={`/topics/${topic.slug}`}
                className="mt-2 inline-block text-sm text-black/60 underline decoration-black/25 underline-offset-4 hover:text-black hover:decoration-black"
              >
                Read the lesson
              </Link>
            </div>
            <div className="grid gap-2">
              {items.map((item) => (
                <details key={item.id} className="group rounded-3xl border border-black/12 bg-white/45 open:bg-white">
                  <summary className="flex cursor-pointer list-none flex-col justify-between gap-x-4 gap-y-1.5 px-5 py-4 sm:flex-row sm:items-start [&::-webkit-details-marker]:hidden">
                    <span className="font-semibold leading-snug">{item.question}</span>
                    <span className="mt-0.5 shrink-0 text-xs text-black/55">{LEVEL_LABELS[item.level]}</span>
                  </summary>
                  <p className="px-5 pb-5 text-[15px] leading-relaxed text-black/70">{item.answer}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
