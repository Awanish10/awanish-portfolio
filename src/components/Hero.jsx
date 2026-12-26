import React from 'react';
import { ArrowUpRight, Download, Mail, Phone } from 'lucide-react';
import { profile } from '../data/resume';

export default function Hero() {
  return (
    <section id="home" className="pt-28 pb-16 sm:pt-36 sm:pb-20 border-b border-zinc-200 dark:border-zinc-800">
      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Executive Intro */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
              <span>{profile.title}</span>
              <span aria-hidden="true">·</span>
              <span>{profile.specialty}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 leading-[1.08]">
              {profile.name}
            </h1>

            <p className="text-lg sm:text-xl font-normal text-zinc-700 dark:text-zinc-300 leading-relaxed max-w-2xl">
              Architecting reliable Node.js backends, high-concurrency APIs, and AWS cloud systems—proven across platforms serving{' '}
              <span className="text-zinc-950 dark:text-zinc-50 font-medium underline decoration-zinc-300 dark:decoration-zinc-700 underline-offset-4">
                300,000+ examination candidates
              </span>
              .
            </p>

            <p className="text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-400 leading-[1.75] max-w-2xl">
              {profile.summary}
            </p>

            {/* Clean Action Row */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={profile.resumePath}
                download="Awanish_Mishra_Resume.pdf"
                className="inline-flex items-center gap-2 h-11 px-5 text-sm font-medium bg-zinc-950 hover:bg-zinc-800 dark:bg-zinc-50 dark:hover:bg-zinc-200 text-white dark:text-zinc-950 transition-colors"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>

              <a
                href="#experience"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 h-11 px-5 text-sm font-medium border border-zinc-300 dark:border-zinc-700 text-zinc-950 dark:text-zinc-50 hover:border-zinc-950 dark:hover:border-zinc-50 transition-colors"
              >
                <span>View Experience</span>
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 h-11 px-3 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-zinc-50 underline underline-offset-4 decoration-zinc-300 dark:decoration-zinc-700 transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Subtle Direct Contact Line */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-4 text-xs font-mono text-zinc-500 dark:text-zinc-400">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors"
              >
                <Mail className="h-3.5 w-3.5" />
                {profile.email}
              </a>
              <a
                href={`tel:${profile.phoneHref}`}
                className="inline-flex items-center gap-1.5 hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors"
              >
                <Phone className="h-3.5 w-3.5" />
                {profile.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Right Executive Dossier Table */}
          <aside className="lg:col-span-4 border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40">
            <div className="px-5 py-3 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                Candidate Profile
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-zinc-900 dark:text-zinc-100">
                <span className="h-1.5 w-1.5 rounded-full bg-zinc-950 dark:bg-zinc-50" />
                Active
              </span>
            </div>
            <dl className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {profile.dossier.map((item) => (
                <div key={item.label} className="px-5 py-3.5">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
                    {item.label}
                  </dt>
                  <dd className="text-sm font-medium text-zinc-950 dark:text-zinc-100 mt-0.5">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>

        {/* Horizontal Metrics Ledger */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-l border-zinc-200 dark:border-zinc-800 mt-14">
          {profile.metrics.map((metric) => (
            <div
              key={metric.unit}
              className="border-r border-b border-zinc-200 dark:border-zinc-800 p-5 sm:p-6 bg-white dark:bg-zinc-950"
            >
              <div className="flex items-baseline gap-2">
                <span className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                  {metric.value}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {metric.unit}
                </span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed mt-2">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
