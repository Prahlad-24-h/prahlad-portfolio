import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  Cloud,
  Code2,
  Container,
  Database,
  Layers,
  Wrench,
} from 'lucide-react';
import { MARQUEE_TOOLS, TOOL_CATEGORIES, ToolCategory } from '../data/portfolioData';

const CATEGORY_ICONS: Record<string, typeof Cloud> = {
  cloud: Cloud,
  containers: Container,
  cicd: Activity,
  languages: Code2,
  data: Database,
};

const ACCENT_MAP: Record<ToolCategory['accent'], string> = {
  cyan: 'border-sky-200 bg-sky-50 text-sky-700 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-300',
  indigo: 'border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300',
  emerald: 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300',
  amber: 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300',
  rose: 'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300',
  violet: 'border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300',
};

export function ToolsSection() {
  const [selectedId, setSelectedId] = useState<string>('all');

  const visibleCategories =
    selectedId === 'all'
      ? TOOL_CATEGORIES
      : TOOL_CATEGORIES.filter((cat) => cat.id === selectedId);

  return (
    <section id="tools" className="relative py-20 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-sky-600 dark:text-cyan-400 inline-flex items-center gap-2">
            <Wrench className="w-3.5 h-3.5" />
            DevOps &amp; Engineering Toolchain
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-2">
            Tools, Cloud Platforms &amp; Tech Stack
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-3">
            Every tool in my stack is battle-tested across multi-container deployments, Kubernetes manifests, CI/CD
            pipelines, and AI-driven cloud systems.
          </p>
        </motion.div>

        {/* Infinite Animated Tool Marquee */}
        <div className="relative mb-12 py-3 rounded-2xl border border-slate-200 bg-white/80 dark:border-slate-800/80 dark:bg-slate-950/60 overflow-hidden shadow-sm">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#f6f9fc] dark:from-[#060913] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#f6f9fc] dark:from-[#060913] to-transparent z-10" />
          <div className="animate-marquee gap-3 px-4">
            {[...MARQUEE_TOOLS, ...MARQUEE_TOOLS].map((tool, index) => (
              <span
                key={`${tool}-${index}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-50/80 border border-sky-200/70 text-xs font-mono text-slate-800 dark:bg-slate-900/90 dark:border-slate-800 dark:text-slate-200 whitespace-nowrap hover:border-sky-400 hover:text-sky-700 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300 transition-colors"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-sky-500 dark:bg-cyan-400" />
                {tool}
              </span>
            ))}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          <button
            onClick={() => setSelectedId('all')}
            className={`relative px-4 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
              selectedId === 'all'
                ? 'text-white dark:text-slate-950'
                : 'text-slate-600 hover:text-slate-900 bg-white border border-slate-200 dark:text-slate-300 dark:hover:text-white dark:bg-slate-900/60 dark:border-slate-800'
            }`}
          >
            {selectedId === 'all' && (
              <motion.span
                layoutId="tools-tab-pill"
                className="absolute inset-0 rounded-xl bg-gradient-to-r from-sky-500 to-emerald-500 dark:from-cyan-400 dark:to-emerald-400 -z-10"
                transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              />
            )}
            <span className="inline-flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              All Tooling Domains
            </span>
          </button>

          {TOOL_CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id] || Cloud;
            const active = selectedId === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedId(cat.id)}
                className={`relative px-4 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'text-white dark:text-slate-950'
                    : 'text-slate-600 hover:text-slate-900 bg-white border border-slate-200 dark:text-slate-300 dark:hover:text-white dark:bg-slate-900/60 dark:border-slate-800'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="tools-tab-pill"
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-sky-500 to-emerald-500 dark:from-cyan-400 dark:to-emerald-400 -z-10"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  />
                )}
                <span className="inline-flex items-center gap-1.5">
                  <Icon className="w-3.5 h-3.5" />
                  {cat.title.split('&')[0].trim()}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tool Category Cards */}
        <motion.div layout className="grid md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((cat, idx) => {
              const Icon = CATEGORY_ICONS[cat.id] || Cloud;
              return (
                <motion.div
                  key={cat.id}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className={`glass-panel glass-panel-hover rounded-2xl p-6 ${
                    visibleCategories.length === 1 ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <div
                        className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg border text-xs font-mono mb-3 ${
                          ACCENT_MAP[cat.accent]
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{cat.tools.length} Tools</span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                        {cat.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{cat.subtitle}</p>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                    {cat.description}
                  </p>

                  <div className="space-y-2.5">
                    {cat.tools.map((tool) => (
                      <div
                        key={tool.name}
                        className="flex items-start justify-between gap-3 p-3 rounded-xl bg-white/90 border border-slate-200/80 hover:border-sky-300 dark:bg-slate-950/70 dark:border-slate-800/80 dark:hover:border-cyan-400/30 transition-colors"
                      >
                        <div>
                          <div className="font-display font-semibold text-sm text-slate-900 dark:text-white">
                            {tool.name}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            {tool.detail}
                          </div>
                        </div>
                        <span className="shrink-0 font-mono text-[10px] px-2 py-0.5 rounded-md bg-sky-50 border border-sky-200 text-sky-700 dark:bg-slate-900 dark:border-slate-700 dark:text-cyan-300">
                          {tool.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
