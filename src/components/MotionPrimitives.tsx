import {
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type PointerEvent,
  type ReactNode,
} from 'react';

const EASE_CURVE = 'cubic-bezier(0.16, 1, 0.3, 1)';

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);
  return reduced;
}

export function useInViewOnce<T extends HTMLElement>(threshold = 0.14) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.unobserve(entry.target);
            break;
          }
        }
      },
      { threshold, rootMargin: '0px 0px -48px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

/**
 * Scroll Progress Line pinned smoothly at the very top of the header.
 * Updates via requestAnimationFrame + transform: scaleX(...) for 60 FPS compositor-only rendering.
 */
export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;
    const scrollEl = document.getElementById('app-scroll-container');

    const update = () => {
      rafId = 0;
      const el = barRef.current;
      if (!el) return;

      let progress = 0;
      if (scrollEl && window.innerWidth < 768) {
        const maxInner = Math.max(1, scrollEl.scrollHeight - scrollEl.clientHeight);
        progress = Math.min(1, Math.max(0, scrollEl.scrollTop / maxInner));
      } else {
        const doc = document.documentElement;
        const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
        progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      }
      el.style.transform = `scaleX(${progress})`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    scrollEl?.addEventListener('scroll', onScroll, { passive: true });
    const bodyObserver = new ResizeObserver(onScroll);
    bodyObserver.observe(document.body);
    if (scrollEl) bodyObserver.observe(scrollEl);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      scrollEl?.removeEventListener('scroll', onScroll);
      bodyObserver.disconnect();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2.5px] w-full bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left will-change-transform"
        style={{
          transform: 'scaleX(0)',
          background:
            'linear-gradient(90deg, #4F46E5 0%, #818CF8 38%, #F59E0B 82%, #FBBF24 100%)',
          boxShadow: '0 0 12px rgba(245, 158, 11, 0.55)',
        }}
      />
    </div>
  );
}

interface RevealHeadingProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Section headline reveal: rises from below with subtle blur (8px -> 0px) and opacity.
 */
export function RevealHeading({
  children,
  className = '',
  delayMs = 0,
}: RevealHeadingProps) {
  const { ref, inView } = useInViewOnce<HTMLDivElement>(0.15);

  return (
    <div
      ref={ref}
      className={`will-change-[transform,opacity,filter] ${className}`}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translate3d(0, 0, 0)' : 'translate3d(0, 24px, 0)',
        filter: inView ? 'blur(0px)' : 'blur(8px)',
        transition: `transform 720ms ${EASE_CURVE} ${delayMs}ms, opacity 680ms ${EASE_CURVE} ${delayMs}ms, filter 720ms ${EASE_CURVE} ${delayMs}ms`,
      }}
    >
      {children}
    </div>
  );
}

interface RevealDirectionalProps {
  children: ReactNode;
  direction?: 'left' | 'right' | 'up';
  delayMs?: number;
  className?: string;
}

/**
 * Directional card & block reveal with stagger delay (80–120ms).
 */
export function RevealDirectional({
  children,
  direction = 'up',
  delayMs = 0,
  className = '',
}: RevealDirectionalProps) {
  const { ref, inView } = useInViewOnce<HTMLDivElement>(0.12);

  const hiddenTransform =
    direction === 'left'
      ? 'translate3d(-26px, 10px, 0)'
      : direction === 'right'
        ? 'translate3d(26px, 10px, 0)'
        : 'translate3d(0, 26px, 0)';

  return (
    <div
      ref={ref}
      className={`will-change-[transform,opacity] ${className}`}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translate3d(0, 0, 0)' : hiddenTransform,
        transition: `transform 680ms ${EASE_CURVE} ${delayMs}ms, opacity 620ms ${EASE_CURVE} ${delayMs}ms`,
      }}
    >
      {children}
    </div>
  );
}

interface DrawHairlineProps {
  className?: string;
  delayMs?: number;
  accent?: boolean;
}

/**
 * 1px solid architectural divider that draws smoothly left-to-right on scroll reveal.
 */
export function DrawHairline({
  className = '',
  delayMs = 0,
  accent = false,
}: DrawHairlineProps) {
  const { ref, inView } = useInViewOnce<HTMLDivElement>(0.1);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`h-[1px] w-full origin-left will-change-transform ${
        accent
          ? 'bg-gradient-to-r from-[#F59E0B]/70 via-[#4F46E5]/45 to-white/10'
          : 'bg-white/15'
      } ${className}`}
      style={{
        transform: inView ? 'scaleX(1)' : 'scaleX(0)',
        transition: `transform 820ms ${EASE_CURVE} ${delayMs}ms`,
      }}
    />
  );
}

interface AnimatedNumberProps {
  value: number;
  durationMs?: number;
  prefix?: string;
  suffix?: string;
  formatLocale?: boolean;
  startFromZeroOnMount?: boolean;
  className?: string;
}

/**
 * Smooth 60 FPS numeric counter that animates on mount (from 0) and on every value change (350-450ms).
 */
