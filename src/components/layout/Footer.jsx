import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Code2, Terminal, Mail } from 'lucide-react';
import { NAV_ITEMS, PROFILE, SOCIAL_LINKS } from '../../data/portfolioData';

const FOOTER_ICONS = {
  GitHub: Github,
  LinkedIn: Linkedin,
  LeetCode: Code2,
  Codeforces: Terminal,
  Email: Mail,
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#050508] py-12">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 font-display text-sm font-bold text-[#F8FAFC]">
              {PROFILE.monogram}
            </span>
            <div>
              <p className="font-display text-sm font-semibold text-[#F8FAFC]">
                {PROFILE.fullName}
              </p>
              <p className="font-mono-tech text-[11px] text-[#64748B]">
                {PROFILE.location}
              </p>
            </div>
          </div>

          {/* Navigation Shortcuts */}
          <nav aria-label="Footer Navigation">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <Link
                    to={`/#${item.id}`}
                    className="text-xs font-medium text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social Links */}
          <div className="flex flex-wrap items-center gap-2">
            {SOCIAL_LINKS.map((link) => {
              const Icon = FOOTER_ICONS[link.name] || Code2;
              const isExternal = !link.href.startsWith('mailto:');
              return (
                <a
                  key={link.name}
                  href={link.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  aria-label={link.name}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#11131C] text-[#94A3B8] transition-colors hover:border-[#8B5CF6]/50 hover:text-[#F8FAFC]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-white/[0.06] pt-6 text-xs text-[#64748B] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {PROFILE.fullName}. Built with React, Three.js &amp; Tailwind CSS.
          </p>
          <p className="font-mono-tech text-[11px]">
            AI Engineering · Backend Systems · Full-Stack
          </p>
        </div>
      </div>
    </footer>
  );
}
