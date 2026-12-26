import React from 'react';
import { useReveal } from '../hooks/useReveal';

export default function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const [ref, visible] = useReveal();
  const isCenter = align === 'center';

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${
        isCenter ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'
      } mb-12`}
    >
      <div
        className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 mb-3 ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        <span className="h-px w-6 bg-black dark:bg-white" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-black dark:text-white">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
