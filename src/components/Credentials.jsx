import React from 'react';
import { certifications, education } from '../data/resume';
import { useReveal } from '../hooks/useReveal';
import SectionHeading from './SectionHeading';

export default function Credentials() {
  const [ref, visible] = useReveal();

  return (
    <section
      id="credentials"
      className="py-20 sm:py-24 border-b border-zinc-200 dark:border-zinc-800"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        <SectionHeading
          number="05 / Credentials"
          title="Certifications & Education"
        />

        <div
          ref={ref}
          className={`grid md:grid-cols-3 border-t border-l border-zinc-200 dark:border-zinc-800 reveal ${
            visible ? 'is-visible' : ''
          }`}
        >
          {certifications.map((cert) => (
            <div
              key={cert.title}
              className="border-r border-b border-zinc-200 dark:border-zinc-800 p-6 flex flex-col justify-between bg-white dark:bg-zinc-950"
            >
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400 mb-3">
                  {cert.issuer} · {cert.level}
                </div>
                <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-50 leading-snug">
                  {cert.title}
                </h3>
              </div>
              <div className="mt-6 pt-3 border-t border-zinc-100 dark:border-zinc-900 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                Verified Credential
              </div>
            </div>
          ))}

          <div className="border-r border-b border-zinc-200 dark:border-zinc-800 p-6 flex flex-col justify-between bg-white dark:bg-zinc-950">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400 mb-3">
                Education · {education.year}
              </div>
              <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-50 leading-snug">
                {education.degree}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1.5">
                {education.university}
              </p>
            </div>
            <div className="mt-6 pt-3 border-t border-zinc-100 dark:border-zinc-900 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
              Postgraduate Degree
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
