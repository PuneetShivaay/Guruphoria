/**
 * GuruphoriaLabs catalogue — the labs we surface on Guruphoria.
 *
 * Labs itself lives at guruphorialabs.netlify.app; this file only mirrors the
 * facts we show here. Keep `status`, lesson counts and durations in sync with
 * the live site — never advertise a lab as live before it is.
 */

export type LabStatus = 'live' | 'soon';

export type LabId = 'javascript' | 'react' | 'ai';

export interface Lab {
  id: LabId;
  title: string;
  level: 'Beginner' | 'Intermediate';
  status: LabStatus;
  summary: string;
  topics: readonly string[];
  /** Only known once a lab is live. */
  lessons?: number;
  minutes?: number;
  /** Path on the Labs site, passed to `labsUrl()`. */
  path: string;
}

export const labCatalogue: readonly Lab[] = [
  {
    id: 'javascript',
    title: 'JavaScript Lab',
    level: 'Beginner',
    status: 'live',
    summary: 'Trace function calls, timers and Promise handlers in the browser.',
    topics: ['Call Stack', 'Event Loop', 'Promises', 'Async / Await'],
    lessons: 15,
    minutes: 77,
    path: '/labs/javascript',
  },
  {
    id: 'react',
    title: 'React Lab',
    level: 'Intermediate',
    status: 'soon',
    summary: 'See how state changes trigger renders and update the page.',
    topics: ['State', 'Props', 'Rendering'],
    path: '/labs/react',
  },
  {
    id: 'ai',
    title: 'AI Lab',
    level: 'Beginner',
    status: 'soon',
    summary: 'Follow a question from tokens to retrieved context and an answer.',
    topics: ['Tokens', 'Embeddings', 'RAG'],
    path: '/labs/ai',
  },
] as const;

/** The three-beat loop every lab follows. */
export const labSteps = [
  {
    title: 'Predict',
    body: 'Read the code and guess the output before anything runs.',
  },
  {
    title: 'Watch',
    body: 'Step through execution line by line and see exactly what happens.',
  },
  {
    title: 'Experiment',
    body: 'Change the code in the lab and see how the behaviour shifts.',
  },
] as const;
