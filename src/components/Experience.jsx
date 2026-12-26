import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { experiences } from '../data/resume';
import { useReveal } from '../hooks/useReveal';
import SectionHeading from './SectionHeading';

export default function Experience() {
  const [ref, visible] = useReveal();

  return (
    <section
      id="experience"
      className="py-20 sm:py-24 border-b border-zinc-200 dark:border-zinc-800"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        <SectionHeading
          number="01 / Career"
          title="Professional Experience"
          description="Chronological record of production engineering roles, system ownership, and delivered outcomes."
        />

        <div
          ref={ref}
          className={`divide-y divide-zinc-200 dark:divide-zinc-800 border-t border-zinc-200 dark:border-zinc-800 reveal ${
            visible ? 'is-visible' : ''
          }`}
        >
          {experiences.map((exp) => (
            <article key={exp.company} className="py-10 grid md:grid-cols-12 gap-6 md:gap-10">
              {/* Left Metadata Column */}
              <div className="md:col-span-4 space-y-1.5">
                <div className="font-mono text-xs text-zinc-950 dark:text-zinc-50 font-medium">
                  {exp.period}
                </div>
                <div className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  {exp.duration} · {exp.location}
                </div>
                <div className="pt-2">
                  <div className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                    {exp.company}
                  </div>
                  {exp.companyUrl && (
                    <a
                      href={exp.companyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-50 underline underline-offset-4 mt-0.5"
                    >
                      {exp.companyLabel}
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
                {exp.current && (
                  <div className="pt-2">
                    <span className="inline-block font-mono text-[10px] uppercase tracking-[0.14em] px-2 py-0.5 border border-zinc-950 dark:border-zinc-50 text-zinc-950 dark:text-zinc-50">
                      Current Role
                    </span>
                  </div>
                )}
              </div>

              {/* Right Content Column */}
              <div className="md:col-span-8 space-y-4">
                <h3 className="text-xl font-semibold text-zinc-950 dark:text-zinc-50">
                  {exp.role}
                </h3>

                {exp.clients && (
                  <p className="text-xs font-mono text-zinc-600 dark:text-zinc-400 border-l-2 border-zinc-950 dark:border-zinc-50 pl-3">
                    Enterprise Clients: <span className="text-zinc-950 dark:text-zinc-50 font-medium">{exp.clients.join(' · ')}</span>
                  </p>
                )}

                <ul className="space-y-3 pt-1">
                  {exp.bullets.map((b) => (
                    <li
                      key={b.lead}
                      className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed flex gap-3"
                    >
                      <span
                        className="mt-2 h-1 w-1 rounded-full bg-zinc-400 dark:bg-zinc-600 shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="font-medium text-zinc-950 dark:text-zinc-50">
                          {b.lead}:
                        </strong>{' '}
                        {b.text}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400 pt-3 border-t border-zinc-100 dark:border-zinc-900 leading-relaxed">
                  {exp.stack.join(' · ')}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
