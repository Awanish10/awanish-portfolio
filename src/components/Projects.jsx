import React, { useState } from 'react';
import { ArrowUpRight, Github, Globe, Layers } from 'lucide-react';
import { profile, projects } from '../data/resume';
import { useReveal } from '../hooks/useReveal';
import SectionHeading from './SectionHeading';

const filterOptions = [
  { id: 'all', label: 'All Projects' },
  { id: 'enterprise', label: 'Portals & Enterprise' },
  { id: 'web', label: 'Web Apps & Tools' },
];

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const [ref, visible] = useReveal();

  const filteredProjects = projects.filter((p) => {
    if (filter === 'all') return true;
    if (filter === 'enterprise') return p.featured;
    return !p.featured;
  });

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 bg-[#fafafa] dark:bg-surface-950 border-y border-neutral-200/80 dark:border-neutral-800"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <SectionHeading
              eyebrow="Selected Work"
              title="Live websites & portals"
              description="Click any card to visit the live production project."
            />
          </div>

          <div className="flex flex-wrap gap-2 -mt-6 md:mt-0 md:mb-12">
            {filterOptions.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setFilter(opt.id)}
                className={`px-3.5 py-2 rounded-full text-xs font-medium transition-all border ${
                  filter === opt.id
                    ? 'bg-black dark:bg-white text-white dark:text-black border-black dark:border-white shadow-sm'
                    : 'bg-white dark:bg-surface-900 text-neutral-600 dark:text-neutral-400 border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div
          ref={ref}
          className={`grid md:grid-cols-2 lg:grid-cols-3 gap-5 reveal ${visible ? 'is-visible' : ''}`}
        >
          {filteredProjects.map((project) => {
            const isInverted = Boolean(project.darkHeader);
            return (
              <a
                key={project.title}
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col rounded-3xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-surface-900 overflow-hidden card-elevated transition-all duration-300 hover:-translate-y-1 hover:border-black dark:hover:border-white"
              >
                {/* Clean Mini-Browser Visual Mockup */}
                <div
                  className={`relative h-44 bg-gradient-to-br ${project.gradient} p-4 flex flex-col justify-between border-b border-neutral-200/80 dark:border-neutral-800 overflow-hidden`}
                >
                  <div
                    className={`absolute inset-0 ${
                      isInverted ? 'opacity-15' : 'bg-grid-pattern opacity-60'
                    }`}
                  />

                  {/* Top Mini Browser Bar */}
                  <div
                    className={`relative flex items-center gap-2 rounded-xl border px-3 py-2 backdrop-blur-sm ${
                      isInverted
                        ? 'bg-white/10 border-white/20 text-white dark:bg-black/10 dark:border-black/20 dark:text-black'
                        : 'bg-white/95 border-neutral-200 text-neutral-700 dark:bg-black/85 dark:border-neutral-700 dark:text-neutral-200'
                    }`}
                  >
                    <div className="flex items-center gap-1 shrink-0">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isInverted
                            ? 'bg-white/70 dark:bg-black/70'
                            : 'bg-neutral-300 dark:bg-neutral-600'
                        }`}
                      />
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isInverted
                            ? 'bg-white/40 dark:bg-black/40'
                            : 'bg-neutral-200 dark:bg-neutral-700'
                        }`}
                      />
                    </div>
                    <Globe className="h-3 w-3 shrink-0 opacity-70" />
                    <span className="font-mono text-[10px] truncate flex-1">
                      {project.displayUrl}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>

                  {/* Minimalist UI Wireframe Preview */}
                  <div
                    className={`relative rounded-xl border p-3.5 space-y-2 transition-transform duration-300 group-hover:scale-[1.02] ${
                      isInverted
                        ? 'bg-white/10 border-white/20 dark:bg-black/10 dark:border-black/20'
                        : 'bg-white/90 border-neutral-200/90 dark:bg-black/70 dark:border-neutral-700/80'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`h-2.5 w-24 rounded-full ${
                          isInverted
                            ? 'bg-white/80 dark:bg-black/80'
                            : 'bg-neutral-800 dark:bg-neutral-200'
                        }`}
                      />
                      <span
                        className={`font-mono text-[9px] px-1.5 py-0.5 rounded ${
                          isInverted
                            ? 'bg-white text-black dark:bg-black dark:text-white font-semibold'
                            : 'bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300'
                        }`}
                      >
                        LIVE
                      </span>
                    </div>
                    <div
                      className={`h-2 w-full rounded-full ${
                        isInverted
                          ? 'bg-white/25 dark:bg-black/25'
                          : 'bg-neutral-200 dark:bg-neutral-800'
                      }`}
                    />
                    <div className="grid grid-cols-3 gap-2 pt-1">
                      {[1, 2, 3].map((box) => (
                        <div
                          key={box}
                          className={`h-5 rounded-md ${
                            isInverted
                              ? 'bg-white/15 dark:bg-black/15'
                              : 'bg-neutral-100 dark:bg-neutral-800/90'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="flex flex-col flex-1 p-6">
                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-2">
                    <Layers className="h-3.5 w-3.5" />
                    {project.category}
                  </div>
                  <h3 className="font-display text-lg font-bold text-black dark:text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-5 flex-1">
                    {project.description}
                  </p>

                  <div className="flex items-center justify-between gap-2 pt-4 border-t border-neutral-100 dark:border-neutral-800">
                    <div className="flex flex-wrap gap-1.5">
                      {project.highlights.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-neutral-100 dark:bg-black text-neutral-700 dark:text-neutral-300 border border-neutral-200/80 dark:border-neutral-800"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-black dark:text-white shrink-0">
                      Visit
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </a>
            );
          })}

          {/* GitHub CTA Card */}
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col justify-between rounded-3xl border border-dashed border-neutral-300 dark:border-neutral-700 bg-white dark:bg-surface-900 p-7 hover:border-black dark:hover:border-white card-elevated transition-all duration-300"
          >
            <div>
              <div className="h-12 w-12 rounded-2xl bg-black dark:bg-white text-white dark:text-black flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                <Github className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl font-bold text-black dark:text-white mb-2">
                See more on GitHub
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Explore source code, web apps, and experiments on{' '}
                <span className="font-medium text-black dark:text-white underline underline-offset-4">
                  {profile.githubHandle}
                </span>
                .
              </p>
            </div>

            <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-black dark:text-white">
              <span>Open GitHub</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
