import type { Metadata } from 'next';
import Link from 'next/link';
import { Bell, Youtube } from 'lucide-react';
import { PageHero } from '@/components/common/page-hero';
import { Section, SectionHeading, StatStrip } from '@/components/common/section';
import { ChannelVideoCard } from '@/components/cards/channel-video-card';
import { VideoCard } from '@/components/cards/video-card';
import { archive, liveHours } from '@/content/archive';
import { programs } from '@/content/programs';
import { library, site } from '@/content/site';
import { fetchChannelVideos, type FeedKind } from '@/lib/youtube';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Watch',
  description:
    'Every Guruphoria video, Short and live class — taught in English and Hinglish. Free to watch, no signup.',
};

const totals = [
  { value: String(library.liveClasses), label: 'Live classes' },
  { value: String(library.videos), label: 'Total lessons' },
  { value: `${liveHours}h+`, label: 'Hours taught live' },
  { value: '₹0', label: 'Cost to watch' },
];

/** Tabs mirror the channel's own. `channelPath` is the matching tab on YouTube. */
const tabs: Array<{ kind: FeedKind; label: string; channelPath: string }> = [
  { kind: 'videos', label: 'Videos', channelPath: '/videos' },
  { kind: 'shorts', label: 'Shorts', channelPath: '/shorts' },
  { kind: 'live', label: 'Live', channelPath: '/streams' },
];

function isFeedKind(value: unknown): value is FeedKind {
  return tabs.some((tab) => tab.kind === value);
}

/**
 * Watch — Videos | Shorts | Live, fed from the real YouTube channel.
 *
 * Tabs are plain links (`?tab=shorts`), not client state: each tab is
 * shareable, server-rendered and back-button friendly, and only the
 * active tab's feed is fetched.
 *
 * Replaces the old /live page (301 in netlify.toml). Its hand-curated
 * Chapter One archive lives on as the "Featured" row of the Live tab.
 *
 * No Latest/Popular/Oldest sort: the feeds carry only the newest 15
 * uploads, so any sort would silently describe a partial list.
 */
export default async function WatchPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab } = await searchParams;
  const active = tabs.find((t) => t.kind === (isFeedKind(tab) ? tab : 'videos'))!;
  const videos = await fetchChannelVideos(active.kind);
  const isShorts = active.kind === 'shorts';
  const channelTabUrl = site.social.youtube + active.channelPath;

  return (
    <>
      <PageHero
        label="Watch"
        title={
          <>
            Every class we have
            <span className="text-brand-gradient"> ever taught.</span>
          </>
        }
        intro="We teach live, then leave the recording up for good. No signup, no paywall, no expiry."
      >
        <StatStrip items={totals} className="mt-12" />
      </PageHero>

      <Section tone="surface">
        {/* ---------------- tabs ---------------- */}
        <nav aria-label="Video type" className="flex gap-2 border-b border-border">
          {tabs.map((t) => (
            <Link
              key={t.kind}
              href={`/watch?tab=${t.kind}`}
              scroll={false}
              aria-current={t.kind === active.kind ? 'page' : undefined}
              className={cn(
                '-mb-px border-b-2 px-4 py-3 text-sm font-semibold transition',
                t.kind === active.kind
                  ? 'border-brand-700 text-brand-700'
                  : 'border-transparent text-foreground/50 hover:text-brand-700',
              )}
            >
              {t.label}
            </Link>
          ))}
        </nav>

        {/* ---------------- featured (live tab only) ---------------- */}
        {active.kind === 'live' && (
          <div className="mt-12">
            <SectionHeading
              label="Featured"
              title="Chapter One — 2020 to 2021."
              intro="Hand-picked from the Lucknow classroom years, openly dated. Older, but the fundamentals have not changed."
            />
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {archive.map((video) => (
                <VideoCard key={video.title} video={video} />
              ))}
            </div>
            <h3 className="mt-16 font-headline text-xl font-bold tracking-tight text-brand-700">
              Latest streams
            </h3>
          </div>
        )}

        {/* ---------------- feed ---------------- */}
        {videos.length > 0 ? (
          <>
            <div
              className={cn(
                active.kind === 'live' ? 'mt-6' : 'mt-10',
                'grid gap-5',
                isShorts
                  ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'
                  : 'sm:grid-cols-2 lg:grid-cols-3',
              )}
            >
              {videos.map((video) => (
                <ChannelVideoCard
                  key={video.id}
                  video={video}
                  shape={isShorts ? 'portrait' : 'landscape'}
                  isLive={active.kind === 'live'}
                />
              ))}
            </div>

            <div className="mt-10 text-center">
              <a
                href={channelTabUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-7 py-3.5 text-sm font-semibold text-brand-700 transition hover:border-brand-500 hover:bg-brand-100"
              >
                <Youtube className="h-4 w-4" />
                See all {active.label.toLowerCase()} on YouTube
              </a>
            </div>
          </>
        ) : (
          <div className="mt-10 flex flex-col items-center gap-4 rounded-2xl border border-dashed border-border py-20 text-center">
            <Youtube className="h-8 w-8 text-brand-500/40" />
            <p className="max-w-sm text-sm text-foreground/60">
              The latest {active.label.toLowerCase()} are not available right now. In the
              meantime, watch everything on YouTube directly.
            </p>
            <a
              href={channelTabUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-brand-500 hover:text-brand-700"
            >
              Open the channel →
            </a>
          </div>
        )}

        {/* ---------------- by program ---------------- */}
        <div className="mt-16 border-t border-brand-700/10 pt-12">
          <h3 className="font-headline text-xl font-bold tracking-tight text-brand-700">
            Browse the full library by program
          </h3>
          <div className="mt-6 flex flex-wrap gap-3">
            {programs.map((program) => (
              <Link
                key={program.slug}
                href={`/programs/${program.slug}`}
                className="group inline-flex items-center gap-2.5 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground/75 transition hover:border-brand-500 hover:bg-brand-50 hover:text-brand-700"
              >
                {program.title}
                <span className="text-xs text-foreground/40 group-hover:text-brand-500">
                  {program.lessonCount}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </Section>

      {/* ---------------- notify ---------------- */}
      <Section tone="brand" containerClassName="max-w-3xl py-20 text-center md:py-24">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-white/10">
          <Bell className="h-5 w-5" />
        </span>

        <h2 className="mt-6 font-headline text-3xl font-bold tracking-tight md:text-[2.5rem]">
          Know when we go live.
        </h2>
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-white/65">
          We teach when we teach — there is no fixed timetable. Subscribe on YouTube for
          the notification, or leave your email and we will tell you first.
        </p>

        <form className="mx-auto mt-9 flex max-w-md flex-col gap-3 sm:flex-row">
          <label htmlFor="live-email" className="sr-only">
            Email address
          </label>
          <input
            id="live-email"
            type="email"
            required
            placeholder="you@email.com"
            className="flex-1 rounded-full border border-white/20 bg-white/10 px-5 py-3.5 text-sm text-white outline-none transition placeholder:text-white/40 focus:border-white/50"
          />
          <button
            type="submit"
            className="rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-brand-900 transition hover:bg-white/90"
          >
            Notify me
          </button>
        </form>

        <Link
          href={site.social.youtube}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white/80 transition hover:text-white"
        >
          <Youtube className="h-4 w-4" />
          Or subscribe on YouTube
        </Link>
      </Section>
    </>
  );
}
