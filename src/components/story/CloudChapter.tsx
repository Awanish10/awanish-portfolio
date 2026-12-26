'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { narration } from '@/data/story';

interface CloudChapterProps {
  reduced: boolean;
}

const ARCH_NODES = [
  { id: 'users', x: 70, y: 120, label: 'Candidates' },
  { id: 'cognito', x: 225, y: 120, label: 'Amazon Cognito' },
  { id: 'lambda', x: 390, y: 120, label: 'AWS Lambda' },
  { id: 'rds', x: 550, y: 120, label: 'RDS / S3' },
  { id: 'gha', x: 390, y: 36, label: 'GitHub Actions' },
];

export default function CloudChapter({ reduced }: CloudChapterProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const headOpacity = useTransform(scrollYProgress, [0, 0.14, 0.88, 1], [0, 1, 1, 0.2]);
  const diagOpacity = useTransform(scrollYProgress, [0.1, 0.24, 0.88, 1], [0, 1, 1, 0.25]);

  const line1 = useTransform(scrollYProgress, [0.18, 0.34], [0, 1]);
  const line2 = useTransform(scrollYProgress, [0.28, 0.44], [0, 1]);
  const line3 = useTransform(scrollYProgress, [0.38, 0.54], [0, 1]);
  const lineDeploy = useTransform(scrollYProgress, [0.46, 0.64], [0, 1]);

  const textOpacity = useTransform(scrollYProgress, [0.36, 0.6, 0.88, 1], [0, 1, 1, 0.2]);
  const textY = useTransform(scrollYProgress, [0.36, 0.6], [20, 0]);

  if (reduced) {
    return (
      <section
        id="into-the-cloud"
        className="min-h-[82svh] flex items-center justify-center px-6 py-20 border-b border-slate-800/70 bg-gradient-to-b from-[#081523] to-[#0b1120]"
      >
        <div className="max-w-3xl w-full space-y-8">
          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-sky-300/90">
              {narration.chapter3.number} · {narration.chapter3.period}
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-slate-100">
              {narration.chapter3.title}
            </h2>
            <img
              src="/logos/vensysco-white.webp"
              alt="Vensysco Technologies"
              className="h-8 w-auto opacity-95 pt-1"
            />
          </div>

          <div className="rounded-2xl border border-sky-500/25 surface-glass p-6 font-mono text-xs text-sky-100 flex flex-wrap items-center gap-3">
            <span>GitHub Actions</span>
            <span className="text-sky-400">→</span>
            <span>AWS Lambda (Node.js)</span>
            <span className="text-slate-500">·</span>
            <span>Cognito</span>
            <span className="text-sky-400">→</span>
            <span>RDS / S3</span>
          </div>

          <p className="text-lg sm:text-2xl text-slate-200 leading-relaxed max-w-2xl">
            {narration.chapter3.line1}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="into-the-cloud"
      ref={containerRef}
      className="relative h-[250svh] border-t border-slate-800/70 bg-gradient-to-b from-[#081523] via-[#09192b] to-[#0b1120]"
    >
      <div className="sticky top-0 h-[100svh] flex items-center justify-center px-6 pt-14 overflow-hidden">
        {/* Soft calm sky-blue cloud atmosphere */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 h-[420px] w-[620px] rounded-full bg-sky-500/[0.09] blur-[130px]"
        />

        <div className="relative max-w-4xl w-full space-y-8 sm:space-y-10 text-center">
          <motion.div style={{ opacity: headOpacity }} className="space-y-2.5 flex flex-col items-center">
            <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-sky-300/90">
              {narration.chapter3.number} · {narration.chapter3.period}
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-slate-100">
              {narration.chapter3.title}
            </h2>
            <img
              src="/logos/vensysco-white.webp"
              alt="Vensysco Technologies"
              className="h-8 sm:h-9 w-auto opacity-95 mt-1"
            />
          </motion.div>

          {/* Self-drawing sky-blue architecture diagram */}
          <motion.div
            style={{ opacity: diagOpacity }}
            className="rounded-2xl border border-sky-400/20 surface-glass px-4 py-6 sm:p-8 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]"
          >
            <svg
              viewBox="0 0 620 180"
              className="w-full h-auto max-w-2xl mx-auto overflow-visible"
              role="img"
              aria-label="Serverless architecture diagram connecting GitHub Actions, Cognito, AWS Lambda, and RDS/S3"
            >
              <motion.path
                d="M 70 120 L 225 120"
                stroke="#38bdf8"
                strokeOpacity="0.8"
                strokeWidth="1.75"
                fill="none"
                style={{ pathLength: line1 }}
              />
              <motion.path
                d="M 225 120 L 390 120"
                stroke="#38bdf8"
                strokeOpacity="0.8"
                strokeWidth="1.75"
                fill="none"
                style={{ pathLength: line2 }}
              />
              <motion.path
                d="M 390 120 L 550 120"
                stroke="#38bdf8"
                strokeOpacity="0.8"
                strokeWidth="1.75"
                fill="none"
                style={{ pathLength: line3 }}
              />
              <motion.path
                d="M 390 36 L 390 120"
                stroke="#fbbf24"
                strokeOpacity="0.85"
                strokeWidth="1.75"
                strokeDasharray="4 4"
                fill="none"
                style={{ pathLength: lineDeploy }}
              />

              {ARCH_NODES.map((node) => {
                const isDeploy = node.id === 'gha';
                return (
                  <g key={node.id}>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="17"
                      fill="#0b1526"
                      stroke={isDeploy ? 'rgba(251,191,36,0.55)' : 'rgba(56,189,248,0.5)'}
                      strokeWidth="1.25"
                    />
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="5"
                      fill={isDeploy ? '#fbbf24' : '#38bdf8'}
                    />
                    <text
                      x={node.x}
                      y={isDeploy ? node.y - 25 : node.y + 35}
                      textAnchor="middle"
                      fill="#e2e8f0"
                      fontSize="11.5"
                      fontFamily="var(--font-jetbrains-mono), monospace"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </motion.div>

          <motion.p
            style={{ opacity: textOpacity, y: textY }}
            className="text-lg sm:text-2xl text-slate-200 leading-relaxed max-w-2xl mx-auto"
          >
            {narration.chapter3.line1}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
