'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { STORY_TITLE, narration } from '@/data/story';

interface OpeningChapterProps {
  reduced: boolean;
}

export default function OpeningChapter({ reduced }: OpeningChapterProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Single glowing dot awakens and travels down as chapter exits
  const dotY = useTransform(scrollYProgress, [0, 0.7, 1], ['0vh', '4vh', '38vh']);
  const dotScale = useTransform(scrollYProgress, [0, 0.25, 0.85, 1], [1, 1.35, 1.1, 0.8]);
  const ringScale = useTransform(scrollYProgress, [0, 0.4, 1], [1, 2.8, 1.4]);
  const ringOpacity = useTransform(scrollYProgress, [0, 0.35, 0.9], [0.4, 0.14, 0]);

  const line1Opacity = useTransform(scrollYProgress, [0, 0.12, 0.82, 0.98], [1, 1, 1, 0.15]);
  const line1Y = useTransform(scrollYProgress, [0, 0.15, 0.95], [0, 0, -24]);

  const line2Opacity = useTransform(scrollYProgress, [0.22, 0.46, 0.85, 0.98], [0, 1, 1, 0.15]);
  const line2Y = useTransform(scrollYProgress, [0.22, 0.48, 0.95], [22, 0, -18]);

  const cueOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);

  if (reduced) {
    return (
      <section
        id="opening"
        className="min-h-[92svh] flex flex-col items-center justify-center px-6 pt-20 pb-16 border-b border-white/10 dot-subtle-grid text-center"
      >
        <div className="h-3.5 w-3.5 rounded-full bg-white data-dot-glow mb-10" aria-hidden="true" />
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500 mb-6">
          {STORY_TITLE}
        </p>
        <h1 className="max-w-3xl text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.15] text-white">
          {narration.opening.line1}
        </h1>
        <p className="mt-8 max-w-2xl text-lg sm:text-2xl text-zinc-300 font-normal">
          {narration.opening.line2}
        </p>
      </section>
    );
  }

  return (
    <section id="opening" ref={containerRef} className="relative h-[210svh] dot-subtle-grid">
      <div className="sticky top-0 h-[100svh] flex flex-col items-center justify-center px-6 pt-14 overflow-hidden">
        {/* Ambient radial vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.06),transparent_55%)]"
        />

        {/* Single glowing data dot */}
        <motion.div
          aria-hidden="true"
          style={{ y: dotY, scale: dotScale }}
          className="relative mb-10 flex items-center justify-center"
        >
          <motion.span
            style={{ scale: ringScale, opacity: ringOpacity }}
            className="absolute h-10 w-10 rounded-full border border-white/50"
          />
          <span className="h-3.5 w-3.5 rounded-full bg-white data-dot-glow" />
        </motion.div>

        {/* Story title eyebrow */}
        <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-zinc-500 mb-6 text-center">
          {STORY_TITLE}
        </p>

        {/* Line-by-line narration */}
        <div className="max-w-3xl text-center space-y-6">
          <motion.h1
            style={{ opacity: line1Opacity, y: line1Y }}
            className="text-[28px] sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.18] text-white"
          >
            {narration.opening.line1}
          </motion.h1>

          <motion.p
            style={{ opacity: line2Opacity, y: line2Y }}
            className="text-lg sm:text-2xl text-zinc-300 leading-relaxed font-normal max-w-2xl mx-auto"
          >
            {narration.opening.line2}
          </motion.p>
        </div>

        {/* Scroll cue */}
        <motion.div
          style={{ opacity: cueOpacity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500"
        >
          <span>Scroll</span>
          <ArrowDown className="h-3.5 w-3.5" />
        </motion.div>
      </div>
    </section>
  );
}
