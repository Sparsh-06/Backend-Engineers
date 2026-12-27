/** The round orange play button used on every thumbnail. */
export default function PlayBadge({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const box = { sm: "h-10 w-10", md: "h-14 w-14", lg: "h-16 w-16 sm:h-20 sm:w-20" }[size];
  return (
    <span
      aria-hidden="true"
      className={`grid place-items-center rounded-full bg-[#ff4d00] text-white shadow-lg shadow-black/20 transition duration-200 group-hover:scale-110 ${box}`}
    >
      <svg viewBox="0 0 16 16" className="ml-[6%] h-[38%] w-[38%]" fill="currentColor">
        <path d="M3 1.8v12.4a.8.8 0 0 0 1.2.7l10.2-6.2a.8.8 0 0 0 0-1.4L4.2 1.1A.8.8 0 0 0 3 1.8z" />
      </svg>
    </span>
  );
}
