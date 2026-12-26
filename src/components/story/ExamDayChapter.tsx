'use client';

import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { Check, Database, FileSpreadsheet } from 'lucide-react';
import { narration } from '@/data/story';

interface ExamDayChapterProps {
  reduced: boolean;
}

const CROWD_DOTS = Array.from({ length: 60 }, (_, idx) => {
  const col = idx % 12;
  const row = Math.floor(idx / 12);
  const spreadX = (col - 5.5) * 32;
  const spreadY = (row - 2) * 24;
  return {
    id: idx,
    spreadX,
    spreadY,
    size: idx % 7 === 0 ? 7 : 4.5,
    bright: idx % 5 === 0,
  };
});

const SHEET_ROWS = [
  'CANDIDATE_01 · VALIDATED',
  'CANDIDATE_02 · VALIDATED',
  'CANDIDATE_03 · VALIDATED',
  'CANDIDATE_04 · VALIDATED',
];

export default function ExamDayChapter({ reduced }: ExamDayChapterProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [count, setCount] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const counterProgress = useTransform(scrollYProgress, [0.1, 0.44], [0, 300000]);
  useMotionValueEvent(counterProgress, 'change', (latest) => {
    const rounded = Math.round(latest / 500) * 500;
    setCount(Math.min(300000, Math.max(0, rounded)));
  });

  const headOpacity = useTransform(scrollYProgress, [0, 0.08, 0.9, 1], [0, 1, 1, 0.2]);

  const beat1Opacity = useTransform(scrollYProgress, [0.06, 0.16, 0.48, 0.58], [0, 1, 1, 0]);
  const beat1Y = useTransform(scrollYProgress, [0.06, 0.16, 0.48, 0.58], [20, 0, 0, -24]);
  const crowdExpand = useTransform(scrollYProgress, [0.08, 0.34], [0, 1]);

  const beat2Opacity = useTransform(scrollYProgress, [0.54, 0.66, 0.92, 1], [0, 1, 1, 0.2]);
  const beat2Y = useTransform(scrollYProgress, [0.54, 0.66], [24, 0]);

  const row0Y = useTransform(scrollYProgress, [0.58, 0.72], [-18, 22]);
  const row1Y = useTransform(scrollYProgress, [0.62, 0.76], [-18, 22]);
  const row2Y = useTransform(scrollYProgress, [0.66, 0.8], [-18, 22]);
  const row3Y = useTransform(scrollYProgress, [0.7, 0.84], [-18, 22]);
  const rowYs = [row0Y, row1Y, row2Y, row3Y];

  const row0O = useTransform(scrollYProgress, [0.56, 0.63, 0.72, 0.78], [0, 1, 1, 0.35]);
  const row1O = useTransform(scrollYProgress, [0.6, 0.67, 0.76, 0.82], [0, 1, 1, 0.35]);
  const row2O = useTransform(scrollYProgress, [0.64, 0.71, 0.8, 0.86], [0, 1, 1, 0.35]);
  const row3O = useTransform(scrollYProgress, [0.68, 0.75, 0.84, 0.9], [0, 1, 1, 0.35]);
  const rowOs = [row0O, row1O, row2O, row3O];

  if (reduced) {
    return (
      <section
        id="exam-day"
        className="min-h-[85svh] flex items-center justify-center px-6 py-20 border-b border-slate-800/70 bg-gradient-to-b from-[#0b1222] to-[#081523]"
      >
        <div className="max-w-3xl w-full space-y-8">
          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-300/85">
              {narration.chapter2.number} · {narration.chapter2.period}
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-slate-100">
              {narration.chapter2.title}
            </h2>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <img src="/logos/thinkexam-logo.svg" alt="ThinkExam" className="h-6 w-auto opacity-95" />
              <span className="h-3.5 w-px bg-slate-700" aria-hidden="true" />
              <img src="/logos/allen.svg" alt="ALLEN" className="h-4 w-auto opacity-85" />
              <span className="bg-white/95 rounded px-2 py-0.5 inline-flex items-center">
                <img src="/logos/madeeasy.png" alt="MADE EASY" className="h-3.5 w-auto" />
              </span>
            </div>
          </div>

          <div className="font-mono text-4xl sm:text-6xl font-semibold tracking-tight text-amber-300 tabular-nums">
            300,000+
            <span className="block text-xs uppercase tracking-[0.2em] text-slate-400 font-normal mt-2">
              candidates &amp; validated offline records
            </span>
          </div>

          <div className="space-y-5 text-lg sm:text-xl text-slate-200 leading-relaxed max-w-2xl">
            <p>{narration.chapter2.line1}</p>
            <p className="text-slate-300">{narration.chapter2.line2}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="exam-day"
      ref={containerRef}
      className="relative h-[300svh] border-t border-slate-800/70 bg-gradient-to-b from-[#0b1222] via-[#0a1324] to-[#081523]"
    >
      <div className="sticky top-0 h-[100svh] flex items-center justify-center px-6 pt-14 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 h-[420px] w-[580px] rounded-full bg-amber-500/[0.08] blur-[130px]"
        />

        <div className="relative max-w-4xl w-full flex flex-col justify-center">
          <motion.div style={{ opacity: headOpacity }} className="space-y-2.5 mb-8 text-center flex flex-col items-center">
            <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-amber-300/90">
              {narration.chapter2.number} · {narration.chapter2.period}
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-slate-100">
              {narration.chapter2.title}
            </h2>
            <img
              src="/logos/thinkexam-logo.svg"
              alt="ThinkExam"
              className="h-6 sm:h-7 w-auto opacity-95 mt-1"
            />
            <div className="flex items-center justify-center gap-4 pt-2 opacity-80">
              <img src="/logos/allen.svg" alt="ALLEN" className="h-3.5 sm:h-4 w-auto" />
              <span className="h-3 w-px bg-slate-700" aria-hidden="true" />
              <span className="bg-white/95 rounded px-2 py-0.5 inline-flex items-center">
                <img src="/logos/madeeasy.png" alt="MADE EASY" className="h-3 sm:h-3.5 w-auto" />
              </span>
            </div>
          </motion.div>

          <div className="relative min-h-[370px] sm:min-h-[390px] flex items-center justify-center">
            {/* BEAT 1: Dot multiplies into a warm crowd + 300,000+ counter */}
            <motion.div
              style={{ opacity: beat1Opacity, y: beat1Y }}
              className="absolute inset-0 flex flex-col items-center justify-center text-center gap-7"
            >
              <div
                aria-hidden="true"
                className="relative h-32 w-full max-w-md flex items-center justify-center overflow-hidden"
              >
                {CROWD_DOTS.map((d) => (
                  <CrowdDot
                    key={d.id}
                    expand={crowdExpand}
                    targetX={d.spreadX}
                    targetY={d.spreadY}
                    size={d.size}
                    bright={d.bright}
                  />
                ))}
              </div>

              <div>
                <div className="font-mono text-4xl sm:text-6xl font-semibold tracking-tight text-amber-300 tabular-nums drop-shadow-[0_0_24px_rgba(251,191,36,0.22)]">
                  {count.toLocaleString('en-US')}
                  {count >= 300000 ? '+' : ''}
                </div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400 mt-1.5">
                  candidates
                </p>
              </div>

              <p className="text-base sm:text-xl text-slate-200 leading-relaxed max-w-2xl">
                {narration.chapter2.line1}
              </p>
            </motion.div>

            {/* BEAT 2: Excel spreadsheet rows flowing into Database */}
            <motion.div
              style={{ opacity: beat2Opacity, y: beat2Y }}
              className="absolute inset-0 flex flex-col items-center justify-center text-center gap-7"
            >
              <div className="w-full max-w-md flex flex-col items-center gap-3">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-amber-300/90">
                  <FileSpreadsheet className="h-4 w-4" />
                  <span>Excel Imports (300,000+ rows)</span>
                </div>

                <div className="relative w-full space-y-2 py-2">
                  {SHEET_ROWS.map((row, idx) => (
                    <motion.div
                      key={row}
                      style={{ y: rowYs[idx], opacity: rowOs[idx] }}
                      className="flex items-center justify-between px-4 py-2.5 rounded-xl border border-slate-700/60 surface-glass font-mono text-[11px] text-slate-200"
                    >
                      <span>{row}</span>
                      <Check className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                    </motion.div>
                  ))}
                </div>

                <div className="mt-4 inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl border border-amber-400/40 bg-amber-500/10 font-mono text-xs text-amber-200 shadow-[0_0_24px_-8px_rgba(245,158,11,0.4)]">
                  <Database className="h-4 w-4" />
                  <span>MySQL → Validated Reports</span>
                </div>
              </div>

              <p className="text-base sm:text-xl text-slate-200 leading-relaxed max-w-2xl">
                {narration.chapter2.line2}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface CrowdDotProps {
  expand: ReturnType<typeof useTransform<number, number>>;
  targetX: number;
  targetY: number;
  size: number;
  bright: boolean;
}

function CrowdDot({ expand, targetX, targetY, size, bright }: CrowdDotProps) {
  const x = useTransform(expand, [0, 1], [0, targetX]);
  const y = useTransform(expand, [0, 1], [0, targetY]);
  const opacity = useTransform(expand, [0, 0.25, 1], [0.2, 0.85, bright ? 1 : 0.72]);

  return (
    <motion.span
      style={{
        x,
        y,
        opacity,
        width: size,
        height: size,
      }}
      className={`absolute rounded-full ${
        bright ? 'bg-amber-300 shadow-[0_0_10px_rgba(251,191,36,0.75)]' : 'bg-slate-200'
      }`}
    />
  );
}
