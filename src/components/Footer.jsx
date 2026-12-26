import React from 'react';
import { ArrowUp } from 'lucide-react';
import { profile } from '../data/resume';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 py-8">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-400">
        <div className="font-mono">
          © {year} {profile.name} · {profile.location}
        </div>
        <div className="flex items-center gap-5 font-mono">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors"
          >
            GitHub
          </a>
          <a
            href={profile.youtube}
            target="_blank"
            rel="noreferrer"
            className="hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors"
          >
            YouTube
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors"
          >
            Email
          </a>
          <a
            href={profile.resumePath}
            download="Awanish_Mishra_Resume.pdf"
            className="hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors"
          >
            Resume
          </a>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="inline-flex items-center gap-1 text-zinc-950 dark:text-zinc-50 hover:opacity-70 transition-opacity"
          >
            <span>Top</span>
            <ArrowUp className="h-3 w-3" />
          </button>
        </div>
      </div>
    </footer>
  );
}
