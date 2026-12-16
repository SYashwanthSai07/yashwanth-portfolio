import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS, PROJECT_FILTERS } from '../../data/projects';
import { ProjectCard } from './ProjectCard';

export function ProjectGrid() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterGroup === activeFilter);

  return (
    <div>
      {/* Accessible Status Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter projects by development status"
        className="mt-8 flex flex-wrap gap-2"
      >
        {PROJECT_FILTERS.map((filter) => {
          const isActive = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(filter.id)}
              className={`relative min-h-[40px] rounded-full border px-4 py-1.5 font-mono-tech text-xs font-medium transition-colors duration-150 ${
                isActive
                  ? 'border-[#8B5CF6]/60 text-[#F8FAFC]'
                  : 'border-white/[0.08] bg-[#11131C] text-[#94A3B8] hover:border-white/20 hover:text-[#F8FAFC]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="project-filter-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute inset-0 -z-10 rounded-full bg-[#8B5CF6]/20 shadow-[0_0_20px_rgba(139,92,246,0.2)]"
                />
              )}
              {filter.label}
            </button>
          );
        })}
      </div>

      {/* Non-Uniform 12-Column Grid with smooth filter transitions */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeFilter}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          {filteredProjects.map((project, index) => {
            let colSpanClass = '';
            if (activeFilter !== 'all' && project.layoutTier === 'secondary') {
              colSpanClass =
                filteredProjects.length === 1 ? 'lg:col-span-8' : 'lg:col-span-6';
            }
            return (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                colSpanOverride={colSpanClass}
              />
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
