import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Send } from 'lucide-react';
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
    } catch {
      const el = document.createElement('input');
      el.value = profile.email;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const buildBody = () => {
    const greeting = name.trim() ? `Hi Awanish,\n\nI'm ${name.trim()}.` : 'Hi Awanish,';
    const text =
      message.trim() ||
      'I would like to connect regarding a senior backend / cloud opportunity.';
    return `${greeting}\n\n${text}`;
  };

  const handleEmail = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      name.trim() ? `Inquiry from ${name.trim()}` : 'Engineering Role / Project Inquiry'
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${encodeURIComponent(
      buildBody()
    )}`;
  };

  const handleWhatsApp = () => {
    window.open(
      `${profile.whatsappHref}?text=${encodeURIComponent(buildBody())}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-white dark:bg-zinc-950">
      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        <SectionHeading
          number="07 / Contact"
          title="Get in Touch"
          description="Available for senior Node.js / Backend / Cloud engineering roles and architecture discussions."
        />

        <div
          ref={ref}
          className={`grid lg:grid-cols-12 gap-10 lg:gap-12 reveal ${visible ? 'is-visible' : ''}`}
        >
          {/* Left Contact Ledger */}
          <div className="lg:col-span-5">
            <dl className="divide-y divide-zinc-200 dark:divide-zinc-800 border-t border-b border-zinc-200 dark:border-zinc-800">
              <div className="py-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
                    Email
                  </dt>
                  <dd className="text-sm font-medium text-zinc-950 dark:text-zinc-50 truncate mt-0.5">
                    <a href={`mailto:${profile.email}`} className="hover:underline underline-offset-4">
                      {profile.email}
                    </a>
                  </dd>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="shrink-0 inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1 border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:border-zinc-950 dark:hover:border-zinc-50 hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors"
                >
                  {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="py-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
                  Phone
                </dt>
                <dd className="text-sm font-medium text-zinc-950 dark:text-zinc-50 mt-0.5">
                  <a href={`tel:${profile.phoneHref}`} className="hover:underline underline-offset-4">
                    {profile.phoneDisplay}
                  </a>
                </dd>
              </div>

              <div className="py-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
                  WhatsApp
                </dt>
                <dd className="text-sm font-medium text-zinc-950 dark:text-zinc-50 mt-0.5">
                  <a
                    href={profile.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:underline underline-offset-4"
                  >
                    {profile.whatsappDisplay}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </dd>
              </div>

              <div className="py-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
                  GitHub
                </dt>
                <dd className="text-sm font-medium text-zinc-950 dark:text-zinc-50 mt-0.5">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:underline underline-offset-4"
                  >
                    {profile.githubHandle}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </dd>
              </div>

              <div className="py-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
                  YouTube
                </dt>
                <dd className="text-sm font-medium text-zinc-950 dark:text-zinc-50 mt-0.5">
                  <a
                    href={profile.youtube}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:underline underline-offset-4"
                  >
                    youtube.com/{profile.youtubeHandle}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </dd>
              </div>
            </dl>

            <a
              href={profile.resumePath}
              download="Awanish_Mishra_Resume.pdf"
              className="mt-6 w-full inline-flex items-center justify-center gap-2 h-11 px-5 text-sm font-medium border border-zinc-950 dark:border-zinc-50 text-zinc-950 dark:text-zinc-50 hover:bg-zinc-950 hover:text-white dark:hover:bg-zinc-50 dark:hover:text-zinc-950 transition-colors"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>

          {/* Right Minimal Inquiry Form */}
          <form
            onSubmit={handleEmail}
            className="lg:col-span-7 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 sm:p-8 space-y-5"
          >
            <div>
              <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
                Direct Message
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                Compose a short message and dispatch it via Email or WhatsApp.
              </p>
            </div>

            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5"
              >
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name or company"
                className="w-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-950 dark:focus:border-zinc-50 transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Role details, timeline, or project scope..."
                className="w-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-950 dark:focus:border-zinc-50 transition-colors resize-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-5 text-sm font-medium bg-zinc-950 hover:bg-zinc-800 dark:bg-zinc-50 dark:hover:bg-zinc-200 text-white dark:text-zinc-950 transition-colors"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Send Email</span>
              </button>
              <button
                type="button"
                onClick={handleWhatsApp}
                className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-5 text-sm font-medium border border-zinc-300 dark:border-zinc-700 text-zinc-950 dark:text-zinc-50 hover:border-zinc-950 dark:hover:border-zinc-50 transition-colors"
              >
                <span>Send on WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </form>
        </div>
      </div>

      {copied && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-50 toast-in inline-flex items-center gap-2 px-4 py-2 bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950 text-xs font-mono"
        >
          <Check className="h-3.5 w-3.5" />
          <span>Email copied to clipboard</span>
        </div>
      )}
    </section>
  );
}
