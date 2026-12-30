import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Chip, Section, SectionHeading } from '@/components/common/section';
import { LabsPreview } from '@/components/sections/labs/labs-preview';
import { labCatalogue, labSteps } from '@/content/labs';
import { labsUrl } from '@/content/site';

/**
 * Labs — a pointer to the interactive companion app, not the app itself.
 *
 * Visitors should leave this section knowing what Labs is and that it is free;
 * the actual practice happens on the Labs site. `/labs` carries the longer
 * explanation for anyone who wants it.
 */
export function Labs() {
  const liveLab = labCatalogue.find((lab) => lab.status === 'live');

  return (
    <Section tone="surface">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        <div>
          <SectionHeading
            label="GuruphoriaLabs"
            title={
              <>
                Don&rsquo;t just watch.
                <span className="text-brand-gradient"> Run the code.</span>
              </>
            }
            intro="Our classes explain the idea. Labs lets you test it — predict the output, watch the code run step by step, then change it yourself."
          />

          <ol className="mt-8 space-y-4">
            {labSteps.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="mt-0.5 font-headline text-sm font-bold text-brand-500">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="text-sm leading-relaxed text-foreground/65">
                  <span className="font-semibold text-foreground">{step.title}.</span> {step.body}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Chip tone="live">Free</Chip>
            <Chip>No sign-up required</Chip>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href={labsUrl('home', liveLab?.path)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-700 px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-cta transition hover:bg-brand-500"
            >
              Try the JavaScript Lab
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/labs"
              className="inline-flex items-center justify-center gap-2 px-2 py-3.5 text-sm font-semibold text-brand-700 transition hover:text-brand-500"
            >
              About Labs
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <LabsPreview placement="home-video" />
      </div>
    </Section>
  );
}
