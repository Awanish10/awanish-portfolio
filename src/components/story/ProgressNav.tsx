'use client';

import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { chapters, links } from '@/data/story';

interface ProgressNavProps {
  activeChapter: string;
  reduced: boolean;
}

export default function ProgressNav({ activeChapter, reduced }: ProgressNavProps) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const spineDotY = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const currentMeta = chapters.find((c) => c.id === activeChapter) || chapters[0];

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 bg-[#0b1120]/80 backdrop-blur-xl border-b border-slate-800/80">
        {/* Continuous amber-to-sky chapter progress bar */}
        <div className="h-[2.5px] w-full bg-slate-800/70 relative overflow-hidden">
          <motion.div
            className="h-full w-full bg-gradient-to-r from-amber-400 via-amber-300 to-sky-400 origin-left"
            style={{ scaleX: reduced ? scrollYProgress : smoothProgress }}
          />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })}
            className="flex items-center gap-2.5 text-left min-w-0 group"
          >
            <img
              src={links.avatar}
              alt="Awanish Mishra"
              className="h-6 w-6 rounded-full object-cover object-left ring-1 ring-amber-400/60 shrink-0"
            />
            <span className="font-mono text-xs text-slate-200 truncate group-hover:text-amber-200 transition-colors hidden sm:inline">
              Awanish Mishra
            </span>
            <span className="md:hidden font-mono text-[11px] text-amber-300/95 truncate">
              {currentMeta.shortLabel} · {currentMeta.label}
            </span>
          </button>

          {/* Chapter markers (desktop) */}
          <nav
            aria-label="Story chapters"
            className="hidden md:flex items-center gap-1 rounded-full bg-slate-900/80 border border-slate-800 p-1 font-mono text-[11px]"
          >
            {chapters.map((ch) => {
              const isActive = activeChapter === ch.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => scrollToSection(ch.id)}
                  className={`px-2.5 py-1 rounded-full transition-all ${
                    isActive
                      ? 'text-slate-950 bg-amber-400 font-semibold shadow-sm'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {ch.shortLabel}
                </button>
              );
            })}
          </nav>

          {/* Recruiter shortcut */}
          <button
            type="button"
            onClick={() => scrollToSection('proof')}
            className="shrink-0 font-mono text-[11px] px-3.5 py-1.5 rounded-full border border-slate-700 bg-slate-900/70 text-slate-200 hover:border-amber-400/70 hover:text-amber-200 transition-colors"
          >
            Skip to summary
          </button>
        </div>
      </header>

      {/* Subtle left-edge traveling dot guide (desktop) */}
      {!reduced && (
        <div
          aria-hidden="true"
          className="hidden lg:flex fixed left-6 top-1/2 -translate-y-1/2 z-30 flex-col items-center h-56 pointer-events-none"
        >
          <div className="relative w-[1.5px] h-full bg-slate-700/60 rounded-full">
            <motion.div
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full data-dot-glow"
              style={{ top: spineDotY }}
            />
          </div>
        </div>
      )}
    </>
  );
}
