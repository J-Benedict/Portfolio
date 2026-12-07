import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolio';

interface HeroProps {
  onCopyEmail: () => void;
}

export function Hero({ onCopyEmail }: HeroProps) {
  const [copiedRecently, setCopiedRecently] = useState(false);

  const handleCopy = () => {
    onCopyEmail();
    setCopiedRecently(true);
    window.setTimeout(() => setCopiedRecently(false), 2000);
  };

  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-center overflow-hidden border-b border-slate-200/70 bg-grid-pattern py-16 sm:py-24 dark:border-slate-800/70">
      {/* Ambient backdrop glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500/15 via-sky-500/10 to-indigo-500/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Identity Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <div className="mb-5 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-xs font-medium text-cyan-700 dark:text-cyan-300">
                <Sparkles className="h-3.5 w-3.5" />
                {PROFILE.availabilityBadge}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/80 px-3 py-1 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-cyan-500" />
                {PROFILE.location}
              </span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1] dark:text-white">
              {PROFILE.name}
            </h1>

            <p className="mt-3 bg-gradient-to-r from-cyan-600 via-sky-600 to-indigo-600 bg-clip-text font-mono text-base font-semibold text-transparent sm:text-xl dark:from-cyan-400 dark:via-sky-400 dark:to-indigo-400">
              {PROFILE.headline}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-[1.0625rem] dark:text-slate-300">
              {PROFILE.summary}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-cyan-500/20 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-cyan-500/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
              >
                View Projects
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/90 px-5 py-3 text-sm font-semibold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-cyan-500/50 hover:text-cyan-600 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-100 dark:hover:border-cyan-400/60 dark:hover:text-cyan-400"
              >
                Contact Me
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-100/80 px-4 py-3 font-mono text-xs font-medium text-slate-700 transition-colors hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:text-cyan-700 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
                title="Copy email address"
              >
                <Mail className="h-3.5 w-3.5 text-cyan-500" />
                <span>{PROFILE.email}</span>
                {copiedRecently ? (
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <Copy className="h-3.5 w-3.5 opacity-70" />
                )}
              </button>
            </div>

            {/* Quick Social / Phone Strip */}
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600 dark:text-slate-400">
              <a
                href={`tel:${PROFILE.phone}`}
                className="inline-flex items-center gap-1.5 font-mono text-xs transition-colors hover:text-cyan-600 dark:hover:text-cyan-400"
              >
                <Phone className="h-3.5 w-3.5 text-cyan-500" />
                {PROFILE.phone}
              </a>
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium transition-colors hover:text-cyan-600 dark:hover:text-cyan-400"
              >
                <Github className="h-3.5 w-3.5" />
                github.com/{PROFILE.socials.githubUsername}
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium transition-colors hover:text-cyan-600 dark:hover:text-cyan-400"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn Profile
              </a>
            </div>
          </motion.div>

          {/* Right Engineering Snapshot Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl border border-slate-200/90 bg-white/85 p-6 shadow-xl shadow-slate-200/50 backdrop-blur-sm dark:border-slate-800 dark:bg-surface-card/90 dark:shadow-none">
              {/* Terminal Window Header */}
              <div className="mb-5 flex items-center justify-between border-b border-slate-200/80 pb-3.5 dark:border-slate-800">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  developer.profile.ts
                </span>
              </div>

              <div className="space-y-3.5">
                {PROFILE.focusAreas.map((area, idx) => (
                  <motion.div
                    key={area.label}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35, delay: 0.15 + idx * 0.07 }}
                    className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 transition-colors hover:border-cyan-500/40 dark:border-slate-800/90 dark:bg-slate-900/60 dark:hover:border-cyan-400/40"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-slate-900 dark:text-white">
                        {area.label}
                      </span>
                      <span className="font-mono text-[11px] text-cyan-600 dark:text-cyan-400">
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {area.detail}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
