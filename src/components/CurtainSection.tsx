import { ReactNode, RefObject, useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const NAVBAR_OFFSET_PX = 64;

interface CurtainSectionProps {
  id: string;
  anchorRef?: RefObject<HTMLDivElement>;
  nextAnchorRef?: RefObject<HTMLDivElement>;
  zIndex: number;
  isOverlayCurtain?: boolean;
  className?: string;
  children: ReactNode;
}

interface PinnedStickyPanelProps {
  nextAnchorRef: RefObject<HTMLDivElement>;
  zIndex: number;
  isOverlayCurtain: boolean;
  className: string;
  children: ReactNode;
}

function PinnedStickyPanel({
  nextAnchorRef,
  zIndex,
  isOverlayCurtain,
  className,
  children,
}: PinnedStickyPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [sectionHeight, setSectionHeight] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(() =>
    typeof window !== 'undefined' ? window.innerHeight : 900,
  );

  useEffect(() => {
    const updateViewport = () => setViewportHeight(window.innerHeight);
    updateViewport();
    window.addEventListener('resize', updateViewport);

    const element = panelRef.current;
    if (!element) {
      return () => window.removeEventListener('resize', updateViewport);
    }

    const measureHeight = () => {
      setSectionHeight(element.getBoundingClientRect().height);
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

  const { scrollYProgress } = useScroll({
    target: nextAnchorRef,
    offset: ['start end', `start ${NAVBAR_OFFSET_PX}px`],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.968]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -22]);
  const veilOpacity = useTransform(scrollYProgress, [0, 1], [0, 0.45]);

  return (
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
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { scale, y, transformOrigin: 'center top' }
        }
        className="relative"
      >
        {children}
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={{ opacity: prefersReducedMotion ? 0 : veilOpacity }}
        className="pointer-events-none absolute inset-0 z-10 bg-slate-950"
      />
    </div>
  );
}

export function CurtainSection({
  id,
  anchorRef,
  nextAnchorRef,
  zIndex,
  isOverlayCurtain = false,
  className = '',
  children,
}: CurtainSectionProps) {
  return (
    <>
      {/* Static flow anchor sentinel so #hash navigation and scroll-spy read true flow coordinates */}
      <div
        ref={anchorRef}
        id={id}
        data-section-anchor={id}
        aria-hidden="true"
        className="pointer-events-none -mb-px h-px w-full scroll-mt-16"
      />

      {nextAnchorRef ? (
        <PinnedStickyPanel
          nextAnchorRef={nextAnchorRef}
          zIndex={zIndex}
          isOverlayCurtain={isOverlayCurtain}
          className={className}
        >
          {children}
        </PinnedStickyPanel>
      ) : (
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
      )}
    </>
  );
}
