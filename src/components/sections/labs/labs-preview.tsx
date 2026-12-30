'use client';

import { useEffect, useRef } from 'react';
import { labsUrl } from '@/content/site';
import { cn } from '@/lib/utils';

/**
 * Silent looping preview of GuruphoriaLabs, used like an animated GIF.
 *
 * Autoplays muted (required by browsers) and stops for visitors who have asked
 * their system to reduce motion — they still see the poster frame, which is
 * also what shows before the video loads or if autoplay is blocked.
 */
export function LabsPreview({
  className,
  placement,
}: {
  className?: string;
  /** Tags the outbound link so Labs analytics can attribute the visit. */
  placement: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (video && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.pause();
    }
  }, []);

  return (
    <a
      href={labsUrl(placement)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open GuruphoriaLabs in a new tab"
      className={cn(
        'block overflow-hidden rounded-2xl border border-border bg-card shadow-cta',
        className,
      )}
    >
      <video
        ref={ref}
        src="/video/labsintro.mp4"
        poster="/video/labsintro-poster.png"
        className="block aspect-[768/474] h-auto w-full"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Preview of an interactive GuruphoriaLabs lesson"
      />
    </a>
  );
}
