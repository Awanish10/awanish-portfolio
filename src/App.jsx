import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Capabilities from './components/Capabilities';
import Skills from './components/Skills';
import Credentials from './components/Credentials';
import Content from './components/Content';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useActiveSection } from './hooks/useReveal';

const SECTION_IDS = [
  'home',
  'experience',
  'projects',
  'architecture',
  'skills',
  'credentials',
  'content',
  'contact',
];

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light';
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  });

  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('am-theme-v3', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <div className="min-h-screen bg-white text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50 transition-colors duration-200">
      <Navbar activeSection={activeSection} theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Capabilities />
        <Skills />
        <Credentials />
        <Content />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
