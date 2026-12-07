import { ArrowRight, ArrowUpRight, ChevronDown, Minus, Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  buildGmailComposeUrl,
  TARIFFS,
  type DraftBrief,
  type TariffId,
} from '../data/studioData';
import {
  AnimatedNumber,
  MagneticButton,
  RevealDirectional,
  RevealHeading,
  SpotlightCard,
} from '../components/MotionPrimitives';

interface ServicesPageProps {
  onSendBriefToContact: (brief: DraftBrief) => void;
}

const EXTRA_SECTION_PRICE = 1500;
const QUIZ_MODULE_PRICE = 4000;
const URGENT_PRICE = 2500;

function formatRub(value: number): string {
  return `${value.toLocaleString('ru-RU')} ₽`;
}

export function ServicesPage({ onSendBriefToContact }: ServicesPageProps) {
  const [selectedTariffId, setSelectedTariffId] = useState<TariffId>('landing');
  const [extraSections, setExtraSections] = useState<number>(0);
  const [includeQuiz, setIncludeQuiz] = useState<boolean>(false);
  const [urgent, setUrgent] = useState<boolean>(false);
  const [promoCode, setPromoCode] = useState<string>('');
  const [hoveredTariff, setHoveredTariff] = useState<TariffId | null>(null);
  const [expandedTariffs, setExpandedTariffs] = useState<Record<TariffId, boolean>>({
    redesign: false,
    landing: false,
    quiz: false,
  });

  const toggleTariffDetails = (id: TariffId) => {
    setExpandedTariffs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const selectedTariff = useMemo(
    () => TARIFFS.find((t) => t.id === selectedTariffId) ?? TARIFFS[1],
    [selectedTariffId],
  );

  const normalizedPromo = promoCode.trim().toUpperCase();
  const isPromoStart25 = normalizedPromo === 'START25';
  const isUnknownPromo = normalizedPromo.length >= 3 && !isPromoStart25;

  const isMinTariff = selectedTariff.id === 'redesign';
  const quizIncludedInTariff = selectedTariff.id === 'quiz';

  const calculation = useMemo(() => {
    const basePrice = selectedTariff.price;
    const sectionsCost = extraSections * EXTRA_SECTION_PRICE;
    const quizCost = !quizIncludedInTariff && includeQuiz ? QUIZ_MODULE_PRICE : 0;
    const urgencyCost = urgent ? URGENT_PRICE : 0;
    const addonsTotal = sectionsCost + quizCost + urgencyCost;
    const subtotal = basePrice + addonsTotal;

    // Rule: START25 applies 25% discount to all calculations EXCEPT minimum 5 000 ₽ tariff
    let discountAmount = 0;
    if (isPromoStart25) {
      if (isMinTariff) {
        discountAmount = Math.round(addonsTotal * 0.25);
      } else {
        discountAmount = Math.round(subtotal * 0.25);
      }
    }

    const finalTotal = subtotal - discountAmount;

    return {
      basePrice,
      sectionsCost,
      quizCost,
      urgencyCost,
      addonsTotal,
      subtotal,
      discountAmount,
      finalTotal,
    };
  }, [
    selectedTariff.price,
    extraSections,
    quizIncludedInTariff,
    includeQuiz,
    urgent,
    isPromoStart25,
    isMinTariff,
  ]);

  const handleChooseTariff = (id: TariffId) => {
    setSelectedTariffId(id);
    if (id === 'quiz') {
      setIncludeQuiz(true);
    }
    const calcEl = document.getElementById('cost-calculator');
    calcEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const buildSummaryText = () => {
    const lines = [
      `Тариф: ${selectedTariff.name} (${formatRub(calculation.basePrice)})`,
      extraSections > 0
        ? `Дополнительные секции: ${extraSections} шт. (+${formatRub(calculation.sectionsCost)})`
        : null,
      quizIncludedInTariff
        ? 'Квиз и калькулятор: включены в тариф'
        : includeQuiz
          ? `Интерактивный квиз / калькулятор: да (+${formatRub(QUIZ_MODULE_PRICE)})`
          : null,
      urgent ? `Срочный запуск (48–72ч): да (+${formatRub(URGENT_PRICE)})` : null,
      isPromoStart25
        ? isMinTariff
          ? calculation.discountAmount > 0
            ? `Промокод START25: скидка 25% на доп. опции (-${formatRub(calculation.discountAmount)}), базовый тариф 5 000 ₽ фиксированный`
            : 'Промокод START25 введён (на базовый тариф 5 000 ₽ действует фиксированная минимальная цена)'
          : `Промокод START25: скидка 25% (-${formatRub(calculation.discountAmount)})`
        : null,
      `Итоговая оценка: ${formatRub(calculation.finalTotal)}`,
    ];
    return lines.filter(Boolean).join('\n');
  };

  const handleTransferToForm = () => {
    onSendBriefToContact({
      source: `Расчёт: ${selectedTariff.name}`,
      tariffName: selectedTariff.name,
      estimatedPrice: formatRub(calculation.finalTotal),
      summaryText: buildSummaryText(),
    });
  };

  const directGmailCalcUrl = buildGmailComposeUrl(
    `Расчёт сайта RALPH & CO — ${selectedTariff.name}`,
    `Здравствуйте! Рассчитал проект в калькуляторе на сайте:\n\n${buildSummaryText()}\n\nХочу получить бесплатный концепт первого экрана за 24 часа.`,
  );

  const tariffDirections: ('left' | 'up' | 'right')[] = ['left', 'up', 'right'];

  return (
    <div className="space-y-36 pt-32 pb-24 sm:pt-40 lg:space-y-40">
      {/* SECTION 1: EDITORIAL INTRO & 3 TARIFFS */}
      <section
        id="services-tariffs"
        className="mx-auto max-w-[1200px] scroll-mt-28 px-4 sm:px-6"
      >
        <RevealHeading className="max-w-3xl">
          <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#F59E0B] uppercase">
            Услуги и цены
          </p>
          <h1 className="font-display text-[clamp(2.25rem,4.5vw,4rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
            Прозрачные тарифы без ежемесячной подписки
          </h1>
          <p className="mt-5 text-[15px] leading-relaxed text-slate-400 sm:text-lg">
            Оплата один раз за готовый проект и чистый код. Перед стартом любого тарифа вы
            бесплатно получаете дизайн-концепт первого экрана за 24 часа.
          </p>
        </RevealHeading>

        {/* 3 Tariff Cards: directional reveal (left / up / right) + Spotlight Border */}
        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TARIFFS.map((tariff, idx) => {
            const isSelected = selectedTariffId === tariff.id;
            const isHovered = hoveredTariff === tariff.id;

            return (
              <RevealDirectional
                key={tariff.id}
                direction={tariffDirections[idx] ?? 'up'}
                delayMs={idx * 100}
                className="h-full"
              >
                <SpotlightCard
                  onMouseEnter={() => setHoveredTariff(tariff.id)}
                  onMouseLeave={() => setHoveredTariff(null)}
                  className={`liquid-glass-card relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-7 transition-all duration-200 ${
                    isSelected
                      ? 'border-[#F59E0B]/60'
                      : tariff.recommended
                        ? 'border-[#4F46E5]/50'
                        : ''
                  }`}
                >
                  {/* Hover Illumination Glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-px rounded-3xl transition-opacity duration-300"
                    style={{
                      opacity: isHovered || isSelected ? 1 : 0,
                      background:
                        tariff.recommended || isSelected
                          ? 'radial-gradient(80% 55% at 50% 0%, rgba(245,158,11,0.16), transparent 72%)'
                          : 'radial-gradient(80% 55% at 50% 0%, rgba(79,70,229,0.20), transparent 72%)',
                    }}
                  />

                  <div className="relative z-10">
                    <div className="flex items-baseline justify-between gap-3 text-xs text-slate-400">
                      <span className="font-mono tabular-nums">{tariff.index}</span>
                      <span>
                        {tariff.duration}
                        {tariff.recommended ? ' · Оптимальный выбор' : ''}
                      </span>
                    </div>

                    <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-white">
                      {tariff.name}
                    </h2>

                    <div className="mt-4 font-display text-4xl font-extrabold tabular-nums tracking-tight text-white">
                      {tariff.priceLabel}
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-300">
                      {tariff.description}
                    </p>

                    <p className="mt-4 border-t border-white/10 pt-4 text-xs leading-relaxed text-slate-400">
                      {tariff.audience}
                    </p>

                    {/* Deliverables list — NO checkmarks ✓; mobile collapses items beyond first 3 */}
                    <ul className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm text-slate-200">
                      {tariff.deliverables.map((line, lineIdx) => {
                        const isExtraMobileItem = lineIdx >= 3;
                        const isExpanded = expandedTariffs[tariff.id];
                        return (
                          <li
                            key={line}
                            className={`items-start gap-3 ${
                              isExtraMobileItem && !isExpanded ? 'hidden md:flex' : 'flex'
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2.5 h-[1px] w-3 shrink-0 bg-[#F59E0B]"
                            />
                            <span className="leading-snug">{line}</span>
                          </li>
                        );
                      })}
                    </ul>

                    {tariff.deliverables.length > 3 && (
                      <button
                        type="button"
                        onClick={() => toggleTariffDetails(tariff.id)}
                        aria-expanded={expandedTariffs[tariff.id]}
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 transition-colors hover:text-[#F59E0B] md:hidden"
                      >
                        <span>
                          {expandedTariffs[tariff.id]
                            ? 'Свернуть'
                            : 'Показать весь состав работ'}
                        </span>
                        <ChevronDown
                          strokeWidth={1.5}
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            expandedTariffs[tariff.id] ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  <div className="relative z-10 mt-8 pt-4">
                    <button
                      type="button"
                      onClick={() => handleChooseTariff(tariff.id)}
                      className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-150 ${
                        isSelected
                          ? 'bg-[#F59E0B] text-[#070913] hover:bg-[#FBBF24]'
                          : 'border border-white/15 bg-white/[0.04] text-white hover:border-white/35 hover:bg-white/[0.09]'
                      }`}
                    >
                      <span>
                        {isSelected ? 'Выбран в калькуляторе' : 'Рассчитать этот тариф'}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </SpotlightCard>
              </RevealDirectional>
            );
          })}
        </div>
      </section>

      {/* SECTION 2: INTERACTIVE COST CALCULATOR WITH START25 PROMO & ANIMATED COUNTERS */}
      <section
        id="cost-calculator"
        className="mx-auto max-w-[1200px] scroll-mt-28 px-4 sm:px-6"
      >
        <RevealHeading className="mb-12 max-w-2xl">
          <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#F59E0B] uppercase">
            Интерактивный калькулятор
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[44px] lg:leading-[1.12]">
            Соберите точную стоимость проекта
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-slate-400">
            Выберите базовый пакет, дополнительные секции, интерактивный квиз или срочный
            запуск. Для новых клиентов действует промокод{' '}
            <span className="font-mono font-semibold text-white">START25</span> со скидкой 25%.
          </p>
        </RevealHeading>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left 7 columns: Controls with Spotlight Border */}
          <RevealDirectional direction="left" className="lg:col-span-7">
            <SpotlightCard className="liquid-glass-card space-y-8 rounded-3xl p-6 sm:p-8">
              {/* Step 1: Base Tariff */}
              <div>
                <div className="mb-3 flex items-baseline justify-between">
                  <span className="text-sm font-semibold text-white">01. Базовый тариф</span>
                  <span className="text-xs text-slate-400">Обязательный выбор</span>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {TARIFFS.map((tariff) => {
                    const active = selectedTariffId === tariff.id;
                    return (
                      <button
                        key={tariff.id}
                        type="button"
                        onClick={() => {
                          setSelectedTariffId(tariff.id);
                          if (tariff.id === 'quiz') setIncludeQuiz(true);
                        }}
                        className={`flex flex-col items-start justify-between rounded-2xl border p-4 text-left transition-all duration-150 ${
                          active
                            ? 'border-[#F59E0B] bg-[#F59E0B]/[0.09] text-white'
                            : 'border-white/10 bg-[#070913]/70 text-slate-300 hover:border-white/25 hover:text-white'
                        }`}
                      >
                        <span className="text-xs font-medium leading-snug">{tariff.name}</span>
                        <span className="mt-3 font-display text-lg font-bold tabular-nums text-white">
                          {formatRub(tariff.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Extra Sections */}
              <div className="border-t border-white/10 pt-7">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="block text-sm font-semibold text-white">
                      02. Дополнительные секции
                    </span>
                    <span className="mt-1 block text-xs text-slate-400">
                      Галереи, таблицы прайсов, блоки команды или этапы работ (+
                      {formatRub(EXTRA_SECTION_PRICE)} за секцию)
                    </span>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-white/12 bg-[#070913] p-1.5">
                    <button
                      type="button"
                      onClick={() => setExtraSections((prev) => Math.max(0, prev - 1))}
                      disabled={extraSections === 0}
                      aria-label="Уменьшить количество секций"
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-200 transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="min-w-[2.5rem] text-center font-display text-base font-bold tabular-nums text-white">
                      {extraSections}
                    </span>
                    <button
                      type="button"
                      onClick={() => setExtraSections((prev) => Math.min(8, prev + 1))}
                      disabled={extraSections === 8}
                      aria-label="Увеличить количество секций"
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-200 transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Step 3: Interactive Quiz & Express Turnaround */}
              <div className="space-y-4 border-t border-white/10 pt-7">
                <span className="block text-sm font-semibold text-white">
                  03. Функциональность и сроки
                </span>

                {/* Quiz toggle */}
                <button
                  type="button"
                  disabled={quizIncludedInTariff}
                  onClick={() => setIncludeQuiz((prev) => !prev)}
                  className={`flex w-full items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all duration-150 ${
                    quizIncludedInTariff || includeQuiz
                      ? 'border-[#4F46E5]/60 bg-[#4F46E5]/12 text-white'
                      : 'border-white/10 bg-[#070913]/70 text-slate-300 hover:border-white/25'
                  } ${quizIncludedInTariff ? 'cursor-default' : ''}`}
                >
                  <div>
                    <div className="text-sm font-semibold text-white">
                      Интерактивный квиз / калькулятор подбора
                    </div>
                    <div className="mt-1 text-xs text-slate-400">
                      {quizIncludedInTariff
                        ? 'Уже включено в выбранный тариф «Сайт с калькулятором и квизом»'
                        : 'Пошаговый опросник или онлайн-калькулятор с передачей ответов в заявку'}
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="font-display text-sm font-bold tabular-nums text-white">
                      {quizIncludedInTariff ? 'Включено' : `+${formatRub(QUIZ_MODULE_PRICE)}`}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-400">
                      {quizIncludedInTariff || includeQuiz ? 'Активно' : 'Добавить'}
                    </div>
                  </div>
                </button>

                {/* Urgency toggle */}
                <button
                  type="button"
                  onClick={() => setUrgent((prev) => !prev)}
                  className={`flex w-full items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all duration-150 ${
                    urgent
                      ? 'border-[#F59E0B]/60 bg-[#F59E0B]/10 text-white'
                      : 'border-white/10 bg-[#070913]/70 text-slate-300 hover:border-white/25'
                  }`}
                >
                  <div>
                    <div className="text-sm font-semibold text-white">
                      Срочный запуск (приоритет 48–72 часа)
                    </div>
                    <div className="mt-1 text-xs text-slate-400">
                      Выделяем приоритетное окно разработки для быстрого выхода в рекламу
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="font-display text-sm font-bold tabular-nums text-white">
                      +{formatRub(URGENT_PRICE)}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-400">
                      {urgent ? 'Активно' : 'Добавить'}
                    </div>
                  </div>
                </button>
              </div>

              {/* Step 4: Promo Code START25 */}
              <div className="border-t border-white/10 pt-7">
                <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                  <label htmlFor="promo-code-input" className="text-sm font-semibold text-white">
                    04. Промокод на скидку
                  </label>
                  {!isPromoStart25 && (
                    <button
                      type="button"
                      onClick={() => setPromoCode('START25')}
                      className="text-xs font-medium text-[#F59E0B] underline decoration-[#F59E0B]/40 underline-offset-4 transition-colors hover:text-[#FBBF24]"
                    >
                      Применить START25
                    </button>
                  )}
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    id="promo-code-input"
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Введите промокод (например, START25)"
                    className="flex-1 rounded-xl border border-white/12 bg-[#070913]/90 px-4 py-3 font-mono text-sm tracking-wider text-white uppercase placeholder:font-sans placeholder:tracking-normal placeholder:normal-case placeholder:text-slate-500 focus:border-[#4F46E5] focus:outline-none"
                  />
                  {promoCode.trim().length > 0 && (
                    <button
                      type="button"
                      onClick={() => setPromoCode('')}
                      className="shrink-0 rounded-xl border border-white/12 px-4 py-3 text-xs font-medium text-slate-300 transition-colors hover:border-white/30 hover:text-white"
                    >
                      Очистить
                    </button>
                  )}
                </div>

                {/* Promo Status Feedback */}
                {isPromoStart25 && isMinTariff && (
                  <div
                    role="status"
                    className="mt-3 rounded-xl border border-[#F59E0B]/45 bg-[#F59E0B]/10 px-4 py-3 text-xs leading-relaxed text-amber-100"
                  >
                    <span className="font-semibold text-[#F59E0B]">
                      На базовый тариф действует фиксированная минимальная цена.
                    </span>{' '}
                    {calculation.addonsTotal > 0 ? (
                      <>
                        Базовый пакет «Редизайн / Апгрейд» остаётся фиксированным (5 000 ₽), а
                        скидка 25% применена к выбранным дополнительным опциям (
                        <AnimatedNumber
                          value={calculation.discountAmount}
                          prefix="−"
                          suffix=" ₽"
                          durationMs={380}
                          className="font-semibold text-white"
                        />
                        ).
                      </>
                    ) : (
                      'Выберите тариф «Лендинг под ключ» или «Сайт с калькулятором и квизом», чтобы активировать скидку 25% по промокоду START25.'
                    )}
                  </div>
                )}

                {isPromoStart25 && !isMinTariff && (
                  <div
                    role="status"
                    className="mt-3 rounded-xl border border-[#4F46E5]/55 bg-[#4F46E5]/15 px-4 py-3 text-xs text-indigo-100"
                  >
                    Промокод <span className="font-mono font-semibold text-white">START25</span>{' '}
                    активен — применена скидка 25% на весь расчёт (экономия{' '}
                    <AnimatedNumber
                      value={calculation.discountAmount}
                      suffix=" ₽"
                      durationMs={380}
                      className="font-semibold text-white"
                    />
                    ).
                  </div>
                )}

                {isUnknownPromo && (
                  <p className="mt-2.5 text-xs text-slate-400">
                    Промокод «{normalizedPromo}» не найден. Доступный код для старта:{' '}
                    <span className="font-mono text-slate-200">START25</span>.
                  </p>
                )}
              </div>
            </SpotlightCard>
          </RevealDirectional>

          {/* Right 5 columns: Sticky Summary Estimate with Spotlight Border & Animated Counters */}
          <RevealDirectional direction="right" delayMs={110} className="lg:sticky lg:top-28 lg:col-span-5">
            <SpotlightCard className="liquid-glass liquid-glass-sheen rounded-3xl p-6 sm:p-8">
              <p className="text-xs font-medium tracking-[0.14em] text-[#F59E0B] uppercase">
                Итоговая смета
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">
                {selectedTariff.name}
              </h3>

              <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-slate-300">Базовый тариф</span>
                  <AnimatedNumber
                    value={calculation.basePrice}
                    suffix=" ₽"
                    durationMs={360}
                    className="font-medium text-white"
                  />
                </div>

                {extraSections > 0 && (
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-slate-300">
                      Доп. секции ({extraSections} шт.)
                    </span>
                    <AnimatedNumber
                      value={calculation.sectionsCost}
                      prefix="+"
                      suffix=" ₽"
                      durationMs={360}
                      className="font-medium text-white"
                    />
                  </div>
                )}

                {(includeQuiz || quizIncludedInTariff) && (
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-slate-300">Квиз / калькулятор</span>
                    <span className="font-medium tabular-nums text-white">
                      {quizIncludedInTariff ? 'В тарифе' : `+${formatRub(calculation.quizCost)}`}
                    </span>
                  </div>
                )}

                {urgent && (
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-slate-300">Срочный запуск</span>
                    <span className="font-medium tabular-nums text-white">
                      +{formatRub(calculation.urgencyCost)}
                    </span>
                  </div>
                )}

                {calculation.discountAmount > 0 && (
                  <div className="flex items-baseline justify-between gap-4 border-t border-white/10 pt-3">
                    <span className="text-[#F59E0B]">Скидка START25 (25%)</span>
                    <AnimatedNumber
                      value={calculation.discountAmount}
                      prefix="−"
                      suffix=" ₽"
                      durationMs={400}
                      className="font-semibold text-[#F59E0B]"
                    />
                  </div>
                )}
              </div>

              <div className="mt-6 border-t border-white/15 pt-6">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-xs tracking-[0.1em] text-slate-400 uppercase">
                    К оплате после концепта
                  </span>
                  {calculation.discountAmount > 0 && (
                    <AnimatedNumber
                      value={calculation.subtotal}
                      suffix=" ₽"
                      durationMs={400}
                      className="text-sm text-slate-500 line-through"
                    />
                  )}
                </div>

                <div className="mt-2 font-display text-5xl font-extrabold tracking-tight text-white">
                  <AnimatedNumber
                    value={calculation.finalTotal}
                    suffix=" ₽"
                    durationMs={420}
                  />
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-400">
                  Предоплата за первый концепт — 0 ₽. Итоговая цена фиксируется до старта и не
                  включает абонентских плат.
                </p>
              </div>

              <div className="mt-7 space-y-3">
                <MagneticButton
                  type="button"
                  onClick={handleTransferToForm}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-5 py-3 text-sm font-semibold text-[#070913] hover:bg-[#FBBF24] hover:shadow-[0_12px_32px_-8px_rgba(245,158,11,0.55)]"
                >
                  <span>Зафиксировать расчёт и запросить концепт</span>
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>

                <a
                  href={directGmailCalcUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-5 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-white/30 hover:text-white"
                >
                  <span>Отправить этот расчёт напрямую в Gmail</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </SpotlightCard>
          </RevealDirectional>
        </div>
      </section>
    </div>
  );
}
