import React, { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FileText, Github, Linkedin, Code2, Terminal, Mail } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolioData';
import { StatusPill } from '../components/common/StatusPill';
import { TelemetryCard } from '../components/hero/TelemetryCard';

const NeuralCoreCanvas = lazy(() =>
  import('../components/three/NeuralCoreCanvas').then((mod) => ({ default: mod.NeuralCoreCanvas }))
);

const SOCIAL_ICONS = {
  GitHub: Github,
  LinkedIn: Linkedin,
  LeetCode: Code2,
  Codeforces: Terminal,
  Email: Mail,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 md:pt-32 md:pb-24"
    >
      {/* Subtle architectural grid & ambient radial glow */}
      <div className="subtle-grid-bg pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 right-[-10%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.16)_0%,rgba(34,211,238,0.06)_45%,transparent_72%)] blur-2xl"
      />

      <div className="relative mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* LEFT SIDE — CONTENT (7 columns on desktop) */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7"
          >
            <motion.div variants={itemVariants}>
              <StatusPill text={PROFILE.statusBadge} />
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="mt-6 font-display text-[clamp(2.6rem,5.8vw,5rem)] font-bold leading-[1.04] tracking-[-0.03em]"
            >
              <span className="block text-[#F8FAFC]">{PROFILE.firstName}</span>
              <span className="text-gradient-accent block">{PROFILE.lastName}</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-2xl font-display text-[clamp(1.125rem,1.8vw,1.45rem)] font-medium leading-[1.35] text-[#F8FAFC]/90"
            >
              {PROFILE.positioning}
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="mt-4 max-w-xl text-base leading-[1.65] text-[#94A3B8]"
            >
              {PROFILE.intro}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-[10px] bg-[#8B5CF6] px-6 py-3 text-sm font-semibold text-[#F8FAFC] shadow-[0_0_24px_rgba(139,92,246,0.35)] transition-all hover:bg-[#A78BFA] hover:shadow-[0_0_32px_rgba(139,92,246,0.5)] active:scale-[0.98]"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-[10px] border border-white/15 bg-[#11131C]/80 px-6 py-3 text-sm font-semibold text-[#F8FAFC] backdrop-blur-md transition-all hover:border-[#8B5CF6]/50 hover:bg-[#181B29] active:scale-[0.98]"
              >
                <FileText className="h-4 w-4 text-[#22D3EE]" />
                <span>View Resume</span>
              </a>
            </motion.div>

            {/* Social Shortcuts */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap items-center gap-2.5"
            >
              {SOCIAL_LINKS.map((item) => {
                const Icon = SOCIAL_ICONS[item.name] || Code2;
                const isExternal = !item.href.startsWith('mailto:');
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    aria-label={item.name}
                    className="group inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/[0.08] bg-[#11131C]/70 px-3.5 py-1.5 text-xs font-medium text-[#94A3B8] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#8B5CF6]/45 hover:bg-[#181B29] hover:text-[#F8FAFC]"
                  >
                    <Icon className="h-3.5 w-3.5 text-[#A78BFA] transition-transform duration-150 group-hover:scale-110 group-hover:text-[#22D3EE]" />
                    <span>{item.name}</span>
                  </a>
                );
              })}
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE — 3D NEURAL CRYSTALLINE CORE & TELEMETRY CARD (5 columns) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 relative flex flex-col items-center justify-center lg:order-2 lg:col-span-5"
          >
            {/* Controlled radial aura behind 3D core */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.22)_0%,rgba(34,211,238,0.1)_45%,transparent_72%)] blur-xl"
            />

            <div className="relative flex w-full flex-col items-center lg:block lg:h-[460px]">
              <div className="h-[300px] w-full sm:h-[360px] lg:h-full">
                <Suspense
                  fallback={
                    <div className="flex h-full w-full items-center justify-center">
                      <div className="h-32 w-32 animate-pulse rounded-full border border-[#8B5CF6]/30 bg-[#11131C]/60" />
                    </div>
                  }
                >
                  <NeuralCoreCanvas />
                </Suspense>
              </div>

              {/* Floating Telemetry Card anchored cleanly without obscuring text */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="mt-4 flex w-full justify-center lg:absolute lg:right-0 lg:bottom-2 lg:mt-0 lg:w-auto"
              >
                <TelemetryCard />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
