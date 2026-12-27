import { topicGroups, visibleTopicGroups } from "@/data/topics";
import type { ArtName } from "./block-art";

export type NavItem = {
  href: string;
  title: string;
  desc: string;
  art: ArtName;
  /** Listed, but nothing to read there yet. */
  soon?: boolean;
};

export type MenuId = "curriculum" | "practice" | "resources";

// The real group titles are written for the topics page and are too long to
// scan in a menu, so these are presentational shorthands keyed by slug.
const shortPhaseTitles: Record<string, string> = {
  "backend-fundamentals": "Backend fundamentals",
  "language-runtimes": "Language runtimes",
  "protocols-and-apis": "Protocols and APIs",
  "algorithms-in-backend": "Data structures",
  "data-storage": "Storage and caching",
  "distributed-architecture": "Distributed systems",
  "cloud-platform": "Cloud and DevOps",
  "production-scenarios": "Production design",
};

const liveLessonCounts = new Map(
  visibleTopicGroups.map((group) => [group.slug, group.topics.length]),
);

// lessons === 0 means the phase is planned but unpublished. /topics renders no
// section for those, so the menu must not link to them.
export const phases = topicGroups.map((group) => ({
  slug: group.slug,
  title: shortPhaseTitles[group.slug] ?? group.title,
  lessons: liveLessonCounts.get(group.slug) ?? 0,
}));

export const FIRST_LESSON_HREF = `/topics/${visibleTopicGroups[0].topics[0].slug}`;

export const practiceItems: NavItem[] = [
  { href: "/build", title: "Build it", desc: "Hands-on backend projects", art: "build" },
  { href: "/interview-prep", title: "Interview prep", desc: "Questions leveled by role", art: "interview" },
  { href: "/canvas", title: "System design canvas", desc: "Simulate architecture under load", art: "canvas" },
  { href: "/happened", title: "What Just Happened", desc: "npm package that explains your bugs", art: "happened" },
];

export const resourceItems: NavItem[] = [
  { href: "/watch", title: "Watch", desc: "Short animated explainers", art: "watch" },
  { href: "/deep-dives", title: "Deep dives", desc: "One system, taken all the way down", art: "deepdive" },
  { href: "/architecture", title: "Architecture", desc: "How real companies run", art: "architecture" },
  { href: "/concepts", title: "Concepts", desc: "Backend terms, defined", art: "concepts" },
  { href: "/cloud", title: "Cloud", desc: "AWS, GCP and Azure, mapped", art: "cloud" },
  { href: "/blog", title: "Field notes", desc: "Notes from production", art: "notes", soon: true },
];

export function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
