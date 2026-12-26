import React from 'react';
import { architectureLayers } from '../data/resume';
import { useReveal } from '../hooks/useReveal';
import SectionHeading from './SectionHeading';

export default function Capabilities() {
  const [ref, visible] = useReveal();

  return (
    <section
      id="architecture"
      className="py-20 sm:py-24 border-b border-zinc-200 dark:border-zinc-800"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        <SectionHeading
          number="03 / Cloud Blueprint"
          title="Reference AWS Architecture"
          description="How I structure secure, observable, and scalable backend platforms in production."
        />

        <div
          ref={ref}
          className={`grid sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-zinc-200 dark:border-zinc-800 reveal ${
            visible ? 'is-visible' : ''
          }`}
        >
          {architectureLayers.map((item) => (
            <div
              key={item.step}
              className="border-r border-b border-zinc-200 dark:border-zinc-800 p-5 flex flex-col justify-between bg-white dark:bg-zinc-950"
            >
              <div>
                <div className="font-mono text-[10px] text-zinc-400 dark:text-zinc-500 mb-3">
                  LAYER {item.step}
                </div>
                <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50 mb-2">
                  {item.layer}
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5">
                  {item.note}
                </p>
              </div>
              <div className="pt-3 border-t border-zinc-100 dark:border-zinc-900 font-mono text-[11px] text-zinc-800 dark:text-zinc-200 leading-relaxed">
                {item.services.join(' / ')}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
