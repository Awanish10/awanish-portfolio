import React from 'react';
import { Briefcase, Calendar, ExternalLink, MapPin } from 'lucide-react';
import { experiences } from '../data/resume';
import { useReveal } from '../hooks/useReveal';
import SectionHeading from './SectionHeading';

export default function Experience() {
  const [ref, visible] = useReveal();

  return (
    <section id="experience" className="py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Career Journey"
          title="7.5+ years of production engineering"
          description="Delivering scalable web platforms, secure cloud services, and high-stakes online examination systems."
        />

        <div
          ref={ref}
          className={`relative pl-6 sm:pl-10 space-y-8 reveal ${visible ? 'is-visible' : ''}`}
        >
          {/* Vertical timeline line */}
          <div
            className="absolute left-2 sm:left-3 top-2 bottom-2 w-px bg-gradient-to-b from-emerald-500/80 via-slate-300 dark:via-slate-700 to-transparent"
            aria-hidden="true"
          />

          {experiences.map((exp, idx) => (
            <article key={exp.company} className="relative">
              {/* Timeline dot */}
              <div
                className={`absolute -left-[21px] sm:-left-[33px] top-6 h-4 w-4 rounded-full border-2 ${
                  exp.current
                    ? 'bg-emerald-500 border-emerald-200 dark:border-surface-950 shadow-glow'
                    : 'bg-white dark:bg-surface-900 border-emerald-500/70'
                }`}
                aria-hidden="true"
              />

              <div className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white/85 dark:bg-surface-900/65 p-6 sm:p-7 hover:border-emerald-500/40 transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                      <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          Current
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600 dark:text-slate-300">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Briefcase className="h-3.5 w-3.5 text-emerald-500" />
                        {exp.company}
                      </span>
                      {exp.companyUrl && (
                        <a
                          href={exp.companyUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs text-emerald-600 dark:text-emerald-400 hover:underline"
                        >
                          {exp.companyLabel}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                        <MapPin className="h-3 w-3" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 md:text-right shrink-0">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-xs bg-slate-100 dark:bg-surface-800 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/80">
                      <Calendar className="h-3.5 w-3.5 text-emerald-500" />
                      {exp.period}
                    </span>
                    <span className="font-mono text-[11px] px-2.5 py-1.5 rounded-xl text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-surface-950/60 border border-slate-200/60 dark:border-slate-800">
                      {exp.duration}
                    </span>
                  </div>
                </div>

                {exp.clients && (
                  <div className="mb-4 flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Key Clients:
                    </span>
                    {exp.clients.map((client) => (
                      <span
                        key={client}
                        className="px-2.5 py-0.5 rounded-lg text-xs font-semibold bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/20"
                      >
                        {client}
                      </span>
                    ))}
                  </div>
                )}

                <ul className="space-y-2.5 mb-5">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li
                      key={`${idx}-${bIdx}`}
                      className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300/90 leading-relaxed"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-slate-100/80 dark:bg-surface-950/80 text-slate-600 dark:text-slate-400 border border-slate-200/70 dark:border-slate-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
