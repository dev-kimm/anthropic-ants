import React, { useState, useEffect } from 'react';
import { Copy, Check, ArrowUpRight, Menu, X } from 'lucide-react';
import {
  ANTS_CONTRACT_ADDRESS,
  ANTS_LOGO_URL,
  PUMPSWAP_BUY_URL,
  formatCompactUsd,
  formatContractShort,
  ColonyMetrics,
} from '../utils/antsLogic';

interface TickerAndNavbarProps {
  metrics: ColonyMetrics;
  copiedCA: boolean;
  activeSection: string;
  scrollProgress: number;
  onCopyCA: () => void;
}

const NAV_LINKS = [
  { id: 'metrics', label: 'Live Metrics', href: '#metrics' },
  { id: 'thesis', label: 'The Thesis', href: '#thesis' },
  { id: 'calculator', label: 'Ego Calculator', href: '#calculator' },
  { id: 'chart', label: 'Chart', href: '#chart' },
  { id: 'onboarding', label: 'How to Join', href: '#onboarding' },
];

export const TickerAndNavbar: React.FC<TickerAndNavbarProps> = ({
  metrics,
  copiedCA,
  activeSection,
  scrollProgress,
  onCopyCA,
}) => {
  const [logoError, setLogoError] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const tickerItems = [
    `$ANTS / SOL`,
    `TINY ANTS. MASSIVE EGOS.`,
    `TRADING LIVE ON PUMPSWAP`,
    `AS ANTHROPIC EYES WALL STREET, ANT GROUP DONS A SUIT`,
    `MCAP ${formatCompactUsd(metrics.marketCap)}`,
    `24H VOL ${formatCompactUsd(metrics.volume24h)}`,
    `CA: ${formatContractShort(ANTS_CONTRACT_ADDRESS)}`,
  ];

  return (
    <div className="sticky top-0 z-50 w-full">
      {/* 1. WALL STREET STOCK TICKER BAR (28px height for strict mobile sticky cap) */}
      <div
        aria-label="NYSE Live Colony Ticker"
        className="bg-[#0B132B] text-[#F8F6F0] border-b border-white/10 h-7 flex items-center overflow-hidden select-none"
      >
        <div className="bg-[#D94E28] text-white font-mono-num text-[10px] sm:text-[11px] font-bold px-2.5 sm:px-3 h-full flex items-center shrink-0 tracking-wider z-10">
          NYSE · SOL
        </div>
        <div className="overflow-hidden flex-1">
          <div className="animate-nyse-marquee flex items-center whitespace-nowrap">
            {[0, 1, 2].map((loopIndex) => (
              <div key={loopIndex} className="flex items-center">
                {tickerItems.map((item, idx) => (
                  <React.Fragment key={`${loopIndex}-${idx}`}>
                    <span className="font-mono-num text-[11px] sm:text-xs tracking-wide px-3.5 text-[#F8F6F0]/90">
                      {item}
                    </span>
                    <span className="text-[#10B981] font-mono-num text-xs" aria-hidden="true">
                      •
                    </span>
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. STICKY GLASSMORPHISM NAVBAR (Strict 3-Zone Contract + Reading Rail) */}
      <header className="relative bg-[#F8F6F0]/92 backdrop-blur-md border-b border-[#0B132B]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand Wordmark with Official Project Logo */}
          <a
            href="#top"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2.5 text-[#0B132B] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94E28] rounded-lg"
          >
            <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg overflow-hidden bg-[#0B132B] flex items-center justify-center border border-[#0B132B]/20 shadow-xs shrink-0">
              {!logoError ? (
                <img
                  src={ANTS_LOGO_URL}
                  alt="Anthropic ($ANTS) Official Logo"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  data-testid="navbar-project-logo"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="font-display font-extrabold text-xs text-[#F8F6F0]">
                  A\
                </span>
              )}
            </span>
            <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight">
              ANTS
            </span>
          </a>

          {/* Zone 2: Desktop Smooth-Scroll Navigation Links with Scroll-Spy */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#0B132B]/80"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D94E28] ${
                    isActive
                      ? 'text-[#0B132B] font-semibold'
                      : 'text-[#0B132B]/75 hover:text-[#D94E28]'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#D94E28] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Quick Actions & Mobile Drawer Toggle */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onCopyCA}
              aria-label="Copy Contract Address from Navbar"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono-num font-semibold text-[#0B132B] bg-white border border-[#0B132B]/20 rounded-lg hover:border-[#0B132B] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94E28]"
            >
              {copiedCA ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#10B981]" />
                  <span>CA Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#D94E28]" />
                  <span>Copy CA</span>
                </>
              )}
            </button>

            <a
              href={PUMPSWAP_BUY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#D94E28] hover:bg-[#B83D1B] rounded-lg shadow-xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B132B]"
            >
              <span className="sm:hidden">Buy $ANTS</span>
              <span className="hidden sm:inline">Buy $ANTS on PumpSwap</span>
              <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </a>

            {/* Mobile Menu Button (< lg) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-colony-nav"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#0B132B]/20 bg-white text-[#0B132B] hover:border-[#0B132B] transition-colors cursor-pointer shrink-0"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Reading Depth Progress Rail (Compositor-Only scaleX) */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#0B132B]/5 overflow-hidden"
        >
          <div
            style={{ transform: `scaleX(${scrollProgress})` }}
            className="h-full bg-[#D94E28] origin-left transition-transform duration-100 ease-out"
          />
        </div>

        {/* Mobile Slide-Down Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-colony-nav"
            aria-label="Mobile Navigation"
            data-testid="mobile-nav-drawer"
            className="lg:hidden bg-[#F8F6F0] border-t border-[#0B132B]/15 px-4 pt-3 pb-5 shadow-lg"
          >
            <div className="flex flex-col divide-y divide-[#0B132B]/10">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`py-3.5 text-base font-semibold flex items-center justify-between transition-colors ${
                      isActive ? 'text-[#D94E28]' : 'text-[#0B132B]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="font-mono-num text-xs opacity-50">→</span>
                  </a>
                );
              })}
            </div>

            <div className="mt-4 pt-4 border-t border-[#0B132B]/15 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onCopyCA();
                  setMobileMenuOpen(false);
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-xs font-mono-num font-bold text-[#0B132B] bg-white border border-[#0B132B]/25 cursor-pointer"
              >
                {copiedCA ? (
                  <>
                    <Check className="w-4 h-4 text-[#10B981]" />
                    <span>CA Copied ({formatContractShort(ANTS_CONTRACT_ADDRESS)})</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#D94E28]" />
                    <span>Copy Contract ({formatContractShort(ANTS_CONTRACT_ADDRESS)})</span>
                  </>
                )}
              </button>
            </div>
          </nav>
        )}
      </header>
    </div>
  );
};
