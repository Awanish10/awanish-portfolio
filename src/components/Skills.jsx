import React, { useState } from 'react';
import { Cloud, Code2, Cpu, Database, Wrench } from 'lucide-react';
import { skillCategories } from '../data/resume';
import { useReveal } from '../hooks/useReveal';
import SectionHeading from './SectionHeading';

const iconMap = {
  'languages-frameworks': Code2,
  databases: Database,
  aws: Cloud,
  devops: Wrench,
  'ai-tools': Cpu,
};

const categoryHints = {
  'languages-frameworks': 'Building APIs, backend services & responsive UIs',
  databases: 'Schema design, query tuning & bulk data imports',
  aws: 'Scalable serverless compute, storage, security & monitoring',
  devops: 'Automated releases, IaC & cloud operations',
  'ai-tools': 'Faster coding, debugging & review workflows',
};

export default function Skills() {
  const [selected, setSelected] = useState('all');
  const [ref, visible] = useReveal();

  const visibleCategories =
    selected === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selected);

  return (
    <section
      id="skills"
      className="py-20 sm:py-24 bg-[#fafafa] dark:bg-surface-950 border-y border-neutral-200/80 dark:border-neutral-800"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <SectionHeading
              eyebrow="Skills & Tools"
              title="Technologies I work with daily"
              description="Tap any category below to quickly filter the stack."
            />
          </div>

          {/* Friendly Pill Filters */}
          <div className="flex flex-wrap gap-2 -mt-6 md:mt-0 md:mb-12">
            <button
              onClick={() => setSelected('all')}
              className={`px-3.5 py-2 rounded-full text-xs font-medium transition-all border ${
                selected === 'all'
                  ? 'bg-black dark:bg-white text-white dark:text-black border-black dark:border-white shadow-sm'
                  : 'bg-white dark:bg-surface-900 text-neutral-600 dark:text-neutral-400 border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600'
              }`}
            >
              All ({skillCategories.reduce((acc, c) => acc + c.items.length, 0)})
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelected(cat.id)}
                className={`px-3.5 py-2 rounded-full text-xs font-medium transition-all border ${
                  selected === cat.id
                    ? 'bg-black dark:bg-white text-white dark:text-black border-black dark:border-white shadow-sm'
                    : 'bg-white dark:bg-surface-900 text-neutral-600 dark:text-neutral-400 border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600'
                }`}
              >
                {cat.shortLabel}
              </button>
            ))}
          </div>
        </div>

        <div
          ref={ref}
          className={`grid gap-5 reveal ${visible ? 'is-visible' : ''} ${
            selected === 'all' ? 'md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1 max-w-3xl'
          }`}
        >
          {visibleCategories.map((cat) => {
            const Icon = iconMap[cat.id] || Code2;
            const isWide = selected === 'all' && cat.id === 'aws';

            return (
              <div
                key={cat.id}
                className={`rounded-3xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-surface-900 p-6 card-elevated transition-all ${
                  isWide ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="flex items-start gap-3.5 mb-5">
                  <div className="h-11 w-11 rounded-2xl bg-neutral-100 dark:bg-neutral-800 text-black dark:text-white flex items-center justify-center shrink-0">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base text-black dark:text-white">
                      {cat.label}
                    </h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                      {categoryHints[cat.id]}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-full text-xs font-medium bg-neutral-100/80 dark:bg-black text-neutral-800 dark:text-neutral-200 border border-neutral-200/80 dark:border-neutral-800 hover:bg-black hover:text-white hover:border-black dark:hover:bg-white dark:hover:text-black dark:hover:border-white transition-colors cursor-default"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
