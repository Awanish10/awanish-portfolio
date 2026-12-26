import React, { useState } from 'react';
import {
  ArrowDownRight,
  Download,
  Github,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { profile, terminalTabs } from '../data/resume';

export default function Hero() {
  const [activeTabId, setActiveTabId] = useState(terminalTabs[0].id);
  const currentTab = terminalTabs.find((t) => t.id === activeTabId) || terminalTabs[0];

  return (
    <section id="home" className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden">
      {/* Subtle monochrome dot grid */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_70%_60%_at_50%_25%,black_25%,transparent_100%)]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6 animate-fadeInUp">
            {/* Status & Location Pills */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-black text-white dark:bg-white dark:text-black">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white dark:bg-black opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white dark:bg-black" />
                </span>
                Available for Backend & Cloud Roles
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono text-neutral-700 dark:text-neutral-300 bg-neutral-100 dark:bg-surface-900 border border-neutral-300 dark:border-neutral-700">
                <MapPin className="h-3 w-3" />
                {profile.location}
              </span>
            </div>

            {/* Name & Role */}
            <div className="space-y-2.5">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-black dark:text-white leading-[1.06]">
                {profile.name}
                <span className="text-neutral-400 dark:text-neutral-500">.</span>
              </h1>
              <p className="font-display text-xl sm:text-2xl font-medium text-neutral-700 dark:text-neutral-300">
                {profile.title} — {profile.subtitle}
              </p>
            </div>

            {/* Summary */}
            <p className="text-base sm:text-[17px] text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl">
              {profile.summary}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg font-semibold text-sm bg-black hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-black transition-all shadow-sharp dark:shadow-sharp-dark"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={profile.resumePath}
                download="Awanish_Mishra_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg font-semibold text-sm bg-white dark:bg-surface-900 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-black dark:text-white border border-black dark:border-white/80 transition-all"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>

              <div className="flex items-center gap-2 sm:ml-2">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="h-11 w-11 inline-flex items-center justify-center rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-surface-900 text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black hover:border-black dark:hover:border-white transition-colors"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Send email"
                  className="h-11 w-11 inline-flex items-center justify-center rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-surface-900 text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black hover:border-black dark:hover:border-white transition-colors"
                >
                  <Mail className="h-4 w-4" />
                </a>
                <a
                  href={`tel:${profile.phoneHref}`}
                  aria-label="Call Awanish Mishra"
                  className="h-11 w-11 inline-flex items-center justify-center rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-surface-900 text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black hover:border-black dark:hover:border-white transition-colors"
                >
                  <Phone className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Key Metrics Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
              {profile.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/80 dark:bg-surface-900 px-4 py-3.5 hover:border-black dark:hover:border-white transition-colors"
                >
                  <div className="font-display text-2xl font-bold text-black dark:text-white tracking-tight">
                    {item.value}
                  </div>
                  <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Interactive Monochrome Terminal */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-black dark:border-neutral-700 bg-[#0a0a0a] text-white shadow-2xl overflow-hidden">
              {/* Window Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#111111] border-b border-neutral-800">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-white" />
                  <span className="h-2.5 w-2.5 rounded-full bg-neutral-500" />
                  <span className="h-2.5 w-2.5 rounded-full bg-neutral-700" />
                </div>
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-neutral-400">
                  <Terminal className="h-3 w-3 text-white" />
                  <span>awanish@cloud:~</span>
                </div>
                <span className="text-[10px] font-mono text-black bg-white px-1.5 py-0.5 rounded font-semibold">
                  LIVE
                </span>
              </div>

              {/* Interactive Tabs */}
              <div className="flex items-center gap-1 px-3 py-2 bg-[#0d0d0d] border-b border-neutral-800 overflow-x-auto">
                {terminalTabs.map((tab) => {
                  const isActive = tab.id === activeTabId;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTabId(tab.id)}
                      className={`px-2.5 py-1 rounded-md font-mono text-[11px] whitespace-nowrap transition-all border ${
                        isActive
                          ? 'bg-white text-black border-white font-semibold'
                          : 'text-neutral-400 hover:text-white hover:bg-neutral-900 border-transparent'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Terminal Body */}
              <div className="p-5 font-mono text-xs sm:text-[13px] leading-relaxed min-h-[270px] flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-neutral-400 mb-3">
                    <span className="text-white font-bold">$</span>
                    <span className="text-neutral-500">~/portfolio</span>
                    <span className="text-white">{currentTab.cmd}</span>
                  </div>

                  <div className="rounded-xl bg-black border border-neutral-800 p-3.5 space-y-2">
                    <div className="text-neutral-500">{'{'}</div>
                    {currentTab.output.map((line) => (
                      <div key={line.key} className="pl-4 flex flex-wrap gap-x-2">
                        <span className="text-white font-medium shrink-0">"{line.key}":</span>
                        <span className="text-neutral-400 break-all">{line.value}</span>
                      </div>
                    ))}
                    <div className="text-neutral-500">{'}'}</div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-neutral-800 flex items-center justify-between text-[11px] text-neutral-400">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-white" />
                    <span>OCI Architect Professional</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-neutral-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    ready
                    <span className="inline-block w-1.5 h-3.5 bg-white ml-0.5 cursor-blink" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
