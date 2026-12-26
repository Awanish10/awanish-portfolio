import React from 'react';
import { Award, GraduationCap, ShieldCheck } from 'lucide-react';
import { certifications, education } from '../data/resume';
import { useReveal } from '../hooks/useReveal';
import SectionHeading from './SectionHeading';

export default function Credentials() {
  const [ref, visible] = useReveal();

  return (
    <section id="credentials" className="py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications & education"
          description="Verified cloud architecture expertise backed by formal computer applications training."
        />

        <div
          ref={ref}
          className={`grid lg:grid-cols-3 gap-5 reveal ${visible ? 'is-visible' : ''}`}
        >
          {certifications.map((cert) => (
            <div
              key={cert.badge}
              className={`relative rounded-2xl border p-6 overflow-hidden transition-all hover:-translate-y-0.5 ${
                cert.highlight
                  ? 'border-emerald-500/40 bg-gradient-to-br from-emerald-500/10 via-white to-white dark:from-emerald-500/10 dark:via-surface-900/90 dark:to-surface-900/70'
                  : 'border-slate-200 dark:border-slate-800/90 bg-white dark:bg-surface-900/65 hover:border-cyan-500/40'
              }`}
            >
              <div className="flex items-start justify-between gap-3 mb-5">
                <div
                  className={`h-12 w-12 rounded-2xl flex items-center justify-center border ${
                    cert.highlight
                      ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30'
                      : 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/25'
                  }`}
                >
                  {cert.highlight ? (
                    <Award className="h-6 w-6" />
                  ) : (
                    <ShieldCheck className="h-6 w-6" />
                  )}
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 dark:bg-surface-800 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700">
                  {cert.level}
                </span>
              </div>

              <div className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400 mb-1.5">
                {cert.issuer}
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white leading-snug">
                {cert.title}
              </h3>

              <div className="mt-5 pt-4 border-t border-slate-200/60 dark:border-slate-800/80 flex items-center justify-between font-mono text-[11px] text-slate-500 dark:text-slate-400">
                <span>Credential</span>
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  {cert.badge}
                </span>
              </div>
            </div>
          ))}

          {/* Education Card */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-surface-900/65 p-6 hover:border-amber-500/40 transition-all hover:-translate-y-0.5 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-3 mb-5">
                <div className="h-12 w-12 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/25 flex items-center justify-center">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 dark:bg-surface-800 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700">
                  Class of {education.year}
                </span>
              </div>

              <div className="font-mono text-[11px] text-amber-600 dark:text-amber-400 mb-1.5">
                Education
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white leading-snug">
                {education.degree}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                {education.university}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-200/60 dark:border-slate-800/80 flex items-center justify-between font-mono text-[11px] text-slate-500 dark:text-slate-400">
              <span>Postgraduate Degree</span>
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                {education.year}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
