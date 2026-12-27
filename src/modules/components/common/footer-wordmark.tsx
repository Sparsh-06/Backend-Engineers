/**
 * The logo as an oversized sign-off that always spans its container.
 *
 * Same proportions as the navbar logo (weight, tracking, dot size, gaps), just
 * scaled 10x, so a change to one needs the same change here.
 *
 * It's SVG rather than viewport-sized text so it scales to any width without
 * breakpoints. The viewBox is cropped to the ink of the two words as set in
 * Urbanist bold at 200px, so changing the font or the text means re-measuring.
 * The negative margins pull it into the px-5/sm:px-8/lg:px-12 gutters both
 * footers use, so it runs edge to edge.
 * Decorative: the footer already names the site in real text.
 */
export default function FooterWordmark({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 1660 204"
      aria-hidden="true"
      className={`pointer-events-none -mx-2 block h-auto w-[calc(100%+1rem)] select-none sm:-mx-4 sm:w-[calc(100%+2rem)] lg:-mx-7 lg:w-[calc(100%+3.5rem)] ${className}`}
    >
      <g fill="currentColor" className="font-sans" fontSize="200" fontWeight="700" letterSpacing="-5">
        <text x="-12" y="152">
          Backend
        </text>
        <text x="903.5" y="152">
          Engineer
        </text>
      </g>
      <circle cx="813.5" cy="82" r="30" fill="#ff4d00" />
    </svg>
  );
}
