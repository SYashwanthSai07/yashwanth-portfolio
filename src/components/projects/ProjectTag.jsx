import React from 'react';

const STATUS_STYLES = {
  emerald: 'border-[#10B981]/35 bg-[#10B981]/10 text-[#10B981]',
  amber: 'border-[#F59E0B]/35 bg-[#F59E0B]/10 text-[#F59E0B]',
  violet: 'border-[#A78BFA]/35 bg-[#8B5CF6]/15 text-[#A78BFA]',
  cyan: 'border-[#22D3EE]/35 bg-[#22D3EE]/10 text-[#22D3EE]',
};

export function ProjectStatusBadge({ label, tone = 'violet' }) {
  const style = STATUS_STYLES[tone] || STATUS_STYLES.violet;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono-tech text-[11px] font-medium uppercase tracking-wider ${style}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
}

export function ProjectTechTag({ label, accent = 'default' }) {
  const accentClass =
    accent === 'cyan'
      ? 'border-[#22D3EE]/25 text-[#22D3EE]'
      : accent === 'amber'
        ? 'border-[#F59E0B]/25 text-[#F59E0B]'
        : accent === 'violet'
          ? 'border-[#8B5CF6]/30 text-[#A78BFA]'
          : 'border-white/[0.08] text-[#94A3B8]';

  return (
    <span
      className={`rounded-lg border bg-[#0B0C12]/90 px-2.5 py-1 font-mono-tech text-[11px] font-medium ${accentClass}`}
    >
      {label}
    </span>
  );
}
