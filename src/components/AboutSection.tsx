import { motion } from 'framer-motion';
import { Globe, GraduationCap, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section id="about" className="relative py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-12 gap-10 items-center"
        >
          {/* Portrait Telemetry Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group w-full max-w-[360px]">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-2 rounded-[28px] bg-gradient-to-tr from-sky-300/60 via-indigo-200/40 to-emerald-300/60 dark:from-cyan-500/30 dark:via-indigo-500/10 dark:to-emerald-400/30 blur-xl opacity-80 group-hover:opacity-100 transition-opacity"
              />

              <div className="relative glass-panel rounded-3xl p-3 overflow-hidden shadow-xl">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-900">
                  <img
                    src={PROFILE.portrait}
                    alt={PROFILE.name}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-transparent to-transparent" />

                  <div className="absolute bottom-3 left-3 right-3 bg-white/90 dark:bg-slate-900/85 backdrop-blur-md rounded-xl p-3 border border-white/60 dark:border-slate-700/60 shadow-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-display font-bold text-sm text-slate-900 dark:text-white">
                          {PROFILE.name}
                        </p>
                        <p className="font-mono text-[11px] text-sky-700 dark:text-cyan-300">
                          B.Tech CSE · Cloud Computing
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/20 dark:text-emerald-300 font-mono text-[10px] dark:border-emerald-400/30">
                        <ShieldCheck className="w-3 h-3" />
                        8.5 CGPA
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bio & Details */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-sky-600 dark:text-cyan-400 flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5" />
                Engineering Profile
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-2">
                Bridging Software Engineering, Cloud Infrastructure &amp; DevOps Automation
              </h2>
            </div>

            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base sm:text-lg">
              I&apos;m <strong className="text-slate-900 dark:text-white">H Prahlad Reddy</strong>, a Computer Science undergraduate
              specializing in <strong className="text-sky-700 dark:text-cyan-300">Cloud Computing</strong> at Alliance University,
              Bengaluru. My work focuses on turning manual deployments into reproducible, observable, and resilient
              cloud systems — from multi-service Docker &amp; Kubernetes workloads to automated Jenkins/GitHub Actions
              pipelines, Terraform IaC, and AI-powered risk &amp; storage intelligence.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="glass-panel rounded-2xl p-4">
                <div className="flex items-center gap-2 text-sky-700 dark:text-cyan-300 font-display font-semibold text-sm mb-1.5">
                  <GraduationCap className="w-4 h-4" />
                  Academic Focus
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  B.Tech CSE (Cloud Computing) at Alliance University (2023–2027) with an 8.5/10 CGPA, backed by strong
                  foundations in Linux, Networking, and Distributed Systems.
                </p>
              </div>

              <div className="glass-panel rounded-2xl p-4">
                <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-display font-semibold text-sm mb-1.5">
                  <MapPin className="w-4 h-4" />
                  Location &amp; Collaboration
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Based in {PROFILE.location}. Ready for internships, DevOps/Cloud engineering roles, and collaborative
                  open-source infrastructure builds.
                </p>
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-slate-200">
                <Globe className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>Languages Spoken:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {PROFILE.languages.map((lang) => (
                  <span
                    key={lang}
                    className="px-3 py-1 rounded-full text-xs font-mono bg-sky-50 border border-sky-200 text-sky-800 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-200"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
