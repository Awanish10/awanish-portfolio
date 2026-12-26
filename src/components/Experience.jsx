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
          {/* Monochrome timeline line */}
          <div
            className="absolute left-2 sm:left-3 top-2 bottom-2 w-px bg-neutral-300 dark:bg-neutral-800"
            aria-hidden="true"
          />

          {experiences.map((exp, idx) => (
            <article key={exp.company} className="relative">
              {/* Timeline dot */}
              <div
                className={`absolute -left-[21px] sm:-left-[33px] top-6 h-4 w-4 rounded-full border-2 ${
                  exp.current
                    ? 'bg-black dark:bg-white border-black dark:border-white'
                    : 'bg-white dark:bg-surface-950 border-black dark:border-white'
                }`}
                aria-hidden="true"
              />

              <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-surface-900 p-6 sm:p-7 hover:border-black dark:hover:border-white transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                      <h3 className="font-display text-xl font-bold text-black dark:text-white">
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-black text-white dark:bg-white dark:text-black">
                          Current
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-neutral-700 dark:text-neutral-300">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Briefcase className="h-3.5 w-3.5" />
                        {exp.company}
                      </span>
                      {exp.companyUrl && (
                        <a
                          href={exp.companyUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs text-black dark:text-white underline underline-offset-4 hover:opacity-70"
                        >
                          {exp.companyLabel}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      <span className="inline-flex items-center gap-1 text-xs text-neutral-500 dark:text-neutral-400">
                        <MapPin className="h-3 w-3" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 md:text-right shrink-0">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-xs bg-neutral-100 dark:bg-neutral-800 text-black dark:text-white border border-neutral-200 dark:border-neutral-700">
                      <Calendar className="h-3.5 w-3.5" />
                      {exp.period}
                    </span>
                    <span className="font-mono text-[11px] px-2.5 py-1.5 rounded-lg text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-800">
                      {exp.duration}
                    </span>
                  </div>
                </div>

                {exp.clients && (
                  <div className="mb-4 flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      Key Clients:
                    </span>
                    {exp.clients.map((client) => (
                      <span
                        key={client}
                        className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-neutral-900 text-white dark:bg-white dark:text-black"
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
                      className="flex items-start gap-3 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-black dark:bg-white shrink-0"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-neutral-200 dark:border-neutral-800">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-neutral-50 dark:bg-black text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-800"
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
