import { ArrowUpRight, Copy, RotateCcw } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import {
  buildGmailComposeUrl,
  STUDIO_EMAIL,
  type DraftBrief,
} from '../data/studioData';
import { MagneticButton, SpotlightCard } from './MotionPrimitives';

interface LeadFormProps {
  draftBrief?: DraftBrief | null;
  onOpenPrivacy: () => void;
  compact?: boolean;
  defaultHeading?: string;
}

export function LeadForm({
  draftBrief,
  onOpenPrivacy,
  compact = false,
  defaultHeading,
}: LeadFormProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [siteUrl, setSiteUrl] = useState('');
  const [details, setDetails] = useState('');
  const [consent, setConsent] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (draftBrief?.summaryText) {
      setDetails(draftBrief.summaryText);
      setSubmitted(false);
    }
  }, [draftBrief]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanContact = contact.trim();

    if (cleanName.length < 2) {
      setError('Укажите ваше имя (минимум 2 символа).');
      return;
    }
    if (cleanContact.length < 4) {
      setError('Укажите контакт для связи (Telegram, email или телефон).');
      return;
    }
    if (!consent) {
      setError('Необходимо согласие на обработку персональных данных по 152-ФЗ.');
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  const formattedBrief = [
    `Имя: ${name.trim()}`,
    `Контакт: ${contact.trim()}`,
    siteUrl.trim() ? `Текущий сайт / ссылка: ${siteUrl.trim()}` : null,
    details.trim() ? `Задача / расчёт:\n${details.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n\n');

  const gmailUrl = buildGmailComposeUrl(
    draftBrief?.source
      ? `Заявка RALPH & CO — ${draftBrief.source}`
      : 'Заявка на сайт RALPH & CO',
    formattedBrief || 'Здравствуйте! Хочу обсудить разработку сайта и бесплатный концепт за 24 часа.',
  );

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedBrief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  if (submitted) {
    return (
      <div className="liquid-glass-card rounded-3xl p-6 sm:p-8">
        <p className="text-xs font-medium tracking-[0.14em] text-[#F59E0B] uppercase">
          Заявка подготовлена
        </p>
        <h3 className="mt-2 font-display text-2xl font-bold text-white">
          Спасибо, {name.trim()} — бриф сформирован
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          Чтобы мы сразу получили заявку и начали готовить концепт первого экрана за 24 часа,
          нажмите кнопку ниже — откроется предзаполненное письмо в веб-версии Gmail на адрес{' '}
          <span className="font-mono text-white">{STUDIO_EMAIL}</span>.
        </p>

        <div className="mt-5 rounded-2xl border border-white/10 bg-[#070913]/85 p-4 text-xs leading-relaxed whitespace-pre-wrap text-slate-300">
          {formattedBrief}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={gmailUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#F59E0B] px-5 py-2.5 text-sm font-semibold text-[#070913] transition-colors hover:bg-[#FBBF24]"
          >
            <span>Отправить заявку через Gmail</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={handleCopyBrief}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-white/30 hover:text-white"
          >
            <Copy className="h-4 w-4" />
            <span>{copied ? 'Текст скопирован' : 'Скопировать бриф'}</span>
          </button>

          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-xs font-medium text-slate-400 transition-colors hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Изменить данные</span>
          </button>
        </div>
      </div>
    );
  }

  const formBody = (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={compact ? 'space-y-4' : 'space-y-5'}
    >
      {defaultHeading && (
        <div className="mb-2">
          <h3 className="font-display text-2xl font-bold text-white">{defaultHeading}</h3>
          <p className="mt-1.5 text-sm text-slate-400">
            Оставьте контакты и ссылку на текущий проект — ответим лично и соберём концепт
            первого экрана за 24 часа.
          </p>
        </div>
      )}

      {draftBrief?.estimatedPrice && (
        <div className="rounded-xl border border-[#F59E0B]/30 bg-[#F59E0B]/[0.07] px-4 py-3 text-xs text-slate-200">
          <span className="font-medium text-[#F59E0B]">Подтянуто из калькулятора: </span>
          <span>
            {draftBrief.tariffName} · {draftBrief.estimatedPrice}
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`lead-name-${compact ? 'm' : 'p'}`} className="block text-xs font-medium text-slate-300">
            Ваше имя
          </label>
          <input
            id={`lead-name-${compact ? 'm' : 'p'}`}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Алексей"
            required
            className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#070913]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#4F46E5] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor={`lead-contact-${compact ? 'm' : 'p'}`} className="block text-xs font-medium text-slate-300">
            Контакт для связи
          </label>
          <input
            id={`lead-contact-${compact ? 'm' : 'p'}`}
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="Почта, @telegram или телефон"
            required
            className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#070913]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#4F46E5] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor={`lead-url-${compact ? 'm' : 'p'}`} className="block text-xs font-medium text-slate-300">
          Ссылка на текущий сайт, карточку Яндекс или соцсети (если есть)
        </label>
        <input
          id={`lead-url-${compact ? 'm' : 'p'}`}
          type="text"
          value={siteUrl}
          onChange={(e) => setSiteUrl(e.target.value)}
          placeholder="https://... или название компании"
          className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#070913]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#4F46E5] focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor={`lead-details-${compact ? 'm' : 'p'}`} className="block text-xs font-medium text-slate-300">
          Кратко о задаче или пожеланиях
        </label>
        <textarea
          id={`lead-details-${compact ? 'm' : 'p'}`}
          rows={compact ? 3 : 4}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Ниша, город, что важно показать на первом экране..."
          className="mt-1.5 w-full resize-none rounded-xl border border-white/12 bg-[#070913]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#4F46E5] focus:outline-none"
        />
      </div>

      {/* 152-FZ Consent Checkbox */}
      <div className="flex items-start gap-3 pt-1">
        <input
          id={`lead-consent-${compact ? 'm' : 'p'}`}
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/25 bg-[#070913] accent-[#4F46E5]"
        />
        <label
          htmlFor={`lead-consent-${compact ? 'm' : 'p'}`}
          className="text-xs leading-relaxed text-slate-400"
        >
          Согласен на обработку имени, контакта и ссылки для расчёта и обратной связи в
          соответствии с{' '}
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="text-slate-200 underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#F59E0B]"
          >
            Политикой по 152-ФЗ
          </button>
          .
        </label>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-xs font-medium text-amber-200"
        >
          Ошибка заполнения: {error}
        </div>
      )}

      <MagneticButton
        type="submit"
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-6 py-3 text-sm font-semibold text-[#070913] hover:bg-[#FBBF24] hover:shadow-[0_12px_32px_-8px_rgba(245,158,11,0.55)]"
      >
        <span>Сформировать заявку на концепт</span>
        <ArrowUpRight className="h-4 w-4" />
      </MagneticButton>
    </form>
  );

  if (compact) return formBody;

  return (
    <SpotlightCard className="liquid-glass-card rounded-3xl p-6 sm:p-8">
      {formBody}
    </SpotlightCard>
  );
}
