const STUDIO_NAME = "Asccentify Studio";
// The studio's full address, starting with https://. Until it is filled in,
// the credit shows as plain text.
const STUDIO_URL: string = "";

/** Shown in both footers. */
export default function DesignCredit() {
  return (
    <span>
      Designed by{" "}
      {STUDIO_URL ? (
        // No "noreferrer" or "nofollow", so visits and the backlink are credited to this site.
        <a
          href={STUDIO_URL}
          target="_blank"
          rel="noopener"
          className="font-semibold text-white underline decoration-white/35 underline-offset-4 transition-colors duration-300 hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff4d00]"
        >
          {STUDIO_NAME}
        </a>
      ) : (
        <span className="font-semibold text-white">{STUDIO_NAME}</span>
      )}
    </span>
  );
}
