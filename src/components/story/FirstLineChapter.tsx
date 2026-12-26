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

  const code1 = useTransform(scrollYProgress, [0.18, 0.3], [0.2, 1]);
  const code2 = useTransform(scrollYProgress, [0.3, 0.44], [0.15, 1]);
  const code3 = useTransform(scrollYProgress, [0.42, 0.56], [0.15, 1]);
  const code4 = useTransform(scrollYProgress, [0.52, 0.66], [0.15, 1]);
  const codeOpacities = [code1, code2, code3, code4];

  if (reduced) {
    return (
      <section
        id="first-line"
        className="min-h-[82svh] flex items-center justify-center px-6 py-20 border-b border-slate-800/70 bg-gradient-to-b from-[#0f172a] to-[#0c1425]"
      >
        <div className="max-w-3xl w-full space-y-8">
          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-300/85">
              {narration.chapter1.number} · {narration.chapter1.period}
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-slate-100">
              {narration.chapter1.title}
            </h2>
            <img
              src="/logos/persystent.svg"
              alt="Persystent Software Solution"
              className="h-9 w-auto opacity-90 pt-1"
            />
          </div>

          <div className="rounded-2xl border border-slate-700/60 surface-glass p-5 sm:p-6 font-mono text-xs sm:text-sm text-slate-200 space-y-1.5 shadow-2xl">
            {codeLines.map((line, i) => (
              <div key={line} className="flex gap-4">
                <span className="text-slate-500 select-none">0{i + 1}</span>
                <span>
                  {line}
                  {i === codeLines.length - 1 && (
                    <span className="inline-block w-2.5 h-4 bg-amber-400 align-middle ml-1.5 rounded-[1px]" />
                  )}
                </span>
              </div>
            ))}
          </div>

          <p className="text-lg sm:text-2xl text-slate-200 leading-relaxed max-w-2xl">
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
      className="relative h-[220svh] border-t border-slate-800/70 bg-gradient-to-b from-[#0f172a] via-[#0e1526] to-[#0b1222]"
    >
      <div className="sticky top-0 h-[100svh] flex items-center justify-center px-6 pt-14 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 right-1/4 h-[380px] w-[480px] rounded-full bg-amber-500/[0.06] blur-[120px]"
        />

        <div className="relative max-w-3xl w-full space-y-8 sm:space-y-10">
          <motion.div style={{ opacity: headOpacity, y: headY }} className="space-y-3">
            <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-amber-300/90">
              {narration.chapter1.number} · {narration.chapter1.period}
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-slate-100">
              {narration.chapter1.title}
            </h2>
            <div className="pt-1 flex items-center gap-3">
              <img
                src="/logos/persystent.svg"
                alt="Persystent Software Solution"
                className="h-9 w-auto opacity-90"
              />
            </div>
          </motion.div>

          {/* Soft glass code editor where the warm amber dot becomes a blinking cursor */}
          <motion.div
            style={{ opacity: editorOpacity, y: editorY }}
            className="rounded-2xl border border-slate-700/60 surface-glass overflow-hidden shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-700/50 bg-slate-900/50 font-mono text-[11px] text-slate-400">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="ml-2">app.js — MySQL</span>
              </div>
              <span className="text-[10px] text-amber-300/90">JS + SQL</span>
            </div>
            <div className="p-5 sm:p-6 font-mono text-xs sm:text-sm space-y-2 overflow-x-auto">
              {codeLines.map((line, i) => (
                <motion.div
                  key={line}
                  style={{ opacity: codeOpacities[i] }}
                  className="flex gap-4 whitespace-pre text-slate-200"
                >
                  <span className="text-slate-500 select-none">0{i + 1}</span>
                  <span>
                    {line}
                    {i === codeLines.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="inline-block w-[9px] h-[18px] rounded-[2px] bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.75)] align-middle ml-2 animate-cursor-blink"
                      />
                    )}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.p
            style={{ opacity: textOpacity, y: textY }}
            className="text-lg sm:text-2xl text-slate-200 leading-relaxed max-w-2xl"
          >
            {narration.chapter1.line1}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
