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

const accentStyles = {
  emerald: {
    icon: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    pill: 'hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-700 dark:hover:text-emerald-300',
  },
  cyan: {
    icon: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20',
    pill: 'hover:border-cyan-500/40 hover:bg-cyan-500/10 hover:text-cyan-700 dark:hover:text-cyan-300',
  },
  amber: {
    icon: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    pill: 'hover:border-amber-500/40 hover:bg-amber-500/10 hover:text-amber-700 dark:hover:text-amber-300',
  },
  sky: {
    icon: 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20',
    pill: 'hover:border-sky-500/40 hover:bg-sky-500/10 hover:text-sky-700 dark:hover:text-sky-300',
  },
  teal: {
    icon: 'bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20',
    pill: 'hover:border-teal-500/40 hover:bg-teal-500/10 hover:text-teal-700 dark:hover:text-teal-300',
  },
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
      className="py-20 sm:py-24 bg-slate-100/60 dark:bg-surface-900/35 border-y border-slate-200/70 dark:border-slate-800/70"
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
              className={`px-3 py-1.5 rounded-xl font-mono text-xs transition-all border ${
                selected === 'all'
                  ? 'bg-slate-900 dark:bg-emerald-500 text-white dark:text-surface-950 border-slate-900 dark:border-emerald-500 font-semibold'
                  : 'bg-white dark:bg-surface-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:border-emerald-500/40'
              }`}
            >
              All ({skillCategories.reduce((acc, c) => acc + c.items.length, 0)})
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelected(cat.id)}
                className={`px-3 py-1.5 rounded-xl font-mono text-xs transition-all border ${
                  selected === cat.id
                    ? 'bg-slate-900 dark:bg-emerald-500 text-white dark:text-surface-950 border-slate-900 dark:border-emerald-500 font-semibold'
                    : 'bg-white dark:bg-surface-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:border-emerald-500/40'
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
            const style = accentStyles[cat.accent] || accentStyles.emerald;
            const isWide = selected === 'all' && cat.id === 'aws';

            return (
              <div
                key={cat.id}
                className={`rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-surface-900/75 p-6 transition-all hover:border-slate-300 dark:hover:border-slate-700 ${
                  isWide ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`h-10 w-10 rounded-xl border flex items-center justify-center ${style.icon}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-base text-slate-900 dark:text-white">
                        {cat.label}
                      </h3>
                      <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        {cat.items.length} technologies
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-50 dark:bg-surface-950/70 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-800 transition-colors cursor-default ${style.pill}`}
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
