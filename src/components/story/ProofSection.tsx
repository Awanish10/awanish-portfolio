'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Award, GraduationCap, PlayCircle } from 'lucide-react';
import {
  additionalThinkExamClients,
  certifications,
  companies,
  education,
  links,
  narration,
  proofProjects,
  recruiterSummary,
  thinkExamClients,
} from '@/data/story';

interface ProofSectionProps {
  reduced: boolean;
}

const subNav = [
  { id: 'summary', label: 'Summary' },
  { id: 'companies', label: 'Companies' },
  { id: 'clients', label: 'Clients' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'tutorials', label: 'YouTube' },
];

export default function ProofSection({ reduced }: ProofSectionProps) {
  const revealProps = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.45, ease: 'easeOut' as const },
      };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <section
      id="proof"
      className="relative px-5 sm:px-6 py-20 sm:py-24 border-t border-slate-800/80 bg-[#0d1424]"
    >
      <div className="max-w-5xl mx-auto space-y-14 sm:space-y-16">
        {/* Heading + Quick Jump Pills */}
        <motion.div {...revealProps} className="space-y-5">
          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-300/85">
              {narration.chapter4.number}
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-slate-100">
              {narration.chapter4.title}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {subNav.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className="font-mono text-[11px] px-3 py-1.5 rounded-full border border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-amber-400/60 hover:text-amber-200 transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Summary */}
        <motion.div id="summary" {...revealProps} className="scroll-mt-24 space-y-3">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-300/85">
            Summary
          </h3>
          <div className="rounded-2xl border border-slate-800 surface-glass px-5 sm:px-6 py-1 divide-y divide-slate-800/80">
            {recruiterSummary.map((row) => (
              <div
                key={row.label}
                className="py-3 grid sm:grid-cols-12 gap-1 sm:gap-6 items-baseline"
              >
                <div className="sm:col-span-3 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
                  {row.label}
                </div>
                <div className="sm:col-span-9 text-sm text-slate-100 leading-relaxed">
                  {row.value}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Companies */}
        <motion.div id="companies" {...revealProps} className="scroll-mt-24 space-y-3">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-300/85">
            Companies
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            {companies.map((company) => {
              const inner = (
                <>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] text-slate-400">{company.period}</span>
                    {company.current ? (
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/35">
                        Current
                      </span>
                    ) : company.url ? (
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-500 group-hover:text-amber-300 transition-colors" />
                    ) : null}
                  </div>
                  <div className="h-11 flex items-center">
                    <img
                      src={company.logo}
                      alt={company.logoAlt}
                      className="max-h-9 w-auto object-contain opacity-95"
                    />
                  </div>
                  <p className="text-sm font-medium text-slate-100 pt-2.5 border-t border-slate-800/80">
                    {company.role}
                  </p>
                </>
              );

              const cls = `group rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-all hover:-translate-y-0.5 ${
                company.current
                  ? 'border-amber-400/35 bg-gradient-to-br from-amber-500/[0.08] to-slate-900/70'
                  : 'border-slate-700/60 surface-glass hover:border-amber-400/40'
              }`;

              return company.url ? (
                <a
                  key={company.name}
                  href={company.url}
                  target="_blank"
                  rel="noreferrer"
                  className={cls}
                >
                  {inner}
                </a>
              ) : (
                <div key={company.name} className={cls}>
                  {inner}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* ThinkExam Clients */}
        <motion.div id="clients" {...revealProps} className="scroll-mt-24 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-300/85">
              ThinkExam Clients
            </h3>
            <span className="font-mono text-[10px] text-slate-500">2021 – 2026</span>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {thinkExamClients.map((client) => (
              <div
                key={client.name}
                className="rounded-2xl border border-slate-700/60 surface-glass p-5 flex flex-col gap-4"
              >
                <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-800/80">
                  <a
                    href={client.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center hover:opacity-85 transition-opacity"
                  >
                    {client.logoOnLight ? (
                      <span className="bg-white rounded-lg px-3 py-1.5 inline-flex items-center">
                        <img
                          src={client.logo}
                          alt={client.logoAlt}
                          className="h-5 w-auto object-contain"
                        />
                      </span>
                    ) : (
                      <img
                        src={client.logo}
                        alt={client.logoAlt}
                        className="h-6 w-auto object-contain"
                      />
                    )}
                  </a>
                  <a
                    href={client.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Visit ${client.name}`}
                    className="text-slate-500 hover:text-amber-300 transition-colors"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>

                <div className="space-y-2">
                  {client.programs.map((prog) => (
                    <div
                      key={prog.label}
                      className="rounded-xl border border-slate-700/50 bg-slate-900/65 px-3.5 py-2 flex items-center gap-3"
                    >
                      <span className="h-7 w-7 rounded-lg bg-slate-800 border border-slate-700 text-amber-300 font-mono text-[10px] font-semibold flex items-center justify-center shrink-0">
                        {prog.code}
                      </span>
                      <span className="text-sm font-medium text-slate-100">{prog.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Additional ThinkExam Clients */}
          <div className="flex flex-wrap gap-3 pt-1">
            {additionalThinkExamClients.map((client) => (
              <div
                key={client.name}
                className="rounded-xl border border-slate-700/60 surface-glass px-4 py-2.5 inline-flex items-center gap-3"
              >
                <span className="h-7 w-7 rounded-lg bg-slate-800 border border-slate-700 text-amber-300 font-mono text-[10px] font-semibold flex items-center justify-center shrink-0">
                  {client.code}
                </span>
                <span className="text-sm font-medium text-slate-100">{client.name}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Live Projects */}
        <motion.div id="projects" {...revealProps} className="scroll-mt-24 space-y-3">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-300/85">
            Projects
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {proofProjects.map((project) => (
              <a
                key={project.url}
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="group rounded-2xl border border-slate-700/60 surface-glass p-5 hover:border-amber-400/50 transition-all hover:-translate-y-0.5 flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <h4 className="text-base font-medium text-slate-100 group-hover:text-amber-200 transition-colors truncate">
                    {project.title}
                  </h4>
                  <span className="font-mono text-xs text-slate-400">{project.displayUrl}</span>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-amber-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Certifications & Education */}
        <motion.div id="certifications" {...revealProps} className="scroll-mt-24 space-y-3">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-300/85">
            Certifications &amp; Education
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            {certifications.map((cert, i) => (
              <a
                key={cert.title}
                href={cert.url}
                target="_blank"
                rel="noreferrer"
                className={`group rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-all hover:-translate-y-0.5 ${
                  i === 0
                    ? 'border-amber-400/35 bg-gradient-to-br from-amber-500/[0.1] to-slate-900/70 hover:border-amber-400/60'
                    : 'border-slate-700/60 surface-glass hover:border-amber-400/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <Award
                    className={`h-4 w-4 shrink-0 ${
                      i === 0 ? 'text-amber-300' : 'text-sky-300'
                    }`}
                  />
                  <span className="font-mono text-[10px] text-slate-300 border border-slate-700 bg-slate-900/80 px-2 py-0.5 rounded-full">
                    {cert.level}
                  </span>
                </div>
                <p className="text-sm font-medium text-slate-100 leading-snug group-hover:text-amber-200 transition-colors">
                  {cert.title}
                </p>
                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2 font-mono text-[10px] text-slate-400">
                  <span>{cert.issued} – {cert.validUntil}</span>
                  <span className="inline-flex items-center gap-1 text-sky-300/90 shrink-0">
                    View
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
              </a>
            ))}

            <div className="rounded-2xl border border-slate-700/60 surface-glass p-5 flex flex-col justify-between gap-5">
              <div className="flex items-center justify-between gap-2">
                <GraduationCap className="h-4 w-4 text-slate-200 shrink-0" />
                <span className="font-mono text-[10px] text-slate-300 border border-slate-700 bg-slate-900/80 px-2 py-0.5 rounded-full">
                  {education.year}
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-100 leading-snug">
                  {education.degree}
                </p>
                <p className="text-xs text-slate-400 mt-1">{education.institution}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* YouTube */}
        <motion.div id="tutorials" {...revealProps} className="scroll-mt-24 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-300/85">
              YouTube
            </h3>
            <a
              href={links.youtube}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs text-slate-300 hover:text-amber-200 transition-colors"
            >
              <span>@awanishmishra2738</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {links.playlists.map((pl) => (
              <a
                key={pl.url}
                href={pl.url}
                target="_blank"
                rel="noreferrer"
                className="group rounded-2xl border border-slate-700/60 surface-glass p-5 hover:border-amber-400/50 transition-all hover:-translate-y-0.5 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <PlayCircle className="h-5 w-5 text-amber-300 shrink-0" />
                  <h4 className="text-sm sm:text-base font-medium text-slate-100 group-hover:text-amber-200 transition-colors truncate">
                    {pl.label}
                  </h4>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-amber-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
