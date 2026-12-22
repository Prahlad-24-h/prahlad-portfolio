import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Cloud,
  Container,
  Cpu,
  GitBranch,
  Github,
  Linkedin,
  Play,
  Sparkles,
  Terminal as TerminalIcon,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const PIPELINE_STAGES = [
  {
    id: 'commit',
    title: 'Git Push & CI',
    tool: 'GitHub Actions / Jenkins',
    detail: 'Linting, unit tests (pytest) & security gates pass',
    icon: GitBranch,
    metric: '100% Automated',
  },
  {
    id: 'build',
    title: 'Containerize',
    tool: 'Docker & Secrets',
    detail: 'Multi-stage image built & pushed to registry',
    icon: Container,
    metric: 'Portable Image',
  },
  {
    id: 'deploy',
    title: 'K8s Orchestrate',
    tool: 'Kubernetes & Terraform',
    detail: 'Rolling Deployment & Service load balancing live',
    icon: Cloud,
    metric: '~40% Faster',
  },
  {
    id: 'observe',
    title: 'AI & Telemetry',
    tool: 'Prometheus + Grafana',
    detail: 'Live pod health, latency & AI storage optimization',
    icon: Cpu,
    metric: '+30% Retrieval',
  },
];

const TERMINAL_COMMANDS: Record<string, string[]> = {
  whoami: [
    'H Prahlad Reddy — Cloud & DevOps Engineer',
    'B.Tech CSE (Cloud Computing) @ Alliance University | CGPA 8.5/10',
    'Certifications: AZ-900 | OCI 2025 DevOps Pro | AWS DevOps | EY×MSFT AI',
  ],
  'k8s get pods': [
    'NAME                                READY   STATUS    RESTARTS   AGE',
    'cloud-storage-ai-7d9f8c6b4-x9k2p    1/1     Running   0          14d',
    'risknet-ai-api-6c7b5d4f8-m4n8q      1/1     Running   0          9d',
    'travel-booking-svc-5f4d3c2b-p7r1t   1/1     Running   0          21d',
    'prometheus-grafana-monitor-0        2/2     Running   0          30d',
  ],
  skills: [
    'Cloud: AWS (EC2, S3, IAM, VPC) · Azure · OCI · GCP',
    'DevOps: Docker · Kubernetes · Terraform · Jenkins · GitHub Actions · Argo CD',
    'Observe: Prometheus · Grafana · Linux · Bash · TCP/IP · DNS',
    'Code/AI: Python · FastAPI · Scikit-learn · NetworkX · React · MongoDB · MySQL',
  ],
  contact: [
    'Email    : prahladh56@gmail.com',
    'Phone    : +91-9019202280',
    'GitHub   : https://github.com/Prahlad-24-h',
    'LinkedIn : linkedin.com/in/h-prahlad-reddy-3362b0301',
  ],
};

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [activeStage, setActiveStage] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [selectedCmd, setSelectedCmd] = useState<keyof typeof TERMINAL_COMMANDS>('whoami');

  useEffect(() => {
    const roleTimer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.headlineRoles.length);
    }, 2800);
    return () => clearInterval(roleTimer);
  }, []);

  useEffect(() => {
    if (!autoPlay) return;
    const stageTimer = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % PIPELINE_STAGES.length);
    }, 2200);
    return () => clearInterval(stageTimer);
  }, [autoPlay]);

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-20 px-4 sm:px-6 overflow-hidden flex items-center"
    >
      {/* Animated Ambient Background Orbs & Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.22, 0.35, 0.22] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-cyan-500/20 blur-[130px] pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1.1, 0.95, 1.1], opacity: [0.18, 0.3, 0.18] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/3 -right-32 w-[480px] h-[480px] rounded-full bg-indigo-500/20 blur-[130px] pointer-events-none"
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Intro & CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 text-cyan-300 text-xs font-mono"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Available for Software &amp; DevOps Engineering Roles</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
            >
              <p className="text-slate-400 font-mono text-sm mb-2">
                Hello, I&apos;m
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]">
                {PROFILE.name}
              </h1>

              {/* Rotating animated role */}
              <div className="h-10 sm:h-12 mt-3 overflow-hidden flex items-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={roleIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.35 }}
                    className="text-xl sm:text-2xl font-display font-semibold bg-gradient-to-r from-cyan-300 via-emerald-300 to-indigo-400 bg-clip-text text-transparent"
                  >
                    {PROFILE.headlineRoles[roleIndex]}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl"
            >
              {PROFILE.objective}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 shadow-lg shadow-cyan-500/25 hover:brightness-110 transition-all"
              >
                Explore Projects &amp; Architecture
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm border border-slate-700/80 bg-slate-900/70 text-slate-100 hover:border-cyan-400/50 hover:text-cyan-300 transition-all"
              >
                <Github className="w-4 h-4" />
                GitHub (@Prahlad-24-h)
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm border border-slate-700/80 bg-slate-900/70 text-slate-100 hover:border-indigo-400/50 hover:text-indigo-300 transition-all"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
            </motion.div>

            {/* Quick Stat Strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4"
            >
              {PROFILE.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="glass-panel rounded-xl p-3 border border-slate-800/80"
                >
                  <div className="font-display font-bold text-lg sm:text-xl text-white">
                    {stat.value}
                  </div>
                  <div className="text-[11px] font-medium text-cyan-300">
                    {stat.label}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">
                    {stat.sub}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Live Automated DevOps Pipeline & Interactive Terminal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-6 space-y-4"
          >
            {/* Interactive Pipeline Visualizer */}
            <div className="glass-panel rounded-2xl p-5 border border-slate-800/90 shadow-2xl relative overflow-hidden">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-ping" />
                  <span className="font-mono text-xs uppercase tracking-wider text-slate-300">
                    Live CI/CD Automation Pipeline
                  </span>
                </div>
                <button
                  onClick={() => setAutoPlay((p) => !p)}
                  className="inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-1 rounded-lg border border-slate-700 bg-slate-900/80 text-cyan-300 hover:border-cyan-400/50 transition-colors"
                >
                  <Play className="w-3 h-3" />
                  {autoPlay ? 'Auto-Cycle: ON' : 'Paused'}
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 relative">
                {PIPELINE_STAGES.map((stage, idx) => {
                  const Icon = stage.icon;
                  const isActive = idx === activeStage;
                  return (
                    <button
                      key={stage.id}
                      onClick={() => {
                        setAutoPlay(false);
                        setActiveStage(idx);
                      }}
                      className={`relative text-left p-3 rounded-xl border transition-all cursor-pointer ${
                        isActive
                          ? 'bg-cyan-500/15 border-cyan-400/60 shadow-lg shadow-cyan-500/10'
                          : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="pipeline-active-glow"
                          className="absolute inset-0 rounded-xl ring-1 ring-cyan-400/50 pointer-events-none"
                          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                        />
                      )}
                      <div className="flex items-center justify-between mb-2">
                        <Icon
                          className={`w-4 h-4 ${
                            isActive ? 'text-cyan-300' : 'text-slate-400'
                          }`}
                        />
                        <CheckCircle2
                          className={`w-3.5 h-3.5 ${
                            idx <= activeStage ? 'text-emerald-400' : 'text-slate-700'
                          }`}
                        />
                      </div>
                      <div className="font-display font-semibold text-xs text-white">
                        {stage.title}
                      </div>
                      <div className="font-mono text-[10px] text-slate-400 truncate mt-0.5">
                        {stage.tool}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Stage Details */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="mt-3.5 p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-xs font-mono text-cyan-300">
                      STAGE 0{activeStage + 1} · {PIPELINE_STAGES[activeStage].tool}
                    </div>
                    <div className="text-xs text-slate-300 mt-0.5">
                      {PIPELINE_STAGES[activeStage].detail}
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    {PIPELINE_STAGES[activeStage].metric}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Interactive Cloud Control Terminal */}
            <div className="glass-panel rounded-2xl border border-slate-800/90 overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900/90 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 font-mono text-[11px] text-slate-400 flex items-center gap-1.5">
                    <TerminalIcon className="w-3 h-3 text-cyan-400" />
                    prahlad@cloud-cluster:~
                  </span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {Object.keys(TERMINAL_COMMANDS).map((cmd) => (
                    <button
                      key={cmd}
                      onClick={() => setSelectedCmd(cmd as keyof typeof TERMINAL_COMMANDS)}
                      className={`font-mono text-[10px] px-2 py-0.5 rounded-md transition-colors cursor-pointer ${
                        selectedCmd === cmd
                          ? 'bg-cyan-400/20 text-cyan-300 border border-cyan-400/40'
                          : 'text-slate-400 hover:text-slate-200 bg-slate-800/70'
                      }`}
                    >
                      {cmd}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 font-mono text-xs bg-[#050811] min-h-[155px]">
                <div className="text-emerald-400 mb-2">
                  $ <span className="text-slate-100">{selectedCmd}</span>
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedCmd}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-1 text-slate-300 overflow-x-auto"
                  >
                    {TERMINAL_COMMANDS[selectedCmd].map((line, i) => (
                      <motion.div
                        key={line}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="whitespace-pre"
                      >
                        {line}
                      </motion.div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
