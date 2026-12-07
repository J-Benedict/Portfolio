import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { ContactFooter } from './components/ContactFooter';
import { Credentials } from './components/Credentials';
import { CurtainSection } from './components/CurtainSection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsTimeline } from './components/ProjectsTimeline';
import { SkillsMatrix } from './components/SkillsMatrix';
import { ThemeMode } from './components/ThemeToggle';
import {
  PROFILE,
  ProjectFilterCategory,
  ProjectItem,
} from './data/portfolio';

const THEME_STORAGE_KEY = 'portfolio-theme';

function getInitialTheme(): ThemeMode {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
  } catch {
    // Ignore storage access errors and keep default dark theme.
  }
  return 'dark';
}

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [activeProjectCategory, setActiveProjectCategory] =
    useState<ProjectFilterCategory>('All');
  const [highlightedSkill, setHighlightedSkill] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const projectsAnchorRef = useRef<HTMLDivElement>(null);
  const skillsAnchorRef = useRef<HTMLDivElement>(null);
  const credentialsAnchorRef = useRef<HTMLDivElement>(null);
  const contactAnchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage persistence errors.
    }
  }, [theme]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2800);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    const email = PROFILE.email;
    let copied = false;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(email);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        copied = false;
      }
    }

    showToast(copied ? `Copied ${email} to clipboard` : `Email: ${email}`);
  }, [showToast]);

  const handleSelectSkill = useCallback((skill: string | null) => {
    setHighlightedSkill(skill);
    if (skill !== null) {
      setActiveProjectCategory('All');
    }
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-[#090d16] dark:text-slate-100">
      <Navbar theme={theme} onToggleTheme={handleToggleTheme} />

      <div className="relative">
        <CurtainSection
          id="about"
          nextAnchorRef={projectsAnchorRef}
          zIndex={10}
          className="bg-slate-50 dark:bg-[#090d16]"
        >
          <Hero onCopyEmail={() => void handleCopyEmail()} />
        </CurtainSection>

        <CurtainSection
          id="projects"
          anchorRef={projectsAnchorRef}
          nextAnchorRef={skillsAnchorRef}
          zIndex={20}
          isOverlayCurtain
          className="bg-white dark:bg-[#090d16]"
        >
          <ProjectsTimeline
            activeCategory={activeProjectCategory}
            onCategoryChange={setActiveProjectCategory}
            highlightedSkill={highlightedSkill}
            onClearSkill={() => setHighlightedSkill(null)}
            onSelectProject={setSelectedProject}
          />
        </CurtainSection>

        <CurtainSection
          id="skills"
          anchorRef={skillsAnchorRef}
          nextAnchorRef={credentialsAnchorRef}
          zIndex={30}
          isOverlayCurtain
          className="bg-slate-100 dark:bg-[#0b101c]"
        >
          <SkillsMatrix
            highlightedSkill={highlightedSkill}
            onSelectSkill={handleSelectSkill}
          />
        </CurtainSection>

        <CurtainSection
          id="credentials"
          anchorRef={credentialsAnchorRef}
          nextAnchorRef={contactAnchorRef}
          zIndex={40}
          isOverlayCurtain
          className="bg-slate-50 dark:bg-[#090d16]"
        >
          <Credentials />
        </CurtainSection>

        <CurtainSection
          id="contact"
          anchorRef={contactAnchorRef}
          zIndex={45}
          isOverlayCurtain
          className="bg-slate-100 dark:bg-[#070b13]"
        >
          <ContactFooter
            onCopyEmail={() => void handleCopyEmail()}
            onShowToast={showToast}
          />
        </CurtainSection>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Clipboard & Form Toast Feedback */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed right-5 bottom-5 z-[60] flex items-center gap-2.5 rounded-xl border border-emerald-500/40 bg-slate-900 px-4 py-3 text-xs font-medium text-white shadow-xl dark:bg-slate-800"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
