import Image from "next/image";

type Props = {
  src: string;
  title: string;
  /** Rendered width hint for next/image's srcset. */
  sizes?: string;
  priority?: boolean;
  className?: string;
};

/**
 * A PDF cover dressed up as a physical book: a darker spine strip on the
 * left, a soft page edge on the right and a long shadow. Pure CSS around a
 * plain image, so any future guide cover works without extra assets.
 */
export default function ShelfCover({ src, title, sizes = "320px", priority, className = "" }: Props) {
  return (
    <div className={`relative ${className}`}>
      {/* page block peeking out behind the cover */}
      <div
        aria-hidden="true"
        className="absolute inset-y-[1.5%] -right-[3%] left-[4%] rounded-r-md bg-[repeating-linear-gradient(90deg,#f4f1ec_0_2px,#e2ddd5_2px_3px)] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)]"
      />
      <div className="relative overflow-hidden rounded-r-md rounded-l-sm shadow-[0_30px_60px_-24px_rgba(0,0,0,0.55),0_8px_18px_-8px_rgba(0,0,0,0.3)]">
        <Image
          src={src}
          alt={`Cover of ${title}`}
          width={909}
          height={1287}
          sizes={sizes}
          priority={priority}
          className="block h-auto w-full"
        />
        {/* spine shading */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[5%] bg-gradient-to-r from-black/45 via-black/10 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/10"
        />
      </div>
    </div>
  );
}
