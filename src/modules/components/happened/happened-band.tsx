import Link from "next/link";
import { breakages } from "@/data/happened";
import Stage from "./stage";

/** Homepage band for the npm package. */
export default function HappenedBand() {
  return (
    <section className="border-t border-black/10 px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="text-balance text-4xl font-semibold leading-none tracking-[-.05em] sm:text-5xl">
            See it happen in <em className="font-serif font-normal text-[#ff4d00]">your own app.</em>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-black/60">
            What Just Happened is our free npm package. Click a button in your app and watch the
            request travel to your server and back. When it breaks, you see where, why and how to
            fix it.
          </p>
          <Link
            href="/happened"
            className="mt-8 inline-flex rounded-full bg-black px-6 py-3.5 text-sm font-semibold text-[#EEE9E3] transition hover:bg-[#ff4d00]"
          >
            Break something and see <span className="ml-2">→</span>
          </Link>
        </div>
        <Stage breakage={breakages[0]} phase="done" className="mx-auto w-full max-w-lg" />
      </div>
    </section>
  );
}
