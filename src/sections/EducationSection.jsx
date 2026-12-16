import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar, BookOpen } from 'lucide-react';
import { SectionContainer } from '../components/common/SectionContainer';
import { SectionHeader } from '../components/common/SectionHeader';
import { EDUCATION_DATA } from '../data/portfolioData';

export function EducationSection() {
  return (
    <SectionContainer id="education" className="border-t border-white/[0.06]">
      <SectionHeader
        eyebrow={EDUCATION_DATA.eyebrow}
        title={EDUCATION_DATA.title}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12"
      >
        {/* Timeline / Degree Card */}
        <article className="card-surface relative overflow-hidden p-6 sm:p-8 lg:col-span-7">
          {/* Subtle top-left accent line */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-[#8B5CF6] via-[#22D3EE] to-transparent opacity-60"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 px-3 py-1">
              <GraduationCap className="h-3.5 w-3.5 text-[#A78BFA]" />
              <span className="font-mono-tech text-[11px] font-medium uppercase tracking-wider text-[#F8FAFC]">
                {EDUCATION_DATA.status}
              </span>
            </div>

            <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#22D3EE]">
              <Calendar className="h-3.5 w-3.5" />
              {EDUCATION_DATA.duration}
            </span>
          </div>

          <h3 className="mt-5 font-display text-xl font-semibold text-[#F8FAFC] sm:text-2xl">
            {EDUCATION_DATA.degree}
          </h3>

          <div className="mt-4 space-y-2 border-l-2 border-[#8B5CF6]/40 pl-4">
            <p className="text-base font-medium text-[#F8FAFC]/90">
              {EDUCATION_DATA.institution}
            </p>
            <p className="text-sm text-[#94A3B8]">
              {EDUCATION_DATA.academicInstitution}
            </p>
            <p className="inline-flex items-center gap-1.5 pt-1 text-xs text-[#64748B]">
              <MapPin className="h-3.5 w-3.5 text-[#8B5CF6]" />
              <span>{EDUCATION_DATA.location}</span>
            </p>
          </div>
        </article>

        {/* Coursework Matrix */}
        <div className="card-surface flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
          <div>
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[#22D3EE]" />
              <h3 className="font-mono-tech text-xs font-medium uppercase tracking-[0.08em] text-[#94A3B8]">
                Relevant Coursework
              </h3>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {EDUCATION_DATA.coursework.map((subject) => (
                <span
                  key={subject}
                  className="rounded-full border border-white/[0.08] bg-[#0B0C12] px-3.5 py-1.5 text-xs font-medium text-[#F8FAFC]/90 transition-colors hover:border-[#8B5CF6]/45 hover:bg-[#181B29]"
                >
                  {subject}
                </span>
              ))}
            </div>
          </div>

          <p className="mt-6 border-t border-white/[0.06] pt-4 font-mono-tech text-[11px] text-[#64748B]">
            CS Fundamentals · AI &amp; Machine Learning Track
          </p>
        </div>
      </motion.div>
    </SectionContainer>
  );
}
