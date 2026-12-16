import React from 'react';
import { motion } from 'framer-motion';
import { SectionContainer } from '../components/common/SectionContainer';
import { ABOUT_DATA } from '../data/portfolioData';

export function AboutSection() {
  return (
    <SectionContainer id="about" className="border-t border-white/[0.06] bg-[#0B0C12]/60">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: Editorial Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <p className="font-mono-tech text-xs font-medium uppercase tracking-[0.1em] text-[#22D3EE]">
            {ABOUT_DATA.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F8FAFC]">
            {ABOUT_DATA.headline}
          </h2>
        </motion.div>

        {/* Right: Narrative & 3 Engineering Pillars */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="space-y-4 text-base leading-[1.7] text-[#94A3B8] sm:text-lg">
            {ABOUT_DATA.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {ABOUT_DATA.pillars.map((pillar) => (
              <div
                key={pillar.label}
                className="card-surface p-5 transition-colors hover:border-[#8B5CF6]/40 hover:bg-[#181B29]"
              >
                <h3 className="font-display text-sm font-semibold text-[#F8FAFC]">
                  {pillar.label}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </SectionContainer>
  );
}
