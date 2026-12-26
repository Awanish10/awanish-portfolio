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
      className="py-20 sm:py-24 bg-neutral-50 dark:bg-surface-900/50 border-y border-neutral-200 dark:border-neutral-800"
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
          {projects.map((project) => {
            const isInverted = Boolean(project.darkHeader);
            return (
              <a
                key={project.title}
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className={`group flex flex-col rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-sharp dark:hover:shadow-sharp-dark ${project.accentBorder}`}
              >
                {/* Monochrome Browser Header */}
                <div
                  className={`relative h-36 bg-gradient-to-br ${project.gradient} p-4 flex flex-col justify-between border-b border-neutral-200 dark:border-neutral-800 overflow-hidden`}
                >
                  <div
                    className={`absolute inset-0 ${
                      isInverted ? 'opacity-20' : 'bg-grid-pattern opacity-60'
                    }`}
                  />
                  <div className="relative flex items-center justify-between">
                    <span
                      className={`font-mono text-[10px] tracking-wider px-2 py-0.5 rounded border ${
                        isInverted
                          ? 'bg-white/10 text-white border-white/25 dark:bg-black/10 dark:text-black dark:border-black/25'
                          : 'bg-white text-black border-neutral-300 dark:bg-black dark:text-white dark:border-neutral-700'
                      }`}
                    >
                      {project.code}
                    </span>
                    <span
                      className={`h-8 w-8 rounded-full border flex items-center justify-center transition-all ${
                        isInverted
                          ? 'bg-white text-black border-white dark:bg-black dark:text-white dark:border-black'
                          : 'bg-white text-black border-neutral-300 group-hover:bg-black group-hover:text-white group-hover:border-black dark:bg-black dark:text-white dark:border-neutral-700 dark:group-hover:bg-white dark:group-hover:text-black dark:group-hover:border-white'
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  {/* Mini URL Bar */}
                  <div
                    className={`relative flex items-center gap-2 rounded-lg border px-3 py-1.5 ${
                      isInverted
                        ? 'bg-white/10 border-white/25 text-white dark:bg-black/10 dark:border-black/25 dark:text-black'
                        : 'bg-white border-neutral-300 text-neutral-800 dark:bg-black dark:border-neutral-700 dark:text-neutral-200'
                    }`}
                  >
                    <Globe className="h-3.5 w-3.5 shrink-0 opacity-80" />
                    <span className="font-mono text-[11px] truncate">{project.displayUrl}</span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="flex flex-col flex-1 p-5 sm:p-6">
                  <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-2">
                    <Layers className="h-3 w-3" />
                    {project.category}
                  </div>
                  <h3 className="font-display text-lg font-bold text-black dark:text-white mb-2 group-hover:underline underline-offset-4">
                    {project.title}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-5 flex-1">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-neutral-200 dark:border-neutral-800">
                    {project.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] px-2 py-1 rounded bg-neutral-100 dark:bg-surface-900 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-800"
                      >
                        {tag}
                      </span>
                    ))}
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
            className="group flex flex-col justify-between rounded-2xl border border-dashed border-neutral-400 dark:border-neutral-700 bg-white dark:bg-black p-6 hover:border-black dark:hover:border-white hover:bg-neutral-50 dark:hover:bg-surface-900 transition-all duration-300"
          >
            <div>
              <div className="h-12 w-12 rounded-xl bg-black dark:bg-white text-white dark:text-black flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                <Github className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl font-bold text-black dark:text-white mb-2">
                Explore more on GitHub
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Check out my repositories, experiments, and personal web projects on{' '}
                <span className="font-mono text-black dark:text-white underline underline-offset-4">
                  {profile.githubHandle}
                </span>
                .
              </p>
            </div>

            <div className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-semibold text-black dark:text-white">
              <span>Visit GitHub Profile</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
