import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  Calendar,
  ChevronRight,
  ExternalLink,
  FolderGit2,
  GitFork,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import {
  PROFILE,
  PROJECT_FILTER_CATEGORIES,
  PROJECTS,
  ProjectFilterCategory,
  ProjectItem,
  projectMatchesSkill,
} from '../data/portfolio';
import { GitHubActivity } from './GitHubActivity';

interface ProjectsTimelineProps {
  activeCategory: ProjectFilterCategory;
  onCategoryChange: (category: ProjectFilterCategory) => void;
  highlightedSkill: string | null;
  onClearSkill: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

export function ProjectsTimeline({
  activeCategory,
  onCategoryChange,
  highlightedSkill,
  onClearSkill,
  onSelectProject,
}: ProjectsTimelineProps) {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [reposStatus, setReposStatus] = useState<'loading' | 'ready' | 'fallback'>(
    'loading',
  );

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 5000);

    async function fetchRepos() {
      try {
        const response = await fetch(
          `https://api.github.com/users/${PROFILE.socials.githubUsername}/repos?sort=updated&per_page=6`,
          {
            signal: controller.signal,
            headers: {
              Accept: 'application/vnd.github+json',
            },
          },
        );
        if (!response.ok) {
          setReposStatus('fallback');
          return;
        }
        const data: unknown = await response.json();
        if (Array.isArray(data) && data.length > 0) {
          setRepos(data.slice(0, 6) as GitHubRepo[]);
          setReposStatus('ready');
        } else {
          setReposStatus('fallback');
        }
      } catch {
        setReposStatus('fallback');
      } finally {
        window.clearTimeout(timeoutId);
      }
    }

