'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { narration } from '@/data/story';

interface CloudChapterProps {
  reduced: boolean;
}

const ARCH_NODES = [
  { id: 'users', x: 70, y: 120, label: 'Candidates' },
  { id: 'cognito', x: 225, y: 120, label: 'Cognito' },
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

  // Self-drawing SVG path lengths driven by scroll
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
        className="min-h-[82svh] flex items-center justify-center px-6 py-20 border-b border-white/10"
      >
        <div className="max-w-3xl w-full space-y-8">
          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
              {narration.chapter3.number} · {narration.chapter3.period} ·{' '}
              {narration.chapter3.company}
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">
              {narration.chapter3.title}
            </h2>
          </div>

          <div className="border border-white/15 bg-zinc-950 p-6 font-mono text-xs text-zinc-300 flex flex-wrap items-center gap-3">
            <span>GitHub Actions</span>
            <span className="text-zinc-600">→</span>
            <span>AWS Lambda (Node.js)</span>
            <span className="text-zinc-600">·</span>
            <span>Cognito</span>
            <span className="text-zinc-600">→</span>
            <span>RDS / S3</span>
          </div>

          <p className="text-lg sm:text-2xl text-zinc-200 leading-relaxed max-w-2xl">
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
      className="relative h-[250svh] border-t border-white/10"
    >
      <div className="sticky top-0 h-[100svh] flex items-center justify-center px-6 pt-14 overflow-hidden">
        <div className="max-w-4xl w-full space-y-8 sm:space-y-10 text-center">
          {/* Header */}
          <motion.div style={{ opacity: headOpacity }} className="space-y-2">
            <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-zinc-400">
              {narration.chapter3.number} · {narration.chapter3.period} ·{' '}
              {narration.chapter3.company}
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">
              {narration.chapter3.title}
            </h2>
          </motion.div>

          {/* Self-drawing serverless architecture diagram */}
          <motion.div
            style={{ opacity: diagOpacity }}
            className="border border-white/15 bg-zinc-950/80 px-4 py-6 sm:p-8"
          >
            <svg
              viewBox="0 0 620 180"
              className="w-full h-auto max-w-2xl mx-auto overflow-visible"
              role="img"
              aria-label="Serverless architecture diagram connecting GitHub Actions, Cognito, AWS Lambda, and RDS/S3"
            >
              {/* Connecting lines draw themselves with scroll */}
              <motion.path
                d="M 70 120 L 225 120"
                stroke="rgba(255,255,255,0.65)"
                strokeWidth="1.5"
                fill="none"
                style={{ pathLength: line1 }}
              />
              <motion.path
                d="M 225 120 L 390 120"
                stroke="rgba(255,255,255,0.65)"
                strokeWidth="1.5"
                fill="none"
                style={{ pathLength: line2 }}
              />
              <motion.path
                d="M 390 120 L 550 120"
                stroke="rgba(255,255,255,0.65)"
                strokeWidth="1.5"
                fill="none"
                style={{ pathLength: line3 }}
              />
              <motion.path
                d="M 390 36 L 390 120"
                stroke="rgba(255,255,255,0.5)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                fill="none"
                style={{ pathLength: lineDeploy }}
              />

              {/* Nodes */}
              {ARCH_NODES.map((node) => (
                <g key={node.id}>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="16"
                    fill="#09090b"
                    stroke="rgba(255,255,255,0.35)"
                    strokeWidth="1"
                  />
                  <circle cx={node.x} cy={node.y} r="4.5" fill="#ffffff" />
                  <text
                    x={node.x}
                    y={node.id === 'gha' ? node.y - 24 : node.y + 34}
                    textAnchor="middle"
                    fill="#e4e4e7"
                    fontSize="11"
                    fontFamily="var(--font-jetbrains-mono), monospace"
                  >
                    {node.label}
                  </text>
                </g>
              ))}
            </svg>
          </motion.div>

          {/* Exact Chapter 3 Narration */}
          <motion.p
            style={{ opacity: textOpacity, y: textY }}
            className="text-lg sm:text-2xl text-zinc-200 leading-relaxed max-w-2xl mx-auto"
          >
            {narration.chapter3.line1}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
