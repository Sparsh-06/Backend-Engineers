import type { ReactNode } from "react";
import Link from "next/link";
import TurningArrow from "@/modules/components/common/turning-arrow";
import { buildProjects } from "@/data/build-projects";
import { cloudServiceCategories } from "@/data/cloud-services";
import { glossaryTerms } from "@/data/glossary";
import { howItWorksArticles } from "@/data/how-it-works";
import { interviewQuestions } from "@/data/interview-questions";
import {
  BuildPanel,
  CanvasPanel,
  CloudPanel,
  DeepDivePanel,
  GlossaryPanel,
  InterviewPanel,
  ShadowPaint,
} from "./tool-panels";

type Tool = {
  href: string;
  tag: string;
  title: string;
  desc: string;
  panel: ReactNode;
  /** Where the card sits on the 12-column desktop grid. */
  place: string;
  tall?: boolean;
  dark?: boolean;
};

// One tall card beside two wide ones, then the same again mirrored.
const tools: Tool[] = [
  {
    href: "/interview-prep",
    tag: `${interviewQuestions.length} questions`,
    title: "Interview Prep",
    desc: "Real interview questions for SDE1, SDE2, and SDE3+/Senior, each tied to the full lesson behind it.",
    panel: <InterviewPanel />,
    place: "lg:col-span-5 lg:row-span-2",
    tall: true,
    dark: true,
  },
  {
    href: "/canvas",
    tag: "Interactive",
    title: "System Design Canvas",
    desc: "Wire up a system, turn up the traffic, and see where it breaks and why.",
    panel: <CanvasPanel />,
    place: "lg:col-span-7",
  },
  {
    href: "/build",
    tag: `${buildProjects.length} projects`,
    title: "Build It",
    desc: "Build a rate limiter, a URL shortener, and a real-time chat server from scratch.",
    panel: <BuildPanel />,
    place: "lg:col-span-7",
  },
  {
    href: "/concepts",
    tag: `${glossaryTerms.length} terms`,
    title: "Glossary",
    desc: "Backend terms in plain English, each linked back to the full lesson.",
    panel: <GlossaryPanel />,
    place: "lg:col-span-7",
  },
  {
    href: "/cloud",
    tag: `${cloudServiceCategories.length} categories`,
    title: "AWS vs GCP vs Azure",
    desc: "Cloud services matched by what they do, not by their marketing names.",
    panel: <CloudPanel />,
    place: "lg:col-span-7",
  },
  {
    href: "/deep-dives",
    tag: `${howItWorksArticles.length} explainers`,
    title: "Deep Dives",
    desc: "How VPNs, cloud gaming, BitTorrent, and video streaming actually work.",
    panel: <DeepDivePanel />,
    place: "lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-3",
    tall: true,
  },
];

export default function ToolCards() {
  return (
    <>
      <ShadowPaint />
      <ul className="mt-12 grid gap-4 lg:mt-14 lg:grid-cols-12 lg:gap-5">
        {tools.map(({ href, tag, title, desc, panel, place, tall, dark }) => (
          <li key={href} className={place}>
            <Link
              href={href}
              className={`group flex h-full flex-col overflow-hidden rounded-3xl shadow-[0_8px_24px_rgb(0_0_0/0.07)] transition-[translate,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_rgb(0_0_0/0.16)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
                dark ? "bg-[#161412] text-white" : "bg-white text-black"
              } ${tall ? "" : "sm:min-h-[300px] sm:flex-row-reverse"}`}
            >
              <div
                aria-hidden="true"
                className={`relative isolate grid shrink-0 grid-cols-1 place-items-center overflow-hidden px-5 text-black ${
                  dark ? "" : "bg-[#e3dcd3]"
                } ${tall ? "grow py-12" : "py-10 sm:w-[46%]"}`}
              >
                {/* Out-of-focus shapes for the glass to blur. */}
                <span className={`absolute -left-12 top-4 -z-10 size-56 rounded-full blur-3xl will-change-transform ${dark ? "bg-[#8d8072]/70" : "bg-[#b9ad9e]/80"}`} />
                <span className={`absolute -right-10 bottom-0 -z-10 size-52 rounded-full blur-3xl will-change-transform ${dark ? "bg-[#5d544b]/80" : "bg-white/90"}`} />
                {dark && <span className="absolute inset-x-0 bottom-0 -z-10 h-28 bg-linear-to-t from-[#161412] to-transparent" />}
                {panel}
              </div>
              <div className={`flex grow flex-col items-start p-7 sm:p-8 ${tall ? "grow-0" : ""}`}>
                <p className="rounded-lg bg-[#d9ff63] px-3 py-1.5 text-sm font-semibold text-black">{tag}</p>
                <h3 className="mt-6 text-2xl font-medium tracking-tight sm:text-[1.75rem]">{title}</h3>
                <p className={`mt-2.5 text-pretty text-base leading-relaxed ${dark ? "text-white/75" : "text-black/70"}`}>
                  {desc}
                </p>
                <span className="mt-auto flex items-center gap-2 pt-6 text-[15px] font-semibold">
                  Open
                  <TurningArrow />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
