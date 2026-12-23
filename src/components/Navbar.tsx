import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Menu, Moon, Sun, X, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Overview', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Tools', href: '#tools' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Navbar({ isDark, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-sky-500 via-emerald-500 to-indigo-500 origin-left z-50"
      />

      <header
        className={`fixed top-3 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-6xl transition-all duration-300 rounded-2xl ${
          scrolled
            ? 'glass-panel shadow-xl shadow-sky-900/5 dark:shadow-cyan-950/30 py-2.5 px-4 sm:px-6'
            : 'bg-white/75 dark:bg-slate-950/40 backdrop-blur-md border border-slate-200/80 dark:border-slate-800/60 py-3 px-4 sm:px-6'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <a href="#hero" className="flex items-center gap-2.5 group">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-100 to-emerald-100 dark:from-cyan-500/20 dark:to-indigo-500/20 border border-sky-300/70 dark:border-cyan-400/30 text-sky-700 dark:text-cyan-300 group-hover:scale-105 transition-transform">
              <Terminal className="w-4 h-4" />
            </span>
            <div className="leading-tight">
              <span className="font-display font-bold text-sm sm:text-base tracking-tight text-slate-900 dark:text-white block">
                {PROFILE.shortName}
              </span>
              <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
                devops.control-plane
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-1.5 text-sm font-medium text-slate-600 hover:text-sky-700 hover:bg-sky-50 dark:text-slate-300 dark:hover:text-cyan-300 rounded-lg dark:hover:bg-slate-800/60 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Light Mode' : 'Dark Mode'}
              className="p-2 rounded-xl border border-slate-200 bg-white text-amber-500 hover:border-sky-300 dark:border-slate-800 dark:bg-slate-900/70 dark:text-cyan-300 dark:hover:border-cyan-400/50 transition-all cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-xl border border-slate-200 bg-white text-slate-700 hover:text-sky-700 hover:border-sky-300 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:text-white dark:hover:border-cyan-400/50 transition-all"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="hidden sm:inline-flex p-2 rounded-xl border border-slate-200 bg-white text-slate-700 hover:text-indigo-600 hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:text-cyan-300 dark:hover:border-cyan-400/50 transition-all"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-sky-500 to-emerald-500 text-white dark:from-cyan-400 dark:to-emerald-400 dark:text-slate-950 hover:brightness-105 transition-all shadow-md shadow-sky-500/20"
            >
              Hire / Connect
            </a>

            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-xl border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden pt-3 mt-3 border-t border-slate-200 dark:border-slate-800/80"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2 rounded-xl text-sm text-slate-700 hover:bg-sky-50 hover:text-sky-700 dark:text-slate-200 dark:hover:bg-slate-800/70 dark:hover:text-cyan-300"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
