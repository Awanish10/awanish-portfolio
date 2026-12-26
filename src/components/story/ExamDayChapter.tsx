'use client';

import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { Check, Database, FileSpreadsheet } from 'lucide-react';
import { narration } from '@/data/story';

interface ExamDayChapterProps {
  reduced: boolean;
}

// Deterministic grid of 60 dots so SSR and client match perfectly
const CROWD_DOTS = Array.from({ length: 60 }, (_, idx) => {
  const col = idx % 12;
  const row = Math.floor(idx / 12);
  const spreadX = (col - 5.5) * 32;
  const spreadY = (row - 2) * 24;
  return {
    id: idx,
    spreadX,
    spreadY,
    trigger: 0.08 + (idx % 12) * 0.015 + row * 0.02,
    size: idx % 7 === 0 ? 6 : 4,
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

  // Live animated counter up to 300,000+
  const counterProgress = useTransform(scrollYProgress, [0.1, 0.44], [0, 300000]);
  useMotionValueEvent(counterProgress, 'change', (latest) => {
    const rounded = Math.round(latest / 500) * 500;
    setCount(Math.min(300000, Math.max(0, rounded)));
  });

  const headOpacity = useTransform(scrollYProgress, [0, 0.08, 0.9, 1], [0, 1, 1, 0.2]);

  // Beat 1: Crowd of dots + 300,000+ counter + line 1
  const beat1Opacity = useTransform(scrollYProgress, [0.06, 0.16, 0.48, 0.58], [0, 1, 1, 0]);
  const beat1Y = useTransform(scrollYProgress, [0.06, 0.16, 0.48, 0.58], [20, 0, 0, -24]);
  const crowdExpand = useTransform(scrollYProgress, [0.08, 0.34], [0, 1]);

  // Beat 2: Spreadsheet rows flowing into DB + line 2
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
        className="min-h-[85svh] flex items-center justify-center px-6 py-20 border-b border-white/10"
      >
        <div className="max-w-3xl w-full space-y-8">
          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
              {narration.chapter2.number} · {narration.chapter2.period} ·{' '}
              {narration.chapter2.company}
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">
              {narration.chapter2.title}
            </h2>
          </div>

          <div className="font-mono text-4xl sm:text-6xl font-semibold tracking-tight text-white tabular-nums">
            300,000+
            <span className="block text-xs uppercase tracking-[0.2em] text-zinc-500 font-normal mt-2">
              candidates &amp; validated offline records
            </span>
          </div>

          <div className="space-y-5 text-lg sm:text-xl text-zinc-200 leading-relaxed max-w-2xl">
            <p>{narration.chapter2.line1}</p>
            <p className="text-zinc-300">{narration.chapter2.line2}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="exam-day"
      ref={containerRef}
      className="relative h-[300svh] border-t border-white/10"
    >
      <div className="sticky top-0 h-[100svh] flex items-center justify-center px-6 pt-14 overflow-hidden">
        <div className="max-w-4xl w-full flex flex-col justify-center">
          {/* Chapter Title */}
          <motion.div style={{ opacity: headOpacity }} className="space-y-1.5 mb-8 text-center">
            <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-zinc-400">
              {narration.chapter2.number} · {narration.chapter2.period} ·{' '}
              {narration.chapter2.company}
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">
              {narration.chapter2.title}
            </h2>
          </motion.div>

          {/* Overlapping Two-Beat Stage */}
          <div className="relative min-h-[370px] sm:min-h-[390px] flex items-center justify-center">
            {/* BEAT 1: Dot multiplies into a crowd + 300,000+ counter */}
            <motion.div
              style={{ opacity: beat1Opacity, y: beat1Y }}
              className="absolute inset-0 flex flex-col items-center justify-center text-center gap-7"
            >
              {/* Multiplying dots stage */}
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
                  />
                ))}
              </div>

              <div>
                <div className="font-mono text-4xl sm:text-6xl font-semibold tracking-tight text-white tabular-nums">
                  {count.toLocaleString('en-US')}
                  {count >= 300000 ? '+' : ''}
                </div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mt-1.5">
                  candidates
                </p>
              </div>

              <p className="text-base sm:text-xl text-zinc-200 leading-relaxed max-w-2xl">
                {narration.chapter2.line1}
              </p>
            </motion.div>

            {/* BEAT 2: Excel spreadsheet rows flowing into Database */}
            <motion.div
              style={{ opacity: beat2Opacity, y: beat2Y }}
              className="absolute inset-0 flex flex-col items-center justify-center text-center gap-7"
            >
              <div className="w-full max-w-md flex flex-col items-center gap-3">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
                  <FileSpreadsheet className="h-4 w-4 text-white" />
                  <span>Excel Imports (300,000+ rows)</span>
                </div>

                {/* Animated streaming rows */}
                <div className="relative w-full space-y-2 py-2">
                  {SHEET_ROWS.map((row, idx) => (
                    <motion.div
                      key={row}
                      style={{ y: rowYs[idx], opacity: rowOs[idx] }}
                      className="flex items-center justify-between px-3.5 py-2 border border-white/15 bg-zinc-950 font-mono text-[11px] text-zinc-300"
                    >
                      <span>{row}</span>
                      <Check className="h-3.5 w-3.5 text-white shrink-0" />
                    </motion.div>
                  ))}
                </div>

                {/* Destination database */}
                <div className="mt-4 inline-flex items-center gap-2.5 px-5 py-2.5 border border-white/40 bg-white/5 font-mono text-xs text-white">
                  <Database className="h-4 w-4" />
                  <span>MySQL → Validated Reports</span>
                </div>
              </div>

              <p className="text-base sm:text-xl text-zinc-200 leading-relaxed max-w-2xl">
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
}

function CrowdDot({ expand, targetX, targetY, size }: CrowdDotProps) {
  const x = useTransform(expand, [0, 1], [0, targetX]);
  const y = useTransform(expand, [0, 1], [0, targetY]);
  const opacity = useTransform(expand, [0, 0.25, 1], [0.2, 0.85, 0.9]);

  return (
    <motion.span
      style={{
        x,
        y,
        opacity,
        width: size,
        height: size,
      }}
      className="absolute rounded-full bg-white"
    />
  );
}
