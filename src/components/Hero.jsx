import React, { useState } from 'react';
import {
  ArrowDownRight,
  Download,
  Github,
  Mail,
  MapPin,
  Phone,
  Terminal,
  ShieldCheck,
} from 'lucide-react';
import { profile, terminalTabs } from '../data/resume';

export default function Hero() {
  const [activeTabId, setActiveTabId] = useState(terminalTabs[0].id);
  const currentTab = terminalTabs.find((t) => t.id === activeTabId) || terminalTabs[0];

  return (
    <section
      id="home"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden"
    >
      {/* Ambient background glow + subtle dot grid */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,black_30%,transparent_100%)]" />
      <div className="pointer-events-none absolute -top-24 left-1/4 h-[420px] w-[420px] rounded-full bg-emerald-500/12 dark:bg-emerald-500/15 blur-[110px]" />
      <div className="pointer-events-none absolute top-20 right-0 h-[360px] w-[360px] rounded-full bg-cyan-500/10 dark:bg-cyan-500/12 blur-[110px]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6 animate-fadeInUp">
            {/* Status & Location Pills */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                Available for Backend & Cloud Roles
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono text-slate-600 dark:text-slate-400 bg-white/70 dark:bg-surface-900/70 border border-slate-200 dark:border-slate-800">
                <MapPin className="h-3 w-3 text-emerald-500" />
                {profile.location}
              </span>
            </div>

            {/* Name & Role */}
            <div className="space-y-2.5">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
                {profile.name}
                <span className="text-emerald-500">.</span>
              </h1>
              <p className="font-display text-xl sm:text-2xl font-medium bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-600 dark:from-emerald-400 dark:via-teal-300 dark:to-cyan-400 bg-clip-text text-transparent">
                {profile.title} — {profile.subtitle}
              </p>
            </div>

            {/* Summary */}
            <p className="text-base sm:text-[17px] text-slate-600 dark:text-slate-300/90 leading-relaxed max-w-2xl">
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
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-slate-900 hover:bg-slate-800 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-surface-950 transition-all shadow-sm hover:shadow-glow"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={profile.resumePath}
                download="Awanish_Mishra_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-white dark:bg-surface-900 hover:bg-slate-100 dark:hover:bg-surface-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700/80 transition-all"
              >
                <Download className="h-4 w-4 text-emerald-500" />
                <span>Download Resume</span>
              </a>

              <div className="flex items-center gap-2 sm:ml-2">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="h-11 w-11 inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-surface-900/80 text-slate-700 dark:text-slate-300 hover:border-emerald-500/50 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Send email"
                  className="h-11 w-11 inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-surface-900/80 text-slate-700 dark:text-slate-300 hover:border-emerald-500/50 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  <Mail className="h-4 w-4" />
                </a>
                <a
                  href={`tel:${profile.phoneHref}`}
                  aria-label="Call Awanish Mishra"
                  className="h-11 w-11 inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-surface-900/80 text-slate-700 dark:text-slate-300 hover:border-emerald-500/50 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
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
                  className="rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white/75 dark:bg-surface-900/65 backdrop-blur-sm px-4 py-3.5 hover:border-emerald-500/40 transition-colors"
                >
                  <div className="font-display text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                    {item.value}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Interactive Cloud Terminal */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#0d1424] text-slate-100 shadow-2xl overflow-hidden">
              {/* Subtle top sheen */}
              <div className="h-px w-full bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent" />

              {/* Window Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#0a0f1c] border-b border-slate-800/90">
                <div className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                  <Terminal className="h-3 w-3 text-emerald-400" />
                  <span>awanish@aws-cloud:~</span>
                </div>
                <span className="text-[10px] font-mono text-emerald-400/90 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded">
                  LIVE
                </span>
              </div>

              {/* Interactive Tabs */}
              <div className="flex items-center gap-1 px-3 py-2 bg-[#0b1220] border-b border-slate-800/70 overflow-x-auto">
                {terminalTabs.map((tab) => {
                  const isActive = tab.id === activeTabId;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTabId(tab.id)}
                      className={`px-2.5 py-1 rounded-md font-mono text-[11px] whitespace-nowrap transition-all ${
                        isActive
                          ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-transparent'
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
                  <div className="flex items-center gap-2 text-slate-400 mb-3">
                    <span className="text-emerald-400">➜</span>
                    <span className="text-cyan-400">~/portfolio</span>
                    <span className="text-slate-100">{currentTab.cmd}</span>
                  </div>

                  <div className="rounded-xl bg-[#080d18] border border-slate-800/80 p-3.5 space-y-2">
                    <div className="text-slate-500">{'{'}</div>
                    {currentTab.output.map((line) => (
                      <div key={line.key} className="pl-4 flex flex-wrap gap-x-2">
                        <span className="text-cyan-300 shrink-0">"{line.key}":</span>
                        <span className="text-emerald-300 break-all">{line.value}</span>
                      </div>
                    ))}
                    <div className="text-slate-500">{'}'}</div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                    <span>OCI Architect Professional</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    ready
                    <span className="inline-block w-1.5 h-3.5 bg-emerald-400/90 ml-0.5 cursor-blink" />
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
