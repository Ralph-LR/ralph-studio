import { ArrowLeftRight } from 'lucide-react';
import { useCallback, useRef, useState, type PointerEvent } from 'react';
import {
  RevealDirectional,
  RevealHeading,
  SpotlightCard,
} from './MotionPrimitives';

type BeforePlatform = 'yandex' | 'tilda';

const PLATFORM_META: Record<
  BeforePlatform,
  {
    label: string;
    domain: string;
    subtitle: string;
    footerNote: string;
  }
> = {
  yandex: {
    label: 'Яндекс Бизнес',
    domain: 'avtoservis-master.clients.site',
    subtitle: 'Автоматически собранная карточка с картами и шаблонным текстом',
    footerNote: 'Создано автоматически на платформе Яндекс Бизнес',
  },
  tilda: {
    label: 'Tilda',
    domain: 'project12345.tilda.ws',
    subtitle: 'Типовой шаблон из готовых блоков с ежемесячной подпиской',
    footerNote: 'Made on Tilda · Требуется продление тарифа',
  },
};

export function BeforeAfterComparison() {
  const [platform, setPlatform] = useState<BeforePlatform>('yandex');
  const [position, setPosition] = useState<number>(50);
  const [isDragging, setIsDragging] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(8, Math.min(92, Math.round(raw * 10) / 10)));
  }, []);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      setIsDragging(false);
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    }
  };

  const meta = PLATFORM_META[platform];

  return (
    <section
      id="home-comparison"
      className="mx-auto max-w-[1200px] scroll-mt-28 px-4 sm:px-6"
    >
      <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <RevealHeading className="max-w-2xl">
          <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#F59E0B] uppercase">
            Сравнение в реальном времени
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[44px] lg:leading-[1.12]">
            Разница между шаблоном и авторским интерфейсом
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-slate-400 sm:text-base">
            Потяните шторку влево или вправо, чтобы увидеть, как меняется доверие клиента,
            когда вместо типовой страницы на конструкторе бизнес получает продуманный сайт
            от RALPH &amp; CO.
          </p>
        </RevealHeading>

        {/* Functional platform switch tabs */}
        <div
          role="tablist"
          aria-label="Выбор исходной платформы для сравнения"
          className="inline-flex w-fit shrink-0 items-center gap-1 rounded-xl border border-white/12 bg-[#0D1120] p-1"
        >
          {(['yandex', 'tilda'] as BeforePlatform[]).map((tab) => {
            const active = platform === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setPlatform(tab)}
                className={`shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-all duration-150 sm:text-sm ${
                  active
                    ? 'bg-white text-[#070913]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {PLATFORM_META[tab].label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Comparison Frame */}
      <RevealDirectional direction="up" delayMs={80}>
        <SpotlightCard className="liquid-glass-card overflow-hidden rounded-3xl">
        {/* Dual Browser Address Bar */}
        <div className="grid grid-cols-1 border-b border-white/10 bg-[#0A0E1C] sm:grid-cols-2">
          <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3 sm:border-r sm:border-b-0">
            <span className="text-xs font-medium text-slate-400">До · {meta.label}</span>
            <span className="truncate font-mono text-xs text-slate-500">{meta.domain}</span>
          </div>
          <div className="flex items-center justify-between gap-3 px-5 py-3">
            <span className="text-xs font-medium text-[#F59E0B]">После · RALPH &amp; CO</span>
            <span className="truncate font-mono text-xs text-slate-300">
              atelier-master.ru
            </span>
          </div>
        </div>

        {/* Draggable Stage */}
        <div
          ref={stageRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative h-[500px] w-full cursor-ew-resize select-none overflow-hidden touch-none sm:h-[540px]"
        >
          {/* RIGHT / BASE LAYER: AFTER — Live Dark Interface by RALPH & CO */}
          <div className="absolute inset-0 bg-[#070913] text-white">
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(60% 70% at 82% 24%, rgba(245,158,11,0.16), transparent 65%), radial-gradient(55% 65% at 18% 82%, rgba(79,70,229,0.22), transparent 68%)',
              }}
            />
            <div className="relative flex h-full flex-col justify-between p-6 sm:p-10 lg:p-12">
              {/* Mock Dark Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div className="flex items-center gap-3">
                  <span className="font-display text-sm font-extrabold tracking-[0.14em] text-white sm:text-base">
                    MASTER ATELIER
                  </span>
                  <span className="hidden text-xs text-slate-500 sm:inline">·</span>
                  <span className="hidden text-xs text-slate-400 sm:inline">
                    Детейлинг и автоателье · Москва
                  </span>
                </div>
                <div className="flex items-center gap-5 text-xs text-slate-300">
                  <span className="hidden md:inline">Услуги</span>
                  <span className="hidden md:inline">Галерея</span>
                  <span className="rounded-lg bg-[#F59E0B] px-3.5 py-1.5 font-semibold text-[#070913]">
                    Рассчитать стоимость
                  </span>
                </div>
              </div>

              {/* Mock Dark Hero Content */}
              <div className="my-auto grid gap-8 py-4 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7">
                  <p className="mb-3 text-xs font-medium tracking-[0.12em] text-[#F59E0B]">
                    ИНДИВИДУАЛЬНЫЙ ПОДХОД · ГАРАНТИЯ 3 ГОДА
                  </p>
                  <h3 className="font-display text-2xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[42px]">
                    Детейлинг и пошив салона уровня заводского ателье
                  </h3>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                    Работаем с кожей Nappa, оригинальной Alcantara и защитными полиуретановыми
                    плёнками. Прозрачная смета до начала работ и фотоотчёт каждого этапа.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <span className="inline-flex items-center rounded-xl bg-white px-5 py-2.5 text-xs font-semibold text-[#070913] sm:text-sm">
                      Записаться на осмотр
                    </span>
                    <span className="text-xs font-medium text-slate-300 underline decoration-white/30 underline-offset-4 sm:text-sm">
                      Смотреть 18 реализованных авто
                    </span>
                  </div>
                </div>

                <div className="hidden lg:col-span-5 lg:block">
                  <div className="rounded-2xl border border-white/12 bg-[#0D1120]/90 p-5">
                    <div className="flex items-baseline justify-between border-b border-white/10 pb-3">
                      <span className="text-xs text-slate-400">Оклейка зоны риска</span>
                      <span className="font-display text-base font-bold tabular-nums text-white">
                        от 65 000 ₽
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between border-b border-white/10 py-3">
                      <span className="text-xs text-slate-400">Перетяжка руля и торпедо</span>
                      <span className="font-display text-base font-bold tabular-nums text-white">
                        от 28 000 ₽
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between pt-3">
                      <span className="text-xs text-slate-400">Средний срок выдачи</span>
                      <span className="font-display text-base font-bold tabular-nums text-[#F59E0B]">
                        2–3 дня
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mock Dark Footer Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 text-xs text-slate-400">
                <span>Загрузка 0.5 сек · Собственный домен без чужих логотипов</span>
                <span className="font-medium text-white">Интерфейс RALPH &amp; CO</span>
              </div>
            </div>
          </div>

          {/* LEFT / CLIPPED LAYER: BEFORE — Yandex Business or Tilda Template */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            {platform === 'yandex' ? (
              /* Yandex Business realistic low-trust template (NO gray skeleton bars) */
              <div className="flex h-full flex-col justify-between bg-[#F3F4F6] p-6 text-[#1F2937] sm:p-10 lg:p-12">
                <div className="flex items-center justify-between border-b border-[#D1D5DB] pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded bg-[#FC3F1D] text-xs font-bold text-white">
                      Я
                    </span>
                    <div className="leading-tight">
                      <div className="text-sm font-semibold text-[#111827]">
                        Автосервис Мастер
                      </div>
                      <div className="text-[11px] text-[#6B7280]">
                        avtoservis-master.clients.site
                      </div>
                    </div>
                  </div>
                  <div className="hidden text-right text-xs text-[#4B5563] sm:block">
                    <div>+7 (900) 000-00-00</div>
                    <div className="text-[11px] text-[#9CA3AF]">Открыто до 20:00</div>
                  </div>
                </div>

                <div className="my-auto grid gap-6 py-4 md:grid-cols-12">
                  <div className="md:col-span-7">
                    <p className="text-xs text-[#6B7280]">Автосервис · Автотехцентр</p>
                    <h3 className="mt-2 font-sans text-2xl font-bold text-[#111827] sm:text-3xl">
                      Автосервис «Мастер» — ремонт и обслуживание автомобилей
                    </h3>
                    <p className="mt-3 text-sm leading-normal text-[#4B5563]">
                      Выполняем качественный ремонт авто любых марок. Низкие цены, опытные
                      мастера, индивидуальный подход. Звоните прямо сейчас для уточнения
                      стоимости!
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2.5">
                      <span className="rounded border border-[#D1D5DB] bg-[#FFDB4D] px-4 py-2 text-xs font-medium text-[#111827]">
                        Позвонить
                      </span>
                      <span className="rounded border border-[#D1D5DB] bg-white px-4 py-2 text-xs text-[#374151]">
                        Построить маршрут
                      </span>
                    </div>
                  </div>

                  <div className="hidden md:col-span-5 md:block">
                    <div className="rounded border border-[#D1D5DB] bg-white p-4 text-xs text-[#374151]">
                      <div className="font-semibold text-[#111827]">Прайс-лист (список)</div>
                      <div className="mt-2.5 space-y-2 border-t border-[#E5E7EB] pt-2.5">
                        <div className="flex justify-between">
                          <span>Полировка кузова</span>
                          <span className="text-[#6B7280]">по запросу</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Химчистка салона</span>
                          <span className="text-[#6B7280]">по запросу</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Перетяжка сидений</span>
                          <span className="text-[#6B7280]">уточняйте</span>
                        </div>
                      </div>
                      <div className="mt-3 border-t border-[#E5E7EB] pt-2 text-[11px] text-[#9CA3AF]">
                        Нет калькулятора · Стандартная карточка
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#D1D5DB] pt-3 text-[11px] text-[#6B7280]">
                  <span>{meta.footerNote}</span>
                  <span>Шаблон №1 · Без права выгрузки кода</span>
                </div>
              </div>
            ) : (
              /* Tilda generic template (NO gray skeleton bars) */
              <div className="flex h-full flex-col justify-between bg-[#FAFAFA] p-6 text-[#18181B] sm:p-10 lg:p-12">
                <div className="flex items-center justify-between border-b border-[#E4E4E7] pb-4">
                  <span className="text-sm font-bold tracking-wide text-[#27272A] uppercase">
                    AUTO STUDIO
                  </span>
                  <div className="flex items-center gap-4 text-xs text-[#71717A]">
                    <span className="hidden sm:inline">О компании</span>
                    <span className="hidden sm:inline">Услуги</span>
                    <span className="hidden sm:inline">Контакты</span>
                    <span className="border border-[#18181B] px-3 py-1 text-[11px] font-medium text-[#18181B]">
                      Обратный звонок
                    </span>
                  </div>
                </div>

                <div className="my-auto py-4 text-center">
                  <p className="text-xs tracking-widest text-[#71717A] uppercase">
                    Добро пожаловать на наш сайт
                  </p>
                  <h3 className="mx-auto mt-3 max-w-xl font-sans text-2xl font-semibold text-[#18181B] sm:text-3xl">
                    Услуги детейлинга и тюнинга в вашем городе по выгодным ценам
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm text-[#52525B]">
                    Оставьте номер телефона в форме ниже, и наш менеджер перезвонит вам в
                    ближайшее время для расчёта стоимости работ.
                  </p>
                  <div className="mx-auto mt-6 flex max-w-md flex-col gap-2 sm:flex-row">
                    <div className="flex-1 border border-[#D4D4D8] bg-white px-3 py-2 text-left text-xs text-[#A1A1AA]">
                      Ваш телефон...
                    </div>
                    <div className="bg-[#18181B] px-5 py-2 text-xs font-medium text-white">
                      Отправить заявку
                    </div>
                  </div>
                  <p className="mt-3 text-[11px] text-[#A1A1AA]">
                    Поддомен project12345.tilda.ws · Тяжёлые скрипты конструктора
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E4E4E7] pt-3 text-[11px] text-[#71717A]">
                  <span>{meta.footerNote}</span>
                  <span>Аренда от 750 ₽ / мес</span>
                </div>
              </div>
            )}
          </div>

          {/* Vertical Divider Line & Handle */}
          <div
            className="pointer-events-none absolute inset-y-0 z-20 w-[1.5px] bg-gradient-to-b from-white/30 via-white to-[#F59E0B]"
            style={{ left: `${position}%` }}
          >
            <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-[#070913] text-white shadow-[0_0_28px_rgba(79,70,229,0.55)]">
              <ArrowLeftRight className="h-4 w-4" />
            </div>
          </div>

          {/* Keyboard-accessible transparent range overlay */}
          <input
            type="range"
            min={8}
            max={92}
            value={position}
            onChange={(e) => setPosition(Number(e.target.value))}
            aria-label="Переместить шторку сравнения До и После"
            className="sr-only"
          />
        </div>

        {/* Bottom quick controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-[#0A0E1C] px-5 py-3.5 text-xs text-slate-400">
          <span>{meta.subtitle}</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPosition(84)}
              className="rounded-lg border border-white/10 px-2.5 py-1 text-xs text-slate-300 transition-colors hover:border-white/25 hover:text-white"
            >
              Показать «До»
            </button>
            <button
              type="button"
              onClick={() => setPosition(50)}
              className="rounded-lg border border-white/10 px-2.5 py-1 text-xs text-slate-300 transition-colors hover:border-white/25 hover:text-white"
            >
              50 / 50
            </button>
            <button
              type="button"
              onClick={() => setPosition(16)}
              className="rounded-lg border border-[#F59E0B]/40 bg-[#F59E0B]/10 px-2.5 py-1 text-xs font-medium text-[#F59E0B] transition-colors hover:bg-[#F59E0B]/20"
            >
              Показать «После»
            </button>
          </div>
        </div>
      </SpotlightCard>
      </RevealDirectional>
    </section>
  );
}