export function AnimatedNumber({
  value,
  durationMs = 420,
  prefix = '',
  suffix = '',
  formatLocale = true,
  startFromZeroOnMount = false,
  className = '',
}: AnimatedNumberProps) {
  const reduced = usePrefersReducedMotion();
  const [displayValue, setDisplayValue] = useState<number>(
    startFromZeroOnMount ? 0 : value,
  );
  const currentRef = useRef<number>(startFromZeroOnMount ? 0 : value);

  useEffect(() => {
    if (reduced) {
      currentRef.current = value;
      setDisplayValue(value);
      return;
    }

    const from = currentRef.current;
    const to = value;
    if (from === to) return;

    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      // Smooth cubic-out curve matching cubic-bezier(0.16, 1, 0.3, 1)
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.round(from + (to - from) * eased);
      currentRef.current = next;
      setDisplayValue(next);

      if (t < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        currentRef.current = to;
        setDisplayValue(to);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [value, durationMs, reduced]);

  const formatted = formatLocale
    ? displayValue.toLocaleString('ru-RU')
    : String(displayValue);

  return (
    <span className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
}

/**
 * Wraps any glass surface to render a mouse-tracking Spotlight Border glow with zero React re-renders.
 */
export function SpotlightCard({
  children,
  className = '',
  onPointerMove,
  onPointerLeave,
  ...rest
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--spot-x', `${(e.clientX - rect.left).toFixed(1)}px`);
      el.style.setProperty('--spot-y', `${(e.clientY - rect.top).toFixed(1)}px`);
      el.style.setProperty('--spot-opacity', '1');
    }
    onPointerMove?.(e);
  };

  const handleLeave = (e: PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (el) {
      el.style.setProperty('--spot-opacity', '0');
    }
    onPointerLeave?.(e);
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`spotlight-surface ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

interface MagneticButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  strength?: number;
}

/**
 * Tactile magnetic CTA button with smooth cursor pull and spring press recoil.
 */
export function MagneticButton({
  children,
  className = '',
  strength = 0.22,
  onPointerMove,
  onPointerLeave,
  onPointerDown,
  onPointerUp,
  ...rest
}: MagneticButtonProps) {
  const btnRef = useRef<HTMLButtonElement | null>(null);

  const handleMove = (e: PointerEvent<HTMLButtonElement>) => {
    const el = btnRef.current;
    if (el && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
      const clampedX = Math.max(-7, Math.min(7, dx));
      const clampedY = Math.max(-5, Math.min(5, dy));
      el.style.transform = `translate3d(${clampedX.toFixed(1)}px, ${clampedY.toFixed(1)}px, 0)`;
    }
    onPointerMove?.(e);
  };

  const handleLeave = (e: PointerEvent<HTMLButtonElement>) => {
    const el = btnRef.current;
    if (el) {
      el.style.transform = 'translate3d(0, 0, 0)';
    }
    onPointerLeave?.(e);
  };

  const handleDown = (e: PointerEvent<HTMLButtonElement>) => {
    const el = btnRef.current;
    if (el) {
      el.style.transform = 'translate3d(0, 1px, 0) scale(0.965)';
    }
    onPointerDown?.(e);
  };

  const handleUp = (e: PointerEvent<HTMLButtonElement>) => {
    const el = btnRef.current;
    if (el) {
      el.style.transform = 'translate3d(0, 0, 0) scale(1)';
    }
    onPointerUp?.(e);
  };

  return (
    <button
      ref={btnRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onPointerDown={handleDown}
      onPointerUp={handleUp}
      className={`will-change-transform transition-[transform,background-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

const MARQUEE_PHRASES = [
  'ЧИСТЫЙ КОД',
  'БЕЗ АБОНЕНТСКОЙ ПЛАТЫ',
  'КОНЦЕПТ ЗА 24 ЧАСА',
  '100% ПРАВ',
  'THREE.JS / WEBGL',
];

/**
 * Infinite smooth marquee ribbon between Hero and Before/After section.
 */
export function StudioMarquee() {
  const repeatedGroup = Array.from({ length: 3 }, (_, idx) => idx);

  return (
    <div
      aria-label="Принципы студии RALPH & CO"
      className="marquee-container relative w-full overflow-hidden border-y border-white/10 bg-[#0A0E1B]/75 py-5"
    >
      <div className="marquee-fade-mask overflow-hidden">
        <div className="marquee-track">
          {/* Two identical halves for seamless -50% loop */}
          {[0, 1].map((half) => (
            <div
              key={half}
              aria-hidden={half === 1}
              className="flex shrink-0 items-center"
            >
              {repeatedGroup.map((rep) => (
                <div key={`${half}-${rep}`} className="flex shrink-0 items-center">
                  {MARQUEE_PHRASES.map((phrase) => (
                    <span
                      key={`${half}-${rep}-${phrase}`}
                      className="inline-flex shrink-0 items-center whitespace-nowrap"
                    >
                      <span className="font-display text-xs font-semibold tracking-[0.2em] text-slate-200/90 sm:text-[13px]">
                        {phrase}
                      </span>
                      <span
                        aria-hidden="true"
                        className="mx-7 text-xs text-[#F59E0B]"
                      >
                        •
                      </span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
