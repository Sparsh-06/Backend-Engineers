import { topicGroups, visibleTopicGroups } from "@/data/topics";

export type NavItem = {
  href: string;
  title: string;
  desc: string;
  icon: NavIconName;
  /** Listed, but nothing to read there yet. */
  soon?: boolean;
};

export type NavIconName =
  | "build"
  | "interview"
  | "canvas"
  | "deepdive"
  | "architecture"
  | "concepts"
  | "cloud"
  | "notes";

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
export const phases = topicGroups.map((group, index) => ({
  slug: group.slug,
  number: index,
  title: shortPhaseTitles[group.slug] ?? group.title,
  lessons: liveLessonCounts.get(group.slug) ?? 0,
}));

export const FIRST_LESSON_HREF = `/topics/${visibleTopicGroups[0].topics[0].slug}`;

export const practiceItems: NavItem[] = [
  { href: "/build", title: "Build it", desc: "Hands-on backend projects", icon: "build" },
  { href: "/interview-prep", title: "Interview prep", desc: "Questions leveled by role", icon: "interview" },
  { href: "/canvas", title: "System design canvas", desc: "Simulate architecture under load", icon: "canvas" },
];

export const resourceItems: NavItem[] = [
  { href: "/deep-dives", title: "Deep dives", desc: "One system, taken all the way down", icon: "deepdive" },
  { href: "/architecture", title: "Architecture", desc: "How real companies run", icon: "architecture" },
  { href: "/concepts", title: "Concepts", desc: "Backend terms, defined", icon: "concepts" },
  { href: "/cloud", title: "Cloud", desc: "AWS, GCP and Azure, mapped", icon: "cloud" },
  { href: "/blog", title: "Field notes", desc: "Notes from production", icon: "notes", soon: true },
];

export function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
