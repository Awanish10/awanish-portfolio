'use client';

import { useEffect, useState } from 'react';
import { MotionConfig, useReducedMotion } from 'framer-motion';
import { chapters } from '@/data/story';
import ProgressNav from './ProgressNav';
import OpeningChapter from './OpeningChapter';
import FirstLineChapter from './FirstLineChapter';
import ExamDayChapter from './ExamDayChapter';
import CloudChapter from './CloudChapter';
import ProofSection from './ProofSection';
import EndingSection from './EndingSection';

export default function StoryExperience() {
  const prefersReduced = useReducedMotion();
  const reduced = Boolean(prefersReduced);
  const [activeChapter, setActiveChapter] = useState<string>(chapters[0].id);

  useEffect(() => {
    const onScroll = () => {
      const marker = window.scrollY + window.innerHeight * 0.35;
      let current = chapters[0].id;
      for (const ch of chapters) {
        const el = document.getElementById(ch.id);
        if (el && el.offsetTop <= marker) {
          current = ch.id;
        }
      }
      setActiveChapter(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0b1120] text-[#edf2f7]">
        <ProgressNav activeChapter={activeChapter} reduced={reduced} />
        <main>
          <OpeningChapter reduced={reduced} />
          <FirstLineChapter reduced={reduced} />
          <ExamDayChapter reduced={reduced} />
          <CloudChapter reduced={reduced} />
          <ProofSection reduced={reduced} />
          <EndingSection reduced={reduced} />
        </main>
      </div>
    </MotionConfig>
  );
}
