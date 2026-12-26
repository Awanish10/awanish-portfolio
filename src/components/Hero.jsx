import React, { useState } from 'react';
import {
  ArrowDownRight,
  Award,
  Briefcase,
  Check,
  Copy,
  Download,
  Github,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Terminal,
  UserCheck,
} from 'lucide-react';
import { profile, terminalTabs } from '../data/resume';

export default function Hero() {
  const [cardMode, setCardMode] = useState('profile'); // 'profile' (friendly default) | 'terminal'
  const [activeTabId, setActiveTabId] = useState(terminalTabs[0].id);
  const [copied, setCopied] = useState(false);

  const currentTab = terminalTabs.find((t) => t.id === activeTabId) || terminalTabs[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="home"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 bg-[#fafafa] dark:bg-surface-950 overflow-hidden"
    >
      {/* Subtle monochrome dot grid with soft fade */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,black_20%,transparent_100%)]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6 animate-fadeInUp">
            {/* Friendly Status Pills */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-white dark:bg-surface-900 text-neutral-900 dark:text-white border border-neutral-200 dark:border-neutral-800 card-elevated">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-black dark:bg-white opacity-40" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-black dark:bg-white" />
                </span>
                Open to Senior Backend & Cloud Roles
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs text-neutral-600 dark:text-neutral-400 bg-neutral-100/90 dark:bg-surface-900 border border-neutral-200/80 dark:border-neutral-800">
                <MapPin className="h-3.5 w-3.5" />
                {profile.location}
              </span>
            </div>

            {/* Warm & Impactful Headline */}
            <div className="space-y-3">
              <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400 tracking-wide">
                Hi, I’m <span className="text-black dark:text-white font-semibold">{profile.name}</span> — {profile.title}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-black dark:text-white leading-[1.08]">
                I build fast, secure backend &amp; cloud systems.
              </h1>
            </div>

            {/* Concise, Readable Summary */}
            <p className="text-base sm:text-[17px] text-neutral-600 dark:text-neutral-400 leading-[1.7] max-w-xl">
              <strong className="font-semibold text-neutral-900 dark:text-white">7.5+ years</strong> crafting reliable Node.js APIs, AWS serverless platforms, and high-traffic exam systems serving{' '}
              <strong className="font-semibold text-neutral-900 dark:text-white">300,000+ candidates</strong>.
            </p>

            {/* Primary Friendly CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-black hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-black transition-all card-elevated"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={profile.resumePath}
                download="Awanish_Mishra_Resume.pdf"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-white dark:bg-surface-900 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-black dark:text-white border border-neutral-300 dark:border-neutral-700 transition-all card-elevated"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>

              <a
                href={profile.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl font-medium text-sm text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white hover:bg-neutral-200/60 dark:hover:bg-neutral-900 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Say Hi</span>
              </a>
            </div>

            {/* Key Metrics Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
              {profile.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-surface-900 px-4 py-4 card-elevated transition-all hover:-translate-y-0.5"
                >
                  <div className="font-display text-2xl sm:text-[26px] font-bold text-black dark:text-white tracking-tight">
                    {item.value}
                  </div>
                  <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Toggleable Friendly Snapshot Card & Dev Terminal */}
          <div className="lg:col-span-5 space-y-3">
            {/* View Mode Toggle Pill */}
            <div className="flex items-center justify-end">
              <div className="inline-flex items-center p-1 rounded-full bg-neutral-200/70 dark:bg-surface-900 border border-neutral-200 dark:border-neutral-800">
                <button
                  onClick={() => setCardMode('profile')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-all ${
                    cardMode === 'profile'
                      ? 'bg-white dark:bg-white text-black shadow-sm'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                  }`}
                >
                  <Sparkles className="h-3 w-3" />
                  Quick View
                </button>
                <button
                  onClick={() => setCardMode('terminal')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-all ${
                    cardMode === 'terminal'
                      ? 'bg-black text-white dark:bg-white dark:text-black shadow-sm'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                  }`}
                >
                  <Terminal className="h-3 w-3" />
                  Terminal
                </button>
              </div>
            </div>

            {cardMode === 'profile' ? (
              /* Human-Friendly Visual Snapshot Card */
              <div className="rounded-3xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-surface-900 p-6 sm:p-7 card-elevated space-y-5">
                {/* Header */}
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-2xl bg-black dark:bg-white text-white dark:text-black font-display font-bold text-xl flex items-center justify-center shrink-0">
                    {profile.initials}
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-display text-lg font-bold text-black dark:text-white truncate">
                      {profile.name}
                    </h2>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      Backend &amp; Cloud Engineer
                    </p>
                  </div>
                </div>

                {/* Highlight Info List */}
                <div className="space-y-3 pt-1">
                  <div className="flex items-start gap-3 p-3 rounded-2xl bg-neutral-50 dark:bg-black/60 border border-neutral-200/70 dark:border-neutral-800">
                    <Briefcase className="h-4 w-4 text-black dark:text-white mt-0.5 shrink-0" />
                    <div className="text-xs leading-relaxed">
                      <div className="font-semibold text-black dark:text-white">
                        Vensysco Technologies
                      </div>
                      <div className="text-neutral-500 dark:text-neutral-400">
                        Previously ThinkExam (ALLEN Kota, MADE EASY)
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-2xl bg-neutral-50 dark:bg-black/60 border border-neutral-200/70 dark:border-neutral-800">
                    <Award className="h-4 w-4 text-black dark:text-white mt-0.5 shrink-0" />
                    <div className="text-xs leading-relaxed">
                      <div className="font-semibold text-black dark:text-white">
                        OCI Certified Architect Professional
                      </div>
                      <div className="text-neutral-500 dark:text-neutral-400">
                        + Associate · MCA, Subharti University
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-2xl bg-neutral-50 dark:bg-black/60 border border-neutral-200/70 dark:border-neutral-800">
                    <UserCheck className="h-4 w-4 text-black dark:text-white mt-0.5 shrink-0" />
                    <div className="text-xs leading-relaxed">
                      <div className="font-semibold text-black dark:text-white">Core Specialty</div>
                      <div className="flex flex-wrap gap-1.5 mt-1.5">
                        {['Node.js', 'TypeScript', 'AWS', 'PostgreSQL', 'MySQL', 'MongoDB'].map(
                          (s) => (
                            <span
                              key={s}
                              className="px-2 py-0.5 rounded-md bg-white dark:bg-surface-900 border border-neutral-200 dark:border-neutral-700 text-[11px] font-medium text-neutral-800 dark:text-neutral-200"
                            >
                              {s}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Connect Strip */}
                <div className="pt-3 border-t border-neutral-200/80 dark:border-neutral-800 flex items-center justify-between gap-2">
                  <button
                    onClick={handleCopyEmail}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-medium bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-black dark:text-white transition-colors"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? 'Email Copied!' : 'Copy Email'}</span>
                  </button>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="h-9 w-9 inline-flex items-center justify-center rounded-xl border border-neutral-200 dark:border-neutral-700 text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                  <a
                    href={`mailto:${profile.email}`}
                    aria-label="Email"
                    className="h-9 w-9 inline-flex items-center justify-center rounded-xl border border-neutral-200 dark:border-neutral-700 text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                  <a
                    href={`tel:${profile.phoneHref}`}
                    aria-label="Phone"
                    className="h-9 w-9 inline-flex items-center justify-center rounded-xl border border-neutral-200 dark:border-neutral-700 text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ) : (
              /* Developer Interactive Terminal */
              <div className="rounded-3xl border border-neutral-900 dark:border-neutral-700 bg-[#0a0a0a] text-white shadow-2xl overflow-hidden">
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

                <div className="p-5 font-mono text-xs sm:text-[13px] leading-relaxed min-h-[296px] flex flex-col justify-between">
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
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
