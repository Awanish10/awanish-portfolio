'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Award, GraduationCap } from 'lucide-react';
import {
  certifications,
  education,
  narration,
  proofProjects,
  recruiterSummary,
} from '@/data/story';

interface ProofSectionProps {
  reduced: boolean;
}

export default function ProofSection({ reduced }: ProofSectionProps) {
  const revealProps = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.55, ease: 'easeOut' as const },
      };

  return (
    <section
      id="proof"
      className="relative px-5 sm:px-6 py-24 sm:py-28 border-t border-white/10 bg-[#080808]"
    >
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Heading */}
        <motion.div {...revealProps} className="space-y-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
            {narration.chapter4.number}
          </p>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">
            {narration.chapter4.title}
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-xl">
            Verified credentials, education, and live production websites.
          </p>
        </motion.div>

        {/* Quick Recruiter Summary Ledger (landing target for "Skip to summary") */}
        <motion.div {...revealProps} className="border-t border-b border-white/10 divide-y divide-white/10">
          {recruiterSummary.map((row) => (
            <div
              key={row.label}
              className="py-4 grid sm:grid-cols-12 gap-1.5 sm:gap-6 items-baseline"
            >
              <div className="sm:col-span-3 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                {row.label}
              </div>
              <div className="sm:col-span-9 text-sm text-zinc-200 leading-relaxed">
                {row.value}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Certifications & Education Grid (Card grid appears only at the end) */}
        <motion.div {...revealProps} className="space-y-5">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
            Certifications &amp; Education
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            {certifications.map((cert) => (
              <div
                key={cert.title}
                className="border border-white/12 bg-zinc-950 p-6 flex flex-col justify-between gap-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <Award className="h-5 w-5 text-white shrink-0" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400 border border-white/15 px-2 py-0.5">
                    {cert.level}
                  </span>
                </div>
                <p className="text-base font-medium text-white leading-snug">{cert.title}</p>
              </div>
            ))}

            <div className="border border-white/12 bg-zinc-950 p-6 flex flex-col justify-between gap-6">
              <div className="flex items-start justify-between gap-3">
                <GraduationCap className="h-5 w-5 text-white shrink-0" />
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400 border border-white/15 px-2 py-0.5">
                  {education.year}
                </span>
              </div>
              <div>
                <p className="text-base font-medium text-white leading-snug">{education.degree}</p>
                <p className="text-xs text-zinc-400 mt-1">{education.institution}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Live Projects Grid */}
        <motion.div {...revealProps} className="space-y-5">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
            Live Projects
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {proofProjects.map((project) => (
              <a
                key={project.url}
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="group border border-white/12 bg-zinc-950 p-6 hover:border-white/40 transition-colors flex flex-col justify-between gap-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500 mb-1.5">
                      {project.note}
                    </p>
                    <h4 className="text-lg font-medium text-white group-hover:underline underline-offset-4">
                      {project.title}
                    </h4>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-zinc-400 group-hover:text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                </div>
                <span className="font-mono text-xs text-zinc-400">{project.displayUrl}</span>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
