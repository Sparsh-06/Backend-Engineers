import { topicGroups, topicGroupsFlat } from "@/data/topics";
import { liveVideos } from "@/data/videos";

/**
 * The curriculum in the light shape the map, the topics page and the homepage
 * need. Everything is computed from topics.ts, so counts never go stale.
 */

const names: Record<string, { name: string; pitch: string }> = {
  "backend-fundamentals": {
    name: "Fundamentals",
    pitch: "Start here. What a server is, how a request works, and who does what.",
  },
  "language-runtimes": {
    name: "Node.js & runtimes",
    pitch: "What really runs your code, and how it copes when many people show up at once.",
  },
  "protocols-and-apis": {
    name: "Protocols & APIs",
    pitch: "How apps talk to each other, and how to keep that fast and safe.",
  },
  "algorithms-in-backend": {
    name: "Data structures",
    pitch: "The ones real systems run on, each explained by the problem it solves.",
  },
  "data-storage": {
    name: "Databases & caching",
    pitch: "Saving data, finding it again, and not asking for it twice.",
  },
  "distributed-architecture": {
    name: "Distributed systems",
    pitch: "What changes when one machine is not enough.",
  },
  "cloud-platform": {
    name: "Cloud & DevOps",
    pitch: "Containers, networks, and knowing what your system is doing.",
  },
  "production-scenarios": {
    name: "System design",
    pitch: "Whole systems, designed step by step.",
  },
};

export type Lesson = {
  slug: string;
  /** Full title. */
  title: string;
  /** Title without the part after the colon, for lists. */
  short: string;
  description: string;
  /** Joined search words. */
  keywords: string;
  live: boolean;
  hasVideo: boolean;
};

export type Path = {
  slug: string;
  name: string;
  pitch: string;
  lessons: Lesson[];
  liveCount: number;
};

const published = new Set(topicGroupsFlat.map((topic) => topic.slug));
const withVideo = new Set(liveVideos.flatMap((video) => video.placements.topics ?? []));

export function shortTitle(title: string): string {
  return title.split(": ")[0];
}

/** Every path in order, including the ones still being written. */
export const paths: Path[] = topicGroups.map((group) => {
  const lessons = group.topics.map((topic) => ({
    slug: topic.slug,
    title: topic.title,
    short: shortTitle(topic.title),
    description: topic.description,
    keywords: topic.keywords.join(" "),
    live: published.has(topic.slug),
    hasVideo: withVideo.has(topic.slug),
  }));
  return {
    slug: group.slug,
    name: names[group.slug]?.name ?? group.title,
    pitch: names[group.slug]?.pitch ?? group.description,
    lessons,
    liveCount: lessons.filter((lesson) => lesson.live).length,
  };
});

export const lessonCount = topicGroupsFlat.length;
export const livePathCount = paths.filter((path) => path.liveCount > 0).length;
export const firstLesson = paths[0].lessons[0];
