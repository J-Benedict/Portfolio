import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ContactFooterProps {
  onCopyEmail: () => void;
}

export function ContactFooter({ onCopyEmail }: ContactFooterProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopy = () => {
    onCopyEmail();
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <footer
      id="contact"
      className="relative bg-slate-100/70 pt-20 pb-12 dark:bg-[#060911]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="rounded-3xl border border-slate-200 bg-white/95 p-7 shadow-lg shadow-slate-200/40 sm:p-10 dark:border-slate-800 dark:bg-surface-card/95 dark:shadow-none"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
                Get In Touch
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                Let&apos;s build practical, data-driven software together.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                Open to software development, data analytics, and AI/intelligent
                systems opportunities. Reach out directly via email, phone, or
                connect on GitHub and LinkedIn.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-cyan-500/20 transition-all hover:-translate-y-0.5"
                >
                  <Mail className="h-4 w-4" />
                  Send Email
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 font-mono text-xs font-semibold text-slate-800 transition-colors hover:border-cyan-500 hover:text-cyan-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-400"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-500" />
                      <span>Copied Email!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-cyan-500" />
                      <span>Copy {PROFILE.email}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Direct Details Card */}
            <div className="space-y-3 lg:col-span-5">
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/90 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                    <Mail className="h-4 w-4 shrink-0 text-cyan-500" />
                    <span className="truncate font-mono text-xs sm:text-sm">
                      {PROFILE.email}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopy}
                    aria-label="Copy email address to clipboard"
                    className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                  >
                    {copiedEmail ? (
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>

              <a
                href={`tel:${PROFILE.phone}`}
                className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/90 p-3.5 font-mono text-xs text-slate-700 transition-colors hover:border-cyan-500/40 sm:text-sm dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:border-cyan-400/40"
              >
                <Phone className="h-4 w-4 shrink-0 text-cyan-500" />
                <span>{PROFILE.phone}</span>
              </a>

              <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/90 p-3.5 text-xs text-slate-700 sm:text-sm dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200">
                <MapPin className="h-4 w-4 shrink-0 text-cyan-500" />
                <span>{PROFILE.location}</span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-cyan-500/50 hover:text-cyan-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-400"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                  <ExternalLink className="h-3 w-3 opacity-60" />
                </a>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-cyan-500/50 hover:text-cyan-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-400"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                  <ExternalLink className="h-3 w-3 opacity-60" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Copyright & Back to Top */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200/80 pt-6 text-xs text-slate-500 sm:flex-row dark:border-slate-800/80 dark:text-slate-400">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. Built with React 18,
            TypeScript, Tailwind CSS &amp; Framer Motion.
          </p>
          <a
            href="#about"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-slate-600 transition-colors hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-400"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
