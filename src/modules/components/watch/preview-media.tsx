"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

type Props = { poster: string; preview?: string; sizes: string };

/**
 * A still that comes alive: hovering or focusing the card around it plays a
 * short silent loop. On touch screens, where there is no hover, the loop plays
 * while the card is in view. The loop is only downloaded when it first plays.
 */
export default function PreviewMedia({ poster, preview, sizes }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const play = () => {
      video.dataset.on = "true";
      video.play().catch(() => {
        // Low-power mode and some browsers refuse autoplay. The still is fine.
        delete video.dataset.on;
      });
    };
    const stop = () => {
      delete video.dataset.on;
      video.pause();
    };

    if (window.matchMedia("(hover: none)").matches) {
      const observer = new IntersectionObserver(
        ([entry]) => (entry.isIntersecting ? play() : stop()),
        { threshold: 0.7 },
      );
      observer.observe(video);
      return () => observer.disconnect();
    }

    const card = video.closest("[data-preview-card]");
    if (!card) return;
    const events = [
      ["mouseenter", play],
      ["mouseleave", stop],
      ["focusin", play],
      ["focusout", stop],
    ] as const;
    events.forEach(([name, handler]) => card.addEventListener(name, handler));
    return () => events.forEach(([name, handler]) => card.removeEventListener(name, handler));
  }, []);

  return (
    <>
      <Image src={poster} alt="" fill sizes={sizes} className="object-cover" />
      {preview && (
        <video
          ref={ref}
          src={preview}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-300 data-on:opacity-100"
        />
      )}
    </>
  );
}
