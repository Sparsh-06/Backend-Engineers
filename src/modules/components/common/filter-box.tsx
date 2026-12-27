import { SearchIcon } from "@/modules/components/search/site-search";

type Props = { label: string; value: string; onChange: (text: string) => void; className?: string };

/** The one filter box every list on the site uses. */
export default function FilterBox({ label, value, onChange, className = "" }: Props) {
  return (
    <label
      className={`flex items-center gap-3 rounded-full border border-black/15 bg-white/50 px-4 text-black/50 transition focus-within:border-black/50 focus-within:bg-white ${className}`}
    >
      <SearchIcon />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label={label}
        placeholder={label}
        className="h-11 w-full min-w-0 bg-transparent text-base text-black outline-none placeholder:text-black/50 lg:text-sm"
      />
    </label>
  );
}
