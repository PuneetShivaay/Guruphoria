import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Atom, BrainCircuit } from 'lucide-react';
import { PageHero } from '@/components/common/page-hero';
import { Chip, Section, SectionHeading } from '@/components/common/section';
import { LabsPreview } from '@/components/sections/labs/labs-preview';
import { labCatalogue, labSteps, type Lab } from '@/content/labs';
import { labs, labsUrl, site } from '@/content/site';

const description =
  'GuruphoriaLabs — free interactive labs where you predict the output, watch code run step by step, then change it yourself. JavaScript is live; React and AI are coming.';

export const metadata: Metadata = {
  title: 'Labs',
  description,
  // Page-level openGraph replaces the layout's wholesale, so restate the shared fields.
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: `${site.url}/labs`,
    siteName: site.name,
    title: 'GuruphoriaLabs | Guruphoria',
    description,
  },
  twitter: { title: 'GuruphoriaLabs | Guruphoria', description },
};

/**
 * Labs — an explainer, not the app.
 *
 * The interactive labs live on their own site. This page exists so a visitor
 * understands what Labs is before leaving, and so the nav has somewhere
 * internal to land. Every outbound link goes through `labsUrl()` so Labs can
 * attribute the visit to Guruphoria.
 */
export default function LabsPage() {
  const liveLab = labCatalogue.find((lab) => lab.status === 'live');

  return (
    <>
      <PageHero
        aside={<LabsPreview placement="labs-page-video" />}
        label="Labs"
        title={
          <>
            Don&rsquo;t just watch.
            <span className="text-brand-gradient"> Run the code.</span>
          </>
        }
        intro="GuruphoriaLabs is the hands-on companion to our classes. Predict the output, watch the code run step by step, then change it in the lab."
      >
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Chip tone="live">Free</Chip>
          <Chip>No sign-up required</Chip>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            href={labsUrl('labs-page', liveLab?.path)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-700 px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-cta transition hover:bg-brand-500"
          >
            Try the JavaScript Lab
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            href={labsUrl('labs-page')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-2 py-3.5 text-sm font-semibold text-brand-700 transition hover:text-brand-500"
          >
            Explore all labs
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </PageHero>

      {/* ---------------- how a lab works ---------------- */}
      <Section tone="surface">
        <SectionHeading
          label="How it works"
          title="See it. Experiment with it. Understand it."
          intro="Every lab follows the same loop, so you spend your time on the idea rather than the interface."
        />

        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {labSteps.map((step, i) => (
            <li key={step.title} className="card-hairline p-6">
              <span className="font-headline text-sm font-bold text-brand-500">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/60">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* ---------------- the labs ---------------- */}
      <Section tone="white">
        <SectionHeading
          label="The labs"
          title="Pick a subject and start."
          intro="JavaScript is open now. React and AI are on the way."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {labCatalogue.map((lab) => (
            <LabCard key={lab.id} lab={lab} />
          ))}
        </div>
      </Section>

      {/* ---------------- onward ---------------- */}
      <Section tone="deep" containerClassName="max-w-3xl py-20 text-center md:py-24">
        <SectionHeading
          onDeep
          label="Start here"
          title="Learn the idea in class. Prove it in the lab."
          intro="Our videos explain the concept; Labs lets you break it, fix it and see why it works."
          className="mx-auto text-center"
        />

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center">
          <Link
            href={labsUrl('labs-page-cta', liveLab?.path)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-brand-900 transition hover:bg-white/90"
          >
            Open {labs.name}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            href="/watch"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-white/60"
          >
            Watch the classes
          </Link>
        </div>
      </Section>
    </>
  );
}

function LabCard({ lab }: { lab: Lab }) {
  const isLive = lab.status === 'live';

  const body = (
    <>
      <div className="flex items-start justify-between">
        <LabMark id={lab.id} />
        {isLive ? <Chip tone="live">Live</Chip> : <Chip>Coming soon</Chip>}
      </div>

      <h3 className="mt-5 text-xl font-semibold text-foreground">{lab.title}</h3>
      <p className="mt-1 text-xs text-foreground/45">
        {lab.level}
        {lab.lessons && lab.minutes ? ` · ${lab.lessons} lessons · ${lab.minutes} min` : ''}
      </p>
      <p className="mt-4 text-sm leading-relaxed text-foreground/65">{lab.summary}</p>

      <ul className="mt-5 flex flex-wrap gap-2">
        {lab.topics.map((topic) => (
          <li key={topic}>
            <Chip>{topic}</Chip>
          </li>
        ))}
      </ul>

      {isLive && (
        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition group-hover:text-brand-500">
          Start Lab
          <ArrowUpRight className="h-4 w-4" />
        </span>
      )}
    </>
  );

  // Coming-soon labs have no page of their own yet, so the card is not a link;
  // its button sends people to the Labs home instead.
  if (!isLive) {
    return (
      <div className="card-hairline flex flex-col p-6">
        <div className="flex-1 opacity-80">{body}</div>
        <Link
          href={labsUrl('labs-page-card')}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-brand-700 transition hover:text-brand-500"
        >
          Explore {labs.name}
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <Link
      href={labsUrl('labs-page-card', lab.path)}
      target="_blank"
      rel="noopener noreferrer"
      className="card-hairline group block p-6 transition hover:border-brand-500/50"
    >
      {body}
    </Link>
  );
}

function LabMark({ id }: { id: Lab['id'] }) {
  if (id === 'javascript') {
    return (
      <span
        className="grid h-12 w-12 place-items-center rounded-xl bg-[#F7DF1E] text-base font-extrabold text-[#1a1a1a]"
        aria-hidden
      >
        JS
      </span>
    );
  }

  const Icon = id === 'react' ? Atom : BrainCircuit;
  return (
    <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-100 text-brand-700" aria-hidden>
      <Icon className="h-6 w-6" />
    </span>
  );
}
