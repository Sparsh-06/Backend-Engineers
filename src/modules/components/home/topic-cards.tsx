import Link from "next/link";
import { phases } from "@/modules/components/common/navbar/nav-data";
import TurningArrow from "@/modules/components/common/turning-arrow";
import { visibleTopicGroups } from "@/data/topics";
import { topicVisuals } from "./topic-visuals";

const shortTitles = new Map(phases.map((phase) => [phase.slug, phase.title]));

export default function TopicCards() {
  return (
    // Three cards, two wider ones, then three more.
    <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-6 lg:gap-5">
      {visibleTopicGroups.map((group, index) => {
        const picture = topicVisuals[group.slug];
        const lessons = `${group.topics.length} lesson${group.topics.length === 1 ? "" : "s"}`;
        return (
          <li
            key={group.slug}
            className={`${index === 3 || index === 4 ? "lg:col-span-3" : "lg:col-span-2"} sm:max-lg:last:odd:col-span-2`}
          >
            <Link
              href={`/topics#${group.slug}`}
              className="group flex h-full flex-col rounded-2xl bg-white p-3 text-black shadow-[0_8px_24px_rgb(0_0_0/0.07)] transition-[background-color,color,translate,box-shadow] duration-300 hover:-translate-y-1.5 hover:bg-black hover:text-white hover:shadow-[0_24px_48px_rgb(0_0_0/0.22)] focus-visible:-translate-y-1.5 focus-visible:bg-black focus-visible:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              {picture && (
                <div aria-hidden="true" className="relative overflow-hidden rounded-xl">
                  <div className="relative flex h-64 flex-col bg-background p-4 transition-[filter,opacity] duration-300 group-hover:opacity-35 group-hover:blur-[6px] group-focus-visible:opacity-35 group-focus-visible:blur-[6px] motion-reduce:transition-none">
                    <p className="relative z-10 flex items-center gap-2 text-sm font-semibold text-black/80">
                      <span className="size-2 rounded-full bg-[#ff4d00]" />
                      {picture.label}
                    </p>
                    <div className="grid grow place-items-center">{picture.visual}</div>
                  </div>
                  <span className="absolute inset-0 m-auto flex h-12 w-fit translate-y-2 items-center gap-2 rounded-none bg-white px-5 text-base font-semibold text-black opacity-0 transition-[opacity,translate] duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:transition-none">
                    See the lessons
                    <TurningArrow />
                  </span>
                </div>
              )}
              <div className="flex grow flex-col px-3 pb-4 pt-6">
                <h3 className="text-2xl font-medium tracking-tight">
                  {shortTitles.get(group.slug) ?? group.title}
                </h3>
                <p className="mt-2.5 max-w-md text-pretty text-base leading-relaxed text-black/70 transition-colors duration-300 group-hover:text-white/75 group-focus-visible:text-white/75">
                  {group.description}
                </p>
                <p className="mt-auto pt-6 text-[15px] font-semibold">{lessons}</p>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
