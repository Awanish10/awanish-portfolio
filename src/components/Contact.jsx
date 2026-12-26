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
      className="py-20 sm:py-24 bg-neutral-50 dark:bg-surface-900/50 border-t border-neutral-200 dark:border-neutral-800"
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
            <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="h-10 w-10 rounded-lg bg-black dark:bg-white text-white dark:text-black flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      Email
                    </div>
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-sm font-semibold text-black dark:text-white hover:underline truncate block"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-mono border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-surface-900 text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied</span>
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
                className="flex items-center gap-3 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black p-5 hover:border-black dark:hover:border-white transition-colors"
              >
                <div className="h-10 w-10 rounded-lg bg-neutral-100 dark:bg-neutral-900 text-black dark:text-white border border-neutral-200 dark:border-neutral-800 flex items-center justify-center shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    Phone
                  </div>
                  <div className="text-sm font-semibold text-black dark:text-white">
                    {profile.phoneDisplay}
                  </div>
                </div>
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black p-5 hover:border-black dark:hover:border-white transition-colors"
              >
                <div className="h-10 w-10 rounded-lg bg-neutral-100 dark:bg-neutral-900 text-black dark:text-white border border-neutral-200 dark:border-neutral-800 flex items-center justify-center shrink-0">
                  <Github className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    GitHub
                  </div>
                  <div className="text-sm font-semibold text-black dark:text-white">
                    {profile.githubHandle}
                  </div>
                </div>
              </a>
            </div>

            <a
              href={profile.resumePath}
              download="Awanish_Mishra_Resume.pdf"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm bg-black hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-black transition-all"
            >
              <Download className="h-4 w-4" />
              <span>Download Full Resume (PDF)</span>
            </a>
          </div>

          {/* Quick Message Composer */}
          <form
            onSubmit={handleSendEmail}
            className="lg:col-span-7 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black p-6 sm:p-7 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div>
                <h3 className="font-display text-xl font-bold text-black dark:text-white">
                  Send a quick message
                </h3>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
                  Write a note below and launch it directly via Email or WhatsApp.
                </p>
              </div>

              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs text-neutral-600 dark:text-neutral-400 mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full rounded-lg border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-surface-900 px-4 py-2.5 text-sm text-black dark:text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-black/15 dark:focus:ring-white/20 focus:border-black dark:focus:border-white"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs text-neutral-600 dark:text-neutral-400 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, project, or question..."
                  className="w-full rounded-lg border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-surface-900 px-4 py-2.5 text-sm text-black dark:text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-black/15 dark:focus:ring-white/20 focus:border-black dark:focus:border-white resize-none"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-5 mt-5 border-t border-neutral-200 dark:border-neutral-800">
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg font-semibold text-sm bg-black hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-black transition-all"
              >
                <Send className="h-4 w-4" />
                <span>Send via Email</span>
              </button>

              <button
                type="button"
                onClick={handleSendWhatsApp}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg font-semibold text-sm bg-white dark:bg-surface-900 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-black dark:text-white border border-black dark:border-white transition-all"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Message on WhatsApp</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
