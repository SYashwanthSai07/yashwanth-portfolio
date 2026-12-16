import React from 'react';

export function StatusPill({ text, pulse = true }) {
  return (
    <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#11131C]/90 px-3.5 py-1.5 backdrop-blur-md">
      <span className="relative flex h-2 w-2">
        {pulse && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
        )}
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
      </span>
      <span className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.08em] text-[#94A3B8]">
        {text}
      </span>
    </div>
  );
}
