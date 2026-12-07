import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Layers,
  Sparkles,
  X,
} from 'lucide-react';
import {
  PROJECTS,
  SKILL_CATEGORIES,
  SkillIconName,
  projectMatchesSkill,
} from '../data/portfolio';

interface SkillsMatrixProps {
  highlightedSkill: string | null;
  onSelectSkill: (skill: string | null) => void;
}

const ICON_MAP: Record<SkillIconName, typeof Code2> = {
  Code2,
  Layers,
  BrainCircuit,
  Database,
  Cpu,
};

export function SkillsMatrix({
  highlightedSkill,
  onSelectSkill,
}: SkillsMatrixProps) {
  const [activeTab, setActiveTab] = useState<string>('all');

  const visibleCategories =
    activeTab === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeTab);

  const matchedProjects = highlightedSkill
    ? PROJECTS.filter((project) =>
        projectMatchesSkill(project, highlightedSkill),
      )
    : [];

  return (
    <section className="flex min-h-[calc(100vh-4rem)] flex-col justify-center border-b border-slate-200/70 bg-slate-100 py-20 sm:py-24 dark:border-slate-800/70 dark:bg-[#0b101c]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
              Technical Stack
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Interactive Skills Matrix
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
              Click any skill pill to highlight matching projects in the
              timeline above. Filter by domain or inspect the full stack.
            </p>
          </div>

          {/* Category Tabs */}
          <div
            role="tablist"
            aria-label="Filter skill categories"
            className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white/90 p-1.5 dark:border-slate-800 dark:bg-slate-900/90"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'all'}
              onClick={() => setActiveTab('all')}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === 'all'
                  ? 'bg-slate-900 text-white dark:bg-cyan-400 dark:text-slate-950'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              All Domains
            </button>
            {SKILL_CATEGORIES.map((category) => {
              const isSelected = activeTab === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(category.id)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                    isSelected
                      ? 'bg-slate-900 text-white dark:bg-cyan-400 dark:text-slate-950'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {category.title.split(' & ')[0].split(',')[0]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Skill Match Bar */}
        {highlightedSkill && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-cyan-500/40 bg-white/95 px-4 py-3 text-sm shadow-sm dark:border-cyan-400/40 dark:bg-surface-card"
          >
            <div className="flex flex-wrap items-center gap-2 text-slate-700 dark:text-slate-200">
              <Sparkles className="h-4 w-4 shrink-0 text-cyan-500" />
              <span>
                Selected skill:{' '}
                <strong className="font-mono text-cyan-700 dark:text-cyan-300">
                  {highlightedSkill}
                </strong>
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {matchedProjects.length > 0
                  ? `— Highlighted in ${matchedProjects.length} project${
                      matchedProjects.length > 1 ? 's' : ''
                    } (${matchedProjects
                      .map((p) => p.title.split(':')[0])
                      .join(', ')})`
                  : '— Core lab/coursework & analytical toolkit skill'}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {matchedProjects.length > 0 && (
                <a
                  href="#projects"
                  className="inline-flex items-center gap-1 rounded-lg bg-cyan-500/15 px-3 py-1.5 text-xs font-semibold text-cyan-700 transition-colors hover:bg-cyan-500/25 dark:text-cyan-300"
                >
                  View Highlighted in Timeline
                  <ArrowUp className="h-3.5 w-3.5" />
                </a>
              )}
              <button
                type="button"
                onClick={() => onSelectSkill(null)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <X className="h-3.5 w-3.5" />
                Clear
              </button>
            </div>
          </motion.div>
        )}

        {/* Skill Category Cards Grid */}
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => {
            const Icon = ICON_MAP[category.iconName];
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className={`flex flex-col rounded-2xl border border-slate-200/90 bg-white/90 p-6 shadow-sm dark:border-slate-800 dark:bg-surface-card/90 ${
                  visibleCategories.length === 5 && idx >= 3
                    ? 'lg:col-span-1'
                    : ''
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => {
                    const isSelected = highlightedSkill === skill;
                    const linkedCount = PROJECTS.filter((project) =>
                      projectMatchesSkill(project, skill),
                    ).length;

                    return (
                      <button
                        key={skill}
                        type="button"
                        onClick={() =>
                          onSelectSkill(isSelected ? null : skill)
                        }
                        aria-pressed={isSelected}
                        title={
                          linkedCount > 0
                            ? `Highlight ${linkedCount} matching project(s) in timeline`
                            : `${skill} (select to inspect)`
                        }
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-xs font-medium transition-all ${
                          isSelected
                            ? 'border-cyan-500 bg-cyan-500 text-slate-950 shadow-sm'
                            : 'border-slate-200 bg-slate-50/90 text-slate-700 hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:text-cyan-700 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300'
                        }`}
                      >
                        <span>{skill}</span>
                        {linkedCount > 0 && (
                          <span
                            className={`rounded px-1 py-0.5 text-[10px] leading-none ${
                              isSelected
                                ? 'bg-slate-950/15 text-slate-950'
                                : 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                            }`}
                          >
                            {linkedCount}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
