/**
 * A slanted arrow that turns to point right when its button is hovered or
 * focused. The parent button or link needs the `group` class.
 */
export default function TurningArrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-5 shrink-0 transition-transform duration-300 ease-in-out group-hover:rotate-45 group-focus-visible:rotate-45 motion-reduce:transition-none"
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}