    void fetchRepos();
    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) =>
          project.categories.includes(activeCategory),
        );

  const matchingCount = highlightedSkill
    ? filteredProjects.filter((project) =>
        projectMatchesSkill(project, highlightedSkill),
      ).length
    : 0;

  return (
    <section
      className="border-b border-slate-200/70 py-20 sm:py-24 dark:border-slate-800/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Filter Controls */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
              Engineering Portfolio
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Featured Projects Timeline
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
              Ordered chronologically from latest to oldest. Select any card to
              inspect architecture details and engineering highlights.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-slate-100/80 p-1.5 dark:border-slate-800 dark:bg-slate-900/80"
          >
            {PROJECT_FILTER_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onCategoryChange(category)}
                  className={`relative rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    isSelected
                      ? 'text-white dark:text-slate-950'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-slate-900 dark:bg-cyan-400"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Skill Highlight Banner */}
        <AnimatePresence>
          {highlightedSkill && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-4 py-3 text-sm text-cyan-900 dark:border-cyan-400/40 dark:bg-cyan-500/10 dark:text-cyan-100"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" />
                <span>
                  Highlighting projects matching{' '}
                  <strong className="font-mono text-cyan-700 dark:text-cyan-300">
                    {highlightedSkill}
                  </strong>{' '}
                  ({matchingCount} of {filteredProjects.length} shown)
                </span>
              </div>
              <button
                type="button"
                onClick={onClearSkill}
                className="inline-flex items-center gap-1 rounded-lg border border-cyan-500/40 bg-white/80 px-2.5 py-1 text-xs font-semibold text-cyan-800 transition-colors hover:bg-white dark:bg-slate-900/80 dark:text-cyan-200 dark:hover:bg-slate-900"
              >
                <X className="h-3.5 w-3.5" />
                Clear
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Vertical Timeline */}
        <div className="relative mt-12 pl-6 sm:pl-10">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-px bg-gradient-to-b from-cyan-500 via-indigo-500/60 to-slate-300 sm:left-4 dark:to-slate-800"
          />

          <div className="space-y-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => {
                const isSkillHighlighted = projectMatchesSkill(
                  project,
                  highlightedSkill,
                );
                const isDimmed =
                  Boolean(highlightedSkill) && !isSkillHighlighted;

                return (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{
                      opacity: isDimmed ? 0.45 : 1,
                      y: 0,
                    }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="relative"
                  >
                    {/* Timeline Node Dot */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[1.42rem] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 sm:-left-[1.92rem] ${
                        isSkillHighlighted || project.isOngoing
                          ? 'border-cyan-400 bg-cyan-500 shadow-glow'
                          : 'border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isSkillHighlighted || project.isOngoing
                            ? 'bg-white'
                            : 'bg-cyan-500'
                        }`}
                      />
                    </span>

                    {/* Project Card */}
                    <div
                      onClick={() => onSelectProject(project)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectProject(project);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      className={`group cursor-pointer rounded-2xl border p-6 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 sm:p-7 ${
                        isSkillHighlighted
                          ? 'border-cyan-500/80 bg-white shadow-glow dark:border-cyan-400/70 dark:bg-surface-elevated'
                          : 'border-slate-200/90 bg-white/90 hover:-translate-y-0.5 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-slate-200/60 dark:border-slate-800 dark:bg-surface-card/90 dark:hover:border-cyan-400/50 dark:hover:shadow-none'
                      }`}
                    >
                      {/* Top Meta Row */}
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
                            {project.categoryLabel}
                          </span>
                          {project.isOngoing && (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                              Ongoing
                            </span>
                          )}
                          {isSkillHighlighted && highlightedSkill && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-cyan-500/40 bg-cyan-500/15 px-2.5 py-1 font-mono text-xs font-semibold text-cyan-700 dark:text-cyan-300">
                              Matches: {highlightedSkill}
                            </span>
                          )}
                        </div>

                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                          <Calendar className="h-3.5 w-3.5 text-cyan-500" />
                          {project.timeline}
                        </span>
                      </div>

                      {/* Title & Role */}
                      <h3 className="mt-4 text-lg font-bold tracking-tight text-slate-900 transition-colors group-hover:text-cyan-600 sm:text-xl dark:text-white dark:group-hover:text-cyan-400">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 sm:text-sm dark:text-slate-400">
                        <Briefcase className="h-3.5 w-3.5 text-indigo-500" />
                        {project.role}
                      </p>

                      {/* Description */}
                      <p className="mt-3.5 text-sm leading-relaxed text-slate-600 sm:text-[0.95rem] dark:text-slate-300">
                        {project.description}
                      </p>

                      {/* Tech Stack & Inspect CTA */}
                      <div className="mt-5 flex flex-col justify-between gap-4 border-t border-slate-200/70 pt-4 sm:flex-row sm:items-end dark:border-slate-800/80">
                        <div className="flex flex-wrap gap-1.5">
                          {project.techStack.map((tech) => {
                            const isMatchedTag =
                              highlightedSkill &&
                              (tech.toLowerCase() ===
                                highlightedSkill.toLowerCase() ||
                                (highlightedSkill
                                  .toLowerCase()
                                  .includes('faster-whisper') &&
                                  tech.toLowerCase() === 'faster-whisper'));
                            return (
                              <span
                                key={tech}
                                className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                                  isMatchedTag
                                    ? 'border border-cyan-500/60 bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                                    : 'border border-slate-200/90 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300'
                                }`}
                              >
                                {tech}
                              </span>
                            );
                          })}
                        </div>

                        <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-cyan-600 transition-transform group-hover:translate-x-0.5 dark:text-cyan-400">
                          Inspect Project
                          <ChevronRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Optional Enhancement: More on GitHub */}
        <div className="mt-16 border-t border-slate-200/70 pt-12 dark:border-slate-800/70">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-cyan-400">
                <FolderGit2 className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-base font-bold text-slate-900 sm:text-lg dark:text-white">
                  More on GitHub
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Latest public repositories from @{PROFILE.socials.githubUsername}
                </p>
              </div>
            </div>

            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-cyan-500/50 hover:text-cyan-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-400"
            >
              Explore All Repositories
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {reposStatus === 'loading' && (
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2].map((skeleton) => (
                <div
                  key={skeleton}
                  className="h-32 animate-pulse rounded-xl border border-slate-200 bg-slate-100/70 p-4 dark:border-slate-800 dark:bg-slate-900/50"
                />
              ))}
            </div>
          )}

          {reposStatus === 'ready' && (
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white/85 p-4 transition-all hover:-translate-y-0.5 hover:border-cyan-500/50 dark:border-slate-800 dark:bg-surface-card/85 dark:hover:border-cyan-400/50"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="truncate font-mono text-sm font-semibold text-slate-900 group-hover:text-cyan-600 dark:text-slate-100 dark:group-hover:text-cyan-400">
                        {repo.name}
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-500" />
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {repo.description ||
                        'Public repository on GitHub by John Benedict M. Hornilla.'}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    <span className="truncate">
                      {repo.language || 'Repository'}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3 w-3" />
                        {repo.stargazers_count}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="h-3 w-3" />
                        {repo.forks_count}
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}

          {reposStatus === 'fallback' && (
            <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-dashed border-slate-300 bg-slate-50/80 p-5 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900/40">
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  Browse source code &amp; experiments directly on GitHub
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Live repository previews are unavailable right now. Visit{' '}
                  <span className="font-mono">{PROFILE.socials.github}</span> to
                  inspect repositories and commits.
                </p>
              </div>
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-700 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400"
              >
                Open GitHub
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          )}
        </div>

        {/* GitHub Activity Contribution Graph */}
        <GitHubActivity />
      </div>
    </section>
  );
}
