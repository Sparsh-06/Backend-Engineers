import Link from "next/link";
import Navbar from "@/modules/components/common/navbar";
import SiteFooter from "@/modules/components/common/site-footer";
import LessonVideoCard from "@/modules/components/watch/lesson-video-card";
import { findVideoFor } from "@/data/videos";
import type { BuildProject } from "@/data/build-projects";
import type { GuideStep } from "@/lib/build-guide";
import type { ReactNode } from "react";
import StepList from "./step-list";

type Props = {
  project: BuildProject;
  content: ReactNode;
  steps: GuideStep[];
  relatedTopics: { slug: string; title: string; description: string }[];
  next: { slug: string; title: string; tagline: string };
};

const h2 = "text-2xl font-semibold leading-[1.1] tracking-[-.04em] sm:text-3xl";

export default function BuildDetail({ project, content, steps, relatedTopics, next }: Props) {
  const video = findVideoFor("builds", project.slug);

  return (
    <main>
      <Navbar />
      <section className="px-5 pb-20 pt-28 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-10 xl:grid-cols-[minmax(0,720px)_230px] xl:justify-center xl:gap-14">
          <article className="min-w-0 pb-4">
            <header>
              <p className="text-sm text-black/60">
                <Link href="/build" className="font-semibold text-black underline decoration-black/25 underline-offset-4 hover:decoration-black">
                  Build it
                </Link>
                , {project.difficulty.toLowerCase()}, {steps.length} steps, {project.timeEstimate}
              </p>
              <h1 className="mt-6 text-balance text-4xl font-semibold leading-[.98] tracking-[-.055em] sm:text-6xl">
                {project.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-black/60">{project.description}</p>
            </header>

            <section className="mt-10 rounded-4xl bg-black p-7 text-[#EEE9E3] sm:p-9">
              <h2 className={h2}>What you&rsquo;ll have at the end</h2>
              <ul className="mt-5 grid gap-3">
                {project.whatYoullBuild.map((item) => (
                  <li key={item} className="flex items-start gap-3 leading-relaxed text-white/80">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff4d00]" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-12">
              <h2 className={h2}>Before you start</h2>
              <ul className="mt-5 grid gap-3 leading-relaxed text-black/65">
                <li>
                  <strong className="font-semibold text-black">Node.js 22.13 or newer.</strong> Check with{" "}
                  <code className="font-mono text-[.9em] text-black">node --version</code>, or get it from{" "}
                  <a href="https://nodejs.org" className="font-semibold text-black underline decoration-black/25 underline-offset-4 hover:decoration-black">
                    nodejs.org
                  </a>
                  .
                </li>
                <li>
                  <strong className="font-semibold text-black">An editor and a terminal.</strong> You&rsquo;ll often have
                  two or three terminals open. All commands run inside the project&rsquo;s folder.
                </li>
                <li>
                  <strong className="font-semibold text-black">On Windows,</strong> use Git Bash, so that the commands work
                  exactly as they&rsquo;re written.
                </li>
              </ul>
            </section>

            <section className="mt-12">
              <h2 className={h2}>The plan</h2>
              <p className="mb-5 mt-3 leading-relaxed text-black/65">
                Every step ends with something that works. Tick it off, and this page remembers where you were.
              </p>
              <StepList project={project.slug} steps={steps} />
            </section>

            {video && <LessonVideoCard video={video} placement="build" />}

            <div className="prose-article">{content}</div>

            <section className="mt-16">
              <h2 className={h2}>The ideas behind it</h2>
              <ul className="mt-5 border-t border-black/15">
                {relatedTopics.map((topic) => (
                  <li key={topic.slug}>
                    <Link href={`/topics/${topic.slug}`} className="group flex items-start gap-4 border-b border-black/15 py-5">
                      <span>
                        <span className="block font-semibold tracking-tight group-hover:underline">{topic.title}</span>
                        <span className="mt-1 block text-[15px] leading-relaxed text-black/60">{topic.description}</span>
                      </span>
                      <span aria-hidden="true" className="ml-auto pt-0.5 transition group-hover:translate-x-1">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <Link
              href={`/build/${next.slug}`}
              className="group mt-12 flex items-center justify-between gap-6 rounded-4xl bg-black p-7 text-[#EEE9E3] sm:p-9"
            >
              <span>
                <span className="block text-sm text-white/60">Next project</span>
                <span className="mt-2 block text-2xl font-semibold leading-tight tracking-[-.04em] sm:text-3xl">{next.title}</span>
                <span className="mt-2 block text-white/70">{next.tagline}</span>
              </span>
              <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#ff4d00] text-xl text-black transition group-hover:translate-x-1">
                →
              </span>
            </Link>
          </article>

          <aside className="hidden xl:block">
            <nav aria-label="Steps" className="sidebar-scroll sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto border-l border-black/10 pb-6 pl-5">
              <p className="mb-4 text-sm font-semibold">Steps</p>
              <StepList project={project.slug} steps={steps} compact />
              <a href="#the-finished-files" className="mt-4 block text-[13px] text-black/60 hover:text-black">
                The finished files
              </a>
            </nav>
          </aside>
        </div>
      </section>
      <SiteFooter note="Free to read, no sign-up." />
    </main>
  );
}
