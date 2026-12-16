import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { getProjectBySlug } from '../data/projects';
import { Navbar } from '../components/navigation/Navbar';
import { Footer } from '../components/layout/Footer';
import { ProjectDetails } from '../components/projects/ProjectDetails';
import { applyPageMeta } from '../utils/seo';

export function ProjectCaseStudy() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (project) {
      applyPageMeta({
        title: `${project.title} | Surisetty Yashwanth Sai`,
        description: project.shortDescription,
        canonicalPath: `/projects/${project.slug}`,
      });
    } else {
      applyPageMeta({
        title: 'Project Not Found | Surisetty Yashwanth Sai',
        canonicalPath: '/',
      });
    }
  }, [slug, project]);

  return (
    <div className="min-h-screen bg-[#050508] text-[#F8FAFC]">
      <Navbar />
      <motion.main
        key={slug}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        {project ? (
          <ProjectDetails project={project} />
        ) : (
          <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-5 pt-28 text-center">
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[#22D3EE]">
              404 / PROJECT NOT FOUND
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold text-[#F8FAFC]">
              Case Study Not Found
            </h1>
            <p className="mt-3 text-sm text-[#94A3B8]">
              The requested project route does not match a published case study.
            </p>
            <Link
              to="/#projects"
              className="mt-7 inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-[#8B5CF6] px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:bg-[#A78BFA]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Return to Projects</span>
            </Link>
          </div>
        )}
      </motion.main>
      <Footer />
    </div>
  );
}
