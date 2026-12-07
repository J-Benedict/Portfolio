import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ContactFooterProps {
  onCopyEmail: () => void;
  onShowToast: (message: string) => void;
}

export function ContactFooter({
  onCopyEmail,
  onShowToast,
}: ContactFooterProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleCopy = () => {
    onCopyEmail();
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = senderName.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      return;
    }

    const subject = `Portfolio Inquiry from ${trimmedName}`;
    const body = `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`;
    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoHref;
    onShowToast('Opening your email client with your pre-filled message...');
    setSenderName('');
    setSenderEmail('');
    setMessage('');
  };

  return (
    <footer className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between bg-slate-100 pt-16 pb-10 sm:pt-24 dark:bg-[#070b13]">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
          className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left Column: Direct Details */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Get in touch
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              Open to software development, data analytics, and AI/intelligent
              systems opportunities. Reach out directly via email, phone, or
              send a note here and I&apos;ll get back to you.
            </p>

            {/* Horizontal Divider List */}
            <div className="mt-7 divide-y divide-slate-200/90 border-y border-slate-200/90 dark:divide-slate-800/90 dark:border-slate-800/90">
              <div className="flex items-center justify-between gap-3 py-4">
                <div className="flex min-w-0 items-center gap-3 text-slate-700 dark:text-slate-200">
                  <Mail className="h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400" />
                  <span className="truncate font-mono text-xs sm:text-sm">
                    {PROFILE.email}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy email address to clipboard"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-cyan-500 hover:text-cyan-600 dark:border-slate-700/90 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-400"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={`tel:${PROFILE.phone}`}
                className="flex items-center gap-3 py-4 font-mono text-xs text-slate-700 transition-colors hover:text-cyan-600 sm:text-sm dark:text-slate-200 dark:hover:text-cyan-400"
              >
                <Phone className="h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400" />
                <span>{PROFILE.phone}</span>
              </a>

              <div className="flex items-center gap-3 py-4 text-xs text-slate-700 sm:text-sm dark:text-slate-200">
                <MapPin className="h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400" />
                <span>{PROFILE.location}</span>
              </div>
            </div>

            {/* Social Pill Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-cyan-500/60 hover:text-cyan-600 dark:border-slate-800 dark:bg-[#0e131f] dark:text-slate-200 dark:hover:border-cyan-400/60 dark:hover:text-cyan-400"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-cyan-500/60 hover:text-cyan-600 dark:border-slate-800 dark:bg-[#0e131f] dark:text-slate-200 dark:hover:border-cyan-400/60 dark:hover:text-cyan-400"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800/90 dark:bg-[#0e131f]">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-700 sm:text-sm dark:text-slate-200"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(event) => setSenderName(event.target.value)}
                    placeholder="e.g. Alex Rivera"
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-800 dark:bg-[#090d16] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:ring-sky-400/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-slate-700 sm:text-sm dark:text-slate-200"
                  >
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(event) => setSenderEmail(event.target.value)}
                    placeholder="e.g. alex@company.com"
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-800 dark:bg-[#090d16] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:ring-sky-400/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-700 sm:text-sm dark:text-slate-200"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Share details about the software, data analytics, or AI role or project..."
                    className="mt-2 w-full resize-y rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-800 dark:bg-[#090d16] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:ring-sky-400/20"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#66a7ff] px-5 py-3.5 text-sm font-semibold text-slate-950 shadow-sm transition-all hover:bg-[#5298ff] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Send className="h-4 w-4" />
                  Send message
                </button>
              </form>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Copyright & Back to Top */}
      <div className="mx-auto mt-14 w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-200/80 pt-6 text-xs text-slate-500 sm:flex-row dark:border-slate-800/80 dark:text-slate-400">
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
