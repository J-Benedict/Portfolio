import { useEffect, useMemo, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

interface ContributionsApiResponse {
  total?: Record<string, number>;
  contributions?: ContributionDay[];
}

const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const LEVEL_CLASS_MAP: Record<number, string> = {
  0: 'bg-slate-200/85 dark:bg-[#161e2e]',
  1: 'bg-sky-200 dark:bg-[#19355a]',
  2: 'bg-sky-400/80 dark:bg-[#21528c]',
  3: 'bg-sky-500 dark:bg-[#387adf]',
  4: 'bg-sky-600 dark:bg-[#6cb6ff]',
};

function formatContributionDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function getLevelClass(level: number): string {
  const clamped = Math.max(0, Math.min(4, level));
  return LEVEL_CLASS_MAP[clamped] ?? LEVEL_CLASS_MAP[0];
}

export function GitHubActivity() {
  const [contributions, setContributions] = useState<ContributionDay[]>([]);
  const [totalContributions, setTotalContributions] = useState<number>(0);
  const [status, setStatus] = useState<'loading' | 'ready' | 'fallback'>(
    'loading',
  );
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 6000);

    async function fetchContributions() {
      try {
        const response = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${PROFILE.socials.githubUsername}?y=last`,
          { signal: controller.signal },
        );
        if (!response.ok) {
          setStatus('fallback');
          return;
        }
        const data = (await response.json()) as ContributionsApiResponse;
        if (
          !Array.isArray(data.contributions) ||
          data.contributions.length === 0
        ) {
          setStatus('fallback');
          return;
        }

        const totalFromApi = data.total?.lastYear;
        const computedTotal =
          typeof totalFromApi === 'number'
            ? totalFromApi
            : data.contributions.reduce((acc, day) => acc + (day.count || 0), 0);

        setContributions(data.contributions);
        setTotalContributions(computedTotal);
        setStatus('ready');
      } catch {
        setStatus('fallback');
      } finally {
        window.clearTimeout(timeoutId);
      }
    }

    void fetchContributions();
    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  const { weeks, monthLabels } = useMemo(() => {
    if (contributions.length === 0) {
      return {
        weeks: [] as Array<Array<ContributionDay | null>>,
        monthLabels: [] as Array<{ weekIndex: number; label: string }>,
      };
    }

    const firstDate = new Date(`${contributions[0].date}T00:00:00Z`);
    const leadingNulls = Number.isNaN(firstDate.getTime())
      ? 0
      : firstDate.getUTCDay();

    const paddedDays: Array<ContributionDay | null> = [
      ...Array<null>(leadingNulls).fill(null),
      ...contributions,
    ];

    const groupedWeeks: Array<Array<ContributionDay | null>> = [];
    for (let i = 0; i < paddedDays.length; i += 7) {
      const slice = paddedDays.slice(i, i + 7);
      while (slice.length < 7) {
        slice.push(null);
      }
      groupedWeeks.push(slice);
    }

    const labels: Array<{ weekIndex: number; label: string }> = [];
    let lastMonth = -1;
    let lastLabeledWeek = -3;

    groupedWeeks.forEach((week, weekIndex) => {
      const firstValidDay = week.find((d): d is ContributionDay => d !== null);
      if (!firstValidDay) return;
      const date = new Date(`${firstValidDay.date}T00:00:00Z`);
      if (Number.isNaN(date.getTime())) return;
      const month = date.getUTCMonth();

      if (month !== lastMonth) {
        if (weekIndex - lastLabeledWeek >= 2) {
          labels.push({
            weekIndex,
            label: MONTH_NAMES[month],
          });
          lastLabeledWeek = weekIndex;
        }
        lastMonth = month;
      }
    });

    return { weeks: groupedWeeks, monthLabels: labels };
  }, [contributions]);

  const monthLabelByWeek = useMemo(() => {
    const map = new Map<number, string>();
    monthLabels.forEach((item) => map.set(item.weekIndex, item.label));
    return map;
  }, [monthLabels]);

  return (
    <div className="mt-14 border-t border-slate-200/70 pt-12 dark:border-slate-800/70">
      {/* Header Row */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
            GitHub activity
          </h3>
          <p className="mt-1 text-xs text-slate-500 sm:text-sm dark:text-slate-400">
            Daily commits, coursework repositories, and personal builds over the
            past year.
          </p>
        </div>

        <a
          href={PROFILE.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 font-mono text-xs font-semibold text-slate-700 transition-colors hover:border-cyan-500/50 hover:text-cyan-600 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-400"
        >
          @{PROFILE.socials.githubUsername}
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Loading Skeleton */}
      {status === 'loading' && (
        <div className="mt-5 h-44 animate-pulse rounded-2xl border border-slate-200 bg-slate-100/70 p-6 dark:border-slate-800 dark:bg-[#0c1220]" />
      )}

      {/* Contribution Heatmap Card */}
      {status === 'ready' && weeks.length > 0 && (
        <div className="mt-5 rounded-2xl border border-slate-200/90 bg-white/90 p-5 sm:p-6 dark:border-slate-800/90 dark:bg-[#0c1220]">
          <div className="overflow-x-auto pb-1">
            <div className="min-w-[680px]">
              {/* Month Labels */}
              <div
                className="mb-2 grid gap-[3px]"
                style={{
                  gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
                }}
              >
                {weeks.map((_, weekIndex) => {
                  const label = monthLabelByWeek.get(weekIndex);
                  return (
                    <span
                      key={weekIndex}
                      className="text-[11px] font-medium leading-none text-slate-500 dark:text-slate-400"
                    >
                      {label ?? ''}
                    </span>
                  );
                })}
              </div>

              {/* Weekly Grid */}
              <div
                className="grid gap-[3px]"
                style={{
                  gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
                }}
                onMouseLeave={() => setHoveredDay(null)}
              >
                {weeks.map((week, weekIndex) => (
                  <div key={weekIndex} className="grid grid-rows-7 gap-[3px]">
                    {week.map((day, dayIndex) => {
                      if (!day) {
                        return (
                          <span
                            key={`empty-${weekIndex}-${dayIndex}`}
                            className="aspect-square w-full rounded-[3px] bg-transparent"
                          />
                        );
                      }

                      const tooltipText =
                        day.count === 0
                          ? `No contributions on ${formatContributionDate(day.date)}`
                          : `${day.count} contribution${
                              day.count === 1 ? '' : 's'
                            } on ${formatContributionDate(day.date)}`;

                      return (
                        <div
                          key={day.date}
                          title={tooltipText}
                          aria-label={tooltipText}
                          onMouseEnter={() => setHoveredDay(day)}
                          className={`aspect-square w-full rounded-[3px] transition-transform duration-150 hover:scale-125 hover:ring-1 hover:ring-cyan-400/80 ${getLevelClass(
                            day.level,
                          )}`}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Summary & Legend Footer */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-medium">
              {hoveredDay
                ? hoveredDay.count === 0
                  ? `No contributions on ${formatContributionDate(hoveredDay.date)}`
                  : `${hoveredDay.count} contribution${
                      hoveredDay.count === 1 ? '' : 's'
                    } on ${formatContributionDate(hoveredDay.date)}`
                : `${totalContributions.toLocaleString()} contributions in the last year`}
            </span>

            <div className="flex items-center gap-1.5">
              <span>Less</span>
              {[0, 1, 2, 3, 4].map((level) => (
                <span
                  key={level}
                  className={`h-3 w-3 rounded-[3px] ${getLevelClass(level)}`}
                />
              ))}
              <span>More</span>
            </div>
          </div>
        </div>
      )}

      {/* Graceful Fallback */}
      {status === 'fallback' && (
        <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 p-5 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-[#0c1220]">
          <div>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              View live GitHub contribution graph
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Contribution activity preview is temporarily unavailable. Visit{' '}
              <span className="font-mono">{PROFILE.socials.github}</span> to
              inspect full commit history.
            </p>
          </div>
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-700 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400"
          >
            Open GitHub Profile
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      )}
    </div>
  );
}
