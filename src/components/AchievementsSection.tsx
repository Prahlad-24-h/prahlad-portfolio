import { motion } from 'framer-motion';
import { Award, BadgeCheck, GraduationCap, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS, EDUCATION } from '../data/portfolioData';

const CERT_ACCENTS = {
  amber: 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-400/35 dark:bg-amber-500/10 dark:text-amber-300',
  cyan: 'border-sky-200 bg-sky-50 text-sky-700 dark:border-cyan-400/35 dark:bg-cyan-500/10 dark:text-cyan-300',
  indigo: 'border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-400/35 dark:bg-indigo-500/10 dark:text-indigo-300',
  emerald: 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-400/35 dark:bg-emerald-500/10 dark:text-emerald-300',
};

export function AchievementsSection() {
  return (
    <section id="achievements" className="relative py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-16">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            className="text-center max-w-2xl mx-auto mb-10"
          >
            <span className="font-mono text-xs uppercase tracking-widest text-sky-600 dark:text-cyan-400 inline-flex items-center gap-2">
              <Award className="w-3.5 h-3.5" />
              Verified Credentials &amp; Milestones
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-2">
              Certifications, Achievements &amp; Education
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-2">
              Industry-recognized certifications across Oracle Cloud, Microsoft Azure, AWS DevOps, and Applied AI.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {CERTIFICATIONS.map((cert, i) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="glass-panel glass-panel-hover rounded-2xl p-6 relative overflow-hidden"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <span
                    className={`font-mono text-[11px] px-3 py-1 rounded-lg border ${
                      CERT_ACCENTS[cert.accent]
                    }`}
                  >
                    {cert.badge}
                  </span>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {cert.date}
                  </span>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-start gap-2">
                  <BadgeCheck className="w-5 h-5 text-sky-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                  <span>{cert.title}</span>
                </h3>
                <p className="font-mono text-xs text-sky-700 dark:text-cyan-300 mt-1">
                  Issued by {cert.issuer}
                </p>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-3">
                  {cert.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-4">
                  {cert.skillsValidated.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono text-[10px] px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-700 dark:bg-slate-950/80 dark:border-slate-800 dark:text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {ACHIEVEMENTS.map((ach, idx) => (
              <motion.div
                key={ach.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: idx * 0.08 }}
                className="glass-panel rounded-2xl p-5 border border-emerald-200/80 dark:border-emerald-500/20"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <Trophy className="w-5 h-5 text-amber-500 dark:text-amber-400" />
                  <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30">
                    {ach.metric}
                  </span>
                </div>
                <h4 className="font-display font-bold text-base text-slate-900 dark:text-white">
                  {ach.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                  {ach.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2.5 mb-8">
            <GraduationCap className="w-5 h-5 text-sky-600 dark:text-cyan-400" />
            <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Academic Journey
            </h3>
          </div>

          <div className="relative pl-6 sm:pl-8 border-l border-slate-300 dark:border-slate-800 space-y-6">
            {EDUCATION.map((edu, idx) => (
              <motion.div
                key={edu.institution}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative glass-panel rounded-2xl p-5 sm:p-6"
              >
                <span className="absolute -left-[31px] sm:-left-[39px] top-6 h-3.5 w-3.5 rounded-full bg-sky-500 dark:bg-cyan-400 ring-4 ring-[#f6f9fc] dark:ring-[#060913]" />

                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {edu.institution}
                    </h4>
                    <p className="text-sm text-sky-700 dark:text-cyan-300 font-medium mt-0.5">
                      {edu.degree}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="inline-block font-mono text-xs px-3 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30">
                      {edu.score}
                    </span>
                    <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                      {edu.period} · {edu.location}
                    </div>
                  </div>
                </div>

                <ul className="mt-3 space-y-1.5">
                  {edu.highlights.map((h) => (
                    <li key={h} className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 flex items-start gap-2">
                      <span className="text-sky-600 dark:text-cyan-400 mt-1">•</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
