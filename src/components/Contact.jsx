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
    } catch {
      const input = document.createElement('input');
      input.value = profile.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const buildText = () => {
    const sender = name.trim() ? `Hi Awanish, I'm ${name.trim()}.` : 'Hi Awanish,';
    const body =
      message.trim() || 'I would like to connect regarding a backend / cloud opportunity.';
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
      className="py-20 sm:py-24 bg-[#fafafa] dark:bg-surface-950 border-t border-neutral-200/80 dark:border-neutral-800 relative"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let’s talk about your next project"
          description="Reach out directly via Email, Phone, or WhatsApp—usually replies within a few hours."
        />

        <div
          ref={ref}
          className={`grid lg:grid-cols-12 gap-6 reveal ${visible ? 'is-visible' : ''}`}
        >
          {/* Direct Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-surface-900 p-5 card-elevated">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="h-11 w-11 rounded-2xl bg-black dark:bg-white text-white dark:text-black flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-neutral-500 dark:text-neutral-400">Email</div>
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
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-black text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <a
                href={`tel:${profile.phoneHref}`}
                className="flex items-center gap-3.5 rounded-3xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-surface-900 p-5 card-elevated hover:-translate-y-0.5 transition-all"
              >
                <div className="h-11 w-11 rounded-2xl bg-neutral-100 dark:bg-black text-black dark:text-white border border-neutral-200/80 dark:border-neutral-800 flex items-center justify-center shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs text-neutral-500 dark:text-neutral-400">Phone</div>
                  <div className="text-sm font-semibold text-black dark:text-white">
                    {profile.phoneDisplay}
                  </div>
                </div>
              </a>

              <a
                href={profile.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3.5 rounded-3xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-surface-900 p-5 card-elevated hover:-translate-y-0.5 transition-all"
              >
                <div className="h-11 w-11 rounded-2xl bg-neutral-100 dark:bg-black text-black dark:text-white border border-neutral-200/80 dark:border-neutral-800 flex items-center justify-center shrink-0">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs text-neutral-500 dark:text-neutral-400">WhatsApp</div>
                  <div className="text-sm font-semibold text-black dark:text-white">
                    {profile.whatsappDisplay}
                  </div>
                </div>
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3.5 rounded-3xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-surface-900 p-5 card-elevated hover:-translate-y-0.5 transition-all"
              >
                <div className="h-11 w-11 rounded-2xl bg-neutral-100 dark:bg-black text-black dark:text-white border border-neutral-200/80 dark:border-neutral-800 flex items-center justify-center shrink-0">
                  <Github className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs text-neutral-500 dark:text-neutral-400">GitHub</div>
                  <div className="text-sm font-semibold text-black dark:text-white">
                    {profile.githubHandle}
                  </div>
                </div>
              </a>
            </div>

            <a
              href={profile.resumePath}
              download="Awanish_Mishra_Resume.pdf"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl font-semibold text-sm bg-black hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-black transition-all card-elevated"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>

          {/* Quick Friendly Message Composer */}
          <form
            onSubmit={handleSendEmail}
            className="lg:col-span-7 rounded-3xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-surface-900 p-6 sm:p-8 card-elevated flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div>
                <h3 className="font-display text-xl font-bold text-black dark:text-white">
                  Send a quick message
                </h3>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
                  Fill in a short note and send it via Email or WhatsApp in one tap.
                </p>
              </div>

              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-black px-4 py-3 text-sm text-black dark:text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-black/10 dark:focus:ring-white/15 focus:border-black dark:focus:border-white transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hi Awanish, we have a senior Node.js / AWS role..."
                  className="w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-black px-4 py-3 text-sm text-black dark:text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-black/10 dark:focus:ring-white/15 focus:border-black dark:focus:border-white transition-all resize-none"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-6 mt-5 border-t border-neutral-100 dark:border-neutral-800">
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm bg-black hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-black transition-all"
              >
                <Send className="h-4 w-4" />
                <span>Send via Email</span>
              </button>

              <button
                type="button"
                onClick={handleSendWhatsApp}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm bg-white dark:bg-black hover:bg-neutral-100 dark:hover:bg-neutral-800 text-black dark:text-white border border-neutral-300 dark:border-neutral-700 transition-all"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send on WhatsApp</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Friendly Floating Toast Feedback */}
      {copied && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-50 toast-in inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-black text-white dark:bg-white dark:text-black text-xs font-semibold shadow-xl"
        >
          <Check className="h-3.5 w-3.5" />
          <span>Email copied to clipboard!</span>
        </div>
      )}
    </section>
  );
}
