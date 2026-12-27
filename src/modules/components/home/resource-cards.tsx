import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import TurningArrow from "@/modules/components/common/turning-arrow";
import ShelfCover from "@/modules/components/shelf/shelf-cover";
import { featuredShelfItem } from "@/data/shelf";
import PdfLink from "./pdf-link";
import styles from "./resource-cards.module.css";

/** The handbook on a shelf among plain books. */
function BookshelfPicture({ cover, title }: { cover: string; title: string }) {
  return (
    <div className="@container absolute inset-x-4 bottom-9 top-6">
      <div className="absolute inset-x-0 bottom-3 flex items-end justify-center gap-1">
        <span className="hidden h-32 w-6 rounded-t-sm bg-[#0b0a09] @min-[300px]:block" />
        <span className="hidden h-36 w-8 rounded-t-sm bg-[#cfc5b8] @min-[300px]:block" />
        <span className="h-28 w-5 rounded-t-sm bg-[#ff4d00]" />
        <div className={`${styles.book} relative z-10 mx-2 w-[118px]`}>
          <ShelfCover src={cover} title={title} sizes="130px" />
        </div>
        <span className="h-36 w-7 rounded-t-sm bg-[#8d8072]" />
        <span className="ml-3">
          <span className={`${styles.leaning} block h-32 w-6 rounded-t-sm bg-[#45403b]`} />
        </span>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-3 rounded-sm bg-white shadow-[0_14px_20px_rgb(0_0_0/0.14)]" />
    </div>
  );
}

/** Real handbook pages that fan out like a hand of cards. */
function CheatSheetPicture({ pages }: { pages: string[] }) {
  const fan = [
    { "--turn": "-15deg", "--slide": "-26px" },
    { "--turn": "15deg", "--slide": "26px" },
    { "--turn": "0deg", "--slide": "0px" },
  ];
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="relative aspect-[910/1287] w-[138px]">
        {pages.map((src, index) => (
          <Image
            key={src}
            src={src}
            alt=""
            width={910}
            height={1287}
            sizes="140px"
            style={fan[index] as CSSProperties}
            className={`${styles.sheet} absolute inset-0 size-full rounded-md shadow-[0_10px_24px_rgb(0_0_0/0.2)]`}
          />
        ))}
      </div>
    </div>
  );
}

const stops = [
  [36, 178],
  [122, 152],
  [70, 104],
  [160, 78],
  [232, 52],
];

/** A route climbs through five stops to a flag. */
function RoadmapPicture() {
  const route = "M36 178C80 190 128 182 122 152S60 136 70 104s56-6 90-26 30-34 72-26";
  return (
    <div className="absolute inset-0 grid place-items-center">
      <svg viewBox="0 0 280 210" className="h-auto w-full max-w-[300px]">
        <path d={route} fill="none" stroke="#fff" strokeWidth="22" strokeLinecap="round" />
        <path d={route} fill="none" stroke="#000" strokeOpacity=".22" strokeWidth="2.5" strokeDasharray="2 7" strokeLinecap="round" />
        <path className={styles.route} d={route} pathLength="1" fill="none" stroke="#ff4d00" strokeWidth="5" strokeLinecap="round" />
        {stops.map(([x, y], index) => (
          <g key={x} className={styles.stop}>
            <circle cx={x} cy={y} r="15" fill="#0b0a09" />
            <text x={x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff">
              {index + 1}
            </text>
          </g>
        ))}
        <path className={styles.flag} d="M232 38V6l30 10-30 10" fill="#ff4d00" stroke="#0b0a09" strokeWidth="3" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

type Resource = {
  href: string;
  /** Opens a page of the PDF instead of a page on the site. */
  pdf?: boolean;
  tag: string;
  title: string;
  desc: string;
  action: string;
  picture: ReactNode;
};

export default function ResourceCards() {
  const item = featuredShelfItem;
  if (!item?.cover) return null;

  // The PDF has an unnumbered cover, so its pages run one ahead of the printed numbers.
  const pageOf = (chapter: string) => {
    const page = item.parts.flatMap((part) => part.chapters).find((c) => c.number === chapter)?.page;
    return page ? `${item.file}#page=${page + 1}` : item.file;
  };
  const preview = (page: number) => `/shelf/${item.slug}/page-${page}.webp`;

  const resources: Resource[] = [
    {
      href: `/shelf/${item.slug}`,
      tag: `${item.pages} pages`,
      title: "The Shelf handbook",
      desc: "The whole backend in one free book, from the first packet to serving millions.",
      action: "See what’s inside",
      picture: <BookshelfPicture cover={item.cover} title={item.title} />,
    },
    {
      href: pageOf("B"),
      pdf: true,
      tag: "Print-ready",
      title: "Cheat sheets",
      desc: "REST, SQL, Redis, Docker, and Git on a few pages you can print and pin up.",
      action: "Open the cheat sheets",
      picture: <CheatSheetPicture pages={[preview(97), preview(63), preview(130)]} />,
    },
    {
      href: pageOf("A"),
      pdf: true,
      tag: "5 stages",
      title: "Learning roadmap",
      desc: "Five stages of growth, with projects that prove each skill along the way.",
      action: "Open the roadmap",
      picture: <RoadmapPicture />,
    },
  ];

  const card =
    "group flex h-full flex-col rounded-2xl bg-white p-3 text-black shadow-[0_8px_24px_rgb(0_0_0/0.07)] transition-[translate,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_rgb(0_0_0/0.16)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black motion-reduce:transition-none motion-reduce:hover:translate-y-0";

  return (
    <ul className="mt-12 grid gap-4 lg:mt-14 lg:grid-cols-3 lg:gap-5">
      {resources.map(({ href, pdf, tag, title, desc, action, picture }) => {
        const content = (
          <>
            <div aria-hidden="true" className="relative h-64 overflow-hidden rounded-xl bg-[#e3dcd3]">
              {picture}
            </div>
            <div className="flex grow flex-col items-start px-3 pb-4 pt-6">
              <p className="rounded-lg bg-[#d9ff63] px-3 py-1.5 text-sm font-semibold">{tag}</p>
              <h3 className="mt-5 text-2xl font-medium tracking-tight">{title}</h3>
              <p className="mt-2.5 text-pretty text-base leading-relaxed text-black/70">{desc}</p>
              <span className="mt-auto flex items-center gap-2 pt-6 text-[15px] font-semibold">
                {action}
                <TurningArrow />
              </span>
            </div>
          </>
        );
        return (
          <li key={title}>
            {pdf ? (
              <PdfLink slug={item.slug} href={href} className={card}>
                {content}
              </PdfLink>
            ) : (
              <Link href={href} className={card}>
                {content}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}
