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
              {/* Animated Halo */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-2 rounded-[28px] bg-gradient-to-tr from-cyan-500/30 via-indigo-500/10 to-emerald-400/30 blur-xl opacity-75 group-hover:opacity-100 transition-opacity"
              />

              <div className="relative glass-panel rounded-3xl p-3 border border-slate-700/70 overflow-hidden shadow-2xl">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-slate-900">
                  <img
                    src={PROFILE.portrait}
                    alt={PROFILE.name}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />

                  {/* Bottom Portrait Overlay */}
                  <div className="absolute bottom-3 left-3 right-3 glass-panel rounded-xl p-3 border border-slate-700/60">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-display font-bold text-sm text-white">
                          {PROFILE.name}
                        </p>
                        <p className="font-mono text-[11px] text-cyan-300">
                          B.Tech CSE · Cloud Computing
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 font-mono text-[10px] border border-emerald-400/30">
                        <ShieldCheck className="w-3 h-3" />
                        8.5 CGPA
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bio, Philosophy & Multilingual Badges */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-cyan-400 flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5" />
                Engineering Profile
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">
                Bridging Software Engineering, Cloud Infrastructure &amp; DevOps Automation
              </h2>
            </div>

            <p className="text-slate-300 leading-relaxed text-base sm:text-lg">
              I&apos;m <strong className="text-white">H Prahlad Reddy</strong>, a Computer Science undergraduate
              specializing in <strong className="text-cyan-300">Cloud Computing</strong> at Alliance University,
              Bengaluru. My work focuses on turning manual deployments into reproducible, observable, and resilient
              cloud systems — from multi-service Docker &amp; Kubernetes workloads to automated Jenkins/GitHub Actions
              pipelines, Terraform IaC, and AI-powered risk &amp; storage intelligence.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="glass-panel rounded-2xl p-4 border border-slate-800">
                <div className="flex items-center gap-2 text-cyan-300 font-display font-semibold text-sm mb-1.5">
                  <GraduationCap className="w-4 h-4" />
                  Academic Focus
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  B.Tech CSE (Cloud Computing) at Alliance University (2023–2027) with an 8.5/10 CGPA, backed by strong
                  foundations in Linux, Networking, and Distributed Systems.
                </p>
              </div>

              <div className="glass-panel rounded-2xl p-4 border border-slate-800">
                <div className="flex items-center gap-2 text-emerald-300 font-display font-semibold text-sm mb-1.5">
                  <MapPin className="w-4 h-4" />
                  Location &amp; Collaboration
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Based in {PROFILE.location}. Ready for internships, DevOps/Cloud engineering roles, and collaborative
                  open-source infrastructure builds.
                </p>
              </div>
            </div>

            {/* Languages */}
            <div className="glass-panel rounded-2xl p-4 border border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-200">
                <Globe className="w-4 h-4 text-indigo-400" />
                <span>Languages Spoken:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {PROFILE.languages.map((lang) => (
                  <span
                    key={lang}
                    className="px-3 py-1 rounded-full text-xs font-mono bg-slate-900 border border-slate-700 text-slate-200"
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
