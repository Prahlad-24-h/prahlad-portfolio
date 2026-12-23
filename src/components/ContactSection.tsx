import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const [copied, setCopied] = useState<'email' | 'phone' | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const copyText = (value: string, type: 'email' | 'phone') => {
    navigator.clipboard?.writeText(value);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name || 'Recruiter'}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <section id="contact" className="relative py-20 px-4 sm:px-6 border-t border-slate-200 dark:border-slate-900">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          className="grid lg:grid-cols-12 gap-8 items-start"
        >
          <div className="lg:col-span-5 space-y-5">
            <span className="font-mono text-xs uppercase tracking-widest text-sky-600 dark:text-cyan-400">
              Get In Touch
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Let&apos;s Build Scalable Systems Together
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              Open to Software Developer, DevOps Engineer, and Cloud Engineering internships or full-time opportunities.
              Reach out directly via email, phone, or GitHub.
            </p>

            <div className="space-y-3 pt-2">
              <div className="glass-panel rounded-xl p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-sky-600 dark:text-cyan-400" />
                  <div>
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">Email</div>
                    <a href={`mailto:${PROFILE.email}`} className="text-sm text-slate-900 dark:text-white hover:text-sky-600 dark:hover:text-cyan-300">
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => copyText(PROFILE.email, 'email')}
                  className="p-2 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-sky-600 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:text-cyan-300 cursor-pointer"
                  aria-label="Copy Email"
                >
                  {copied === 'email' ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="glass-panel rounded-xl p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <div>
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">Phone</div>
                    <a href={`tel:${PROFILE.phone}`} className="text-sm text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-300">
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => copyText(PROFILE.phone, 'phone')}
                  className="p-2 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-emerald-600 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:text-emerald-300 cursor-pointer"
                  aria-label="Copy Phone"
                >
                  {copied === 'phone' ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="flex gap-3 pt-1">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 glass-panel glass-panel-hover rounded-xl p-3.5 flex items-center justify-center gap-2 text-sm font-medium text-slate-800 dark:text-slate-200 hover:text-sky-700 dark:hover:text-white"
                >
                  <Github className="w-4 h-4 text-sky-600 dark:text-cyan-300" />
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 glass-panel glass-panel-hover rounded-xl p-3.5 flex items-center justify-center gap-2 text-sm font-medium text-slate-800 dark:text-slate-200 hover:text-indigo-700 dark:hover:text-white"
                >
                  <Linkedin className="w-4 h-4 text-indigo-600 dark:text-indigo-300" />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-xs text-slate-600 dark:text-slate-400 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Recruiter / Engineer Name"
                    className="w-full rounded-xl bg-white border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-400 dark:bg-slate-950/80 dark:border-slate-800 dark:text-white dark:placeholder:text-slate-600 dark:focus:border-cyan-400/60"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-slate-600 dark:text-slate-400 mb-1.5">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full rounded-xl bg-white border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-400 dark:bg-slate-950/80 dark:border-slate-800 dark:text-white dark:placeholder:text-slate-600 dark:focus:border-cyan-400/60"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-xs text-slate-600 dark:text-slate-400 mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share details about the DevOps / Cloud / Software Engineering opportunity..."
                  className="w-full rounded-xl bg-white border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-400 dark:bg-slate-950/80 dark:border-slate-800 dark:text-white dark:placeholder:text-slate-600 dark:focus:border-cyan-400/60 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-sky-500 to-emerald-500 text-white dark:from-cyan-400 dark:to-emerald-400 dark:text-slate-950 hover:brightness-105 transition-all shadow-md shadow-sky-500/20 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                {submitted ? 'Opening Email Client...' : 'Send Message'}
              </button>
            </form>
          </div>
        </motion.div>

        <footer className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2 font-mono">
            <Terminal className="w-3.5 h-3.5 text-sky-600 dark:text-cyan-400" />
            <span>© {new Date().getFullYear()} {PROFILE.name} · Built with React, Framer Motion &amp; Tailwind CSS</span>
          </div>
          <div className="font-mono text-slate-500 dark:text-slate-400">
            github.com/{PROFILE.handle}
          </div>
        </footer>
      </div>
    </section>
  );
}
