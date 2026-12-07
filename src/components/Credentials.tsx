import { motion } from 'framer-motion';
import {
  Award,
  Calendar,
  CheckCircle2,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import { CERTIFICATIONS, EDUCATION } from '../data/portfolio';

export function Credentials() {
  return (
    <section className="flex min-h-[calc(100vh-4rem)] flex-col justify-center border-b border-slate-200/70 bg-slate-50 py-20 sm:py-24 dark:border-slate-800/70 dark:bg-[#090d16]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
            Academic &amp; Professional Record
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Education &amp; Certifications
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
            Academic foundation in Intelligent Systems paired with verified
            certifications in data analytics and software engineering.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Education Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-7"
          >
            <div className="h-full rounded-2xl border border-slate-200/90 bg-white/90 p-6 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-surface-card/90">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                      Education
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {EDUCATION.institution}
                    </h3>
                  </div>
                </div>

                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-3 py-1 font-mono text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  <Calendar className="h-3.5 w-3.5 text-cyan-500" />
                  {EDUCATION.period}
                </span>
              </div>

              <div className="mt-5 rounded-xl border border-slate-200/80 bg-slate-50/90 p-4 dark:border-slate-800 dark:bg-slate-900/60">
                <p className="text-base font-bold text-slate-900 dark:text-white">
                  {EDUCATION.degree}
                </p>
                <p className="mt-0.5 font-mono text-xs font-semibold text-indigo-600 sm:text-sm dark:text-indigo-400">
                  {EDUCATION.major}
                </p>
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <MapPin className="h-3.5 w-3.5 text-cyan-500" />
                  {EDUCATION.location}
                </p>
              </div>

              <ul className="mt-5 space-y-2.5">
                {EDUCATION.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Certifications Column (Latest -> Oldest) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white/90 p-6 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-surface-card/90">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-500/25 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                  <Award className="h-5 w-5" />
                </span>
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Latest → Oldest
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Certifications &amp; Seminars
                  </h3>
                </div>
              </div>

              <div className="mt-6 flex-1 space-y-4">
                {CERTIFICATIONS.map((cert, index) => (
                  <div
                    key={cert.id}
                    className="rounded-xl border border-slate-200/80 bg-slate-50/90 p-4 transition-colors hover:border-cyan-500/40 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-cyan-400/40"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-indigo-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">
                        {cert.category}
                      </span>
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {cert.date}
                      </span>
                    </div>
                    <h4 className="mt-2.5 text-base font-bold text-slate-900 dark:text-white">
                      {cert.title}
                    </h4>
                    <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-400">
                      Issued by {cert.issuer}
                    </p>
                    <div className="mt-2 font-mono text-[10px] text-slate-400 dark:text-slate-500">
                      CREDENTIAL #{String(index + 1).padStart(2, '0')}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
