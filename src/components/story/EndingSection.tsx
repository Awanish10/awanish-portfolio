'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Youtube,
} from 'lucide-react';
import { links, narration } from '@/data/story';

interface EndingSectionProps {
  reduced: boolean;
}

export default function EndingSection({ reduced }: EndingSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
    } catch {
      const el = document.createElement('input');
      el.value = links.email;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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
      className="relative min-h-[82svh] flex flex-col justify-between px-6 pt-24 pb-12 border-t border-slate-800/80 dot-subtle-grid bg-gradient-to-b from-[#0d1424] to-[#0b1120]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 h-[380px] w-[520px] rounded-full bg-amber-500/[0.08] blur-[120px]"
      />

      <motion.div
        {...revealProps}
        className="relative max-w-3xl mx-auto text-center my-auto space-y-8"
      >
        <div className="flex justify-center">
          <div className="relative">
            <img
              src={links.avatar}
              alt="Awanish Mishra"
              className="h-20 w-20 rounded-full object-cover object-left ring-2 ring-amber-400/50 shadow-[0_0_32px_-6px_rgba(251,191,36,0.4)]"
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full data-dot-glow ring-2 ring-[#0b1120]"
            />
          </div>
        </div>

        <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.18] text-slate-100">
          {narration.ending.line}
        </h2>

        {/* Tier 1: Primary Contact Actions */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3 pt-2">
          <a
            href={`mailto:${links.email}`}
            className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-xl text-sm font-semibold bg-amber-400 text-slate-950 hover:bg-amber-300 transition-all shadow-[0_0_28px_-8px_rgba(251,191,36,0.5)]"
          >
            <Mail className="h-4 w-4" />
            <span>Email</span>
          </a>

          <a
            href={links.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-xl text-sm font-medium border border-slate-600 bg-slate-900/75 text-slate-100 hover:border-amber-400/60 hover:text-amber-200 transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>

          <a
            href={links.resume}
            download="Awanish_Mishra_Resume.pdf"
            className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-xl text-sm font-medium border border-slate-600 bg-slate-900/75 text-slate-100 hover:border-amber-400/60 hover:text-amber-200 transition-colors"
          >
            <Download className="h-4 w-4" />
            <span>Download Resume</span>
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy email address"
            className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-xl text-sm font-medium border border-slate-700 bg-slate-900/60 text-slate-200 hover:border-amber-400/60 hover:text-amber-200 transition-colors"
          >
            {copied ? (
              <Check className="h-4 w-4 text-amber-300" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
            <span>{copied ? 'Copied' : 'Copy Email'}</span>
          </button>
        </div>

        {/* Tier 2: Profiles & Direct Phone */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 pt-2 text-xs font-mono text-slate-300">
          <a
            href={links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-amber-200 transition-colors"
          >
            <Linkedin className="h-3.5 w-3.5" />
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3 w-3 opacity-60" />
          </a>

          <a
            href={links.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-amber-200 transition-colors"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
            <ArrowUpRight className="h-3 w-3 opacity-60" />
          </a>

          <a
            href={links.youtube}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-amber-200 transition-colors"
          >
            <Youtube className="h-3.5 w-3.5" />
            <span>YouTube</span>
            <ArrowUpRight className="h-3 w-3 opacity-60" />
          </a>

          <a
            href={links.phoneHref}
            className="inline-flex items-center gap-1.5 hover:text-amber-200 transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{links.phone}</span>
          </a>
        </div>
      </motion.div>

      <footer className="relative max-w-5xl w-full mx-auto pt-10 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-slate-400">
        <span>Awanish Mishra · Noida</span>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })}
          className="inline-flex items-center gap-1.5 text-slate-300 hover:text-amber-200 transition-colors"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </footer>

      {copied && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-400 text-slate-950 font-mono text-xs font-semibold shadow-xl"
        >
          <Check className="h-3.5 w-3.5" />
          <span>Email copied to clipboard</span>
        </div>
      )}
    </section>
  );
}
