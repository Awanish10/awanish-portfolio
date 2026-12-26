import React from 'react';
import { ArrowUpRight, Github, Globe, Layers } from 'lucide-react';
import { profile, projects } from '../data/resume';
import { useReveal } from '../hooks/useReveal';
import SectionHeading from './SectionHeading';

export default function Projects() {
  const [ref, visible] = useReveal();

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 bg-slate-100/60 dark:bg-surface-900/35 border-y border-slate-200/70 dark:border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Selected Work"
          title="Live portals, platforms & web apps"
          description="Production systems shipped across government recruitment portals, enterprise ed-tech, and international client projects."
        />

        <div
          ref={ref}
          className={`grid md:grid-cols-2 lg:grid-cols-3 gap-5 reveal ${visible ? 'is-visible' : ''}`}
        >
          {projects.map((project) => (
            <a
              key={project.title}
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className={`group flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-surface-900/75 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${project.accentBorder} ${
                project.featured ? 'lg:col-span-1' : ''
              }`}
            >
              {/* Stylized Browser / Architecture Visual Header */}
              <div
                className={`relative h-36 bg-gradient-to-br ${project.gradient} p-4 flex flex-col justify-between border-b border-slate-200/60 dark:border-slate-800/70 overflow-hidden`}
              >
                <div className="absolute inset-0 bg-grid-pattern opacity-70" />
                <div className="relative flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-wider px-2 py-0.5 rounded-md bg-white/80 dark:bg-surface-950/75 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700/70">
                    {project.code}
                  </span>
                  <span className="h-8 w-8 rounded-full bg-white/85 dark:bg-surface-950/80 border border-slate-200/70 dark:border-slate-700/70 flex items-center justify-center text-slate-700 dark:text-slate-200 group-hover:bg-emerald-500 group-hover:text-white group-hover:border-emerald-500 transition-all">
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                {/* Mini URL Bar */}
                <div className="relative flex items-center gap-2 rounded-lg bg-white/85 dark:bg-surface-950/80 backdrop-blur-sm border border-slate-200/80 dark:border-slate-700/70 px-3 py-1.5">
                  <Globe className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  <span className="font-mono text-[11px] text-slate-700 dark:text-slate-300 truncate">
                    {project.displayUrl}
                  </span>
                </div>
              </div>

              {/* Card Content */}
              <div className="flex flex-col flex-1 p-5 sm:p-6">
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2">
                  <Layers className="h-3 w-3" />
                  {project.category}
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                  {project.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] px-2 py-1 rounded-md bg-slate-100 dark:bg-surface-950/70 text-slate-600 dark:text-slate-400 border border-slate-200/60 dark:border-slate-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}

          {/* GitHub CTA Card */}
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col justify-between rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white/50 dark:bg-surface-900/40 p-6 hover:border-emerald-500/60 hover:bg-emerald-500/5 transition-all duration-300"
          >
            <div>
              <div className="h-12 w-12 rounded-2xl bg-slate-900 dark:bg-surface-800 text-white flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                <Github className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-2">
                Explore more on GitHub
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Check out my repositories, experiments, and personal web projects on{' '}
                <span className="font-mono text-emerald-600 dark:text-emerald-400">
                  {profile.githubHandle}
                </span>
                .
              </p>
            </div>

            <div className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <span>Visit GitHub Profile</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
