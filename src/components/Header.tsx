import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NAV_ITEMS, type PageId } from '../data/studioData';
import { LiquidChromeMonogram } from './LiquidChromeLogo';
import { MagneticButton, ScrollProgressBar } from './MotionPrimitives';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenConceptModal: () => void;
}

export function Header({ activePage, onNavigate, onOpenConceptModal }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const scrollEl = document.getElementById('app-scroll-container');
    const onScroll = () => {
      const containerTop = scrollEl ? scrollEl.scrollTop : 0;
      setScrolled(window.scrollY > 24 || containerTop > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    scrollEl?.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      scrollEl?.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Lock body & mobile viewport container scroll & close on ESC while mobile drawer is open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    const scrollEl = document.getElementById('app-scroll-container');
    const prevInnerOverflow = scrollEl ? scrollEl.style.overflowY : '';

    document.body.style.overflow = 'hidden';
    if (scrollEl) scrollEl.style.overflowY = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      if (scrollEl) scrollEl.style.overflowY = prevInnerOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  // Always close mobile menu whenever route changes (including footer links)
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [activePage]);

  const handleSelectPage = (page: PageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <>
      <ScrollProgressBar />

      {/* Fullscreen dark overlay behind open mobile menu */}
      {mobileMenuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm lg:hidden"
        />
      )}

      <header
        className={`liquid-glass-header fixed top-0 left-0 right-0 z-50 mt-0 w-full pt-[env(safe-area-inset-top)] transition-colors duration-200 ${
          scrolled || mobileMenuOpen ? 'bg-[#080A0F]/98' : 'bg-[#080A0F]/95'
        }`}
      >
        <div
          className={`mx-auto max-w-[1200px] transition-all duration-200 ${
            scrolled ? 'px-4 py-2.5 sm:px-6' : 'px-4 py-3.5 sm:px-6'
          }`}
        >
          <div className="flex items-center justify-between gap-4 lg:gap-8">
            {/* Zone 1: Single-line Brand Wordmark with Liquid Chrome R&C Monogram */}
            <button
              type="button"
              onClick={() => handleSelectPage('home')}
              className="group flex shrink-0 items-center gap-3 whitespace-nowrap text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4F46E5]"
              aria-label="RALPH & CO — На главную"
            >
              <LiquidChromeMonogram className="h-8 w-11 shrink-0 transition-transform duration-200 group-hover:scale-[1.03]" />
              <span className="font-display text-[15px] font-bold tracking-[0.04em] text-white sm:text-base">
                RALPH &amp; CO
              </span>
            </button>

            {/* Zone 2: 4 clean single-line navigation links */}
            <nav
              aria-label="Основная навигация"
              className="hidden items-center gap-7 lg:flex"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectPage(item.id)}
                    className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4F46E5] ${
                      isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute inset-x-0 -bottom-1 h-[1.5px] origin-left bg-gradient-to-r from-[#4F46E5] to-[#F59E0B] transition-transform duration-200 ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: Single Primary Action + mobile toggle */}
            <div className="flex shrink-0 items-center gap-2.5">
              <MagneticButton
                type="button"
                onClick={onOpenConceptModal}
                className="hidden shrink-0 whitespace-nowrap rounded-xl bg-[#F59E0B] px-4 py-2 text-xs font-semibold text-[#070913] hover:bg-[#FBBF24] hover:shadow-[0_8px_24px_-6px_rgba(245,158,11,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] sm:inline-flex"
              >
                Концепт за 24ч
              </MagneticButton>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-slate-100 transition-colors hover:bg-white/10 lg:hidden"
                aria-label={mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Dense, almost-opaque mobile dropdown panel */}
        {mobileMenuOpen && (
          <div className="mx-3 mt-2 mb-3 max-w-[1200px] overflow-hidden rounded-2xl border border-white/10 bg-[#0B0D12]/96 p-4 shadow-[0_28px_70px_-16px_rgba(0,0,0,0.95)] backdrop-blur-2xl sm:mx-6 lg:hidden">
            <nav className="flex flex-col gap-1" aria-label="Мобильная навигация">
              {NAV_ITEMS.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectPage(item.id)}
                    className={`flex min-h-[46px] items-center justify-between rounded-xl px-4 text-left text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-white/[0.08] text-white'
                        : 'text-slate-300 hover:bg-white/[0.04] hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="font-mono text-[11px] text-[#F59E0B]">Активно</span>
                    )}
                  </button>
                );
              })}

              <div className="mt-3 border-t border-white/10 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenConceptModal();
                  }}
                  className="flex min-h-[46px] w-full items-center justify-center rounded-xl bg-[#F59E0B] px-4 text-sm font-semibold text-[#070913] transition-colors hover:bg-[#FBBF24]"
                >
                  Получить бесплатный концепт за 24ч
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
