import React from 'react';

export function SectionHeader({ eyebrow, title, subtitle, align = 'left' }) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';
  return (
    <div className={`max-w-2xl ${alignment}`}>
      {eyebrow && (
        <p className="font-mono-tech text-xs font-medium uppercase tracking-[0.1em] text-[#22D3EE]">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-3 font-display text-[clamp(1.85rem,3.6vw,3rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F8FAFC]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-[1.65] text-[#94A3B8]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
