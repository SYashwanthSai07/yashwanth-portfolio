import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Trophy,
  CheckCircle2,
  AlertCircle,
  Layers,
  Wrench,
  Clock,
} from 'lucide-react';
import { ProjectStatusBadge, ProjectTechTag } from './ProjectTag';
import { ProjectVisual } from './ProjectVisual';

export function ProjectDetails({ project }) {
  const {
    title,
    category,
    overview,
    problem,
    solution,
    features,
    personalContribution,
    technologyStack,
    status,
    hackathonInformation,
    githubUrl,
    liveUrl,
    screenshots,
    architectureVisual,
    keyHighlights,
  } = project;

  return (
    <article className="mx-auto max-w-[1120px] px-5 pt-28 pb-24 sm:px-8 lg:px-12">
      {/* Return Navigation */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/#projects"
          className="group inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/10 bg-[#11131C] px-4 py-2 text-xs font-medium text-[#94A3B8] transition-colors hover:border-[#8B5CF6]/50 hover:text-[#F8FAFC]"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
          <span>Back to Projects</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${title} hosted URL (currently hibernated)`}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-[10px] border border-[#22D3EE]/40 bg-[#22D3EE]/10 px-4 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:bg-[#22D3EE]/20"
            >
              <ExternalLink className="h-3.5 w-3.5 text-[#22D3EE]" />
              <span>Hosted URL (Hibernated)</span>
            </a>
          )}

          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${title} GitHub repository`}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-[10px] border border-white/15 bg-[#11131C] px-4 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#8B5CF6]/55 hover:bg-[#181B29]"
            >
              <Github className="h-3.5 w-3.5 text-[#A78BFA]" />
              <span>View on GitHub</span>
            </a>
          )}
        </div>
      </div>

      {/* Hero Header */}
      <header className="rounded-[24px] border border-white/10 bg-gradient-to-br from-[#141126] via-[#11131C] to-[#0B0C12] p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono-tech text-xs font-medium uppercase tracking-[0.08em] text-[#22D3EE]">
            {category}
          </span>
          <ProjectStatusBadge label={status.label} tone={status.tone} />
        </div>

        <h1 className="mt-4 font-display text-[clamp(2.2rem,4.5vw,3.6rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#F8FAFC]">
          {title}
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-[1.7] text-[#94A3B8] sm:text-lg">
          {overview}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {hackathonInformation && (
            <div className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/35 bg-[#22D3EE]/10 px-3.5 py-1.5 font-mono-tech text-xs text-[#22D3EE]">
              <Trophy className="h-3.5 w-3.5" />
              <span>{hackathonInformation.event}</span>
            </div>
          )}

          {status.note && (
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0B0C12]/80 px-3.5 py-1.5 font-mono-tech text-xs text-[#94A3B8]">
              <Clock className="h-3.5 w-3.5 text-[#A78BFA]" />
              <span>{status.note}</span>
            </div>
          )}
        </div>

        {keyHighlights && keyHighlights.length > 0 && (
          <div className="mt-7 grid grid-cols-1 gap-3 border-t border-white/[0.08] pt-6 sm:grid-cols-3">
            {keyHighlights.map((highlight) => (
              <div
                key={highlight}
                className="rounded-xl border border-white/[0.07] bg-[#0B0C12]/80 px-4 py-3 text-xs font-medium text-[#F8FAFC]/90"
              >
                {highlight}
              </div>
            ))}
          </div>
        )}
      </header>

      {/* Problem & Solution */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        <section className="card-surface p-6 sm:p-7">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-[#F59E0B]" />
            <h2 className="font-mono-tech text-xs font-medium uppercase tracking-[0.08em] text-[#94A3B8]">
              Problem Statement
            </h2>
          </div>
          <p className="mt-4 text-sm leading-[1.7] text-[#F8FAFC]/90 sm:text-base">
            {problem}
          </p>
        </section>

        <section className="card-surface p-6 sm:p-7">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-[#22D3EE]" />
            <h2 className="font-mono-tech text-xs font-medium uppercase tracking-[0.08em] text-[#94A3B8]">
              Proposed Solution
            </h2>
          </div>
          <p className="mt-4 text-sm leading-[1.7] text-[#F8FAFC]/90 sm:text-base">
            {solution}
          </p>
        </section>
      </div>

      {/* Features & Personal Contribution */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="card-surface p-6 sm:p-7 lg:col-span-6">
          <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
            Core Features
          </h2>
          <ul className="mt-4 space-y-3">
            {features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#94A3B8]"
              >
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#22D3EE]" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="card-surface p-6 sm:p-7 lg:col-span-6">
          <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
            My Contribution
          </h2>
          <ul className="mt-4 space-y-3">
            {personalContribution.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#94A3B8]"
              >
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#A78BFA]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Technical Architecture Visual */}
      {architectureVisual && (
        <section className="mt-8">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
              Technical Architecture &amp; System Flow
            </h2>
            <span className="font-mono-tech text-[11px] text-[#64748B]">
              Conceptual System Diagram (Not a product screenshot)
            </span>
          </div>
          <ProjectVisual visual={architectureVisual} />
        </section>
      )}

      {/* Technology Stack */}
      <section className="card-surface mt-8 p-6 sm:p-7">
        <div className="flex items-center gap-2">
          <Wrench className="h-4 w-4 text-[#A78BFA]" />
          <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
            Technology Stack
          </h2>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {technologyStack.map((tech) => (
            <ProjectTechTag key={tech} label={tech} accent="violet" />
          ))}
        </div>
      </section>

      {/* Genuine Screenshots (Only rendered when real assets exist) */}
      {screenshots && screenshots.length > 0 && (
        <section className="mt-8">
          <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
            Product Screenshots
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {screenshots.map((shot) => (
              <figure
                key={shot.src}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B0C12] p-2"
              >
                <img
                  src={shot.src}
                  alt={shot.alt}
                  loading="lazy"
                  className="w-full rounded-xl object-cover"
                />
                {shot.caption && (
                  <figcaption className="px-2 py-2 font-mono-tech text-[11px] text-[#94A3B8]">
                    {shot.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* Bottom Return CTA */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-8">
        <Link
          to="/#projects"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-white/15 bg-[#11131C] px-5 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#8B5CF6]/50 hover:bg-[#181B29]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to All Projects</span>
        </Link>

        <Link
          to="/#contact"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-[#8B5CF6] px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:bg-[#A78BFA]"
        >
          <span>Discuss This Project</span>
        </Link>
      </div>
    </article>
  );
}
