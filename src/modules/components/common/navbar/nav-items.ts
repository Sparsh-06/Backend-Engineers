export type NavLink = { href: string; title: string; desc: string };
export type NavItem = { label: string; href: string } | { label: string; links: NavLink[] };

/**
 * The whole menu. Four words, each one a thing you might want to do. Before
 * adding a fifth, see if the new page fits inside one of these.
 */
export const navItems: NavItem[] = [
  {
    label: "Learn",
    links: [
      { href: "/topics", title: "Lessons", desc: "Step by step, from your first server" },
      { href: "/deep-dives", title: "Deep dives", desc: "How everyday tech really works" },
      { href: "/architecture", title: "Case studies", desc: "Inside Netflix, Uber, Discord and more" },
      { href: "/concepts", title: "Glossary", desc: "Backend words in plain English" },
    ],
  },
  { label: "Build", href: "/build" },
  { label: "Watch", href: "/watch" },
  {
    label: "Toolbox",
    links: [
      { href: "/happened", title: "What Just Happened", desc: "npm package that explains your bugs" },
      { href: "/shelf", title: "The Shelf", desc: "Handbooks and cheat sheets to download" },
      { href: "/cloud", title: "Cloud translator", desc: "AWS, GCP and Azure, side by side" },
    ],
  },
];

/** Is this link the page we're on, or a parent of it? */
export function isCurrent(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}
