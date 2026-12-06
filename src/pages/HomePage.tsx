import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  COMPARISON_ROWS,
  PROJECTS,
  type PageId,
  type ProjectItem,
} from '../data/studioData';
import { BeforeAfterComparison } from '../components/BeforeAfterComparison';
import { HeroShaderCanvas } from '../components/HeroShaderCanvas';
import { ProjectShowcaseCard } from '../components/ProjectShowcaseCard';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenCase: (project: ProjectItem) => void;
  onRequestConcept: (context?: string) => void;
}

const HERO_PILLARS = [
  {
    metric: '24 часа',
    title: 'Бесплатный концепт',
    detail: 'Живой первый экран под вашу нишу до оплаты и договора',
  },
  {
    metric: '0 ₽ / мес',
    title: 'Без абонентской платы',
    detail: 'Чистый код и 100% прав — никакой привязки к конструкторам',
  },
  {
    metric: 'от 5 000 ₽',
    title: 'Прозрачный вход',
    detail: 'Фиксированная смета и промокод START25 со скидкой 25%',
  },
  {
    metric: 'Напрямую',
    title: 'Без посредников',
    detail: 'Общаетесь лично с разработчиком от концепта до запуска',
  },
];

export function HomePage({ onNavigate, onOpenCase, onRequestConcept }: HomePageProps) {
  return (
    <div className="space-y-36 pb-20 lg:space-y-40">
      {/* SECTION 1: HERO OVER 3D THREE.JS SHADERGRADIENT */}
      <section className="relative flex min-h-[94vh] flex-col justify-between overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
        <HeroShaderCanvas />

        <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-1 flex-col justify-between px-4 sm:px-6">
          {/* Editorial Main Statement */}
          <div className="my-auto max-w-4xl py-10 sm:py-16">
            <p className="mb-6 text-xs font-medium tracking-[0.16em] text-slate-300 uppercase sm:text-[13px]">
              Digital Web Studio · Авторская разработка без конструкторов
            </p>

            <h1 className="font-display text-[clamp(2.5rem,5.4vw,4.75rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-white">
              Сайты, после которых{' '}
              <span className="liquid-chrome-text">не хочется возвращаться</span> к шаблонам
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-[1.65] text-slate-200/90 sm:text-lg">
              Проектируем и пишем быстрые интерфейсы на чистом коде для автоателье, HoReCa
              и сферы услуг. Покажем уровень работы заранее — соберём{' '}
              <strong className="font-semibold text-[#F59E0B]">
                бесплатный концепт первого экрана за 24 часа
              </strong>{' '}
              без предоплаты.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onRequestConcept('Бесплатный концепт первого экрана за 24 часа')}
                className="inline-flex min-h-[48px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-xl bg-[#F59E0B] px-7 py-3.5 text-sm font-semibold text-[#070913] transition-all duration-150 hover:bg-[#FBBF24] active:scale-[0.98]"
              >
                <span>Получить концепт за 24 часа</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex min-h-[48px] shrink-0 items-center gap-2 whitespace-nowrap px-2 py-2 text-sm font-medium text-slate-200 underline decoration-white/30 underline-offset-8 transition-colors hover:text-white hover:decoration-white"
              >
                <span>Рассчитать стоимость в калькуляторе</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Floating Liquid Glass Feature Cards Row below the Hero headline */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HERO_PILLARS.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08 * idx, ease: [0.16, 1, 0.3, 1] }}
                className="liquid-glass liquid-glass-sheen rounded-2xl p-5"
              >
                <div className="font-display text-2xl font-bold tabular-nums tracking-tight text-white">
                  {item.metric}
                </div>
                <div className="mt-1.5 text-sm font-semibold text-[#F59E0B]">
                  {item.title}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-300/90">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: INTERACTIVE BEFORE / AFTER CURTAIN */}
      <BeforeAfterComparison />

      {/* SECTION 3: EDITORIAL COMPARISON "БЕСПЛАТНО — НЕ ЗНАЧИТ ВЫГОДНО" */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="mb-14 max-w-3xl">
          <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#F59E0B] uppercase">
            Экономика сайта
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[46px] lg:leading-[1.1]">
            Бесплатно — не значит выгодно
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-slate-400 sm:text-base">
            Бесплатные карточки и конструкторы берут плату иначе: потерянными клиентами,
            урезанным доверием к бренду и бесконечной арендой платформы.
          </p>
        </div>

        {/* Clean magazine layout with 1px solid hairlines — ZERO checkmarks / crosses */}
        <div className="border-t border-white/15">
          {/* Column Header Row */}
          <div className="hidden grid-cols-12 gap-6 border-b border-white/15 py-5 text-xs font-medium tracking-[0.12em] uppercase lg:grid">
            <div className="col-span-3 text-slate-500">Критерий</div>
            <div className="col-span-4 text-slate-400">Конструктор / Бесплатный сайт</div>
            <div className="col-span-5 text-[#F59E0B]">Разработка RALPH &amp; CO</div>
          </div>

          {COMPARISON_ROWS.map((row, index) => (
            <div
              key={row.criterion}
              className="grid grid-cols-1 gap-6 border-b border-white/10 py-9 transition-colors duration-150 hover:bg-white/[0.015] lg:grid-cols-12 lg:py-11"
            >
              <div className="lg:col-span-3">
                <span className="font-mono text-xs tabular-nums text-slate-500">
                  0{index + 1}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-white">
                  {row.criterion}
                </h3>
              </div>

              <div className="lg:col-span-4 lg:border-l lg:border-white/10 lg:pl-6">
                <p className="mb-1.5 text-[11px] font-medium tracking-[0.12em] text-slate-500 uppercase lg:hidden">
                  Конструктор / Бесплатный сайт
                </p>
                <div className="font-display text-base font-semibold text-slate-300">
                  {row.freeBuilder.headline}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {row.freeBuilder.detail}
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-6">
                <p className="mb-1.5 text-[11px] font-medium tracking-[0.12em] text-[#F59E0B] uppercase lg:hidden">
                  Разработка RALPH &amp; CO
                </p>
                <div className="font-display text-base font-bold text-white">
                  {row.ralphStudio.headline}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-200/90">
                  {row.ralphStudio.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Inline editorial transition bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <p className="max-w-xl text-sm text-slate-400">
            Проверить разницу на вашем бизнесе можно без риска: концепт первого экрана готов
            через 24 часа и стоит 0 ₽.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold text-[#F59E0B] transition-colors hover:text-[#FBBF24]"
          >
            <span>Перейти к тарифам и калькулятору</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* SECTION 4: PROJECT SHOWCASE */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#F59E0B] uppercase">
              Витрина проектов
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[46px] lg:leading-[1.1]">
              Реальные интерфейсы в работе
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-400 sm:text-base">
              Живые витрины запущенных сайтов с возможностью переключения между реальным
              превью и обложкой, а также свободный слот под ваш проект.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold text-white transition-colors hover:text-[#F59E0B]"
          >
            <span>Все проекты и фильтры</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
          {PROJECTS.map((project) => (
            <ProjectShowcaseCard
              key={project.id}
              project={project}
              onOpenCase={onOpenCase}
              onRequestConcept={onRequestConcept}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
