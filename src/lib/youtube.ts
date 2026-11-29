import { XMLParser } from 'fast-xml-parser';
import { site } from '@/content/site';

/**
 * YouTube channel integration.
 *
 * Reads YouTube's public Atom feeds server-side — no API key, no quota.
 * Each upload type has its own auto-generated playlist, addressed by
 * swapping the channel ID's `UC` prefix:
 *
 *   UULF… long-form videos · UUSH… Shorts · UULV… live streams
 *
 * CAVEAT: these prefixes are undocumented. They are widely relied on, but
 * if YouTube ever drops them the feed 404s and callers fall through to the
 * honest empty state below. The supported alternative is the YouTube Data
 * API v3 (playlistItems.list), which needs an API key.
 *
 * Each feed returns only the latest 15 entries — enough for a "latest"
 * view, not for sorting by popularity or age. Don't build UI that implies
 * otherwise.
 *
 * HONESTY RULE: same as src/lib/medium.ts — if a feed is unreachable or
 * empty, return [] and let the caller say so. Never fabricate videos.
 */

export type FeedKind = 'videos' | 'shorts' | 'live';

const PLAYLIST_PREFIX: Record<FeedKind, string> = {
  videos: 'UULF',
  shorts: 'UUSH',
  live: 'UULV',
};

/** Revalidate once a day, matching the Medium feed — uploads are weekly at most. */
const REVALIDATE_SECONDS = 60 * 60 * 24;

export interface ChannelVideo {
  id: string;
  title: string;
  url: string;
  thumbnail: string;
  publishedAt: string;
  /** ISO date, for sorting/formatting by the caller. */
  publishedAtISO: string;
}

interface RawFeedEntry {
  'yt:videoId'?: string;
  title?: string;
  published?: string;
}

// parseTagValue off: a video ID like "12e45678901" must stay a string, not
// be coerced to a number.
const parser = new XMLParser({ ignoreAttributes: true, parseTagValue: false });

function feedUrl(kind: FeedKind): string {
  const playlistId = PLAYLIST_PREFIX[kind] + site.youtubeChannelId.slice(2);
  return `https://www.youtube.com/feeds/videos.xml?playlist_id=${playlistId}`;
}

/**
 * Fetches the latest uploads of one kind from the Guruphoria channel.
 *
 * Returns an empty array — never fabricated data — if the feed cannot be
 * read for any reason.
 */
export async function fetchChannelVideos(kind: FeedKind, limit = 12): Promise<ChannelVideo[]> {
  try {
    const response = await fetch(feedUrl(kind), {
      next: { revalidate: REVALIDATE_SECONDS },
      headers: { Accept: 'application/atom+xml, application/xml, text/xml' },
    });

    if (!response.ok) {
      console.warn(`YouTube ${kind} feed returned ${response.status}`);
      return [];
    }

    const data = parser.parse(await response.text());
    const raw = data?.feed?.entry;
    // A feed with exactly one entry parses as an object, not an array.
    const entries: RawFeedEntry[] = Array.isArray(raw) ? raw : raw ? [raw] : [];

    return entries
      .filter((entry) => entry['yt:videoId'])
      .slice(0, limit)
      .map((entry) => {
        const id = String(entry['yt:videoId']);
        const publishedDate = entry.published ? new Date(entry.published) : null;

        return {
          id,
          title: String(entry.title ?? 'Untitled'),
          url:
            kind === 'shorts'
              ? `https://www.youtube.com/shorts/${id}`
              : `https://www.youtube.com/watch?v=${id}`,
          // hqdefault is 4:3; for Shorts the vertical frame sits centred in
          // it, so an object-cover crop to 9:16 recovers it exactly.
          thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
          publishedAt: publishedDate
            ? publishedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
            : '',
          publishedAtISO: publishedDate ? publishedDate.toISOString() : '',
        };
      });
  } catch (error) {
    console.warn(`YouTube ${kind} feed fetch failed:`, error);
    return [];
  }
}
