import Link from "next/link";
import { useState } from "react";
import TurningArrow from "@/modules/components/common/turning-arrow";
import { BlockArt } from "./block-art";
import { FIRST_LESSON_HREF, phases } from "./nav-data";
import { focusRing, PhaseList } from "./nav-parts";

type Props = { pathname: string; onNavigate: () => void };

/** The curriculum as a tower: foundations at the bottom, planned phases on top. */
export default function CurriculumMenu({ pathname, onNavigate }: Props) {
  const [preview, setPreview] = useState<string | null>(null);
  const lit = preview ?? phases[0].slug;

  return (
    <div className="grid grid-cols-[1.25fr_1fr] gap-3 p-3">
      <div className="flex flex-col pb-4 pt-1">
        <PhaseList pathname={pathname} onNavigate={onNavigate} onPreview={setPreview} />
        <Link
          href="/topics"
          onClick={onNavigate}
          className={`mx-3 mt-auto self-start rounded pt-4 text-base font-semibold text-black underline decoration-black/25 underline-offset-[6px] transition-colors hover:decoration-black ${focusRing}`}
        >
          Browse all topics
        </Link>
      </div>

      <div className="flex flex-col rounded-lg bg-background p-5">
        <BlockArt
          width={8}
          height={8.4}
          className="mx-auto h-56 w-full"
          blocks={phases.map((phase, level) => ({
            at: [0, 0, level * 0.62],
            size: [3.6, 3.6, 0.42],
            tone: phase.lessons === 0 ? "ghost" : phase.slug === lit ? "hot" : "ink",
          }))}
        />
        <p className="mt-4 text-pretty text-base leading-6 text-black/75">
          New to backend? Start at the bottom and work up.
        </p>
        <Link
          href={FIRST_LESSON_HREF}
          onClick={onNavigate}
          className={`group mt-4 flex h-12 items-center justify-center gap-2 rounded-none bg-black px-6 text-base font-semibold text-white ${focusRing}`}
        >
          Start lesson one
          <TurningArrow />
        </Link>
      </div>
    </div>
  );
}
