import { ArrowUpRight, ExternalLink, Eye, Globe } from 'lucide-react';
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import type { ProjectItem } from '../data/studioData';
import { LiquidChromeMonogram } from './LiquidChromeLogo';

interface ProjectShowcaseCardProps {
  project: ProjectItem;
  onOpenCase: (project: ProjectItem) => void;
  onRequestConcept: (projectTitle?: string) => void;
}

export function ProjectShowcaseCard({
  project,
  onOpenCase,
  onRequestConcept,
}: ProjectShowcaseCardProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [iframeScale, setIframeScale] = useState(0.38);
  const [viewMode, setViewMode] = useState<'live' | 'cover'>('live');
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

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

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: Number((nx * 10).toFixed(2)),
      y: Number((ny * 8).toFixed(2)),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const isLive = project.status === 'live' && Boolean(project.url);
  const isOpenSlot = project.status === 'open-slot';

  return (
    <article
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="liquid-glass-card liquid-glass-sheen group flex flex-col justify-between overflow-hidden rounded-3xl p-5 sm:p-6"
    >
      {/* Glass Showcase Viewport */}
      <div
        ref={frameRef}
        className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#070913]"
      >
        {/* Parallax media wrapper */}
        <div
          className="relative h-full w-full transition-transform duration-300 ease-out will-change-transform"
          style={{
            transform: `translate3d(${tilt.x * -0.55}px, ${tilt.y * -0.55}px, 0) scale(1.03)`,
          }}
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
              {/* High-res generated fallback cover (always beneath live iframe, or active in cover mode) */}
              {project.coverImage && (
                <img
                  src={project.coverImage}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover transition-opacity duration-300 ${
                    isLive && viewMode === 'live' && iframeLoaded ? 'opacity-20' : 'opacity-95'
                  }`}
                />
              )}

              {/* Live scaled iframe preview for real studio websites */}
              {isLive && viewMode === 'live' && project.url && (
                <div className="absolute inset-0 overflow-hidden bg-[#070913]/40">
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

              {/* Subtle bottom scrim for legibility */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070913]/85 via-transparent to-[#070913]/20" />
            </>
          )}
        </div>

        {/* Top Bar inside Showcase: clean URL or Live/Cover switcher */}
        <div className="absolute inset-x-3 top-3 z-10 flex items-center justify-between gap-2">
          {project.displayUrl ? (
            <span className="truncate rounded-lg border border-white/12 bg-[#070913]/85 px-2.5 py-1 font-mono text-[11px] text-slate-200">
              {project.displayUrl}
            </span>
          ) : (
            <span className="rounded-lg border border-white/10 bg-[#070913]/80 px-2.5 py-1 text-[11px] font-medium text-slate-300">
              {project.status === 'upcoming' ? 'В разработке · 2026' : 'Свободный слот'}
            </span>
          )}

          {isLive && (
            <div className="flex shrink-0 items-center gap-1 rounded-lg border border-white/12 bg-[#070913]/85 p-0.5">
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
      <div className="mt-6 flex flex-1 flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span>{project.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
            <span aria-hidden="true">·</span>
            <span>{project.turnaround}</span>
          </div>

          <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
            {project.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.summary}</p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          {isOpenSlot ? (
            <button
              type="button"
              onClick={() => onRequestConcept('Индивидуальный проект в портфолио')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] px-4 py-2 text-xs font-semibold text-[#070913] transition-colors hover:bg-[#FBBF24] sm:text-sm"
            >
              <span>Запросить бесплатный концепт</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onOpenCase(project)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-[#F59E0B]"
              >
                <span>Разбор задачи и решения</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              {isLive && project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/12 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-white/30 hover:text-white"
                >
                  <span>Открыть сайт</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </>
          )}
        </div>
      </div>
    </article>
  );
}
