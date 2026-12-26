import React, { useState } from 'react';
import { Briefcase, Calendar, ChevronDown, ChevronUp, ExternalLink, MapPin } from 'lucide-react';
import { experiences } from '../data/resume';
import { useReveal } from '../hooks/useReveal';
import SectionHeading from './SectionHeading';

const INITIAL_BULLETS = 3;

export default function Experience() {
  const [expanded, setExpanded] = useState({});
  const [ref, visible] = useReveal();

  const toggleExpand = (company) =>
    setExpanded((prev) => ({ ...prev, [company]: !prev[company] }));

  return (
    <section id="experience" className="py-20 sm:py-24 bg-white dark:bg-surface-900/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Experience"
          title="7.5+ years across real production teams"
          description="Quick highlights shown up front—expand any role to see full responsibilities."
        />

        <div
          ref={ref}
          className={`relative pl-6 sm:pl-10 space-y-6 reveal ${visible ? 'is-visible' : ''}`}
        >
          {/* Subtle timeline line */}
          <div
            className="absolute left-2 sm:left-3 top-3 bottom-3 w-px bg-neutral-200 dark:bg-neutral-800"
            aria-hidden="true"
          />

          {experiences.map((exp, idx) => {
            const isOpen = Boolean(expanded[exp.company]);
            const hasMore = exp.bullets.length > INITIAL_BULLETS;
            const visibleBullets = isOpen ? exp.bullets : exp.bullets.slice(0, INITIAL_BULLETS);

            return (
              <article key={exp.company} className="relative">
                {/* Timeline dot */}
                <div
                  className={`absolute -left-[21px] sm:-left-[33px] top-7 h-4 w-4 rounded-full border-2 ${
                    exp.current
                      ? 'bg-black dark:bg-white border-white dark:border-surface-950 ring-2 ring-black dark:ring-white'
                      : 'bg-white dark:bg-surface-950 border-neutral-400 dark:border-neutral-600'
                  }`}
                  aria-hidden="true"
                />

                <div className="rounded-3xl border border-neutral-200/90 dark:border-neutral-800 bg-[#fafafa] dark:bg-surface-900 p-6 sm:p-7 card-elevated transition-all">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                        <h3 className="font-display text-xl font-bold text-black dark:text-white">
                          {exp.role}
                        </h3>
                        {exp.current && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-black text-white dark:bg-white dark:text-black">
                            Present
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-neutral-600 dark:text-neutral-300">
                        <span className="inline-flex items-center gap-1.5 font-medium text-neutral-900 dark:text-white">
                          <Briefcase className="h-3.5 w-3.5" />
                          {exp.company}
                        </span>
                        {exp.companyUrl && (
                          <a
                            href={exp.companyUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-neutral-700 dark:text-neutral-300 underline underline-offset-4 hover:text-black dark:hover:text-white"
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

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white dark:bg-black text-black dark:text-white border border-neutral-200 dark:border-neutral-800">
                        <Calendar className="h-3.5 w-3.5" />
                        {exp.period}
                      </span>
                      <span className="text-xs px-2.5 py-1.5 rounded-full text-neutral-500 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-800">
                        {exp.duration}
                      </span>
                    </div>
                  </div>

                  {exp.clients && (
                    <div className="mb-4 flex flex-wrap items-center gap-2">
                      <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                        Notable clients:
                      </span>
                      {exp.clients.map((client) => (
                        <span
                          key={client}
                          className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-black text-white dark:bg-white dark:text-black"
                        >
                          {client}
                        </span>
                      ))}
                    </div>
                  )}

                  <ul className="space-y-2.5 mb-4">
                    {visibleBullets.map((bullet, bIdx) => (
                      <li
                        key={`${idx}-${bIdx}`}
                        className="flex items-start gap-3 text-sm sm:text-[15px] text-neutral-700 dark:text-neutral-300 leading-relaxed"
                      >
                        <span
                          className="mt-2.5 h-1.5 w-1.5 rounded-full bg-black dark:bg-white shrink-0"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {hasMore && (
                    <button
                      onClick={() => toggleExpand(exp.company)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-black dark:text-white px-3 py-1.5 rounded-full bg-white dark:bg-black border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors mb-4"
                    >
                      {isOpen ? (
                        <>
                          <span>Show less</span>
                          <ChevronUp className="h-3.5 w-3.5" />
                        </>
                      ) : (
                        <>
                          <span>Show {exp.bullets.length - INITIAL_BULLETS} more details</span>
                          <ChevronDown className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>
                  )}

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-neutral-200/80 dark:border-neutral-800">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-1 rounded-full bg-white dark:bg-black text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
