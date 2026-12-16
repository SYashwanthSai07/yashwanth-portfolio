import React, { useState } from 'react';
import { ArrowDown, ArrowRight, Activity, ShieldAlert, Cpu, FileCheck2, Layers } from 'lucide-react';

export function ProjectVisual({ visual, compact = false }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!visual) return null;

  const { type, caption, steps = [], documentedTests = [] } = visual;

  if (type === 'civic-flow') {
    return (
      <div className="rounded-2xl border border-[#8B5CF6]/25 bg-[#07080D]/90 p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between gap-2 border-b border-white/[0.06] pb-2.5">
          <span className="font-mono-tech text-[10px] font-medium uppercase tracking-wider text-[#22D3EE]">
            {caption}
          </span>
          <span className="font-mono-tech text-[10px] text-[#64748B]">
            Click step to inspect
          </span>
        </div>

        <div className="space-y-1.5">
          {steps.map((step, idx) => {
            const isActive = activeIndex === idx;
            return (
              <React.Fragment key={step.label}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                    isActive
                      ? 'border-[#8B5CF6]/60 bg-[#8B5CF6]/15 shadow-[0_0_20px_rgba(139,92,246,0.15)]'
                      : 'border-white/[0.06] bg-[#11131C]/75 hover:border-white/15'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md font-mono-tech text-[10px] font-semibold ${
                        isActive
                          ? 'bg-[#8B5CF6] text-[#F8FAFC]'
                          : 'bg-white/[0.06] text-[#94A3B8]'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span className="font-display text-xs font-semibold text-[#F8FAFC] sm:text-sm">
                      {step.label}
                    </span>
                  </div>
                  <span className="hidden text-right text-[11px] leading-snug text-[#94A3B8] sm:inline">
                    {step.detail}
                  </span>
                </button>
                {idx < steps.length - 1 && (
                  <div className="flex justify-center">
                    <ArrowDown className="h-3.5 w-3.5 text-[#8B5CF6]/60" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {steps[activeIndex] && (
          <p className="mt-3 rounded-lg border border-[#22D3EE]/20 bg-[#22D3EE]/5 px-3 py-2 font-mono-tech text-[11px] text-[#22D3EE] sm:hidden">
            {steps[activeIndex].detail}
          </p>
        )}
      </div>
    );
  }

  if (type === 'finsight-pipeline') {
    return (
      <div className="rounded-2xl border border-[#22D3EE]/25 bg-[#07080D]/90 p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-2.5">
          <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] font-medium uppercase tracking-wider text-[#22D3EE]">
            <Activity className="h-3.5 w-3.5" />
            {caption}
          </span>
          <span className="rounded-md border border-white/10 bg-[#11131C] px-2 py-0.5 font-mono-tech text-[10px] text-[#94A3B8]">
            GATEWAY STATUS ≠ VERDICT
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {steps.map((step, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={step.label}
                type="button"
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`group rounded-xl border p-2.5 text-left transition-all ${
                  isActive
                    ? 'border-[#22D3EE]/55 bg-[#22D3EE]/10'
                    : 'border-white/[0.06] bg-[#11131C]/80 hover:border-white/15'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-[10px] text-[#64748B]">
                    0{idx + 1}
                  </span>
                  {idx < steps.length - 1 && (
                    <ArrowRight className="h-3 w-3 text-[#22D3EE]/50" />
                  )}
                </div>
                <p className="mt-1 font-display text-xs font-semibold text-[#F8FAFC]">
                  {step.label}
                </p>
                <p className="mt-0.5 text-[10px] leading-snug text-[#94A3B8]">
                  {step.detail}
                </p>
              </button>
            );
          })}
        </div>

        {!compact && documentedTests.length > 0 && (
          <div className="mt-3 rounded-xl border border-white/[0.06] bg-[#11131C]/70 p-3">
            <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#94A3B8]">
              Documented Repo Suites &amp; Local Synthetic Benchmark
            </p>
            <ul className="mt-1.5 space-y-1">
              {documentedTests.map((line) => (
                <li key={line} className="font-mono-tech text-[11px] text-[#22D3EE]/90">
                  • {line}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  }

  if (type === 'resq-network') {
    return (
      <div className="rounded-2xl border border-[#8B5CF6]/30 bg-[#0A0814]/90 p-4">
        <div className="mb-3 flex items-center justify-between gap-2 border-b border-white/[0.06] pb-2">
          <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-[#A78BFA]">
            <ShieldAlert className="h-3.5 w-3.5" />
            {caption}
          </span>
        </div>

        <div className="space-y-2">
          {steps.map((step, idx) => (
            <React.Fragment key={step.label}>
              <div className="flex items-center justify-between gap-3 rounded-xl border border-[#8B5CF6]/20 bg-[#131024]/80 px-3 py-2">
                <span className="font-display text-xs font-semibold text-[#F8FAFC]">
                  {step.label}
                </span>
                <span className="text-right font-mono-tech text-[10px] text-[#94A3B8]">
                  {step.detail}
                </span>
              </div>
              {idx < steps.length - 1 && (
                <div className="flex justify-center">
                  <ArrowDown className="h-3 w-3 text-[#A78BFA]/60" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'elderly-schematic') {
    return (
      <div className="rounded-2xl border border-[#22D3EE]/25 bg-[#070B10]/90 p-3.5">
        <p className="mb-2.5 flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-[#22D3EE]">
          <Cpu className="h-3.5 w-3.5" />
          {caption}
        </p>
        <div className="space-y-1.5">
          {steps.map((step, idx) => (
            <div
              key={step.label}
              className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.06] bg-[#11131C]/80 px-2.5 py-1.5"
            >
              <span className="font-mono-tech text-[11px] font-medium text-[#F8FAFC]">
                {idx + 1}. {step.label}
              </span>
              {!compact && (
                <span className="text-right text-[11px] text-[#94A3B8]">
                  {step.detail}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'unipath-blueprint') {
    return (
      <div className="rounded-2xl border border-dashed border-[#F59E0B]/35 bg-[#0D0B07]/85 p-3.5">
        <p className="mb-2.5 flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-[#F59E0B]">
          <Layers className="h-3.5 w-3.5" />
          {caption}
        </p>
        <div className="space-y-1.5">
          {steps.map((step) => (
            <div
              key={step.label}
              className="rounded-lg border border-dashed border-white/10 bg-[#11131C]/75 px-3 py-2"
            >
              <p className="font-display text-xs font-semibold text-[#F8FAFC]">
                {step.label}
              </p>
              <p className="mt-0.5 text-[11px] text-[#94A3B8]">{step.detail}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // justicemind-wireframe
  return (
    <div className="rounded-2xl border border-[#8B5CF6]/25 bg-[#0A0A12]/90 p-3.5">
      <p className="mb-2.5 flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-[#A78BFA]">
        <FileCheck2 className="h-3.5 w-3.5" />
        {caption}
      </p>
      <div className="space-y-1.5">
        {steps.map((step, idx) => (
          <div
            key={step.label}
            className="rounded-lg border border-white/[0.08] bg-[#11131C]/70 px-3 py-2"
          >
            <p className="font-mono-tech text-[11px] font-medium text-[#F8FAFC]">
              0{idx + 1} · {step.label}
            </p>
            {!compact && (
              <p className="mt-0.5 text-[11px] text-[#94A3B8]">{step.detail}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
