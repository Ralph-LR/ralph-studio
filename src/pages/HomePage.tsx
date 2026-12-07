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
import {
  AnimatedNumber,
  DrawHairline,
  MagneticButton,
  RevealDirectional,
  RevealHeading,
  SpotlightCard,
  StudioMarquee,
} from '../components/MotionPrimitives';
import { ProjectShowcaseCard } from '../components/ProjectShowcaseCard';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenCase: (project: ProjectItem) => void;
  onRequestConcept: (context?: string) => void;
}

interface HeroPillar {
  id: string;
  numericTarget?: number;
  prefix?: string;
  suffix?: string;
  staticLabel?: string;
  title: string;
  detail: string;
}

const HERO_PILLARS: HeroPillar[] = [
  {
    id: 'concept',
    numericTarget: 24,
    suffix: ' часа',
    title: 'Бесплатный концепт',
    detail: 'Живой первый экран под вашу нишу до оплаты и договора',
  },
  {
    id: 'zero-sub',
    numericTarget: 0,
    suffix: ' ₽ / мес',
    title: 'Без абонентской платы',
    detail: 'Чистый код и 100% прав — никакой привязки к конструкторам',
  },
  {
    id: 'entry-price',
    numericTarget: 5000,
    prefix: 'от ',
    suffix: ' ₽',
    title: 'Прозрачный вход',
    detail: 'Фиксированная смета и промокод START25 со скидкой 25%',
  },
  {
    id: 'direct',
    staticLabel: 'Напрямую',
    title: 'Без посредников',
    detail: 'Общаетесь лично с разработчиком от концепта до запуска',
  },
];

export function HomePage({ onNavigate, onOpenCase, onRequestConcept }: HomePageProps) {
  return (
    <div className="pb-20">
      {/* SECTION 1: HERO OVER 3D THREE.JS SHADERGRADIENT */}
      <section
        id="home-hero"
        className="relative flex min-h-[94vh] flex-col justify-between overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24"
      >
        <HeroShaderCanvas />

        <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-1 flex-col justify-between px-4 sm:px-6">
          {/* Editorial Main Statement */}
          <div className="my-auto max-w-4xl py-10 sm:py-16">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6 text-xs font-medium tracking-[0.16em] text-slate-300 uppercase sm:text-[13px]"
            >
              Digital Web Studio · Авторская разработка без конструкторов
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.72, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(2.5rem,5.4vw,4.75rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-white"
            >
              Сайты, после которых{' '}
              <span className="liquid-chrome-text">не хочется возвращаться</span> к шаблонам
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 max-w-2xl text-base leading-[1.65] text-slate-200/90 sm:text-lg"
            >
              Проектируем и пишем быстрые интерфейсы на чистом коде для автоателье, HoReCa
              и сферы услуг. Покажем уровень работы заранее — соберём{' '}
              <strong className="font-semibold text-[#F59E0B]">
                бесплатный концепт первого экрана за 24 часа
              </strong>{' '}
              без предоплаты.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 flex flex-wrap items-center gap-5"
            >
              <MagneticButton
                type="button"
                onClick={() => onRequestConcept('Бесплатный концепт первого экрана за 24 часа')}
                className="inline-flex min-h-[48px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-xl bg-[#F59E0B] px-7 py-3.5 text-sm font-semibold text-[#070913] hover:bg-[#FBBF24] hover:shadow-[0_12px_32px_-8px_rgba(245,158,11,0.6)]"
              >
                <span>Получить концепт за 24 часа</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>

              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex min-h-[48px] shrink-0 items-center gap-2 whitespace-nowrap px-2 py-2 text-sm font-medium text-slate-200 underline decoration-white/30 underline-offset-8 transition-colors hover:text-white hover:decoration-white"
              >
                <span>Рассчитать стоимость в калькуляторе</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          </div>

          {/* Floating Liquid Glass Feature Cards with Animated Counters & Spotlight Border */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HERO_PILLARS.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1 + 0.09 * idx, ease: [0.16, 1, 0.3, 1] }}
              >
                <SpotlightCard className="liquid-glass liquid-glass-sheen h-full rounded-2xl p-5">
                  <div className="font-display text-2xl font-bold tabular-nums tracking-tight text-white">
                    {typeof item.numericTarget === 'number' ? (
                      <AnimatedNumber
                        value={item.numericTarget}
                        prefix={item.prefix}
                        suffix={item.suffix}
                        durationMs={900 + idx * 140}
                        startFromZeroOnMount
                      />
                    ) : (
                      item.staticLabel
                    )}
                  </div>
                  <div className="mt-1.5 text-sm font-semibold text-[#F59E0B]">
                    {item.title}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300/90">
                    {item.detail}
                  </p>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* INFINITE STUDIO PRINCIPLES MARQUEE */}
      <StudioMarquee />

      {/* MAIN EDITORIAL SECTIONS WITH 140–160PX AIRY RHYTHM */}
      <div className="mt-32 space-y-36 lg:mt-36 lg:space-y-40">
        {/* SECTION 2: INTERACTIVE BEFORE / AFTER CURTAIN */}
        <BeforeAfterComparison />

        {/* SECTION 3: EDITORIAL COMPARISON "БЕСПЛАТНО — НЕ ЗНАЧИТ ВЫГОДНО" */}
        <section
          id="home-economy"
          className="mx-auto max-w-[1200px] scroll-mt-28 px-4 sm:px-6"
        >
          <RevealHeading className="mb-14 max-w-3xl">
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
          </RevealHeading>

          {/* Clean magazine layout with drawing 1px solid hairlines — ZERO checkmarks / crosses */}
          <div>
            <DrawHairline accent />

            {/* Column Header Row */}
            <div className="hidden grid-cols-12 gap-6 py-5 text-xs font-medium tracking-[0.12em] uppercase lg:grid">
              <div className="col-span-3 text-slate-500">Критерий</div>
              <div className="col-span-4 text-slate-400">Конструктор / Бесплатный сайт</div>
              <div className="col-span-5 text-[#F59E0B]">Разработка RALPH &amp; CO</div>
            </div>

            <DrawHairline delayMs={60} />

            {COMPARISON_ROWS.map((row, index) => (
              <div key={row.criterion}>
                <RevealDirectional
                  direction={index % 2 === 0 ? 'left' : 'right'}
                  delayMs={index * 90}
                >
                  <div className="grid grid-cols-1 gap-6 py-9 transition-colors duration-150 hover:bg-white/[0.015] lg:grid-cols-12 lg:py-11">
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
                </RevealDirectional>
                <DrawHairline delayMs={index * 70} />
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
        <section
          id="home-projects"
          className="mx-auto max-w-[1200px] scroll-mt-28 px-4 sm:px-6"
        >
          <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <RevealHeading className="max-w-2xl">
              <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#F59E0B] uppercase">
                Витрина проектов
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[46px] lg:leading-[1.1]">
                Реальные интерфейсы в работе
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-400 sm:text-base">
                Живые витрины запущенных сайтов с возможностью переключения между реальным
                превью и авторской обложкой, а также свободный слот под ваш проект.
              </p>
            </RevealHeading>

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
            {PROJECTS.map((project, idx) => (
              <RevealDirectional
                key={project.id}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                delayMs={(idx % 2) * 100}
                className="h-full"
              >
                <ProjectShowcaseCard
                  project={project}
                  onOpenCase={onOpenCase}
                  onRequestConcept={onRequestConcept}
                />
              </RevealDirectional>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
