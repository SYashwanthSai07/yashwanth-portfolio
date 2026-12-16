import React from 'react';
import { SectionContainer } from '../components/common/SectionContainer';
import { SectionHeader } from '../components/common/SectionHeader';
import { ProjectGrid } from '../components/projects/ProjectGrid';

export function ProjectsSection() {
  return (
    <SectionContainer id="projects" className="border-t border-white/[0.06]">
      <SectionHeader
        eyebrow="04 / FEATURED PROJECTS"
        title="Selected Engineering & Product Builds"
        subtitle="A curated mix of completed hackathon platforms, backend/AI systems, and early-stage concepts—each labeled with its true development status and architectural scope."
      />
      <ProjectGrid />
    </SectionContainer>
  );
}
