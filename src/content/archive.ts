/**
 * The archive — Chapter One, 2020–2021.
 *
 * HONESTY RULES:
 *  - Every entry here is a real video from youtube.com/@guruphoria.
 *  - `year` is always displayed. Hiding the age of the library reads evasive;
 *    showing it reads confident. The fundamentals have not changed.
 *  - Nothing is invented to make the catalogue look fuller.
 *
 * `videoId` drives both the direct link and the real YouTube thumbnail. IDs
 * were matched by exact title against the channel's playlist feeds. If an
 * entry is ever left blank, its card falls back to the channel link and a
 * typographic placeholder.
 */

import type { Language } from './programs';

export interface ArchiveVideo {
  /** YouTube video ID. Empty until supplied — card falls back to the channel. */
  videoId: string;
  title: string;
  /** Slug of the program this belongs to. */
  program: string;
  /** Display label, e.g. "Data & Python". */
  programLabel: string;
  language: Language;
  /** Runtime as shown on YouTube, e.g. "54:51". */
  duration: string;
  year: string;
  /** True for streamed sessions — long live classes are a credibility signal. */
  isLive: boolean;
}

/**
 * Featured live classes. These are real sessions from the channel.
 * The full library is 63 videos across 15 playlists.
 */
export const archive: ArchiveVideo[] = [
  {
    videoId: 'rHhriQIwH1c',
    title: 'Data Handling in Pandas Series · Lecture 5 · Information Practice',
    program: 'data-and-python',
    programLabel: 'Data & Python',
    language: 'English',
    duration: '54:51',
    year: '2021',
    isLive: true,
  },
  {
    videoId: 'pw8UJyQhX24',
    title: 'English Class Basic · Lecture 1 · English Grammar',
    program: 'communication-and-personality',
    programLabel: 'Communication & Personality',
    language: 'Hinglish',
    duration: '56:55',
    year: '2021',
    isLive: true,
  },
  {
    videoId: 'a_t6htdEidY',
    title: 'Data Handling Using Pandas · Lecture 4 · Information Practice',
    program: 'data-and-python',
    programLabel: 'Data & Python',
    language: 'English',
    duration: '49:47',
    year: '2021',
    isLive: true,
  },
  {
    videoId: '0umvAXt8Vxo',
    title: 'Parts of Speech · Part 1 · Lecture 3 · English Grammar',
    program: 'communication-and-personality',
    programLabel: 'Communication & Personality',
    language: 'Hinglish',
    duration: '43:12',
    year: '2021',
    isLive: true,
  },
  {
    videoId: 'VrW_XzXVvzI',
    title: 'English Series · Lecture 2 · English Grammar',
    program: 'communication-and-personality',
    programLabel: 'Communication & Personality',
    language: 'Hinglish',
    duration: '43:12',
    year: '2021',
    isLive: true,
  },
  {
    videoId: 'QacUJyf9H14',
    title: 'Pandas Basic · Lecture 3 Revision · Data Structure',
    program: 'data-and-python',
    programLabel: 'Data & Python',
    language: 'English',
    duration: '23:29',
    year: '2021',
    isLive: true,
  },
];

/**
 * The lead archive class. The homepage hero falls back to it, labelled as
 * archive, when the YouTube feed is unreachable — so the hero is never empty.
 */
export const latest: ArchiveVideo = archive[0];

/** Total live teaching hours in the archive — an honest, specific number. */
export const liveHours = 20;
