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
          {certifications.map((cert) => {
            const isHero = cert.highlight;
            return (
              <div
                key={cert.badge}
                className={`relative rounded-2xl border p-6 overflow-hidden transition-all hover:-translate-y-0.5 ${
                  isHero
                    ? 'border-black bg-black text-white dark:border-white dark:bg-white dark:text-black'
                    : 'border-neutral-200 dark:border-neutral-800 bg-white dark:bg-surface-900 text-black dark:text-white hover:border-black dark:hover:border-white'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-5">
                  <div
                    className={`h-12 w-12 rounded-xl flex items-center justify-center border ${
                      isHero
                        ? 'bg-white/10 text-white border-white/25 dark:bg-black/10 dark:text-black dark:border-black/25'
                        : 'bg-neutral-100 dark:bg-neutral-800 text-black dark:text-white border-neutral-200 dark:border-neutral-700'
                    }`}
                  >
                    {isHero ? <Award className="h-6 w-6" /> : <ShieldCheck className="h-6 w-6" />}
                  </div>
                  <span
                    className={`font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                      isHero
                        ? 'bg-white text-black border-white dark:bg-black dark:text-white dark:border-black font-semibold'
                        : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border-neutral-200 dark:border-neutral-700'
                    }`}
                  >
                    {cert.level}
                  </span>
                </div>

                <div
                  className={`font-mono text-[11px] mb-1.5 ${
                    isHero
                      ? 'text-neutral-400 dark:text-neutral-600'
                      : 'text-neutral-500 dark:text-neutral-400'
                  }`}
                >
                  {cert.issuer}
                </div>
                <h3 className="font-display text-lg font-bold leading-snug">{cert.title}</h3>

                <div
                  className={`mt-5 pt-4 border-t flex items-center justify-between font-mono text-[11px] ${
                    isHero
                      ? 'border-white/15 text-neutral-400 dark:border-black/15 dark:text-neutral-600'
                      : 'border-neutral-200 dark:border-neutral-800 text-neutral-500 dark:text-neutral-400'
                  }`}
                >
                  <span>Credential</span>
                  <span
                    className={`font-semibold ${
                      isHero ? 'text-white dark:text-black' : 'text-black dark:text-white'
                    }`}
                  >
                    {cert.badge}
                  </span>
                </div>
              </div>
            );
          })}

          {/* Education Card */}
          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-surface-900 p-6 hover:border-black dark:hover:border-white transition-all hover:-translate-y-0.5 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-3 mb-5">
                <div className="h-12 w-12 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-black dark:text-white border border-neutral-200 dark:border-neutral-700 flex items-center justify-center">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700">
                  Class of {education.year}
                </span>
              </div>

              <div className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400 mb-1.5">
                Education
              </div>
              <h3 className="font-display text-lg font-bold text-black dark:text-white leading-snug">
                {education.degree}
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-2">
                {education.university}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
              <span>Postgraduate Degree</span>
              <span className="font-semibold text-black dark:text-white">{education.year}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
