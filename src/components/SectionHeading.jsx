import React from 'react';
import { useReveal } from '../hooks/useReveal';

export default function SectionHeading({ number, title, description }) {
  const [ref, visible] = useReveal();

  return (
    <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} mb-10 sm:mb-12`}>
      <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400 mb-3">
        <span>{number}</span>
        <span className="h-px w-8 bg-zinc-300 dark:bg-zinc-700" aria-hidden="true" />
      </div>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
          {title}
        </h2>
        {description && (
          <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-md leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
