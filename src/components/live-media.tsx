"use client";

import { useEffect, useRef, useState } from "react";

/** Tracks whether an element is on screen. `once` keeps it true after first sight. */
function useInView<T extends Element>(threshold = 0.35, once = false) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting && once) io.disconnect();
      },
      { threshold, rootMargin: once ? "300px 0px" : "0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, once]);

  return [ref, inView] as const;
}

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function LinkedInPost({ src, title, height = 640 }: { src: string; title: string; height?: number }) {
  const [ref, near] = useInView<HTMLDivElement>(0, true);
  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-[20px] border border-ink/10 bg-white shadow-[0_24px_50px_-30px_rgba(21,23,61,0.45)]"
      style={{ height }}
    >
      {near && (
        <iframe
          src={src}
          title={title}
          className="h-full w-full"
          loading="lazy"
          allowFullScreen
        />
      )}
    </div>
  );
}

/** YouTube that plays muted on a loop. The iframe only mounts once it scrolls near. */
export function YouTubeLoop({ id, title }: { id: string; title: string }) {
  const [ref, near] = useInView<HTMLDivElement>(0, true);
  const auto = near && !prefersReducedMotion() ? 1 : 0;
  const params = `autoplay=${auto}&mute=1&loop=1&playlist=${id}&playsinline=1&rel=0&modestbranding=1`;
  return (
    <div ref={ref} className="relative aspect-video overflow-hidden rounded-[20px] bg-ink">
      {near && (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?${params}`}
          title={title}
          className="absolute inset-0 h-full w-full"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      )}
    </div>
  );
}

/**
 * Plain video that plays muted while on screen and pauses when it leaves.
 * If the file fails to load, it falls back to the original post embed.
 */
export function LoopVideo({
  src,
  poster,
  title,
  fallbackEmbed,
}: {
  src: string;
  poster: string;
  title: string;
  fallbackEmbed: string;
}) {
  const [ref, inView] = useInView<HTMLDivElement>(0.4);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || prefersReducedMotion()) return;
    if (inView) v.play().catch(() => {});
    else v.pause();
  }, [inView]);

  if (failed) return <LinkedInPost src={fallbackEmbed} title={title} height={520} />;

  return (
    <div ref={ref} className="relative aspect-video overflow-hidden rounded-[20px] bg-ink">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        controls
        preload="none"
        aria-label={title}
        onError={() => setFailed(true)}
      />
    </div>
  );
}
