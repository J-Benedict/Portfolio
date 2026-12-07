import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  RotateCw,
  Sparkles,
  User,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface HeroProps {
  onCopyEmail: () => void;
  onOpenResume: () => void;
}

export function Hero({ onCopyEmail, onOpenResume }: HeroProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [copiedRecently, setCopiedRecently] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const profileImgUrl = `${import.meta.env.BASE_URL}${PROFILE.profileImage}`;
  const resumeUrl = `${import.meta.env.BASE_URL}${PROFILE.resumeFile}`;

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

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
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

            {/* Primary CTAs (Clean Reference Layout) */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-cyan-500/20 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-cyan-500/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
              >
                View Projects
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/90 px-6 py-3 text-sm font-semibold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-cyan-500/50 hover:text-cyan-600 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-100 dark:hover:border-cyan-400/60 dark:hover:text-cyan-400"
              >
                Contact Me
              </a>
            </div>
          </motion.div>

          {/* Right Interactive 3D Terminal Portrait / Socials Flip Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="mx-auto w-full max-w-[380px] [perspective:1200px] lg:ml-auto">
              <motion.div
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 250, damping: 25 }
                }
                className="relative w-full [transform-style:preserve-3d]"
              >
                {/* FRONT FACE: PROFILE.JPG */}
                <div
                  aria-hidden={isFlipped}
                  className={`relative rounded-2xl border border-slate-200/90 bg-white/95 p-3.5 shadow-xl shadow-slate-200/60 backdrop-blur-sm [backface-visibility:hidden] [-webkit-backface-visibility:hidden] dark:border-slate-800 dark:bg-[#0c1220] dark:shadow-none ${
                    isFlipped ? 'pointer-events-none' : 'pointer-events-auto'
                  }`}
                >
                  {/* Terminal Header */}
                  <div className="mb-3 flex items-center justify-between px-1">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-500/90" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/90" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-wider text-slate-500 dark:text-slate-400">
                      <User className="h-3 w-3" />
                      PROFILE.JPG
                    </span>
                  </div>

                  {/* Cropped Portrait */}
                  <div className="aspect-[4/4.4] w-full overflow-hidden rounded-xl border border-slate-200/80 bg-slate-900 dark:border-slate-800">
                    <img
                      src={profileImgUrl}
                      alt={PROFILE.name}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>

                  {/* Flip Button */}
                  <button
                    type="button"
                    onClick={() => setIsFlipped(true)}
                    className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-700 transition-colors hover:border-cyan-500/50 hover:text-cyan-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-slate-800/90 dark:bg-[#090d16] dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-400"
                  >
                    <RotateCw className="h-3.5 w-3.5" />
                    FLIP FOR SOCIALS
                  </button>
                </div>

                {/* BACK FACE: 5 Compact Rows (GitHub, LinkedIn, Email+Copy, Non-clickable Phone, Split Resume / CV) */}
                <div
                  aria-hidden={!isFlipped}
                  className={`absolute inset-0 flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/95 p-3.5 shadow-xl shadow-slate-200/60 backdrop-blur-sm [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateY(180deg)] dark:border-slate-800 dark:bg-[#0c1220] dark:shadow-none ${
                    isFlipped ? 'pointer-events-auto' : 'pointer-events-none'
                  }`}
                >
                  {/* Terminal Header */}
                  <div className="mb-2 flex items-center justify-between px-1">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-500/90" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/90" />
                    </div>
                    <span className="font-mono text-[11px] font-medium tracking-wider text-cyan-600 dark:text-cyan-400">
                      SOCIALS.LINK
                    </span>
                  </div>

                  {/* 5 Compact Rows */}
                  <div className="flex flex-1 flex-col justify-center gap-2.5 py-1">
                    {/* 1. GitHub */}
                    <a
                      href={PROFILE.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/90 px-3.5 py-2.5 text-xs transition-colors hover:border-cyan-500/50 hover:text-cyan-600 dark:border-slate-800 dark:bg-[#090d16] dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-400"
                    >
                      <span className="flex items-center gap-2.5 font-semibold">
                        <Github className="h-4 w-4 shrink-0 text-cyan-500" />
                        GitHub
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        @{PROFILE.socials.githubUsername}
                        <ExternalLink className="h-3 w-3" />
                      </span>
                    </a>

                    {/* 2. LinkedIn */}
                    <a
                      href={PROFILE.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/90 px-3.5 py-2.5 text-xs transition-colors hover:border-cyan-500/50 hover:text-cyan-600 dark:border-slate-800 dark:bg-[#090d16] dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-400"
                    >
                      <span className="flex items-center gap-2.5 font-semibold">
                        <Linkedin className="h-4 w-4 shrink-0 text-cyan-500" />
                        LinkedIn
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        Profile
                        <ExternalLink className="h-3 w-3" />
                      </span>
                    </a>

                    {/* 3. Email (One-Click Copy) */}
                    <button
                      type="button"
                      onClick={handleCopy}
                      title="Copy email address"
                      className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/90 px-3.5 py-2.5 text-left text-xs transition-colors hover:border-cyan-500/50 hover:text-cyan-600 dark:border-slate-800 dark:bg-[#090d16] dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-400"
                    >
                      <span className="flex min-w-0 items-center gap-2.5 font-mono text-[11px]">
                        <Mail className="h-4 w-4 shrink-0 text-cyan-500" />
                        <span className="truncate">{PROFILE.email}</span>
                      </span>
                      {copiedRecently ? (
                        <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      )}
                    </button>

                    {/* 4. Mobile Number (Non-Clickable) */}
                    <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/90 px-3.5 py-2.5 text-xs text-slate-700 dark:border-slate-800 dark:bg-[#090d16] dark:text-slate-200">
                      <span className="flex items-center gap-2.5 font-mono text-[11px]">
                        <Phone className="h-4 w-4 shrink-0 text-cyan-500" />
                        <span>{PROFILE.phone}</span>
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 dark:text-slate-500">
                        Mobile
                      </span>
                    </div>

                    {/* 5. Split Resume / CV Row (In-page preview + Direct download) */}
                    <div className="flex items-stretch overflow-hidden rounded-xl border border-slate-200 bg-slate-50/90 dark:border-slate-800 dark:bg-[#090d16]">
                      <button
                        type="button"
                        onClick={onOpenResume}
                        className="inline-flex flex-1 items-center gap-2.5 px-3.5 py-2.5 text-left text-xs font-semibold text-slate-800 transition-colors hover:bg-cyan-500/10 hover:text-cyan-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-500 dark:text-slate-100 dark:hover:text-cyan-300"
                      >
                        <FileText className="h-4 w-4 shrink-0 text-cyan-500" />
                        <span>Resume / CV</span>
                      </button>

                      <a
                        href={resumeUrl}
                        download={PROFILE.resumeFile}
                        aria-label="Download Resume PDF"
                        title="Download Resume PDF"
                        className="inline-flex items-center justify-center border-l border-slate-200 px-3.5 text-slate-600 transition-colors hover:bg-cyan-500/10 hover:text-cyan-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-500 dark:border-slate-800 dark:text-slate-300 dark:hover:text-cyan-300"
                      >
                        <Download className="h-4 w-4" />
                      </a>
                    </div>
                  </div>

                  {/* Flip Back Button */}
                  <button
                    type="button"
                    onClick={() => setIsFlipped(false)}
                    className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-700 transition-colors hover:border-cyan-500/50 hover:text-cyan-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-slate-800/90 dark:bg-[#090d16] dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-400"
                  >
                    <RotateCw className="h-3.5 w-3.5" />
                    FLIP TO PHOTO
                  </button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
