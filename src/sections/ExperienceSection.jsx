import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  MapPin,
  Calendar,
  Award,
  Eye,
  CheckCircle2,
  ShieldCheck,
  ExternalLink,
} from 'lucide-react';
import { SectionContainer } from '../components/common/SectionContainer';
import { SectionHeader } from '../components/common/SectionHeader';
import { Modal } from '../components/common/Modal';
import { EXPERIENCE_DATA, CERTIFICATIONS_DATA } from '../data/portfolioData';

export function ExperienceSection() {
  const [selectedCert, setSelectedCert] = useState(null);
  const [certImgError, setCertImgError] = useState(false);

  return (
    <SectionContainer id="experience" className="border-t border-white/[0.06]">
      <SectionHeader
        eyebrow={EXPERIENCE_DATA.eyebrow}
        title={EXPERIENCE_DATA.title}
      />

      {/* Experience Card(s) */}
      <div className="mt-10 space-y-6">
        {EXPERIENCE_DATA.items.map((exp) => (
          <motion.article
            key={exp.organization}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="card-surface overflow-hidden p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              {/* Left 8 cols: Role details */}
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-1 font-mono-tech text-[11px] font-medium uppercase tracking-wider text-[#10B981]">
                    <Briefcase className="h-3.5 w-3.5" />
                    {exp.status}
                  </span>

                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#22D3EE]">
                    <Calendar className="h-3.5 w-3.5" />
                    {exp.duration}
                  </span>

                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#94A3B8]">
                    <MapPin className="h-3.5 w-3.5 text-[#8B5CF6]" />
                    {exp.location}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-semibold text-[#F8FAFC]">
                  {exp.role}
                </h3>
                <p className="mt-1 text-base font-medium text-[#A78BFA]">
                  {exp.organization}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {exp.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#94A3B8]"
                    >
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#22D3EE]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right 4 cols: Real Certificate Preview Trigger */}
              {exp.certificate && (
                <div className="lg:col-span-4">
                  <button
                    type="button"
                    onClick={() => {
                      setCertImgError(false);
                      setSelectedCert(exp.certificate);
                    }}
                    className="group relative block w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0B0C12] p-3 text-left transition-all hover:border-[#8B5CF6]/55 hover:shadow-[0_0_28px_rgba(139,92,246,0.2)]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#11131C]">
                      <img
                        src={exp.certificate.imageUrl}
                        alt={exp.certificate.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 transition-opacity group-hover:opacity-100">
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0B0C12]/90 px-4 py-2 text-xs font-semibold text-[#F8FAFC]">
                          <Eye className="h-3.5 w-3.5 text-[#22D3EE]" />
                          View Certificate
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2 px-1">
                      <div className="min-w-0">
                        <p className="truncate font-display text-xs font-semibold text-[#F8FAFC]">
                          Internship Certificate
                        </p>
                        <p className="truncate font-mono-tech text-[11px] text-[#64748B]">
                          Click to expand
                        </p>
                      </div>
                      <Eye className="h-4 w-4 shrink-0 text-[#A78BFA]" />
                    </div>
                  </button>
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      {/* Section 5: Certifications */}
      <div id="certifications" className="mt-16">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono-tech text-xs font-medium uppercase tracking-[0.1em] text-[#22D3EE]">
              {CERTIFICATIONS_DATA.eyebrow}
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-[#F8FAFC]">
              {CERTIFICATIONS_DATA.title}
            </h3>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS_DATA.items.map((cert, idx) => (
            <motion.article
              key={cert.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="card-surface flex flex-col justify-between p-5 transition-colors hover:border-[#8B5CF6]/45 hover:bg-[#181B29]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-medium uppercase tracking-wider text-[#A78BFA]">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#22D3EE]" />
                    {cert.issuer}
                  </span>
                  <span className="shrink-0 rounded-full border border-white/[0.08] bg-[#0B0C12] px-2.5 py-0.5 font-mono-tech text-[10px] text-[#94A3B8]">
                    {cert.date}
                  </span>
                </div>

                <h4 className="mt-3.5 font-display text-base font-semibold leading-snug text-[#F8FAFC]">
                  {cert.title}
                </h4>

                {cert.imageUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      setCertImgError(false);
                      setSelectedCert({
                        title: cert.title,
                        subtitle: cert.subtitle || `${cert.issuer} · ${cert.date}`,
                        imageUrl: cert.imageUrl,
                        verifyUrl: cert.verifyUrl,
                      });
                    }}
                    className="group relative mt-4 block w-full overflow-hidden rounded-xl border border-white/10 bg-[#0B0C12] p-1.5 text-left transition-colors hover:border-[#8B5CF6]/55"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#11131C]">
                      <img
                        src={cert.imageUrl}
                        alt={`${cert.title} certificate`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 transition-opacity group-hover:opacity-100">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#0B0C12]/90 px-3 py-1.5 text-xs font-semibold text-[#F8FAFC]">
                          <Eye className="h-3.5 w-3.5 text-[#22D3EE]" />
                          View Certificate
                        </span>
                      </div>
                    </div>
                  </button>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/[0.06] pt-3">
                <span className="font-mono-tech text-[11px] text-[#64748B]">
                  {cert.tag}
                </span>

                <div className="flex items-center gap-3">
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Verify ${cert.title} certificate`}
                      className="inline-flex items-center gap-1 font-mono-tech text-[11px] font-medium text-[#22D3EE] transition-colors hover:text-[#F8FAFC]"
                    >
                      <span>Verify</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}

                  {cert.imageUrl ? (
                    <button
                      type="button"
                      onClick={() => {
                        setCertImgError(false);
                        setSelectedCert({
                          title: cert.title,
                          subtitle: cert.subtitle || `${cert.issuer} · ${cert.date}`,
                          imageUrl: cert.imageUrl,
                          verifyUrl: cert.verifyUrl,
                        });
                      }}
                      className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-medium text-[#A78BFA] transition-colors hover:text-[#F8FAFC]"
                    >
                      <Eye className="h-3.5 w-3.5 text-[#22D3EE]" />
                      <span>Preview</span>
                    </button>
                  ) : (
                    !cert.verifyUrl && <Award className="h-4 w-4 text-[#8B5CF6]/70" />
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Expandable Certificate Modal */}
      <Modal
        isOpen={Boolean(selectedCert)}
        onClose={() => setSelectedCert(null)}
        title={selectedCert?.title}
        subtitle={selectedCert?.subtitle}
      >
        {selectedCert && (
          <div className="space-y-4">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#050508]">
              {!certImgError ? (
                <img
                  src={selectedCert.imageUrl}
                  alt={selectedCert.title}
                  onError={() => setCertImgError(true)}
                  className="mx-auto max-h-[72vh] w-auto object-contain"
                />
              ) : (
                <div className="flex h-64 items-center justify-center p-6 text-sm text-[#94A3B8]">
                  Certificate preview unavailable.
                </div>
              )}
            </div>

            {selectedCert.verifyUrl && (
              <div className="flex justify-end">
                <a
                  href={selectedCert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-[10px] border border-[#22D3EE]/40 bg-[#22D3EE]/10 px-4 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:bg-[#22D3EE]/20"
                >
                  <span>Verify Credential</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#22D3EE]" />
                </a>
              </div>
            )}
          </div>
        )}
      </Modal>
    </SectionContainer>
  );
}
