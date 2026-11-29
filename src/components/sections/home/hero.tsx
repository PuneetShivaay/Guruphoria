import Link from 'next/link';
import Image from 'next/image';
import { Play, Youtube } from 'lucide-react';
import { StatStrip } from '@/components/common/section';
import { latest } from '@/content/archive';
import { site, stats } from '@/content/site';
import { fetchChannelVideos } from '@/lib/youtube';

/**
 * Hero — light editorial.
 *
 * Deliberately NOT dark: the logo is blue-on-white, and a navy block at the
 * top pulls the brand back toward the generic AI-startup look. Navy is kept
 * scarce and used only in Story and Footer so it lands as a deliberate accent.
 *
 * The right column shows the latest class rather than an abstract graphic,
 * because "watch a video" is the primary conversion on a free platform.
 *
 * "Latest" must be true: the card reads the newest upload from the YouTube
 * feed. If the feed is unreachable it falls back to the featured archive
 * class, labelled and dated as archive — never passed off as new.
 */
export async function Hero() {
  const [newest] = await fetchChannelVideos('videos', 1);

  const card = newest
    ? {
        videoId: newest.id,
        title: newest.title,
        href: newest.url,
        external: true,
        badge: 'Latest',
        kicker: `New video · ${newest.publishedAt}`,
        duration: '',
      }
    : {
        videoId: latest.videoId,
        title: latest.title,
        href: '/watch?tab=live',
        external: false,
        badge: 'From the archive',
        kicker: `${latest.programLabel} · ${latest.year}`,
        duration: latest.duration,
      };

  return (
    <section className="relative overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-0 bg-brand-wash" aria-hidden />
      <div className="pointer-events-none absolute inset-0 bg-grid" aria-hidden />

      <div className="relative mx-auto max-w-content px-5 pb-14 pt-12 sm:px-6 sm:pb-20 sm:pt-16 md:pb-24 md:pt-24">
        <div className="grid items-center gap-10 sm:gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          {/* ---------------- copy ---------------- */}
          <div className="animate-reveal">
            <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-700/70 shadow-hairline sm:mb-8 sm:px-4 sm:text-[11px] sm:tracking-[0.18em]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-live" />
              </span>
              Est. {site.foundedYear} · Lucknow, India
            </p>

            <h1 className="font-headline text-[2.5rem] font-bold leading-[1.05] tracking-[-0.025em] sm:text-5xl sm:leading-[1.02] sm:tracking-[-0.03em] md:text-[4.5rem]">
              Build Your
              <span className="block text-brand-gradient">Essence.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-foreground/60 sm:mt-7 sm:text-lg md:text-xl">
              A learning institute born in a Lucknow classroom. We teach the complete
              professional —{' '}
              <span className="text-foreground/85">
                technology, communication and personality
              </span>{' '}
              — live, by real mentors, in English and Hinglish. Completely free.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="/watch"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-700 px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-cta transition hover:bg-brand-500"
              >
                <Play className="h-4 w-4 fill-current" />
                Watch Latest Class
              </Link>
              <Link
                href={site.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-7 py-3.5 text-sm font-semibold text-brand-700 transition hover:border-brand-500 hover:bg-brand-100"
              >
                <Youtube className="h-4 w-4" />
                Subscribe — Free
              </Link>
            </div>
          </div>

          {/* ------------- latest class ------------- */}
          <div className="relative animate-reveal [animation-delay:120ms]">
            <a
              href={card.href}
              {...(card.external && { target: '_blank', rel: 'noopener noreferrer' })}
              className="block overflow-hidden rounded-2xl border border-border bg-card shadow-lifted transition hover:border-brand-500/50"
            >
              <div className="relative flex aspect-video items-end bg-gradient-to-br from-brand-100 to-brand-200 p-4">
                {card.videoId && (
                  <Image
                    src={`https://i.ytimg.com/vi/${card.videoId}/hqdefault.jpg`}
                    alt=""
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 480px"
                  />
                )}
                <span className="absolute left-4 top-4 z-10 rounded bg-live px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-live-foreground">
                  {card.badge}
                </span>
                <span className="absolute inset-0 z-10 grid place-items-center">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-white/90 shadow-elevated">
                    <Play className="h-5 w-5 fill-brand-700 text-brand-700" />
                  </span>
                </span>
                {card.duration && (
                  <span className="relative z-10 rounded bg-brand-900/85 px-2 py-1 text-[10px] font-semibold text-white">
                    {card.duration}
                  </span>
                )}
              </div>
              <div className="p-5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-500">
                  {card.kicker}
                </p>
                <h2 className="mt-2 font-semibold leading-snug text-brand-700">
                  {card.title}
                </h2>
              </div>
            </a>

            {/* third-party proof, above the fold */}
            <div className="absolute -bottom-5 -left-5 hidden rounded-xl border border-border bg-card px-5 py-3 shadow-elevated sm:block">
              <p className="font-headline text-lg font-bold text-brand-700">
                {site.ratings[0].score} ★
              </p>
              <p className="text-[10px] uppercase tracking-wider text-foreground/45">
                {site.ratings[0].source} · {site.ratings[0].count} reviews
              </p>
            </div>
          </div>
        </div>

        <StatStrip items={stats} className="mt-20" />
      </div>
    </section>
  );
}
