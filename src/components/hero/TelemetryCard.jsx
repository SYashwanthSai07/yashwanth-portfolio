import React, { useState } from 'react';
import { MapPin, Cpu } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';

export function TelemetryCard() {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="glass-surface relative w-full max-w-[300px] rounded-2xl p-3.5 shadow-[0_16px_48px_rgba(0,0,0,0.55)]">
      <div className="flex items-center gap-3.5">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#8B5CF6]/40 bg-[#11131C]">
          {!imgError ? (
            <img
              src={PROFILE.photoUrl}
              alt={PROFILE.fullName}
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center font-display text-base font-bold text-[#A78BFA]">
              {PROFILE.monogram}
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-tech text-[10px] font-medium uppercase tracking-[0.08em] text-[#22D3EE]">
              {PROFILE.identityTag}
            </span>
          </div>
          <p className="mt-0.5 truncate font-display text-sm font-semibold text-[#F8FAFC]">
            {PROFILE.fullName}
          </p>
          <div className="mt-1 flex items-center gap-1.5 text-xs text-[#94A3B8]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#8B5CF6]" />
            <span className="truncate">{PROFILE.location}</span>
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-white/[0.08] pt-2.5">
        <div className="flex items-center gap-1.5 font-mono-tech text-[11px] text-[#94A3B8]">
          <Cpu className="h-3.5 w-3.5 text-[#22D3EE]" />
          <span>{PROFILE.focusLabel}</span>
        </div>
        <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" title="Active" />
      </div>
    </div>
  );
}
