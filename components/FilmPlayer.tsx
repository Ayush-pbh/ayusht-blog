"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * A film meant to be watched with sound. It never autoplays: the poster sits
 * behind a play button that says how long it is and that the sound is on, and
 * the native controls take over once it starts.
 *
 * `sources` are offered in order, so put a smaller file first behind a `media`
 * query (phones get 720p) and the full-size file last as the default.
 */
export default function FilmPlayer({
  sources,
  poster,
  ratio = 16 / 9,
  label,
  duration,
  caption,
  className,
}: {
  sources: { src: string; type?: string; media?: string }[];
  poster: string;
  ratio?: number;
  /** Accessible name for the play button, e.g. "Play the Forge launch film". */
  label: string;
  /** Shown on the button, e.g. "2:08". */
  duration?: string;
  caption?: React.ReactNode;
  className?: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  function play() {
    setStarted(true);
    void video.current?.play();
  }

  return (
    <figure className={cn("my-10", className)}>
      <div
        className="relative overflow-hidden border border-neutral-200 bg-neutral-950"
        style={{ aspectRatio: ratio }}
      >
        <video
          ref={video}
          className="absolute inset-0 h-full w-full"
          poster={poster}
          preload="metadata"
          playsInline
          controls={started}
          onPlay={() => setStarted(true)}
        >
          {sources.map((source) => (
            <source
              key={source.src}
              src={source.src}
              type={source.type ?? "video/mp4"}
              media={source.media}
            />
          ))}
        </video>

        {!started && (
          <button
            type="button"
            onClick={play}
            aria-label={label}
            className="group absolute inset-0 flex cursor-pointer items-center justify-center bg-black/25 transition-colors hover:bg-black/15"
          >
            <span className="flex items-center gap-3 rounded-full bg-white/95 py-2.5 pr-5 pl-3 text-[#13120f] shadow-lg transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:group-hover:scale-[1.04]">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#13120f] text-white">
                <svg
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                  className="ml-0.5 h-3.5 w-3.5"
                >
                  <path d="M4 2.5v11l9-5.5z" fill="currentColor" />
                </svg>
              </span>
              <span className="font-mono text-[11px] tracking-[0.14em] uppercase">
                Watch the film
                {duration && (
                  <span className="text-[#13120f]/55">
                    {" "}
                    · {duration} · sound on
                  </span>
                )}
              </span>
            </span>
          </button>
        )}
      </div>
      {caption && (
        <figcaption className="mt-3 max-w-[58ch] font-sans text-xs leading-relaxed text-neutral-500">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
