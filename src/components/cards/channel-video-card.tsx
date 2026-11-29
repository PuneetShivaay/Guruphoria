import Image from 'next/image';
import { Play } from 'lucide-react';
import type { ChannelVideo } from '@/lib/youtube';
import { cn } from '@/lib/utils';

/**
 * ChannelVideoCard — one upload from the live YouTube feed (see
 * src/lib/youtube.ts).
 *
 * Two shapes, mirroring YouTube itself: 16:9 for videos and live streams,
 * 9:16 for Shorts. Links out rather than embedding a player — eight
 * iframes on one page would cost far more than the thumbnails do.
 *
 * The feed carries no runtime, so unlike VideoCard there is no duration
 * badge. The publish date is always shown, per the honesty rule.
 */
export function ChannelVideoCard({
  video,
  shape = 'landscape',
  isLive,
  className,
}: {
  video: ChannelVideo;
  shape?: 'landscape' | 'portrait';
  isLive?: boolean;
  className?: string;
}) {
  const portrait = shape === 'portrait';

  return (
    <a
      href={video.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn('card-hairline group flex flex-col overflow-hidden', className)}
    >
      <div
        className={cn(
          'relative bg-gradient-to-br from-brand-100 to-brand-200',
          portrait ? 'aspect-[9/16]' : 'aspect-video',
        )}
      >
        <Image
          src={video.thumbnail}
          alt=""
          fill
          className="object-cover"
          sizes={portrait ? '(max-width: 640px) 50vw, 220px' : '(max-width: 768px) 100vw, 380px'}
        />

        {isLive && (
          <span className="absolute left-3 top-3 z-10 rounded bg-live px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-live-foreground">
            Live class
          </span>
        )}

        <span className="absolute inset-0 z-10 grid place-items-center">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-white/90 shadow-elevated transition group-hover:scale-110">
            <Play className="h-4 w-4 fill-brand-700 text-brand-700" />
          </span>
        </span>
      </div>

      <div className={cn('flex flex-1 flex-col', portrait ? 'p-3' : 'p-5')}>
        {video.publishedAt && (
          <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-500">
            {video.publishedAt}
          </p>
        )}
        <h3
          className={cn(
            'mt-2 font-semibold leading-snug text-brand-700',
            portrait ? 'line-clamp-3 text-sm' : 'line-clamp-2',
          )}
        >
          {video.title}
        </h3>
      </div>
    </a>
  );
}
