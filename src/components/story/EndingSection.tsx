'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Download, Github, Mail } from 'lucide-react';
import { links, narration } from '@/data/story';

interface EndingSectionProps {
  reduced: boolean;
}

export default function EndingSection({ reduced }: EndingSectionProps) {
  const revealProps = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.3 },
        transition: { duration: 0.6, ease: 'easeOut' as const },
      };

  return (
    <section
      id="ending"
      className="relative min-h-[86svh] flex flex-col justify-between px-6 pt-24 pb-12 border-t border-white/10 dot-subtle-grid"
    >
      <motion.div
        {...revealProps}
        className="max-w-3xl mx-auto text-center my-auto space-y-10"
      >
        {/* Resting single data dot */}
        <div className="flex justify-center" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-white data-dot-glow" />
        </div>

        <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.15] text-white">
          {narration.ending.line}
        </h2>

        {/* Exact requested action buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
          <a
            href={`mailto:${links.email}`}
            className="inline-flex items-center justify-center gap-2 h-12 px-6 text-sm font-medium bg-white text-black hover:bg-zinc-200 transition-colors"
          >
            <Mail className="h-4 w-4" />
            <span>Email</span>
          </a>

          <a
            href={links.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 h-12 px-6 text-sm font-medium border border-white/30 text-white hover:border-white transition-colors"
          >
            <Github className="h-4 w-4" />
            <span>GitHub</span>
          </a>

          <a
            href={links.resume}
            download="Awanish_Mishra_Resume.pdf"
            className="inline-flex items-center justify-center gap-2 h-12 px-6 text-sm font-medium border border-white/30 text-white hover:border-white transition-colors"
          >
            <Download className="h-4 w-4" />
            <span>Download Resume</span>
          </a>
        </div>

        <p className="font-mono text-xs text-zinc-500">
          {links.email} · {links.githubLabel}
        </p>
      </motion.div>

      {/* Quiet secondary footer with verified links */}
      <footer className="max-w-5xl w-full mx-auto pt-12 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-zinc-500">
        <span>Awanish Mishra · Noida, India</span>
        <div className="flex flex-wrap items-center justify-center gap-5">
          <a href={links.phoneHref} className="hover:text-white transition-colors">
            Phone: {links.phone}
          </a>
          <a
            href={links.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors inline-flex items-center gap-1"
          >
            WhatsApp: {links.whatsappLabel}
            <ArrowUpRight className="h-3 w-3" />
          </a>
          <a
            href={links.youtube}
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors inline-flex items-center gap-1"
          >
            YouTube
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
      </footer>
    </section>
  );
}
