import { ArrowUpRight } from 'lucide-react';
import {
  DIRECT_GMAIL_URL,
  NAV_ITEMS,
  STUDIO_EMAIL,
  type PageId,
} from '../data/studioData';
import { LiquidChromeFooterWordmark, LiquidChromeMonogram } from './LiquidChromeLogo';

interface FooterProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenPrivacy: () => void;
}

function GmailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
      <path
        d="M3.5 6.5A1.5 1.5 0 0 1 5 5h14a1.5 1.5 0 0 1 1.5 1.5v11A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5v-11Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="m4.5 6.8 7.5 5.7 7.5-5.7"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
      <path d="M21.42 4.35a1.1 1.1 0 0 0-1.15-.17L3.12 11.1a1.05 1.05 0 0 0 .06 1.97l4.38 1.46 1.68 5.26a.95.95 0 0 0 1.56.41l2.44-2.36 4.46 3.26a1.1 1.1 0 0 0 1.72-.66l2.63-14.95a1.1 1.1 0 0 0-.63-1.14Zm-3.65 3.63-7.9 7.11a.6.6 0 0 0-.19.38l-.33 2.52-.96-3.03a.6.6 0 0 1 .26-.69l9.12-6.29Z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
      <path d="M12.04 3.5a8.45 8.45 0 0 0-7.27 12.74L3.5 20.5l4.39-1.22A8.46 8.46 0 1 0 12.04 3.5Zm0 15.48a7 7 0 0 1-3.57-.98l-.26-.15-2.61.72.7-2.54-.17-.27a7.01 7.01 0 1 1 5.91 3.22Zm3.84-5.23c-.21-.1-1.24-.61-1.43-.68-.19-.07-.33-.1-.47.1-.14.21-.54.68-.66.82-.12.14-.24.16-.45.05-.21-.1-.88-.32-1.68-1.03-.62-.55-1.04-1.24-1.16-1.45-.12-.21-.01-.32.09-.43.1-.09.21-.24.31-.36.1-.12.14-.21.21-.35.07-.14.03-.26-.02-.36-.05-.1-.47-1.13-.64-1.55-.17-.41-.34-.35-.47-.36h-.4c-.14 0-.36.05-.55.26-.19.21-.73.71-.73 1.74s.75 2.02.85 2.16c.1.14 1.47 2.24 3.56 3.14.5.21.88.34 1.18.44.5.16.95.14 1.31.08.4-.06 1.24-.5 1.42-.99.17-.49.17-.9.12-.99-.05-.09-.19-.14-.4-.24Z" />
    </svg>
  );
}

export function Footer({ activePage, onNavigate, onOpenPrivacy }: FooterProps) {
  return (
    <footer className="relative mt-20 overflow-hidden border-t border-white/10 bg-[#060811] pt-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Studio Summary */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <LiquidChromeMonogram className="h-8 w-11" />
              <span className="font-display text-base font-bold tracking-[0.04em] text-white">
                RALPH &amp; CO
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              Digital Web Studio. Авторская веб-разработка без конструкторов и абонентской
              платы. Бесплатный концепт первого экрана за 24 часа и 100% прав на чистый код.
            </p>
            <p className="mt-4 font-mono text-xs text-slate-400">{STUDIO_EMAIL}</p>
          </div>

          {/* Navigation Mirror */}
          <div className="lg:col-span-3">
            <div className="text-xs font-medium tracking-[0.12em] text-slate-500 uppercase">
              Разделы
            </div>
            <nav className="mt-4 flex flex-col gap-2.5" aria-label="Навигация в подвале">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`w-fit text-left text-sm transition-colors ${
                    activePage === item.id
                      ? 'font-semibold text-[#F59E0B]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Direct Channels: Gmail + Telegram & WhatsApp ("скоро") with gap: 12px */}
          <div className="lg:col-span-4">
            <div className="text-xs font-medium tracking-[0.12em] text-slate-500 uppercase">
              Связаться со студией
            </div>

            <div className="mt-4 flex flex-col gap-[12px]">
              <a
                href={DIRECT_GMAIL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#F59E0B]/60 hover:bg-white/[0.09]"
              >
                <span className="flex items-center gap-2.5">
                  <GmailIcon />
                  <span>Написать в Gmail</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#F59E0B]" />
              </a>

              <div className="flex flex-wrap gap-[12px]">
                <div
                  aria-disabled="true"
                  className="inline-flex min-h-[42px] flex-1 items-center justify-between gap-2.5 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-2 text-xs text-slate-400"
                >
                  <span className="flex items-center gap-2 text-slate-300">
                    <TelegramIcon />
                    <span className="font-medium">Telegram</span>
                  </span>
                  <span className="text-[11px] text-slate-500">скоро</span>
                </div>

                <div
                  aria-disabled="true"
                  className="inline-flex min-h-[42px] flex-1 items-center justify-between gap-2.5 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-2 text-xs text-slate-400"
                >
                  <span className="flex items-center gap-2 text-slate-300">
                    <WhatsAppIcon />
                    <span className="font-medium">WhatsApp</span>
                  </span>
                  <span className="text-[11px] text-slate-500">скоро</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Legal & Copyright Row */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 py-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <span>© 2026 Веб-студия «RALPH &amp; CO». Все права защищены.</span>
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="text-left text-slate-400 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white"
          >
            Политика обработки персональных данных (152-ФЗ)
          </button>
        </div>
      </div>

      {/* Giant Edge-to-Edge Liquid Chrome RALPH & CO Wordmark */}
      <div className="mx-auto w-full max-w-[1600px] px-2 pb-16 sm:px-4 sm:pb-4">
        <LiquidChromeFooterWordmark />
      </div>
    </footer>
  );
}
