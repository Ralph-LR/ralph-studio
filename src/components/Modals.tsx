import { ArrowUpRight, ExternalLink, X } from 'lucide-react';
import { useEffect, type ReactNode } from 'react';
import {
  STUDIO_EMAIL,
  type DraftBrief,
  type ProjectItem,
} from '../data/studioData';
import { LeadForm } from './LeadForm';

interface ModalShellProps {
  open: boolean;
  onClose: () => void;
  title: string;
  maxWidthClass?: string;
  children: ReactNode;
}

function ModalShell({
  open,
  onClose,
  title,
  maxWidthClass = 'max-w-2xl',
  children,
}: ModalShellProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04060E]/82 p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`liquid-glass relative max-h-[90vh] w-full ${maxWidthClass} overflow-y-auto rounded-3xl p-6 sm:p-8`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <h3 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть окно"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-slate-200 transition-colors hover:border-white/30 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6">{children}</div>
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
        {project.coverImage && (
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#070913]">
            <img
              src={project.coverImage}
              alt={project.title}
              referrerPolicy="no-referrer"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        )}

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

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Бесплатный концепт первого экрана за 24 часа"
      maxWidthClass="max-w-xl"
    >
      <p className="mb-5 text-sm leading-relaxed text-slate-300">
        0 ₽ предоплаты. Пришлите ссылку на ваш текущий сайт или опишите направление —
        разработчик лично подготовит концепт главного экрана за 24 часа.
      </p>
      <LeadForm draftBrief={brief} onOpenPrivacy={onOpenPrivacy} compact />
    </ModalShell>
  );
}
