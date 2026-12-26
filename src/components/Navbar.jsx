import React, { useEffect, useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { profile } from '../data/resume';

const navLinks = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'skills', label: 'Skills' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeSection, theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md border-zinc-200 dark:border-zinc-800'
          : 'bg-white/80 dark:bg-zinc-950/80 border-transparent'
      }`}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-4">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setMenuOpen(false);
          }}
          className="flex items-center gap-3 shrink-0"
        >
          <span className="font-mono text-xs font-semibold tracking-tight px-2 py-1 bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950">
            AM
          </span>
          <span className="text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            {profile.name}
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => {
            const active = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNav(link.id)}
                className={`text-[13px] transition-colors relative py-1 ${
                  active
                    ? 'text-zinc-950 dark:text-zinc-50 font-medium'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-50'
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-[21px] h-[1.5px] bg-zinc-950 dark:bg-zinc-50" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="h-8 w-8 inline-flex items-center justify-center border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-950 dark:hover:border-zinc-50 hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors"
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          <a
            href={profile.resumePath}
            download="Awanish_Mishra_Resume.pdf"
            className="hidden sm:inline-flex items-center gap-1.5 h-8 px-3 text-xs font-medium bg-zinc-950 hover:bg-zinc-800 dark:bg-zinc-50 dark:hover:bg-zinc-200 text-white dark:text-zinc-950 transition-colors"
          >
            <Download className="h-3 w-3" />
            <span>Resume PDF</span>
          </a>

          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation"
            className="md:hidden h-8 w-8 inline-flex items-center justify-center border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-5 py-4 space-y-1">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNav(link.id)}
              className={`w-full text-left py-2.5 text-sm border-b border-zinc-100 dark:border-zinc-900 last:border-b-0 ${
                activeSection === link.id
                  ? 'text-zinc-950 dark:text-zinc-50 font-semibold'
                  : 'text-zinc-600 dark:text-zinc-400'
              }`}
            >
              {link.label}
            </button>
          ))}
          <a
            href={profile.resumePath}
            download="Awanish_Mishra_Resume.pdf"
            className="mt-3 w-full inline-flex items-center justify-center gap-2 h-10 text-xs font-medium bg-zinc-950 dark:bg-zinc-50 text-white dark:text-zinc-950"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download Resume PDF</span>
          </a>
        </div>
      )}
    </header>
  );
}
