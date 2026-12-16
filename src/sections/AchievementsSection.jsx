import React from 'react';
import { motion } from 'framer-motion';
import {
  Trophy,
  Sparkles,
  Flag,
  Code2,
  Terminal,
  ArrowUpRight,
  Cpu,
} from 'lucide-react';
import { SectionContainer } from '../components/common/SectionContainer';
import { SectionHeader } from '../components/common/SectionHeader';
import {
  ACHIEVEMENTS_DATA,
  COMPETITIVE_PROGRAMMING_DATA,
} from '../data/portfolioData';

export function AchievementsSection() {
  const { featured, participations, recurringRoles } = ACHIEVEMENTS_DATA;

  return (
    <SectionContainer
      id="achievements"
      className="border-t border-white/[0.06] bg-[#0B0C12]/60"
    >
      <SectionHeader
        eyebrow={ACHIEVEMENTS_DATA.eyebrow}
        title={ACHIEVEMENTS_DATA.title}
      />

      {/* Asymmetric Hackathons Grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Featured Grand Finalist Card (7 cols) */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[20px] border border-[#8B5CF6]/45 bg-gradient-to-br from-[#16122B] via-[#11131C] to-[#0B0C12] p-6 shadow-[0_0_48px_rgba(139,92,246,0.14)] sm:p-8 lg:col-span-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/40 bg-[#22D3EE]/15 px-3.5 py-1 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#22D3EE]">
              <Trophy className="h-3.5 w-3.5" />
              {featured.badge}
            </span>

            <span className="font-mono-tech text-xs text-[#94A3B8]">
              {featured.venue}
            </span>
          </div>

          <h3 className="mt-5 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
            {featured.event}
          </h3>

          <div className="mt-3 inline-flex items-center gap-2 rounded-lg border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-3 py-1.5 text-xs font-medium text-[#A78BFA]">
            <Sparkles className="h-3.5 w-3.5 text-[#22D3EE]" />
            <span>
              Associated Project:{' '}
              <strong className="text-[#F8FAFC]">{featured.project}</strong>
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
            {featured.summary}
          </p>

          {/* Recurring Technical Responsibilities */}
          <div className="mt-7 border-t border-white/[0.08] pt-5">
            <div className="flex items-center gap-2">
              <Cpu className="h-4 w-4 text-[#A78BFA]" />
              <p className="font-mono-tech text-[11px] font-medium uppercase tracking-wider text-[#F8FAFC]">
                {recurringRoles.label}
              </p>
            </div>
            <p className="mt-1 text-xs text-[#64748B]">{recurringRoles.note}</p>

            <div className="mt-3 flex flex-wrap gap-2">
              {recurringRoles.roles.map((role) => (
                <span
                  key={role}
                  className="rounded-lg border border-white/[0.08] bg-[#0B0C12]/90 px-3 py-1.5 text-xs font-medium text-[#F8FAFC]/90"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>
        </motion.article>

        {/* Participations List (5 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="card-surface flex flex-col justify-between p-6 sm:p-8 lg:col-span-5"
        >
          <div>
            <div className="flex items-center gap-2">
              <Flag className="h-4 w-4 text-[#22D3EE]" />
              <h3 className="font-mono-tech text-xs font-medium uppercase tracking-[0.08em] text-[#94A3B8]">
                Hackathon &amp; Contest Participation
              </h3>
            </div>

            <ul className="mt-5 divide-y divide-white/[0.06]">
              {participations.map((item) => (
                <li
                  key={item.event}
                  className="flex items-center justify-between gap-3 py-3.5 first:pt-0 last:pb-0"
                >
                  <span className="font-display text-sm font-medium text-[#F8FAFC]">
                    {item.event}
                  </span>
                  <span className="shrink-0 rounded-full border border-white/[0.08] bg-[#0B0C12] px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-[#94A3B8]">
                    {item.type}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-6 border-t border-white/[0.06] pt-4 text-xs text-[#64748B]">
            Team-based product prototyping across AI, fintech, civic tech, and data challenges.
          </p>
        </motion.div>
      </div>

      {/* Section 7: Competitive Programming */}
      <div id="competitive-programming" className="mt-16 border-t border-white/[0.06] pt-14">
        <SectionHeader
          eyebrow={COMPETITIVE_PROGRAMMING_DATA.eyebrow}
          title={COMPETITIVE_PROGRAMMING_DATA.title}
          subtitle={COMPETITIVE_PROGRAMMING_DATA.subtitle}
        />

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Platform Links */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {COMPETITIVE_PROGRAMMING_DATA.platforms.map((platform) => {
              const Icon = platform.name === 'LeetCode' ? Code2 : Terminal;
              return (
                <a
                  key={platform.name}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-surface group flex flex-col justify-between p-6 transition-all hover:border-[#8B5CF6]/50 hover:bg-[#181B29]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 text-[#A78BFA]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#64748B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#22D3EE]" />
                    </div>

                    <h3 className="mt-4 font-display text-lg font-semibold text-[#F8FAFC]">
                      {platform.name}
                    </h3>
                    <p className="mt-0.5 font-mono-tech text-xs text-[#22D3EE]">
                      @{platform.username}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-[#94A3B8]">
                      {platform.description}
                    </p>
                  </div>

                  <span className="mt-5 inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-medium text-[#A78BFA] group-hover:text-[#F8FAFC]">
                    Open Profile
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              );
            })}
          </div>

          {/* Focus Areas */}
          <div className="card-surface flex flex-col justify-between p-6 lg:col-span-5">
            <div>
              <h3 className="font-mono-tech text-xs font-medium uppercase tracking-[0.08em] text-[#94A3B8]">
                Core Practice Areas
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {COMPETITIVE_PROGRAMMING_DATA.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-lg border border-white/[0.08] bg-[#0B0C12] px-3 py-1.5 text-xs font-medium text-[#F8FAFC]/90"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <p className="mt-6 border-t border-white/[0.06] pt-4 font-mono-tech text-[11px] text-[#64748B]">
              Verified profiles linked directly above.
            </p>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
