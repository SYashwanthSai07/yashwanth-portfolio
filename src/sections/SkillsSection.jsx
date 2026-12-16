import React from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Layout,
  Server,
  BrainCircuit,
  Database,
  Wrench,
} from 'lucide-react';
import { SectionContainer } from '../components/common/SectionContainer';
import { SectionHeader } from '../components/common/SectionHeader';
import { SKILLS_DATA } from '../data/portfolioData';

const CATEGORY_ICONS = {
  Code2,
  Layout,
  Server,
  BrainCircuit,
  Database,
  Wrench,
};

export function SkillsSection() {
  return (
    <SectionContainer
      id="skills"
      className="border-t border-white/[0.06] bg-[#0B0C12]/60"
    >
      <SectionHeader
        eyebrow={SKILLS_DATA.eyebrow}
        title={SKILLS_DATA.title}
        subtitle={SKILLS_DATA.subtitle}
      />

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SKILLS_DATA.categories.map((category, idx) => {
          const Icon = CATEGORY_ICONS[category.iconName] || Code2;
          return (
            <motion.article
              key={category.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="card-surface group flex flex-col p-6 transition-all duration-200 hover:border-[#8B5CF6]/45 hover:bg-[#181B29]"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 text-[#A78BFA] transition-colors group-hover:border-[#8B5CF6]/60 group-hover:bg-[#8B5CF6]/20">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="font-mono-tech text-[10px] tracking-widest text-[#22D3EE]">
                      {category.index}
                    </span>
                    <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
                      {category.label}
                    </h3>
                  </div>
                </div>
              </div>

              <ul className="mt-5 flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg border border-white/[0.07] bg-[#0B0C12]/90 px-3 py-1.5 text-xs font-medium text-[#94A3B8] transition-colors group-hover:border-white/15 group-hover:text-[#F8FAFC]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.article>
          );
        })}
      </div>
    </SectionContainer>
  );
}
