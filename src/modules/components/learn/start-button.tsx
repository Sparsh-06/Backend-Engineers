"use client";

import Link from "next/link";
import { useProgress } from "@/lib/progress";

type Props = { first: { slug: string; title: string }; className: string };

/** "Start with lesson one", or "Continue" once this browser has opened a lesson. */
export default function StartButton({ first, className }: Props) {
  const { last } = useProgress();
  const target = last ?? first;
  return (
    <Link href={`/topics/${target.slug}`} className={className} title={last ? last.title : undefined}>
      {last ? "Continue where you left off" : "Start with lesson one"} <span className="ml-2">→</span>
    </Link>
  );
}
