import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { profile, projects } from '../data/resume';
import { useReveal } from '../hooks/useReveal';
import SectionHeading from './SectionHeading';

export default function Projects() {
  const [ref, visible] = useReveal();

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 bg-zinc-50/60 dark:bg-zinc-900/30 border-b border-zinc-200 dark:border-zinc-800"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        <SectionHeading
          number="02 / Selected Work"
          title="Production Systems & Live Portals"
          description="Publicly accessible portals, SaaS platforms, and web applications delivered in production."
        />

        <div
          ref={ref}
          className={`border-t border-zinc-200 dark:border-zinc-800 divide-y divide-zinc-200 dark:divide-zinc-800 reveal ${
            visible ? 'is-visible' : ''
          }`}
        >
          {projects.map((project) => (
            <a
              key={project.title}
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="group py-7 grid md:grid-cols-12 gap-4 md:gap-8 items-start hover:bg-white dark:hover:bg-zinc-950/60 -mx-3 px-3 transition-colors"
            >
              <div className="md:col-span-1 font-mono text-xs text-zinc-400 dark:text-zinc-500 pt-1">
                {project.index}
              </div>

              <div className="md:col-span-4 space-y-1">
                <h3 className="text-base sm:text-lg font-semibold text-zinc-950 dark:text-zinc-50 group-hover:underline underline-offset-4">
                  {project.title}
                </h3>
                <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {project.type}
                </div>
              </div>

              <div className="md:col-span-5 space-y-2.5">
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {project.scope}
                </p>
                <div className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  {project.highlights.join(' · ')}
                </div>
              </div>

              <div className="md:col-span-2 flex md:justify-end items-center gap-1 font-mono text-xs text-zinc-700 dark:text-zinc-300 group-hover:text-zinc-950 dark:group-hover:text-zinc-50 pt-0.5">
                <span className="truncate md:max-w-[120px]">{project.displayUrl.replace(/\/.*$/, '')}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </a>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Additional repositories and personal engineering projects are published on GitHub.
          </p>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-zinc-950 dark:text-zinc-50 underline underline-offset-4 hover:opacity-75 shrink-0"
          >
            {profile.githubHandle}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
