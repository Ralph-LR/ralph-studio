import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import {
  DIRECT_GMAIL_URL,
  FAQ_ITEMS,
  MANIFESTO_ITEMS,
  STUDIO_EMAIL,
  type DraftBrief,
} from '../data/studioData';
import { LeadForm } from '../components/LeadForm';
import {
  DrawHairline,
  RevealDirectional,
  RevealHeading,
  SpotlightCard,
} from '../components/MotionPrimitives';

interface AboutContactPageProps {
  draftBrief: DraftBrief | null;
  onOpenPrivacy: () => void;
}

export function AboutContactPage({ draftBrief, onOpenPrivacy }: AboutContactPageProps) {
  // All FAQ items start collapsed by default
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-24 pt-32 pb-24 sm:pt-40 md:gap-36 lg:gap-40">
      {/* SECTION 1: STUDIO MANIFESTO (Always first) */}
      <section
        id="about-manifesto"
        className="order-1 mx-auto w-full max-w-[1200px] scroll-mt-28 px-4 sm:px-6"
      >
        <RevealHeading className="max-w-3xl">
          <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#F59E0B] uppercase">
            О студии RALPH &amp; CO
          </p>
          <h1 className="font-display text-[clamp(2.25rem,4.5vw,4rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
            Манифест честной веб-разработки
          </h1>
          <p className="mt-5 text-[15px] leading-relaxed text-slate-400 sm:text-lg">
            Мы создаём сайты как инженерный и визуальный актив бизнеса — без конвейерных
            шаблонов, менеджеров-посредников и скрытой арендной платы конструкторам.
          </p>
        </RevealHeading>

        {/* Mobile (<768px): Compact glass cards with large amber corner index */}
        <div className="mt-10 grid grid-cols-1 gap-3.5 md:hidden">
          {MANIFESTO_ITEMS.map((pillar, idx) => (
            <RevealDirectional
              key={`mob-${pillar.index}`}
              direction="up"
              delayMs={idx * 80}
            >
              <SpotlightCard className="liquid-glass-card relative overflow-hidden rounded-2xl p-5">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 right-5 font-display text-3xl font-extrabold leading-none tabular-nums text-[#F59E0B]/85"
                >
                  {pillar.index}
                </span>
                <h2 className="pr-14 font-display text-lg font-bold leading-snug tracking-tight text-white">
                  {pillar.title}
                </h2>
                <p className="mt-2.5 text-[13px] leading-relaxed text-slate-300">
                  {pillar.body}
                </p>
              </SpotlightCard>
            </RevealDirectional>
          ))}
        </div>

        {/* Desktop (>=768px): Editorial 12-column hairline rows */}
        <div className="mt-16 hidden md:block">
          <DrawHairline accent />
          {MANIFESTO_ITEMS.map((pillar, idx) => (
            <div key={pillar.index}>
              <RevealDirectional direction="left" delayMs={idx * 100}>
                <div className="grid grid-cols-12 gap-5 py-10 lg:py-12">
                  <div className="col-span-2">
                    <span className="font-display text-3xl font-extrabold tabular-nums text-[#F59E0B]">
                      {pillar.index}
                    </span>
                  </div>
                  <div className="col-span-4">
                    <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                      {pillar.title}
                    </h2>
                  </div>
                  <div className="col-span-6">
                    <p className="text-[15px] leading-[1.7] text-slate-300">{pillar.body}</p>
                  </div>
                </div>
              </RevealDirectional>
              <DrawHairline delayMs={idx * 90} />
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2 ON MOBILE / SECTION 3 ON DESKTOP: DIRECT CONTACTS & LEAD FORM */}
      <section
        id="contact-form"
        className="order-2 mx-auto w-full max-w-[1200px] scroll-mt-28 px-4 sm:px-6 md:order-3"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left 5 columns: Direct channels */}
          <RevealDirectional direction="left" className="space-y-8 lg:col-span-5">
            <RevealHeading>
              <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#F59E0B] uppercase">
                Прямая связь
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Обсудить проект и получить концепт
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-400">
                Заполните форму справа или напишите напрямую в Gmail — отвечаем лично в
                течение нескольких часов.
              </p>
            </RevealHeading>

            <div className="space-y-4 border-t border-white/10 pt-6">
              <div>
                <div className="text-xs text-slate-500">Электронная почта студии</div>
                <a
                  href={DIRECT_GMAIL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-2 font-display text-xl font-bold text-white transition-colors hover:text-[#F59E0B]"
                >
                  <span>{STUDIO_EMAIL}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <div className="pt-2">
                <a
                  href={DIRECT_GMAIL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.05] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#F59E0B]/60 hover:bg-white/[0.09]"
                >
                  <span>Написать в веб-версию Gmail</span>
                  <ArrowUpRight className="h-4 w-4 text-[#F59E0B]" />
                </a>
              </div>

              <div className="border-t border-white/10 pt-5 text-xs leading-relaxed text-slate-400">
                Мессенджеры Telegram и WhatsApp находятся в процессе подключения рабочего
                аккаунта («скоро»). Сейчас самый быстрый канал связи — почта Gmail и форма
                заявки на этой странице.
              </div>
            </div>
          </RevealDirectional>

          {/* Right 7 columns: Lead Form */}
          <RevealDirectional direction="right" delayMs={100} className="lg:col-span-7">
            <LeadForm
              draftBrief={draftBrief}
              onOpenPrivacy={onOpenPrivacy}
              defaultHeading="Заявка на бесплатный концепт за 24 часа"
            />
          </RevealDirectional>
        </div>
      </section>

      {/* SECTION 3 ON MOBILE / SECTION 2 ON DESKTOP: COLLAPSED FAQ ACCORDION */}
      <section
        id="about-faq"
        className="order-3 mx-auto w-full max-w-[1200px] scroll-mt-28 px-4 sm:px-6 md:order-2"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <RevealHeading className="lg:col-span-4">
            <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#F59E0B] uppercase">
              Частые вопросы
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Всё по делу перед стартом
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Короткие ответы на главные вопросы о бесплатном концепте, коде, сроках и
              условиях работы.
            </p>
          </RevealHeading>

          <div className="lg:col-span-8">
            <DrawHairline accent />
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-5 py-5 text-left transition-colors hover:text-white sm:py-6"
                  >
                    <span className="font-display text-base font-semibold text-white sm:text-xl">
                      {item.question}
                    </span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-slate-200 transition-transform duration-200">
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pb-6 pr-6 text-sm leading-relaxed text-slate-300 sm:pr-12 sm:text-[15px]">
                      {item.answer}
                    </div>
                  )}
                  <DrawHairline delayMs={idx * 45} />
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
