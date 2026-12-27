type Props = {
  className?: string;
  /** "bust" crops to head, shoulders and the waving hand. */
  crop?: "full" | "bust";
};

const INK = "#0a0a0a";
const ORANGE = "#f05a1a";

/**
 * BE, the guide from the videos, redrawn as SVG so he can wave and blink.
 * Purely decorative: the motion lives in globals.css and stops for anyone
 * who prefers reduced motion.
 */
export default function BeMascot({ className, crop = "full" }: Props) {
  const fingers = "M494 488L484 485M498 474L494 458M504 471L503 453M511 472L513 455M517 477L523 463";

  return (
    <svg
      viewBox={crop === "bust" ? "196 362 344 300" : "176 362 364 576"}
      className={`overflow-visible ${className ?? ""}`}
      aria-hidden="true"
      focusable="false"
    >
      {crop === "full" && (
        <>
          <ellipse cx="350" cy="920" rx="166" ry="13" fill="rgba(0,0,0,0.14)" />
          <path d="M296 735H342L339 888H293Z" fill="#2b2b2b" />
          <path d="M358 735H404L407 888H361Z" fill="#2b2b2b" />
          <path d="M272 909C272 896 279 889 291 888C296 880 305 877 315 877C332 877 341 886 341 900V909Z" fill={ORANGE} />
          <path d="M428 909C428 896 421 889 409 888C404 880 395 877 385 877C368 877 359 886 359 900V909Z" fill={ORANGE} />
          <rect x="270" y="907" width="73" height="8" rx="4" fill={INK} />
          <rect x="357" y="907" width="73" height="8" rx="4" fill={INK} />
        </>
      )}

      <rect x="332" y="500" width="35" height="56" fill="#8d8378" />
      <path d="M260 580Q262 550 306 538Q350 590 394 538Q440 550 442 580L428 735Q350 752 272 735Z" fill={INK} />
      <path d="M306 541L322 536Q350 568 378 536L394 541Q350 608 306 541Z" fill={ORANGE} />
      <circle cx="396" cy="610" r="8" fill={ORANGE} />

      {/* Resting arm */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M277 582L230 639L245 698" stroke="#5c5751" strokeWidth="34" />
        <path d="M277 582L230 639L245 698" stroke={INK} strokeWidth="31" />
      </g>
      <circle cx="250" cy="722" r="15.5" fill="#fff" stroke={INK} strokeWidth="3" />
      <path d="M231 704L260 697" stroke={ORANGE} strokeWidth="7" />

      {/* Waving arm */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M424 581L496 562" stroke="#5c5751" strokeWidth="34" />
        <path d="M424 581L496 562" stroke={INK} strokeWidth="31" />
      </g>
      <g className="be-wave">
        <path d={fingers} stroke={INK} strokeWidth="15" strokeLinecap="round" fill="none" />
        <circle cx="505" cy="484" r="15.5" fill="#fff" stroke={INK} strokeWidth="3" />
        <path d={fingers} stroke="#fff" strokeWidth="9" strokeLinecap="round" fill="none" />
        <path d="M496 562L502 514" stroke={INK} strokeWidth="31" strokeLinecap="round" />
        <path d="M487 503L518 507" stroke={ORANGE} strokeWidth="7" />
      </g>

      <g className="be-head">
        <rect x="260" y="377" width="181" height="134" rx="17" fill={INK} />
        <rect x="272" y="389" width="157" height="110" rx="8" fill="#f6f1ec" />
        <circle cx="286" cy="400" r="4" fill={ORANGE} />
        <circle cx="298" cy="400" r="4" fill="#b9b2aa" />
        <circle cx="310" cy="400" r="4" fill="#b9b2aa" />
        <g className="be-eyes" fill={INK}>
          <rect x="319" y="426" width="13" height="28" rx="6.5" />
          <rect x="381" y="426" width="13" height="28" rx="6.5" />
        </g>
        <path d="M329 468H371Q371 487 350 487Q329 487 329 468Z" fill={ORANGE} />
      </g>
    </svg>
  );
}
