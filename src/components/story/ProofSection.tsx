'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Award, GraduationCap, PlayCircle } from 'lucide-react';
import {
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

export default function ProofSection({ reduced }: ProofSectionProps) {
  const revealProps = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.55, ease: 'easeOut' as const },
      };

  return (
    <section
      id="proof"
      className="relative px-5 sm:px-6 py-24 sm:py-28 border-t border-slate-800/80 bg-[#0d1424]"
    >
      <div className="max-w-5xl mx-auto space-y-16">
        <motion.div {...revealProps} className="space-y-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-300/85">
            {narration.chapter4.number}
          </p>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-slate-100">
            {narration.chapter4.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-xl">
            Verified credentials, education, and live production websites.
          </p>
        </motion.div>

        {/* Quick Recruiter Summary Ledger */}
        <motion.div
          {...revealProps}
          className="rounded-2xl border border-slate-800 surface-glass px-6 py-2 divide-y divide-slate-800/80"
        >
          {recruiterSummary.map((row) => (
            <div
              key={row.label}
              className="py-4 grid sm:grid-cols-12 gap-1.5 sm:gap-6 items-baseline"
            >
              <div className="sm:col-span-3 font-mono text-[11px] uppercase tracking-[0.16em] text-amber-300/80">
                {row.label}
              </div>
              <div className="sm:col-span-9 text-sm text-slate-200 leading-relaxed">
                {row.value}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Companies Worked With (with logos) */}
        <motion.div {...revealProps} className="space-y-5">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
            Companies
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            {companies.map((company) => {
              const cardInner = (
                <>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">
                      {company.period}
                    </span>
                    {company.current ? (
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/35">
                        Current
                      </span>
                    ) : company.url ? (
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-500 group-hover:text-amber-300 transition-colors" />
                    ) : null}
                  </div>

                  <div className="h-11 flex items-center my-1">
                    <img
                      src={company.logo}
                      alt={company.logoAlt}
                      className="max-h-9 w-auto object-contain opacity-95"
                    />
                  </div>

                  <div>
                    <p className="text-sm font-medium text-slate-100">{company.role}</p>
                    <p className="font-mono text-[11px] text-slate-400 mt-0.5">
                      {company.name} · {company.location}
                    </p>
                  </div>
                </>
              );

              if (company.url) {
                return (
                  <a
                    key={company.name}
                    href={company.url}
                    target="_blank"
                    rel="noreferrer"
                    className={`group rounded-2xl border p-6 flex flex-col justify-between gap-4 transition-all hover:-translate-y-0.5 ${
                      company.current
                        ? 'border-amber-400/35 bg-gradient-to-br from-amber-500/[0.08] to-slate-900/70'
                        : 'border-slate-700/60 surface-glass hover:border-amber-400/40'
                    }`}
                  >
                    {cardInner}
                  </a>
                );
              }

              return (
                <div
                  key={company.name}
                  className="rounded-2xl border border-slate-700/60 surface-glass p-6 flex flex-col justify-between gap-4"
                >
                  {cardInner}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* ThinkExam Clients & Exam Programs */}
        <motion.div {...revealProps} className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
              ThinkExam Clients &amp; Programs
            </h3>
            <span className="font-mono text-[10px] text-slate-500">
              Platforms &amp; assessment suites served
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {thinkExamClients.map((client) => (
              <div
                key={client.name}
                className="rounded-2xl border border-slate-700/60 surface-glass p-6 flex flex-col justify-between gap-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <a
                    href={client.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 hover:opacity-85 transition-opacity"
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

                <div>
                  <p className="text-xs font-mono text-slate-400 mb-3">{client.subtitle}</p>
                  <div className="grid sm:grid-cols-3 gap-2.5">
                    {client.programs.map((prog) => (
                      <div
                        key={prog.label}
                        className="rounded-xl border border-slate-700/60 bg-slate-900/75 px-3 py-2.5 flex items-center gap-2.5 hover:border-amber-400/40 transition-colors"
                      >
                        <span className="h-8 w-8 rounded-lg bg-slate-800 border border-slate-700 text-amber-300 font-mono text-[11px] font-semibold flex items-center justify-center shrink-0">
                          {prog.code}
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-slate-100 leading-tight truncate">
                            {prog.label}
                          </div>
                          {prog.detail && (
                            <div className="text-[10px] text-slate-400 truncate mt-0.5">
                              {prog.detail}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Certifications & Education Grid */}
        <motion.div {...revealProps} className="space-y-5">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
            Certifications &amp; Education
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            {certifications.map((cert, i) => (
              <div
                key={cert.title}
                className={`rounded-2xl border p-6 flex flex-col justify-between gap-6 transition-colors ${
                  i === 0
                    ? 'border-amber-400/35 bg-gradient-to-br from-amber-500/[0.1] to-slate-900/70'
                    : 'border-slate-700/60 surface-glass hover:border-slate-600'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <Award
                    className={`h-5 w-5 shrink-0 ${
                      i === 0 ? 'text-amber-300' : 'text-sky-300'
                    }`}
                  />
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-200 border border-slate-700 bg-slate-900/80 px-2.5 py-0.5 rounded-full">
                    {cert.level}
                  </span>
                </div>
                <p className="text-base font-medium text-slate-100 leading-snug">{cert.title}</p>
              </div>
            ))}

            <div className="rounded-2xl border border-slate-700/60 surface-glass p-6 flex flex-col justify-between gap-6 hover:border-slate-600 transition-colors">
              <div className="flex items-start justify-between gap-3">
                <GraduationCap className="h-5 w-5 text-slate-200 shrink-0" />
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-300 border border-slate-700 bg-slate-900/80 px-2.5 py-0.5 rounded-full">
                  {education.year}
                </span>
              </div>
              <div>
                <p className="text-base font-medium text-slate-100 leading-snug">
                  {education.degree}
                </p>
                <p className="text-xs text-slate-400 mt-1">{education.institution}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Live Projects Grid */}
        <motion.div {...revealProps} className="space-y-5">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
            Live Projects
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {proofProjects.map((project) => (
              <a
                key={project.url}
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="group rounded-2xl border border-slate-700/60 surface-glass p-6 hover:border-amber-400/50 transition-all hover:-translate-y-0.5 flex flex-col justify-between gap-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-sky-300/85 mb-1.5">
                      {project.note}
                    </p>
                    <h4 className="text-lg font-medium text-slate-100 group-hover:text-amber-200 transition-colors">
                      {project.title}
                    </h4>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-amber-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                </div>
                <span className="font-mono text-xs text-slate-400">{project.displayUrl}</span>
              </a>
            ))}
          </div>
        </motion.div>

        {/* YouTube Tutorials & Playlists */}
        <motion.div {...revealProps} className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
              YouTube Tutorials &amp; Playlists
            </h3>
            <a
              href={links.youtube}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs text-amber-300 hover:text-amber-200 transition-colors"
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
                className="group rounded-2xl border border-slate-700/60 surface-glass p-6 hover:border-amber-400/50 transition-all hover:-translate-y-0.5 flex flex-col justify-between gap-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <PlayCircle className="h-5 w-5 text-amber-300 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400 mb-1.5">
                        YouTube Playlist
                      </p>
                      <h4 className="text-base sm:text-lg font-medium text-slate-100 group-hover:text-amber-200 transition-colors leading-snug">
                        {pl.label}
                      </h4>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-amber-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                </div>
                <span className="font-mono text-xs text-sky-300/85">Watch on YouTube</span>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
