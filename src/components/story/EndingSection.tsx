'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Download, Github, Mail, MessageCircle, Youtube } from 'lucide-react';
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
      className="relative min-h-[86svh] flex flex-col justify-between px-6 pt-24 pb-12 border-t border-slate-800/80 dot-subtle-grid bg-gradient-to-b from-[#0d1424] to-[#0b1120]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 h-[380px] w-[520px] rounded-full bg-amber-500/[0.08] blur-[120px]"
      />

      <motion.div
        {...revealProps}
        className="relative max-w-3xl mx-auto text-center my-auto space-y-10"
      >
        <div className="flex justify-center" aria-hidden="true">
          <span className="h-3.5 w-3.5 rounded-full data-dot-glow" />
        </div>

        <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.18] text-slate-100">
          {narration.ending.line}
        </h2>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href={`mailto:${links.email}`}
            className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl text-sm font-semibold bg-amber-400 text-slate-950 hover:bg-amber-300 transition-all shadow-[0_0_28px_-8px_rgba(251,191,36,0.5)]"
          >
            <Mail className="h-4 w-4" />
            <span>Email</span>
          </a>

          <a
            href={links.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl text-sm font-medium border border-slate-700 bg-slate-900/70 text-slate-100 hover:border-amber-400/60 hover:text-amber-200 transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>

          <a
            href={links.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl text-sm font-medium border border-slate-700 bg-slate-900/70 text-slate-100 hover:border-amber-400/60 hover:text-amber-200 transition-colors"
          >
            <Github className="h-4 w-4" />
            <span>GitHub</span>
          </a>

          <a
            href={links.youtube}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl text-sm font-medium border border-slate-700 bg-slate-900/70 text-slate-100 hover:border-amber-400/60 hover:text-amber-200 transition-colors"
          >
            <Youtube className="h-4 w-4" />
            <span>YouTube</span>
          </a>

          <a
            href={links.resume}
            download="Awanish_Mishra_Resume.pdf"
            className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl text-sm font-medium border border-slate-700 bg-slate-900/70 text-slate-100 hover:border-amber-400/60 hover:text-amber-200 transition-colors"
          >
            <Download className="h-4 w-4" />
            <span>Download Resume</span>
          </a>
        </div>

        <p className="font-mono text-xs text-slate-400">
          {links.email} · {links.githubLabel}
        </p>
      </motion.div>

      <footer className="relative max-w-5xl w-full mx-auto pt-12 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-slate-400">
        <span>Awanish Mishra · Noida, India</span>
        <div className="flex flex-wrap items-center justify-center gap-5">
          <a href={links.phoneHref} className="hover:text-amber-200 transition-colors">
            Phone: {links.phone}
          </a>
          <a
            href={links.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="hover:text-amber-200 transition-colors inline-flex items-center gap-1"
          >
            WhatsApp: {links.whatsappLabel}
            <ArrowUpRight className="h-3 w-3" />
          </a>
          <a
            href={links.youtube}
            target="_blank"
            rel="noreferrer"
            className="hover:text-amber-200 transition-colors inline-flex items-center gap-1"
          >
            YouTube
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
      </footer>
    </section>
  );
}
