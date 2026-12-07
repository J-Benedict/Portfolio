import { ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const NAVBAR_OFFSET_PX = 64;

interface CurtainSectionProps {
  id: string;
  zIndex: number;
  isLast?: boolean;
  isOverlayCurtain?: boolean;
  className?: string;
  children: ReactNode;
}

interface PinnedStickyPanelProps {
  id: string;
  zIndex: number;
  isOverlayCurtain: boolean;
  className: string;
  children: ReactNode;
}

function PinnedStickyPanel({
  id,
  zIndex,
  isOverlayCurtain,
  className,
  children,
}: PinnedStickyPanelProps) {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const [sectionHeight, setSectionHeight] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(() =>
    typeof window !== 'undefined' ? window.innerHeight : 900,
  );

  useEffect(() => {
    const updateViewport = () => setViewportHeight(window.innerHeight);
    updateViewport();
    window.addEventListener('resize', updateViewport, { passive: true });

    const element = panelRef.current;
    if (!element) {
      return () => window.removeEventListener('resize', updateViewport);
    }

    const measureHeight = () => {
      setSectionHeight(element.offsetHeight);
    };

    measureHeight();
    const observer = new ResizeObserver(measureHeight);
    observer.observe(element);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateViewport);
    };
  }, []);

  const stickyTop = useMemo(() => {
    if (sectionHeight <= 0 || viewportHeight <= 0) {
      return NAVBAR_OFFSET_PX;
    }
    return Math.min(NAVBAR_OFFSET_PX, viewportHeight - sectionHeight);
  }, [sectionHeight, viewportHeight]);

  useEffect(() => {
    let rafId = 0;

    const applyCurtainProgress = () => {
      rafId = 0;
      const sentinel = sentinelRef.current;
      const panel = panelRef.current;
      const contentEl = contentRef.current;
      const veilEl = veilRef.current;
      if (!sentinel || !panel || !contentEl || !veilEl) return;

      if (prefersReducedMotion) {
        contentEl.style.transform = 'none';
        veilEl.style.opacity = '0';
        return;
      }

      const vh = window.innerHeight;
      const sectionStartDocY =
        sentinel.getBoundingClientRect().top + window.scrollY;
      const sectionEndDocY = sectionStartDocY + panel.offsetHeight;
      const nextCurtainTop = sectionEndDocY - window.scrollY;
      const travel = Math.max(1, vh - NAVBAR_OFFSET_PX);
      const rawProgress = (vh - nextCurtainTop) / travel;
      const clamped = Math.max(0, Math.min(1, rawProgress));

      if (clamped <= 0.001) {
        contentEl.style.transform = 'none';
        veilEl.style.opacity = '0';
      } else {
        const scale = 1 - clamped * 0.022;
        const translateY = -clamped * 18;
        contentEl.style.transform = `translate3d(0, ${translateY.toFixed(
          2,
        )}px, 0) scale(${scale.toFixed(4)})`;
        veilEl.style.opacity = (clamped * 0.24).toFixed(3);
      }
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(applyCurtainProgress);
    };

    applyCurtainProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [prefersReducedMotion, sectionHeight, viewportHeight]);

  return (
    <>
      {/* Static flow anchor sentinel so #hash navigation and scroll-spy read true flow coordinates */}
      <div
        ref={sentinelRef}
        id={id}
        data-section-anchor={id}
        aria-hidden="true"
        className="pointer-events-none -mb-px h-px w-full scroll-mt-16"
      />

      <div
        ref={panelRef}
        style={{
          position: 'sticky',
          top: `${stickyTop}px`,
          zIndex,
        }}
        className={`relative overflow-hidden ${
          isOverlayCurtain
            ? 'border-t border-slate-200/80 shadow-[0_-20px_48px_-12px_rgba(2,6,23,0.3)] dark:border-slate-800/90 dark:shadow-[0_-24px_56px_-12px_rgba(0,0,0,0.75)]'
            : ''
        } ${className}`}
      >
        <div
          ref={contentRef}
          style={{ transformOrigin: 'center top', transform: 'none' }}
          className="relative"
        >
          {children}
        </div>

        <div
          ref={veilRef}
          aria-hidden="true"
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 z-10 bg-slate-950"
        />
      </div>
    </>
  );
}

export function CurtainSection({
  id,
  zIndex,
  isLast = false,
  isOverlayCurtain = false,
  className = '',
  children,
}: CurtainSectionProps) {
  if (!isLast) {
    return (
      <PinnedStickyPanel
        id={id}
        zIndex={zIndex}
        isOverlayCurtain={isOverlayCurtain}
        className={className}
      >
        {children}
      </PinnedStickyPanel>
    );
  }

  return (
    <>
      <div
        id={id}
        data-section-anchor={id}
        aria-hidden="true"
        className="pointer-events-none -mb-px h-px w-full scroll-mt-16"
      />

      <div
        style={{ zIndex }}
        className={`relative ${
          isOverlayCurtain
            ? 'border-t border-slate-200/80 shadow-[0_-20px_48px_-12px_rgba(2,6,23,0.3)] dark:border-slate-800/90 dark:shadow-[0_-24px_56px_-12px_rgba(0,0,0,0.75)]'
            : ''
        } ${className}`}
      >
        {children}
      </div>
    </>
  );
}
