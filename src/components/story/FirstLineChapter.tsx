'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { narration } from '@/data/story';

interface FirstLineChapterProps {
  reduced: boolean;
}

const codeLines = [
  'const result = await db.query(',
  "  'SELECT * FROM web_apps WHERE status = ?',",
  "  ['production']",
  ');',
];

export default function FirstLineChapter({ reduced }: FirstLineChapterProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const headOpacity = useTransform(scrollYProgress, [0, 0.14, 0.85, 1], [0, 1, 1, 0.2]);
  const headY = useTransform(scrollYProgress, [0, 0.16], [18, 0]);

  const editorOpacity = useTransform(scrollYProgress, [0.1, 0.28, 0.88, 1], [0, 1, 1, 0.25]);
  const editorY = useTransform(scrollYProgress, [0.1, 0.28], [24, 0]);

  const textOpacity = useTransform(scrollYProgress, [0.28, 0.52, 0.88, 1], [0, 1, 1, 0.2]);
  const textY = useTransform(scrollYProgress, [0.28, 0.52], [20, 0]);

  // Individual code line progressive reveals
  const code1 = useTransform(scrollYProgress, [0.18, 0.3], [0.15, 1]);
  const code2 = useTransform(scrollYProgress, [0.3, 0.44], [0.12, 1]);
  const code3 = useTransform(scrollYProgress, [0.42, 0.56], [0.12, 1]);
  const code4 = useTransform(scrollYProgress, [0.52, 0.66], [0.12, 1]);
  const codeOpacities = [code1, code2, code3, code4];

  if (reduced) {
    return (
      <section
        id="first-line"
        className="min-h-[82svh] flex items-center justify-center px-6 py-20 border-b border-white/10"
      >
        <div className="max-w-3xl w-full space-y-8">
          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
              {narration.chapter1.number} · {narration.chapter1.period} ·{' '}
              {narration.chapter1.company}
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">
              {narration.chapter1.title}
            </h2>
          </div>

          <div className="border border-white/15 bg-zinc-950/90 p-5 sm:p-6 font-mono text-xs sm:text-sm text-zinc-300 space-y-1.5">
            {codeLines.map((line, i) => (
              <div key={line} className="flex gap-4">
                <span className="text-zinc-600 select-none">0{i + 1}</span>
                <span>
                  {line}
                  {i === codeLines.length - 1 && (
                    <span className="inline-block w-2 h-4 bg-white align-middle ml-1.5" />
                  )}
                </span>
              </div>
            ))}
          </div>

          <p className="text-lg sm:text-2xl text-zinc-200 leading-relaxed max-w-2xl">
            {narration.chapter1.line1}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="first-line"
      ref={containerRef}
      className="relative h-[220svh] border-t border-white/10"
    >
      <div className="sticky top-0 h-[100svh] flex items-center justify-center px-6 pt-14 overflow-hidden">
        <div className="max-w-3xl w-full space-y-8 sm:space-y-10">
          {/* Chapter Header */}
          <motion.div style={{ opacity: headOpacity, y: headY }} className="space-y-2">
            <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-zinc-400">
              {narration.chapter1.number} · {narration.chapter1.period}
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">
              {narration.chapter1.title}
            </h2>
            <p className="font-mono text-xs text-zinc-500">{narration.chapter1.company}</p>
          </motion.div>

          {/* Dot morphs into blinking cursor inside a minimal JS/MySQL editor */}
          <motion.div
            style={{ opacity: editorOpacity, y: editorY }}
            className="border border-white/15 bg-zinc-950/90 overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 font-mono text-[11px] text-zinc-500">
              <span>app.js — MySQL</span>
              <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
            </div>
            <div className="p-5 sm:p-6 font-mono text-xs sm:text-sm space-y-2 overflow-x-auto">
              {codeLines.map((line, i) => (
                <motion.div
                  key={line}
                  style={{ opacity: codeOpacities[i] }}
                  className="flex gap-4 whitespace-pre text-zinc-200"
                >
                  <span className="text-zinc-600 select-none">0{i + 1}</span>
                  <span>
                    {line}
                    {i === codeLines.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="inline-block w-[9px] h-[17px] bg-white data-dot-glow align-middle ml-2 animate-cursor-blink"
                      />
                    )}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Exact Chapter 1 Narration */}
          <motion.p
            style={{ opacity: textOpacity, y: textY }}
            className="text-lg sm:text-2xl text-zinc-200 leading-relaxed max-w-2xl"
          >
            {narration.chapter1.line1}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
