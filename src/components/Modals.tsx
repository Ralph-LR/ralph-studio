import {
  ArrowUpRight,
  Clock,
  ExternalLink,
  Layers,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useEffect, type ReactNode } from 'react';
import {
  STUDIO_EMAIL,
  type DraftBrief,
  type ProjectItem,
} from '../data/studioData';
import { LeadForm } from './LeadForm';
import { ProjectCoverPoster } from './ProjectShowcaseCard';

interface ModalShellProps {
  open: boolean;
  onClose: () => void;
  title: string;
  headerBadge?: ReactNode;
  maxWidthClass?: string;
  children: ReactNode;
}

function ModalShell({
  open,
  onClose,
  title,
  headerBadge,
  maxWidthClass = 'max-w-2xl',
  children,
}: ModalShellProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    const scrollEl = document.getElementById('app-scroll-container');
    const prevInnerOverflow = scrollEl ? scrollEl.style.overflowY : '';

    document.body.style.overflow = 'hidden';
    if (scrollEl) scrollEl.style.overflowY = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      if (scrollEl) scrollEl.style.overflowY = prevInnerOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative max-h-[90vh] w-full ${maxWidthClass} overflow-y-auto rounded-3xl border border-white/10 bg-[#0B0D12]/96 p-6 shadow-[0_32px_96px_-18px_rgba(0,0,0,0.96)] sm:p-8`}
      >
        {/* Subtle top amber-indigo edge highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-[#4F46E5]/20 via-[#818CF8]/85 to-[#F59E0B]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-20 opacity-45"
          style={{
            background:
              'radial-gradient(65% 100% at 50% 0%, rgba(79,70,229,0.28) 0%, rgba(245,158,11,0.16) 45%, transparent 100%)',
          }}
        />

        <div className="relative flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div className="space-y-3">
            {headerBadge}
            <h3 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть окно"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-slate-200 transition-colors hover:border-white/30 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative mt-6">{children}</div>
      </div>
    </div>
  );
}

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onRequestSimilar: (projectTitle: string) => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onRequestSimilar,
}: CaseStudyModalProps) {
  if (!project) return null;

  return (
    <ModalShell
      open={Boolean(project)}
      onClose={onClose}
      title={project.title}
      maxWidthClass="max-w-3xl"
    >
      <div className="space-y-7">
        {/* Clean metadata row */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <span>{project.client}</span>
          <span aria-hidden="true">·</span>
          <span>{project.categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{project.year}</span>
          {project.displayUrl && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-slate-300">{project.displayUrl}</span>
            </>
          )}
        </div>

        {/* Cover visual */}
        <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#070913]">
          <ProjectCoverPoster project={project} />
        </div>

        {/* Metrics strip */}
        <div className="grid grid-cols-1 gap-4 border-y border-white/10 py-5 sm:grid-cols-3">
          {project.resultMetrics.map((m) => (
            <div key={m.label}>
              <div className="font-display text-2xl font-bold tabular-nums text-white">
                {m.value}
              </div>
              <div className="mt-1 text-xs text-slate-400">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Task & Solution Breakdown */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <h4 className="text-xs font-semibold tracking-[0.12em] text-[#F59E0B] uppercase">
              Задача
            </h4>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{project.task}</p>
          </div>
          <div>
            <h4 className="text-xs font-semibold tracking-[0.12em] text-[#F59E0B] uppercase">
              Решение RALPH &amp; CO
            </h4>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-200">{project.solution}</p>
          </div>
        </div>

        {/* Stack as clean unboxed typography */}
        <div className="border-t border-white/10 pt-4 text-xs text-slate-400">
          <span className="font-medium text-slate-300">Реализация: </span>
          {project.stack.join(' · ')}
        </div>

        {/* Modal Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestSimilar(project.title);
            }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#F59E0B] px-5 py-2.5 text-sm font-semibold text-[#070913] transition-colors hover:bg-[#FBBF24]"
          >
            <span>Запросить похожий концепт за 24ч</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>

          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/35"
            >
              <span>Открыть живой сайт</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </ModalShell>
  );
}

interface PrivacyPolicyModalProps {
  open: boolean;
  onClose: () => void;
}

export function PrivacyPolicyModal({ open, onClose }: PrivacyPolicyModalProps) {
  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Политика обработки персональных данных (152-ФЗ)"
      maxWidthClass="max-w-xl"
    >
      <div className="space-y-4 text-sm leading-relaxed text-slate-300">
        <div className="border-b border-white/10 pb-4">
          <p className="text-xs text-slate-400">Оператор персональных данных</p>
          <p className="mt-1 font-semibold text-white">Веб-студия «RALPH &amp; CO»</p>
          <p className="mt-1 text-xs text-slate-400">
            Почта для запросов и отзыва согласия:{' '}
            <span className="font-mono text-slate-200">{STUDIO_EMAIL}</span>
          </p>
        </div>

        <div>
          <h4 className="font-display text-base font-semibold text-white">
            1. Какие данные мы собираем
          </h4>
          <p className="mt-1.5 text-slate-300">
            Только сведения, которые вы добровольно указываете в форме заявки: ваше имя,
            контакт для обратной связи и ссылку на текущий сайт или проект.
          </p>
        </div>

        <div>
          <h4 className="font-display text-base font-semibold text-white">
            2. Цель обработки
          </h4>
          <p className="mt-1.5 text-slate-300">
            Расчёт стоимости разработки, подготовка бесплатного концепта первого экрана за
            24 часа и прямая связь с вами по вашему обращению. Данные не используются для
            сторонних рассылок и не передаются третьим лицам.
          </p>
        </div>

        <div>
          <h4 className="font-display text-base font-semibold text-white">
            3. Хранение и отзыв согласия
          </h4>
          <p className="mt-1.5 text-slate-300">
            В соответствии с Федеральным законом № 152-ФЗ вы вправе в любой момент запросить
            уточнение или полное удаление ваших данных, направив письмо в свободной форме на{' '}
            <span className="font-mono text-white">{STUDIO_EMAIL}</span>.
          </p>
        </div>

        <div className="pt-3">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[42px] items-center justify-center rounded-xl bg-white px-5 py-2 text-xs font-semibold text-[#070913] transition-colors hover:bg-slate-200"
          >
            Понятно, закрыть
          </button>
        </div>
      </div>
    </ModalShell>
  );
}

interface QuickConceptModalProps {
  open: boolean;
  onClose: () => void;
  context?: string;
  onOpenPrivacy: () => void;
}

const CONCEPT_GUARANTEES = [
  { icon: Clock, label: 'Ответ за 15 мин' },
  { icon: Layers, label: '2 варианта экрана' },
  { icon: ShieldCheck, label: 'Без спама и звонков' },
];

export function QuickConceptModal({
  open,
  onClose,
  context,
  onOpenPrivacy,
}: QuickConceptModalProps) {
  const brief: DraftBrief | null = context
    ? {
        source: context,
        summaryText: `Интересует: ${context}. Нужен бесплатный концепт первого экрана за 24 часа.`,
      }
    : null;

  const availabilityBadge = (
    <div className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1">
      <span
        aria-hidden="true"
        className="h-[6px] w-[6px] shrink-0 rounded-full bg-emerald-400 animate-pulse"
      />
      <span className="font-mono text-[11px] tracking-tight text-slate-300">
        Свободно 2 слота на концепт на этой неделе
      </span>
    </div>
  );

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Бесплатный концепт первого экрана за 24 часа"
      headerBadge={availabilityBadge}
      maxWidthClass="max-w-xl"
    >
      <p className="text-sm leading-relaxed text-slate-300">
        0 ₽ предоплаты. Пришлите ссылку на ваш текущий сайт или опишите направление —
        разработчик лично подготовит концепт главного экрана за 24 часа.
      </p>

      {/* Monochrome 3-column guarantee bar (lucide-react, strokeWidth 1.5, zero emojis) */}
      <div className="mt-5 mb-6 grid grid-cols-1 divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.02] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {CONCEPT_GUARANTEES.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex items-center gap-2.5 px-3.5 py-3 text-xs font-medium text-slate-200 sm:justify-center"
          >
            <Icon className="h-4 w-4 shrink-0 text-slate-300" strokeWidth={1.5} />
            <span className="whitespace-nowrap">{label}</span>
          </div>
        ))}
      </div>

      <LeadForm draftBrief={brief} onOpenPrivacy={onOpenPrivacy} compact />
    </ModalShell>
  );
}
