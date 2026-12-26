import React from 'react';
import { Award, GraduationCap, ShieldCheck } from 'lucide-react';
import { certifications, education } from '../data/resume';
import { useReveal } from '../hooks/useReveal';
import SectionHeading from './SectionHeading';

export default function Credentials() {
  const [ref, visible] = useReveal();

  return (
    <section id="credentials" className="py-20 sm:py-24 bg-white dark:bg-surface-900/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications & education"
          description="Verified cloud architecture credentials paired with formal postgraduate study."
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
                className={`relative rounded-3xl border p-7 overflow-hidden card-elevated transition-all hover:-translate-y-0.5 ${
                  isHero
                    ? 'border-black bg-black text-white dark:border-white dark:bg-white dark:text-black'
                    : 'border-neutral-200/90 dark:border-neutral-800 bg-[#fafafa] dark:bg-surface-900 text-black dark:text-white'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-6">
                  <div
                    className={`h-12 w-12 rounded-2xl flex items-center justify-center border ${
                      isHero
                        ? 'bg-white/10 text-white border-white/20 dark:bg-black/10 dark:text-black dark:border-black/20'
                        : 'bg-white dark:bg-black text-black dark:text-white border-neutral-200 dark:border-neutral-800'
                    }`}
                  >
                    {isHero ? <Award className="h-6 w-6" /> : <ShieldCheck className="h-6 w-6" />}
                  </div>
                  <span
                    className={`text-[11px] font-semibold px-3 py-1 rounded-full ${
                      isHero
                        ? 'bg-white text-black dark:bg-black dark:text-white'
                        : 'bg-white dark:bg-black text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-800'
                    }`}
                  >
                    {cert.level}
                  </span>
                </div>

                <div
                  className={`text-xs mb-1.5 ${
                    isHero
                      ? 'text-neutral-400 dark:text-neutral-600'
                      : 'text-neutral-500 dark:text-neutral-400'
                  }`}
                >
                  {cert.issuer}
                </div>
                <h3 className="font-display text-lg font-bold leading-snug">{cert.title}</h3>

                <div
                  className={`mt-6 pt-4 border-t flex items-center justify-between text-xs ${
                    isHero
                      ? 'border-white/15 text-neutral-400 dark:border-black/15 dark:text-neutral-600'
                      : 'border-neutral-200/80 dark:border-neutral-800 text-neutral-500 dark:text-neutral-400'
                  }`}
                >
                  <span>Badge ID</span>
                  <span
                    className={`font-mono font-semibold ${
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
          <div className="rounded-3xl border border-neutral-200/90 dark:border-neutral-800 bg-[#fafafa] dark:bg-surface-900 p-7 card-elevated transition-all hover:-translate-y-0.5 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-3 mb-6">
                <div className="h-12 w-12 rounded-2xl bg-white dark:bg-black text-black dark:text-white border border-neutral-200 dark:border-neutral-800 flex items-center justify-center">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-white dark:bg-black text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-800">
                  {education.year}
                </span>
              </div>

              <div className="text-xs text-neutral-500 dark:text-neutral-400 mb-1.5">
                Postgraduate Degree
              </div>
              <h3 className="font-display text-lg font-bold text-black dark:text-white leading-snug">
                {education.degree}
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-2">
                {education.university}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-neutral-200/80 dark:border-neutral-800 flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
              <span>Completed</span>
              <span className="font-mono font-semibold text-black dark:text-white">
                {education.year}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
