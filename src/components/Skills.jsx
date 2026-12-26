import React from 'react';
import { skillMatrix } from '../data/resume';
import { useReveal } from '../hooks/useReveal';
import SectionHeading from './SectionHeading';

export default function Skills() {
  const [ref, visible] = useReveal();

  return (
    <section
      id="skills"
      className="py-20 sm:py-24 bg-zinc-50/60 dark:bg-zinc-900/30 border-b border-zinc-200 dark:border-zinc-800"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        <SectionHeading
          number="04 / Capabilities"
          title="Technical Skills Matrix"
          description="Structured overview of languages, frameworks, databases, cloud infrastructure, and delivery tooling."
        />

        <div
          ref={ref}
          className={`border-t border-zinc-200 dark:border-zinc-800 divide-y divide-zinc-200 dark:divide-zinc-800 reveal ${
            visible ? 'is-visible' : ''
          }`}
        >
          {skillMatrix.map((row) => (
            <div key={row.group} className="py-5 grid sm:grid-cols-12 gap-2 sm:gap-8 items-baseline">
              <div className="sm:col-span-4 font-mono text-xs uppercase tracking-[0.12em] text-zinc-500 dark:text-zinc-400">
                {row.group}
              </div>
              <div className="sm:col-span-8 text-sm sm:text-[15px] text-zinc-950 dark:text-zinc-100 leading-relaxed">
                {row.items}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
