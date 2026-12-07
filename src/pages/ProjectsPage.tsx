import { useMemo, useState } from 'react';
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/studioData';
import {
  DrawHairline,
  MagneticButton,
  RevealDirectional,
  RevealHeading,
} from '../components/MotionPrimitives';
import { ProjectShowcaseCard } from '../components/ProjectShowcaseCard';

interface ProjectsPageProps {
  onOpenCase: (project: ProjectItem) => void;
  onRequestConcept: (context?: string) => void;
}

export function ProjectsPage({ onOpenCase, onRequestConcept }: ProjectsPageProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  return (
    <div className="space-y-24 pt-32 pb-24 sm:pt-40">
      <section
        id="projects-catalog"
        className="mx-auto max-w-[1200px] scroll-mt-28 px-4 sm:px-6"
      >
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <RevealHeading className="max-w-2xl">
            <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#F59E0B] uppercase">
              Портфолио студии
            </p>
            <h1 className="font-display text-[clamp(2.25rem,4.5vw,4rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
              Проекты, которые работают на репутацию
            </h1>
            <p className="mt-5 text-[15px] leading-relaxed text-slate-400 sm:text-lg">
              Каждый кейс можно посмотреть прямо в интерактивном окне, переключить на
              авторскую обложку или раскрыть детали проекта прямо в карточке.
            </p>
          </RevealHeading>

          {/* Interactive Niche Filter Segmented Tabs */}
          <div
            role="tablist"
            aria-label="Фильтр проектов по нишам"
            className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/12 bg-[#0D1120] p-1.5"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`shrink-0 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-150 sm:text-sm ${
                    isActive
                      ? 'bg-white text-[#070913]'
                      : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Filtered Grid with Compact Cards & Expandable Footnote Details */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {filteredProjects.map((project, idx) => (
            <RevealDirectional
              key={`${activeFilter}-${project.id}`}
              direction={idx % 2 === 0 ? 'left' : 'right'}
              delayMs={(idx % 2) * 100}
              className="h-full"
            >
              <ProjectShowcaseCard
                project={project}
                onOpenCase={onOpenCase}
                onRequestConcept={onRequestConcept}
                compactDetails
              />
            </RevealDirectional>
          ))}
        </div>

        {/* Bottom Editorial Callout */}
        <div id="projects-cta" className="mt-24 scroll-mt-28">
          <DrawHairline accent />
          <div className="flex flex-col items-start justify-between gap-6 pt-12 md:flex-row md:items-center">
            <RevealHeading className="max-w-xl">
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Нужен сайт для вашей ниши?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Покажем, как будет выглядеть первый экран именно вашего бизнеса, уже завтра —
                без предоплаты и обязательств.
              </p>
            </RevealHeading>
            <MagneticButton
              type="button"
              onClick={() => onRequestConcept('Концепт из раздела Проекты')}
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center whitespace-nowrap rounded-xl bg-[#F59E0B] px-6 py-3 text-sm font-semibold text-[#070913] hover:bg-[#FBBF24] hover:shadow-[0_12px_32px_-8px_rgba(245,158,11,0.55)]"
            >
              Заказать бесплатный концепт
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
}
