import React, { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Github,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { profile } from '../data/resume';
import { useReveal } from '../hooks/useReveal';
import SectionHeading from './SectionHeading';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [ref, visible] = useReveal();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const input = document.createElement('input');
      input.value = profile.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const buildText = () => {
    const sender = name.trim() ? `Hi Awanish, I'm ${name.trim()}.` : 'Hi Awanish,';
    const body = message.trim() || 'I would like to connect regarding a backend / cloud opportunity.';
    return `${sender}\n\n${body}`;
  };

  const handleSendWhatsApp = () => {
    const url = `${profile.whatsappHref}?text=${encodeURIComponent(buildText())}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleSendEmail = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      name.trim() ? `Portfolio Inquiry from ${name.trim()}` : 'Portfolio Inquiry'
    );
    const body = encodeURIComponent(buildText());
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 bg-slate-100/60 dark:bg-surface-900/35 border-t border-slate-200/70 dark:border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let’s build something reliable together"
          description="Open to senior Node.js / Backend / Cloud roles, freelance architecture consulting, and interesting engineering collaborations."
        />

        <div
          ref={ref}
          className={`grid lg:grid-cols-12 gap-6 reveal ${visible ? 'is-visible' : ''}`}
        >
          {/* Direct Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-900/75 p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Email
                    </div>
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-sm font-semibold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 truncate block"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-mono border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-surface-800 text-slate-700 dark:text-slate-300 hover:border-emerald-500/50 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <a
                href={`tel:${profile.phoneHref}`}
                className="flex items-center gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-900/75 p-5 hover:border-emerald-500/40 transition-colors"
              >
                <div className="h-10 w-10 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 flex items-center justify-center shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Phone
                  </div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    {profile.phoneDisplay}
                  </div>
                </div>
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-900/75 p-5 hover:border-emerald-500/40 transition-colors"
              >
                <div className="h-10 w-10 rounded-xl bg-slate-900 dark:bg-surface-800 text-white border border-slate-700/60 flex items-center justify-center shrink-0">
                  <Github className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    GitHub
                  </div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    {profile.githubHandle}
                  </div>
                </div>
              </a>
            </div>

            <a
              href={profile.resumePath}
              download="Awanish_Mishra_Resume.pdf"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl font-semibold text-sm bg-slate-900 hover:bg-slate-800 dark:bg-surface-800 dark:hover:bg-surface-700 text-white border border-slate-700/70 transition-all"
            >
              <Download className="h-4 w-4 text-emerald-400" />
              <span>Download Full Resume (PDF)</span>
            </a>
          </div>

          {/* Quick Message Composer */}
          <form
            onSubmit={handleSendEmail}
            className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-900/75 p-6 sm:p-7 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Send a quick message
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Write a note below and launch it directly via Email or WhatsApp.
                </p>
              </div>

              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs text-slate-600 dark:text-slate-400 mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-surface-950/70 px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs text-slate-600 dark:text-slate-400 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, project, or question..."
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-surface-950/70 px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 resize-none"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-5 mt-5 border-t border-slate-100 dark:border-slate-800">
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-emerald-600 hover:bg-emerald-500 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-surface-950 transition-all shadow-sm hover:shadow-glow"
              >
                <Send className="h-4 w-4" />
                <span>Send via Email</span>
              </button>

              <button
                type="button"
                onClick={handleSendWhatsApp}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-white dark:bg-surface-800 hover:bg-slate-100 dark:hover:bg-surface-700 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 transition-all"
              >
                <MessageCircle className="h-4 w-4 text-emerald-500" />
                <span>Message on WhatsApp</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
