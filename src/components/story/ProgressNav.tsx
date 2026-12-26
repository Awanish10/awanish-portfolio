'use client';

import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { chapters } from '@/data/story';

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

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 bg-[#050505]/80 backdrop-blur-md border-b border-white/10">
        {/* Continuous chapter progress bar */}
        <div className="h-[2px] w-full bg-white/10 relative overflow-hidden">
          <motion.div
            className="h-full w-full bg-white origin-left"
            style={{ scaleX: reduced ? scrollYProgress : smoothProgress }}
          />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })}
            className="flex items-center gap-2.5 text-left min-w-0"
          >
            <span className="h-2 w-2 rounded-full bg-white data-dot-glow shrink-0" />
            <span className="font-mono text-xs text-zinc-200 truncate">
              Awanish Mishra
            </span>
          </button>

          {/* Chapter markers (desktop) */}
          <nav
            aria-label="Story chapters"
            className="hidden md:flex items-center gap-1 font-mono text-[11px]"
          >
            {chapters.map((ch) => {
              const isActive = activeChapter === ch.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => scrollToSection(ch.id)}
                  className={`px-2.5 py-1 transition-colors border ${
                    isActive
                      ? 'text-white border-white/30 bg-white/10'
                      : 'text-zinc-500 border-transparent hover:text-zinc-200'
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
            className="shrink-0 font-mono text-[11px] px-3 py-1.5 border border-white/25 text-white hover:bg-white hover:text-black transition-colors"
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
          <div className="relative w-px h-full bg-white/12">
            <motion.div
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-white data-dot-glow"
              style={{ top: spineDotY }}
            />
          </div>
        </div>
      )}
    </>
  );
}
