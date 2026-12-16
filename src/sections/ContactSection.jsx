import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  Copy,
  Check,
  ArrowUpRight,
  X,
} from 'lucide-react';
import { SectionContainer } from '../components/common/SectionContainer';
import { CONTACT_DATA } from '../data/portfolioData';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const triggerToast = () => {
    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 4200);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email);
      triggerToast();
    } catch {
      const input = document.createElement('input');
      input.value = CONTACT_DATA.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      triggerToast();
    }
  };

  return (
    <SectionContainer id="contact" className="border-t border-white/[0.06]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-[24px] border border-white/10 bg-gradient-to-br from-[#13151F] via-[#0B0C12] to-[#050508] p-7 sm:p-10 lg:p-14"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.22)_0%,transparent_70%)] blur-2xl"
        />

        <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left: Callout */}
          <div className="lg:col-span-7">
            <p className="font-mono-tech text-xs font-medium uppercase tracking-[0.1em] text-[#22D3EE]">
              {CONTACT_DATA.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#F8FAFC]">
              {CONTACT_DATA.headline}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-[1.65] text-[#94A3B8]">
              {CONTACT_DATA.supporting}
            </p>

            {/* Primary Email + Copy Action */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${CONTACT_DATA.email}`}
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-[10px] bg-[#8B5CF6] px-5 py-3 text-sm font-semibold text-[#F8FAFC] shadow-[0_0_24px_rgba(139,92,246,0.35)] transition-all hover:bg-[#A78BFA] active:scale-[0.98]"
              >
                <Mail className="h-4 w-4" />
                <span>Send Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-[10px] border border-white/15 bg-[#11131C] px-5 py-3 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#8B5CF6]/50 hover:bg-[#181B29]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#10B981]" />
                    <span className="text-[#10B981]">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#22D3EE]" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Direct Channel Cards */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <a
              href={`mailto:${CONTACT_DATA.email}`}
              className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#11131C]/90 px-4 py-3.5 transition-colors hover:border-[#8B5CF6]/45 hover:bg-[#181B29]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#A78BFA]" />
                <div className="min-w-0">
                  <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#64748B]">
                    Email
                  </p>
                  <p className="truncate text-sm font-medium text-[#F8FAFC]">
                    {CONTACT_DATA.email}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#64748B]" />
            </a>

            <a
              href={CONTACT_DATA.phoneHref}
              className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#11131C]/90 px-4 py-3.5 transition-colors hover:border-[#8B5CF6]/45 hover:bg-[#181B29]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#22D3EE]" />
                <div className="min-w-0">
                  <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#64748B]">
                    Phone
                  </p>
                  <p className="truncate text-sm font-medium text-[#F8FAFC]">
                    {CONTACT_DATA.phone}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#64748B]" />
            </a>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={CONTACT_DATA.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-[#11131C]/90 px-4 py-3.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#8B5CF6]/45 hover:bg-[#181B29]"
              >
                <span className="flex items-center gap-2">
                  <Linkedin className="h-4 w-4 text-[#A78BFA]" />
                  LinkedIn
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#64748B]" />
              </a>

              <a
                href={CONTACT_DATA.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-[#11131C]/90 px-4 py-3.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#8B5CF6]/45 hover:bg-[#181B29]"
              >
                <span className="flex items-center gap-2">
                  <Github className="h-4 w-4 text-[#22D3EE]" />
                  GitHub
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#64748B]" />
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Copy Confirmation Toast */}
      <AnimatePresence>
        {copied && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-5 bottom-5 z-50 flex items-center gap-3 rounded-xl border border-[#10B981]/40 bg-[#0B0C12]/95 px-4 py-3 text-sm font-medium text-[#F8FAFC] shadow-[0_12px_36px_rgba(0,0,0,0.65)] backdrop-blur-md"
          >
            <Check className="h-4 w-4 shrink-0 text-[#10B981]" />
            <span>Email copied: {CONTACT_DATA.email}</span>
            <button
              type="button"
              onClick={() => setCopied(false)}
              aria-label="Dismiss notification"
              className="ml-1 inline-flex h-6 w-6 items-center justify-center rounded-md text-[#94A3B8] transition-colors hover:bg-white/10 hover:text-[#F8FAFC]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionContainer>
  );
}
