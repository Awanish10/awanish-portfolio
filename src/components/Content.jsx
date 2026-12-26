import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { profile, youtubePlaylists } from '../data/resume';
import { useReveal } from '../hooks/useReveal';
import SectionHeading from './SectionHeading';

export default function Content() {
  const [ref, visible] = useReveal();

  return (
    <section
      id="content"
      className="py-20 sm:py-24 bg-zinc-50/60 dark:bg-zinc-900/30 border-b border-zinc-200 dark:border-zinc-800"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        <SectionHeading
          number="06 / Knowledge Sharing"
          title="YouTube Tutorials & Playlists"
          description="Practical developer tutorials in Hindi covering Git, GitHub, Linux, and Bash scripting."
        />

        <div
          ref={ref}
          className={`grid md:grid-cols-2 border-t border-l border-zinc-200 dark:border-zinc-800 reveal ${
            visible ? 'is-visible' : ''
          }`}
        >
          {youtubePlaylists.map((pl) => (
            <a
              key={pl.url}
              href={pl.url}
              target="_blank"
              rel="noreferrer"
              className="group border-r border-b border-zinc-200 dark:border-zinc-800 p-6 sm:p-7 bg-white dark:bg-zinc-950 hover:bg-zinc-50 dark:hover:bg-zinc-900/70 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400 mb-4">
                  <span>
                    Playlist {pl.index} · {pl.topic}
                  </span>
                  <span>{pl.language}</span>
                </div>

                <h3 className="text-lg font-semibold text-zinc-950 dark:text-zinc-50 group-hover:underline underline-offset-4 leading-snug">
                  {pl.title}
                </h3>
                <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400 mt-1.5">
                  {pl.subtitle}
                </p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mt-4">
                  {pl.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-900 flex items-center justify-between font-mono text-xs text-zinc-950 dark:text-zinc-50">
                <span>Watch Playlist on YouTube</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </a>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Browse all videos and upcoming series on the official YouTube channel.
          </p>
          <a
            href={profile.youtube}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-zinc-950 dark:text-zinc-50 underline underline-offset-4 hover:opacity-75 shrink-0"
          >
            youtube.com/{profile.youtubeHandle}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
