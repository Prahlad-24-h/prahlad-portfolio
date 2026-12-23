import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ExternalLink,
  FolderGit2,
  Github,
  Layers,
  Sparkles,
  X,
  CheckCircle2,
} from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';

const FILTERS: Array<'All' | ProjectItem['category']> = [
  'All',
  'Cloud & DevOps',
  'AI & Systems',
  'Full-Stack',
];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectItem['category']>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filtered =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="relative py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-sky-600 dark:text-cyan-400 inline-flex items-center gap-2">
              <FolderGit2 className="w-3.5 h-3.5" />
              Projects &amp; GitHub Engineering
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-2">
              Production Architecture &amp; Systems Built
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-2 max-w-2xl">
              Detailed breakdown of my flagship cloud, DevOps, AI fraud intelligence, and web builds from my
              resume and <span className="text-sky-700 dark:text-cyan-300 font-mono">@Prahlad-24-h</span> GitHub repositories.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative px-3.5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'text-white dark:text-slate-950'
                      : 'text-slate-600 hover:text-slate-900 bg-white border border-slate-200 dark:text-slate-300 dark:hover:text-white dark:bg-slate-900/70 dark:border-slate-800'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-sky-500 to-emerald-500 dark:from-cyan-400 dark:to-emerald-400 -z-10"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    />
                  )}
                  {filter}
                </button>
              );
            })}
          </div>
        </motion.div>

        <motion.div layout className="grid md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className={`glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden ${
                  project.featured ? 'border-sky-300/60 dark:border-cyan-500/25' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-sky-50 text-sky-700 border border-sky-200 dark:bg-cyan-500/10 dark:text-cyan-300 dark:border-cyan-500/25">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30">
                        <Sparkles className="w-3 h-3" />
                        Flagship Build
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="text-sm text-sky-700 dark:text-cyan-200/80 mt-1">{project.tagline}</p>

                  <div className="mt-4 space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    <p>
                      <span className="font-mono text-rose-600 dark:text-rose-300 text-xs">Problem: </span>
                      {project.problem}
                    </p>
                    <p>
                      <span className="font-mono text-emerald-600 dark:text-emerald-300 text-xs">Solution: </span>
                      {project.solution}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mt-4">
                    {project.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl bg-sky-50/70 border border-sky-100 dark:bg-slate-950/70 dark:border-slate-800/80 p-2.5 text-center"
                      >
                        <div className="font-display font-bold text-sm text-sky-700 dark:text-cyan-300">
                          {m.value}
                        </div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[10px] px-2 py-1 rounded-md bg-white border border-slate-200 text-slate-700 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-5 mt-5 border-t border-slate-200/80 dark:border-slate-800/80">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-600 dark:text-cyan-300 dark:hover:text-cyan-200 transition-colors cursor-pointer group"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    Inspect Architecture &amp; Details
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <div className="flex items-center gap-2">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-white border border-slate-200 text-slate-700 hover:border-sky-400 hover:text-sky-700 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-white transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      Code
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-500/15 dark:border-emerald-400/40 dark:text-emerald-300 dark:hover:bg-emerald-500/25 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Live
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-slate-900/50 dark:bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel rounded-3xl max-w-3xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-8 border border-sky-200 dark:border-cyan-500/30 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <span className="font-mono text-xs text-sky-700 dark:text-cyan-300 uppercase tracking-wider">
                    {selectedProject.category} · Architecture Deep Dive
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-slate-900 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:text-white cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mb-6">
                <h4 className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  System Execution &amp; Deployment Flow
                </h4>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {selectedProject.architectureFlow.map((node, i) => (
                    <motion.div
                      key={node.step}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="p-3.5 rounded-xl bg-white border border-slate-200 dark:bg-slate-950/80 dark:border-slate-800 relative"
                    >
                      <span className="font-mono text-[10px] text-sky-600 dark:text-cyan-400">
                        STEP {node.step}
                      </span>
                      <div className="font-display font-semibold text-sm text-slate-900 dark:text-white mt-1">
                        {node.component}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                        {node.detail}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  Key Engineering Highlights
                </h4>
                <ul className="space-y-2">
                  {selectedProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.stack.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-sky-50 border border-sky-200 text-sky-800 dark:bg-slate-900 dark:border-slate-700 dark:text-cyan-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-sky-500 to-emerald-500 text-white dark:from-cyan-400 dark:to-emerald-400 dark:text-slate-950"
                  >
                    <Github className="w-4 h-4" />
                    View on GitHub
                  </a>
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border border-emerald-300 text-emerald-700 bg-emerald-50 dark:border-emerald-400/50 dark:text-emerald-300 dark:bg-emerald-500/10"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Open Live Site
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
