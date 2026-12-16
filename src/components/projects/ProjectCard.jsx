import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ExternalLink,
  Github,
  Trophy,
  Terminal,
  Server,
  Clock,
} from 'lucide-react';
import { InteractiveCard3D } from '../common/InteractiveCard3D';
import { ProjectStatusBadge, ProjectTechTag } from './ProjectTag';
import { ProjectVisual } from './ProjectVisual';

export function ProjectCard({ project, index = 0, colSpanOverride = '' }) {
  const {
    slug,
    title,
    category,
    layoutTier,
    accent,
    shortDescription,
    technologyStack,
    status,
    hackathonInformation,
    githubUrl,
    liveUrl,
    architectureVisual,
    keyHighlights,
  } = project;

  const caseStudyPath = `/projects/${slug}`;

  // 1. FLAGSHIP FULL-WIDTH CARD (CivicAI)
  if (layoutTier === 'flagship') {
    return (
      <InteractiveCard3D
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        maxTilt={2.2}
        spotlightColor="rgba(139, 92, 246, 0.14)"
        className="lg:col-span-12 overflow-hidden rounded-[22px] border border-[#8B5CF6]/40 bg-gradient-to-br from-[#141126] via-[#11131C] to-[#0B0C12] p-6 shadow-[0_0_56px_rgba(139,92,246,0.14)] hover:border-[#8B5CF6]/70 sm:p-8 lg:p-10"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.08em] text-[#22D3EE]">
                01 · {category}
              </span>
              <ProjectStatusBadge label={status.label} tone={status.tone} />
            </div>

            {hackathonInformation && (
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/35 bg-[#22D3EE]/10 px-3.5 py-1 font-mono-tech text-[11px] font-medium text-[#22D3EE]">
                <Trophy className="h-3.5 w-3.5" />
                <span>{hackathonInformation.badge}</span>
              </div>
            )}

            <h3 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              {title}
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              {shortDescription}
            </p>

            {status.note && (
              <p className="mt-3 inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[#64748B]">
                <Clock className="h-3.5 w-3.5 text-[#A78BFA]" />
                <span>{status.note}</span>
              </p>
            )}

            <div className="mt-5 flex flex-wrap gap-2">
              {technologyStack.map((tech) => (
                <ProjectTechTag key={tech} label={tech} accent="violet" />
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to={caseStudyPath}
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-[#8B5CF6] px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] shadow-[0_0_24px_rgba(139,92,246,0.35)] transition-all hover:bg-[#A78BFA]"
              >
                <span>Read Case Study</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open CivicAI hosted deployment (currently hibernated)"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-white/15 bg-[#0B0C12]/80 px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#22D3EE]/50 hover:bg-[#181B29]"
                >
                  <ExternalLink className="h-4 w-4 text-[#22D3EE]" />
                  <span>Hosted URL (Hibernated)</span>
                </a>
              )}

              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View CivicAI source code on GitHub"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-white/15 bg-[#0B0C12]/80 px-4 py-2.5 text-sm font-medium text-[#94A3B8] transition-colors hover:border-[#8B5CF6]/50 hover:text-[#F8FAFC]"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          </div>

          {/* Right Interactive Architecture Flow */}
          <div className="relative z-10 lg:col-span-6">
            <ProjectVisual visual={architectureVisual} />
          </div>
        </div>
      </InteractiveCard3D>
    );
  }

  // 2. LARGE 7-COLUMN COMPOSITION (FinSight AI)
  if (layoutTier === 'major-wide') {
    return (
      <InteractiveCard3D
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        maxTilt={3.2}
        spotlightColor="rgba(34, 211, 238, 0.12)"
        className="lg:col-span-7 flex flex-col justify-between overflow-hidden rounded-[20px] border border-[#22D3EE]/25 bg-gradient-to-b from-[#0F151D] to-[#0B0C12] p-6 hover:border-[#22D3EE]/55 sm:p-7"
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.08em] text-[#22D3EE]">
              02 · {category}
            </span>
            <ProjectStatusBadge label={status.label} tone={status.tone} />
          </div>

          <h3 className="mt-4 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
            {title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
            {shortDescription}
          </p>

          {/* Highlighted LOGIC contribution */}
          <div className="mt-4 rounded-xl border border-[#22D3EE]/20 bg-[#0B0C12]/90 px-3.5 py-2.5">
            <p className="flex items-center gap-2 font-mono-tech text-[11px] text-[#22D3EE]">
              <Terminal className="h-3.5 w-3.5 shrink-0" />
              <span>
                Contribution: Partial refunds, split settlements &amp; LOGIC-015 to LOGIC-021 fixes
              </span>
            </p>
          </div>

          <div className="mt-5">
            <ProjectVisual visual={architectureVisual} compact />
          </div>
        </div>

        <div className="mt-6 border-t border-white/[0.06] pt-5">
          <div className="flex flex-wrap gap-1.5">
            {technologyStack.map((tech) => (
              <ProjectTechTag key={tech} label={tech} accent="cyan" />
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link
              to={caseStudyPath}
              className="group inline-flex min-h-[42px] items-center gap-2 rounded-[10px] border border-[#22D3EE]/40 bg-[#22D3EE]/15 px-4 py-2 text-xs font-semibold text-[#F8FAFC] transition-all hover:bg-[#22D3EE]/25"
            >
              <span>Inspect Case Study</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>

            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View FinSight AI repository on GitHub"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-[10px] border border-white/10 bg-[#11131C] px-4 py-2 text-xs font-medium text-[#94A3B8] transition-colors hover:border-white/25 hover:text-[#F8FAFC]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>
      </InteractiveCard3D>
    );
  }

  // 3. COMPACT 5-COLUMN DARK-VIOLET COMPOSITION (ResQ-AI)
  if (layoutTier === 'major-compact') {
    return (
      <InteractiveCard3D
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        maxTilt={3.5}
        spotlightColor="rgba(139, 92, 246, 0.16)"
        className="lg:col-span-5 flex flex-col justify-between overflow-hidden rounded-[20px] border border-[#8B5CF6]/35 bg-gradient-to-b from-[#16102B] via-[#11131C] to-[#0B0C12] p-6 hover:border-[#8B5CF6]/65 sm:p-7"
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.08em] text-[#A78BFA]">
              03 · {category}
            </span>
            <ProjectStatusBadge label={status.label} tone={status.tone} />
          </div>

          <h3 className="mt-4 font-display text-2xl font-bold text-[#F8FAFC]">
            {title}
          </h3>

          <div className="mt-2.5 inline-flex items-center gap-2 rounded-lg border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-3 py-1 font-mono-tech text-[11px] text-[#A78BFA]">
            <Server className="h-3.5 w-3.5" />
            <span>Role: Member 2 — Backend Development</span>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
            {shortDescription}
          </p>

          <div className="mt-5">
            <ProjectVisual visual={architectureVisual} compact />
          </div>
        </div>

        <div className="mt-6 border-t border-white/[0.06] pt-5">
          <div className="flex flex-wrap gap-1.5">
            {technologyStack.slice(0, 5).map((tech) => (
              <ProjectTechTag key={tech} label={tech} accent="violet" />
            ))}
          </div>

          <div className="mt-5 flex items-center gap-3">
            <Link
              to={caseStudyPath}
              className="group inline-flex min-h-[42px] items-center gap-2 rounded-[10px] border border-[#8B5CF6]/45 bg-[#8B5CF6]/15 px-4 py-2 text-xs font-semibold text-[#F8FAFC] transition-all hover:bg-[#8B5CF6]/30"
            >
              <span>Architecture &amp; Role</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </InteractiveCard3D>
    );
  }

  // 4. SECONDARY DISTINCT COMPOSITIONS (Smart Elderly, UniPath, JusticeMind)
  const secondaryCardStyles = {
    'smart-elderly-response':
      'border-[#22D3EE]/25 bg-gradient-to-b from-[#0A141A] to-[#0B0C12] hover:border-[#22D3EE]/50',
    unipath:
      'border-dashed border-[#F59E0B]/40 bg-[#0D0B07]/90 hover:border-[#F59E0B]/70',
    justicemind:
      'border-[#8B5CF6]/25 bg-[#0A0A12] hover:border-[#8B5CF6]/55',
  };

  const numberLabel = `0${index + 1}`;
  const cardStyle =
    secondaryCardStyles[slug] ||
    'border-white/10 bg-[#11131C] hover:border-[#8B5CF6]/45';

  const colClass = colSpanOverride || 'lg:col-span-4';

  const spotlightMap = {
    'smart-elderly-response': 'rgba(34, 211, 238, 0.12)',
    unipath: 'rgba(245, 158, 11, 0.12)',
    justicemind: 'rgba(139, 92, 246, 0.14)',
  };

  return (
    <InteractiveCard3D
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.06 }}
      maxTilt={3.5}
      spotlightColor={spotlightMap[slug] || 'rgba(139, 92, 246, 0.12)'}
      className={`${colClass} flex flex-col justify-between overflow-hidden rounded-[20px] border p-6 ${cardStyle}`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.08em] text-[#94A3B8]">
            {numberLabel} · {category.split('·')[0].trim()}
          </span>
          <ProjectStatusBadge label={status.label} tone={status.tone} />
        </div>

        <h3 className="mt-4 font-display text-xl font-bold text-[#F8FAFC]">
          {title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
          {shortDescription}
        </p>

        <div className="mt-4">
          <ProjectVisual visual={architectureVisual} compact />
        </div>

        {keyHighlights && keyHighlights.length > 0 && (
          <ul className="mt-4 space-y-1">
            {keyHighlights.slice(0, 2).map((item) => (
              <li
                key={item}
                className="font-mono-tech text-[11px] text-[#94A3B8]"
              >
                • {item}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-6 border-t border-white/[0.06] pt-4">
        <div className="flex flex-wrap gap-1.5">
          {technologyStack.slice(0, 4).map((tech) => (
            <ProjectTechTag
              key={tech}
              label={tech}
              accent={accent === 'amber' ? 'amber' : accent === 'cyan' ? 'cyan' : 'violet'}
            />
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <Link
            to={caseStudyPath}
            className="group inline-flex min-h-[40px] items-center gap-1.5 rounded-[10px] border border-white/15 bg-[#11131C] px-3.5 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#8B5CF6]/55 hover:bg-[#181B29]"
          >
            <span>View Details</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>

          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${title} repository on GitHub`}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[10px] border border-white/10 bg-[#0B0C12] px-3 py-2 text-xs font-medium text-[#94A3B8] transition-colors hover:border-white/25 hover:text-[#F8FAFC]"
            >
              <Github className="h-3.5 w-3.5" />
              <span>Repo</span>
            </a>
          )}
        </div>
      </div>
    </InteractiveCard3D>
  );
}
