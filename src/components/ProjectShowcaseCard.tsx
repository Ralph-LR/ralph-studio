import { ArrowUpRight, ExternalLink, Eye, Globe, Plus, X } from 'lucide-react';
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import type { ProjectItem } from '../data/studioData';
import { LiquidChromeMonogram } from './LiquidChromeLogo';
import { MagneticButton, SpotlightCard } from './MotionPrimitives';

interface ProjectCoverPosterProps {
  project: ProjectItem;
  dimmed?: boolean;
}

/**
 * Editorial case cover poster: blends the Vite-bundled photograph with a structured
 * typographic & UI preview overlay so the Cover view always looks like a premium studio poster,
 * even on subpath deployments (e.g. GitHub Pages /ralph-studio/) or slow connections.
 */
export function ProjectCoverPoster({ project, dimmed = false }: ProjectCoverPosterProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const accentGlow =
    project.id === 'lsa-moscow'
      ? 'radial-gradient(65% 75% at 78% 22%, rgba(245,158,11,0.28), transparent 68%), radial-gradient(60% 70% at 18% 85%, rgba(79,70,229,0.28), transparent 70%)'
      : project.id === 'vyhpol-nb'
        ? 'radial-gradient(65% 75% at 22% 22%, rgba(79,70,229,0.34), transparent 68%), radial-gradient(60% 70% at 84% 78%, rgba(234,88,12,0.28), transparent 70%)'
        : 'radial-gradient(65% 75% at 74% 28%, rgba(245,158,11,0.22), transparent 68%), radial-gradient(60% 70% at 20% 80%, rgba(79,70,229,0.24), transparent 70%)';

  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-[#080B17] transition-opacity duration-300 ${
        dimmed ? 'opacity-20' : 'opacity-100'
      }`}
      style={{ backgroundImage: accentGlow }}
    >
      {/* Subtle architectural poster grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Bundled high-res photographic artwork (safe under import.meta.env.BASE_URL / Vite ES import) */}
      {project.coverImage && !imgFailed && (
        <img
          src={project.coverImage}
          alt={project.title}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 h-full w-full object-cover opacity-55 mix-blend-luminosity transition-transform duration-500 group-hover:scale-[1.03]"
        />
      )}

      {/* Measured contrast scrim for crisp poster typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(125deg, rgba(7,9,19,0.92) 0%, rgba(7,9,19,0.68) 48%, rgba(7,9,19,0.88) 100%)',
        }}
      />

      {/* Editorial Poster Composition */}
      <div className="relative z-[1] flex h-full w-full flex-col justify-between p-5 pt-14 sm:p-6 sm:pt-14">
        <div className="grid grid-cols-12 items-end gap-4 my-auto">
          {/* Left 7 cols: Editorial Poster Typography */}
          <div className="col-span-7">
            <div className="text-[10px] font-medium tracking-[0.16em] text-[#F59E0B] uppercase sm:text-[11px]">
              {project.client}
            </div>
            <div className="mt-1.5 font-display text-xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-2xl">
              {project.title}
            </div>
            <p className="mt-2 line-clamp-2 text-[11px] leading-relaxed text-slate-300 sm:text-xs">
              {project.tagline}
            </p>
          </div>

          {/* Right 5 cols: Stylized Dark Interface Preview Module */}
          <div className="col-span-5 hidden sm:block">
            <div className="rounded-xl border border-white/14 bg-[#0B1022]/90 p-3 shadow-lg">
              <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[10px] text-slate-400">
                <span className="truncate font-mono text-slate-300">
                  {project.displayUrl ?? 'ralph-studio.ru'}
                </span>
                <span className="font-mono text-[#F59E0B]">{project.year}</span>
              </div>
              <div className="mt-2.5 space-y-2">
                {project.resultMetrics.slice(0, 2).map((metric) => (
                  <div
                    key={metric.label}
                    className="flex items-baseline justify-between gap-2 text-[10px]"
                  >
                    <span className="truncate text-slate-400">{metric.label}</span>
                    <span className="shrink-0 font-display font-bold tabular-nums text-white">
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-2.5 border-t border-white/10 pt-2">
                <div className="rounded-md bg-[#F59E0B]/90 px-2.5 py-1 text-center text-[10px] font-semibold text-[#070913]">
                  Интерфейс RALPH &amp; CO
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Poster Metric Strip */}
        <div className="flex items-center justify-between gap-3 border-t border-white/12 pt-3 text-[10px] text-slate-300 sm:text-[11px]">
          <div className="flex items-center gap-3">
            {project.resultMetrics.map((metric) => (
              <span key={metric.label} className="inline-flex items-baseline gap-1">
                <span className="font-display font-bold tabular-nums text-white">
                  {metric.value}
                </span>
                <span className="hidden text-slate-400 xl:inline">
                  {metric.label.split(' ')[0]}
                </span>
              </span>
            ))}
          </div>
          <span className="shrink-0 font-mono text-[10px] tracking-[0.12em] text-slate-400 uppercase">
            {project.categoryLabel}
          </span>
        </div>
      </div>
    </div>
  );
}

interface ProjectShowcaseCardProps {
  project: ProjectItem;
  onOpenCase: (project: ProjectItem) => void;
  onRequestConcept: (projectTitle?: string) => void;
  compactDetails?: boolean;
}

export function ProjectShowcaseCard({
  project,
  onOpenCase,
  onRequestConcept,
  compactDetails = false,
}: ProjectShowcaseCardProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const mediaParallaxRef = useRef<HTMLDivElement | null>(null);
  const [iframeScale, setIframeScale] = useState(0.38);
  const [viewMode, setViewMode] = useState<'live' | 'cover'>('live');
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);

  useEffect(() => {
    const el = frameRef.current;
    if (!el || project.status !== 'live') return;

    const updateScale = () => {
      const w = el.clientWidth;
      if (w > 0) {
        setIframeScale(w / 1440);
      }
    };

    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, [project.status]);

  // Direct DOM transform update for 60 FPS parallax without React re-renders
  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = mediaParallaxRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `translate3d(${(-nx * 6).toFixed(2)}px, ${(-ny * 5).toFixed(2)}px, 0) scale(1.025)`;
  };

  const handlePointerLeave = () => {
    const el = mediaParallaxRef.current;
    if (el) {
      el.style.transform = 'translate3d(0, 0, 0) scale(1)';
    }
  };

  const isLive = project.status === 'live' && Boolean(project.url);
  const isOpenSlot = project.status === 'open-slot';

  return (
    <SpotlightCard
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`liquid-glass-card liquid-glass-sheen group flex h-full flex-col justify-between overflow-hidden rounded-3xl ${
        compactDetails ? 'p-4 sm:p-5' : 'p-5 sm:p-6'
      }`}
    >
      {/* Glass Showcase Viewport */}
      <div
        ref={frameRef}
        className={`relative w-full overflow-hidden rounded-2xl border border-white/10 bg-[#070913] ${
          compactDetails ? 'aspect-[16/9]' : 'aspect-[16/10]'
        }`}
      >
        {/* Parallax media wrapper */}
        <div
          ref={mediaParallaxRef}
          className="relative h-full w-full transition-transform duration-300 ease-out will-change-transform"
        >
          {isOpenSlot ? (
            <div
              className="flex h-full w-full flex-col items-center justify-center p-8 text-center"
              style={{
                background:
                  'radial-gradient(65% 75% at 25% 20%, rgba(79,70,229,0.26), transparent 65%), radial-gradient(65% 75% at 80% 82%, rgba(245,158,11,0.2), transparent 68%), #090C19',
              }}
            >
              <LiquidChromeMonogram className="mb-5 h-12 w-20" />
              <p className="font-display text-xl font-bold text-white sm:text-2xl">
                Ваш бренд в этом окне
              </p>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-slate-300 sm:text-sm">
                Соберём живой концепт первого экрана за 24 часа — до старта и без предоплаты.
              </p>
            </div>
          ) : (
            <>
              {/* Editorial Cover Poster (always rendered beneath live iframe, or prominently in Cover mode) */}
              <ProjectCoverPoster
                project={project}
                dimmed={isLive && viewMode === 'live' && iframeLoaded}
              />

              {/* Live scaled iframe preview for real studio websites */}
              {isLive && viewMode === 'live' && project.url && (
                <div className="absolute inset-0 z-[2] overflow-hidden bg-[#070913]/30">
                  <iframe
                    src={project.url}
                    title={`Живое превью сайта ${project.title}`}
                    loading="lazy"
                    onLoad={() => setIframeLoaded(true)}
                    sandbox="allow-scripts allow-same-origin"
                    className={`pointer-events-none origin-top-left border-0 bg-[#070913] transition-opacity duration-500 ${
                      iframeLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                    style={{
                      width: '1440px',
                      height: '900px',
                      transform: `scale(${iframeScale})`,
                    }}
                  />
                </div>
              )}
            </>
          )}
        </div>

        {/* Top Bar inside Showcase: clean URL or Live/Cover switcher */}
        <div className="absolute inset-x-3 top-3 z-10 flex items-center justify-between gap-2">
          {project.displayUrl ? (
            <span className="truncate rounded-lg border border-white/12 bg-[#070913]/88 px-2.5 py-1 font-mono text-[11px] text-slate-200">
              {project.displayUrl}
            </span>
          ) : (
            <span className="rounded-lg border border-white/10 bg-[#070913]/85 px-2.5 py-1 text-[11px] font-medium text-slate-300">
              {project.status === 'upcoming' ? 'В разработке · 2026' : 'Свободный слот'}
            </span>
          )}

          {isLive && (
            <div className="flex shrink-0 items-center gap-1 rounded-lg border border-white/12 bg-[#070913]/88 p-0.5">
              <button
                type="button"
                onClick={() => setViewMode('live')}
                className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${
                  viewMode === 'live'
                    ? 'bg-white text-[#070913]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Globe className="h-3 w-3" />
                <span>Живой</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('cover')}
                className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${
                  viewMode === 'cover'
                    ? 'bg-white text-[#070913]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Eye className="h-3 w-3" />
                <span>Обложка</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Editorial Card Footer — Zero Pill Metadata */}
      <div className={`${compactDetails ? 'mt-4' : 'mt-6'} flex flex-1 flex-col justify-between`}>
        <div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
            <span>{project.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
            <span aria-hidden="true">·</span>
            <span>{project.turnaround}</span>
          </div>

          <h3
            className={`mt-1.5 font-display font-bold tracking-tight text-white ${
              compactDetails ? 'text-xl sm:text-2xl' : 'text-2xl'
            }`}
          >
            {project.title}
          </h3>
          <p
            className={`mt-1.5 text-sm leading-relaxed text-slate-300 ${
              compactDetails ? 'line-clamp-2' : ''
            }`}
          >
            {project.summary}
          </p>
        </div>

        <div className={`${compactDetails ? 'mt-4 pt-3.5' : 'mt-6 pt-4'} border-t border-white/10`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            {isOpenSlot ? (
              <MagneticButton
                type="button"
                onClick={() => onRequestConcept('Индивидуальный проект в портфолио')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#F59E0B] px-4 py-2 text-xs font-semibold text-[#070913] hover:bg-[#FBBF24] sm:text-sm"
              >
                <span>Запросить бесплатный концепт</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => onOpenCase(project)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-[#F59E0B]"
                >
                  <span>Разбор задачи и решения</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                {isLive && project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/12 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-white/30 hover:text-white"
                  >
                    <span>Открыть сайт</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </>
            )}
          </div>

          {/* Expandable Details Footnote for Projects Page (PC + Mobile) */}
          {compactDetails && (
            <div className="mt-2 border-t border-white/10 pt-1">
              <button
                type="button"
                onClick={() => setDetailsOpen((prev) => !prev)}
                aria-expanded={detailsOpen}
                className="flex min-h-[44px] w-full items-center justify-between gap-3 text-left text-xs font-semibold tracking-wide text-slate-300 transition-colors hover:text-[#F59E0B] sm:text-[13px]"
              >
                <span>Детали проекта</span>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-white/[0.03] text-slate-200">
                  {detailsOpen ? (
                    <X className="h-3.5 w-3.5 text-[#F59E0B]" strokeWidth={1.75} />
                  ) : (
                    <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
                  )}
                </span>
              </button>

              <div
                className={`grid transition-[grid-template-rows,opacity] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  detailsOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="min-h-0 overflow-hidden">
                  <div className="space-y-3 border-t border-white/10 pt-3.5 pb-1.5 text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                    <div className="min-w-0">
                      <span className="block font-semibold text-[#F59E0B]">Задача</span>
                      <p className="mt-1 break-words [overflow-wrap:anywhere] text-slate-300">
                        {project.task}
                      </p>
                    </div>
                    <div className="min-w-0 border-t border-white/8 pt-2.5">
                      <span className="block font-semibold text-[#F59E0B]">Решение</span>
                      <p className="mt-1 break-words [overflow-wrap:anywhere] text-slate-200">
                        {project.solution}
                      </p>
                    </div>
                    <div className="min-w-0 border-t border-white/8 pt-2.5">
                      <span className="block font-semibold text-[#F59E0B]">Стек и сроки</span>
                      <p className="mt-1 break-words [overflow-wrap:anywhere] text-slate-300">
                        {project.stack.join(' · ')} · Срок: {project.turnaround}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </SpotlightCard>
  );
}
