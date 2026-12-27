type Props = { id: string; title: string; start?: number };

/**
 * The real YouTube player. Only ever rendered after a click, so a page with a
 * video on it loads nothing from YouTube until someone actually presses play.
 */
export default function YouTubeFrame({ id, title, start = 0 }: Props) {
  const params = new URLSearchParams({ autoplay: "1", rel: "0", playsinline: "1" });
  if (start > 0) params.set("start", String(start));

  return (
    <iframe
      src={`https://www.youtube-nocookie.com/embed/${id}?${params}`}
      title={title}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
      className="absolute inset-0 h-full w-full border-0"
    />
  );
}
