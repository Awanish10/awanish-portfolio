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
      className="py-20 sm:py-24 bg-neutral-50 dark:bg-surface-900/50 border-y border-neutral-200 dark:border-neutral-800"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <SectionHeading
              eyebrow="Technical Stack"
              title="Tools & technologies I ship with"
              description="Battle-tested across backend APIs, cloud infrastructure, relational & NoSQL databases, and CI/CD pipelines."
            />
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 -mt-6 md:mt-0 md:mb-12">
            <button
              onClick={() => setSelected('all')}
              className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-all border ${
                selected === 'all'
                  ? 'bg-black dark:bg-white text-white dark:text-black border-black dark:border-white font-semibold'
                  : 'bg-white dark:bg-surface-950 text-neutral-600 dark:text-neutral-400 border-neutral-300 dark:border-neutral-700 hover:border-black dark:hover:border-white'
              }`}
            >
              All ({skillCategories.reduce((acc, c) => acc + c.items.length, 0)})
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelected(cat.id)}
                className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-all border ${
                  selected === cat.id
                    ? 'bg-black dark:bg-white text-white dark:text-black border-black dark:border-white font-semibold'
                    : 'bg-white dark:bg-surface-950 text-neutral-600 dark:text-neutral-400 border-neutral-300 dark:border-neutral-700 hover:border-black dark:hover:border-white'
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
                className={`rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black p-6 transition-all hover:border-black dark:hover:border-white ${
                  isWide ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-10 w-10 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 text-black dark:text-white flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-base text-black dark:text-white">
                      {cat.label}
                    </h3>
                    <p className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
                      {cat.items.length} technologies
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-md text-xs font-medium bg-neutral-50 dark:bg-surface-900 text-neutral-800 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-800 hover:bg-black hover:text-white hover:border-black dark:hover:bg-white dark:hover:text-black dark:hover:border-white transition-colors cursor-default"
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
