import React, { useState, useEffect } from 'react';
import { Copy, Check, ArrowUpRight, BarChart3, Briefcase, Maximize2, X } from 'lucide-react';
import {
  ANTS_CONTRACT_ADDRESS,
  PUMPSWAP_BUY_URL,
  TWITTER_URL,
  ColonyMetrics,
  formatCompactUsd,
} from '../utils/antsLogic';

interface HeroSectionProps {
  metrics: ColonyMetrics;
  copiedCA: boolean;
  onCopyCA: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  metrics,
  copiedCA,
  onCopyCA,
}) => {
  const [imageError, setImageError] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxOpen]);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-marble-cream border-b border-[#0B132B]/15 pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-12 lg:pb-20"
    >
      {/* Subtle Neoclassical Architectural Fluting Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-6 w-px bg-[#0B132B]/8 hidden xl:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-6 w-px bg-[#0B132B]/8 hidden xl:block"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Institutional Kicker Metadata (Unboxed, Zero-Pill Compliance) */}
        <div className="flex flex-wrap items-center justify-between gap-y-2 gap-x-4 pb-5 mb-7 border-b border-[#0B132B]/12 text-[11px] sm:text-xs font-mono-num text-[#0B132B]/70">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold text-[#D94E28]">MEMORANDUM NO. 01-ANTS</span>
            <span aria-hidden="true">·</span>
            <span>SOLANA INSTITUTIONAL DESK</span>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <span className="hidden sm:inline">PUMPSWAP (VIA PUMP.FUN)</span>
          </div>
          <div className="flex items-center gap-2">
            <span>PAIR: $ANTS / SOL</span>
            <span aria-hidden="true">/</span>
            <span className="text-[#10B981] font-bold">
              {metrics.priceChange24h >= 0 ? '+' : ''}
              {metrics.priceChange24h.toFixed(1)}% 24H
            </span>
          </div>
        </div>

        {/* Main Hero Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Typography, Narrative & Interactive CA Bar */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            <p className="font-editorial italic text-base sm:text-xl text-[#1D4ED8] font-semibold">
              “As Anthropic eyes Wall Street, Ant Group dons a suit.”
            </p>

            <h1
              style={{ textWrap: 'balance' }}
              className="font-display font-extrabold text-[clamp(2.35rem,4.5vw,3.95rem)] leading-[0.98] tracking-tight text-[#0B132B]"
            >
              TINY ANTS.{' '}
              <span className="block text-[#D94E28] mt-1">
                MASSIVE EGOS.
              </span>
            </h1>

            <p className="text-sm sm:text-lg text-[#0B132B]/80 leading-relaxed max-w-xl">
              As Anthropic eyes Wall Street, Ant Group dons a suit. Welcome to the
              most over-leveraged, sharply dressed colony on Solana—where 100x body
              weight in leverage meets bespoke navy pinstripes.
            </p>

            {/* Interactive Contract Address (CA) Bar */}
            <div className="bg-[#0B132B] text-[#F8F6F0] p-3.5 sm:p-4 rounded-xl border border-[#0B132B] shadow-md">
              <div className="flex items-center justify-between gap-2 text-[10px] sm:text-[11px] font-mono-num text-[#F8F6F0]/70 mb-2">
                <span>OFFICIAL SOLANA CONTRACT ADDRESS (CA)</span>
                <span className="text-[#10B981] shrink-0">VERIFIED PUMPSWAP</span>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-3 bg-white/5 border border-white/15 rounded-lg px-3 py-2.5">
                <code
                  data-testid="contract-address-display"
                  title={ANTS_CONTRACT_ADDRESS}
                  className="font-mono-num text-[11px] sm:text-xs text-[#F8F6F0] truncate select-all"
                >
                  {ANTS_CONTRACT_ADDRESS}
                </code>
                <button
                  type="button"
                  onClick={onCopyCA}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 sm:py-2 rounded-md text-xs font-mono-num font-bold bg-[#D94E28] hover:bg-[#B83D1B] text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {copiedCA ? (
                    <>
                      <Check className="w-4 h-4 text-white" />
                      <span>Copied! (Vbj43...pump)</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy to Clipboard</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Primary CTAs — Single Clean Row on Desktop, Full-Width Friendly on Mobile */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
              <a
                href={PUMPSWAP_BUY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-bold text-white bg-[#D94E28] hover:bg-[#B83D1B] transition-colors shadow-sm whitespace-nowrap shrink-0"
              >
                <Briefcase className="w-4 h-4" />
                <span>Buy on PumpSwap</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#chart"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-bold text-[#0B132B] bg-white hover:bg-[#0B132B] hover:text-white border border-[#0B132B]/25 transition-colors whitespace-nowrap shrink-0"
              >
                <BarChart3 className="w-4 h-4 text-[#1D4ED8]" />
                <span>View Live Chart</span>
              </a>

              <a
                href={TWITTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-3 rounded-lg text-sm font-semibold text-[#0B132B]/80 hover:text-[#0B132B] border border-[#0B132B]/15 hover:border-[#0B132B]/40 bg-white/60 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Follow on X</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Framed Neoclassical Showcase for $ANTS Hero Banner */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl bg-[#0B132B] p-3 sm:p-4 border border-[#0B132B] shadow-xl animate-hero-float">
              {/* Top Archival Frame Header */}
              <div className="flex items-center justify-between px-2 pb-2.5 mb-2.5 border-b border-white/10 text-[10px] sm:text-[11px] font-mono-num text-[#F8F6F0]/75">
                <span>EXHIBIT A · WALL STREET COLONY MARCH</span>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Inspect full size Wall Street Colony banner"
                  className="inline-flex items-center gap-1 text-[#F8F6F0]/80 hover:text-white transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-3 h-3" />
                  <span className="hidden sm:inline">Inspect</span>
                </button>
              </div>

              {/* Hero Banner Image with Exact 3:1 Aspect Ratio & Zero-Broken-Image Fallback */}
              <div className="relative overflow-hidden rounded-xl bg-[#EDE9DF] aspect-[3/1] flex items-center justify-center border border-white/15 group">
                {!imageError ? (
                  <img
                    src="/assets/aistudio/ants-hero-banner.jpg"
                    alt="ANTS — Tiny Ants. Massive Egos. Anthropomorphic red ants in tailored navy pinstripe suits, blue ties, and A\ fedoras marching up Wall Street marble steps with leather briefcases."
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-contain bg-[#EDE9DF] transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="w-full h-full bg-pinstripe-navy flex flex-col items-center justify-center p-6 text-center text-[#F8F6F0]">
                    <span className="font-display font-extrabold text-3xl tracking-tight text-[#D94E28]">
                      ANTS · $ANTS
                    </span>
                    <span className="font-mono-num text-xs mt-1 text-[#F8F6F0]/80">
                      TINY ANTS. MASSIVE EGOS. · WALL STREET COLONY
                    </span>
                  </div>
                )}
              </div>

              {/* Bottom Institutional Plaque */}
              <div className="mt-3 pt-2.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs text-[#F8F6F0]/80 px-2">
                <span className="font-editorial italic">
                  Fig. 1 — Executive ants ascending the Exchange steps at market open.
                </span>
                <span className="font-mono-num text-[10px] sm:text-[11px] text-[#10B981]">
                  28 WALL ST · NEW YORK
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Institutional Quick-Glance Strip Below Hero Split */}
        <div className="mt-10 lg:mt-14 pt-6 border-t border-[#0B132B]/15 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 font-mono-num">
          <div>
            <div className="text-[11px] text-[#0B132B]/60">LIVE SPOT PRICE</div>
            <div className="text-lg sm:text-xl font-bold text-[#0B132B] mt-0.5">
              ${metrics.priceUsd.toFixed(6)}
            </div>
          </div>
          <div>
            <div className="text-[11px] text-[#0B132B]/60">MARKET CAP / FDV</div>
            <div className="text-lg sm:text-xl font-bold text-[#0B132B] mt-0.5">
              {formatCompactUsd(metrics.marketCap)}
            </div>
          </div>
          <div>
            <div className="text-[11px] text-[#0B132B]/60">24H TRADING VOLUME</div>
            <div className="text-lg sm:text-xl font-bold text-[#1D4ED8] mt-0.5">
              {formatCompactUsd(metrics.volume24h)}
            </div>
          </div>
          <div>
            <div className="text-[11px] text-[#0B132B]/60">LIQUIDITY VAULT</div>
            <div className="text-lg sm:text-xl font-bold text-[#10B981] mt-0.5">
              {formatCompactUsd(metrics.liquidityUsd)} · LOCKED
            </div>
          </div>
        </div>
      </div>

      {/* Archival Full-Screen Banner Inspection Dialog */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full Resolution Exhibit A Banner"
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-[#0B132B]/90 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-6xl w-full bg-[#0B132B] border border-white/20 rounded-2xl p-3 sm:p-5 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/15 text-xs font-mono-num text-[#F8F6F0]">
              <span>EXHIBIT A · HIGH-RESOLUTION ARCHIVAL PLATE</span>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close archival banner preview"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
                <span>Close</span>
              </button>
            </div>
            <img
              src="/assets/aistudio/ants-hero-banner.jpg"
              alt="ANTS — Tiny Ants. Massive Egos. Full resolution exhibition banner."
              referrerPolicy="no-referrer"
              className="w-full h-auto rounded-xl border border-white/15"
            />
          </div>
        </div>
      )}
    </section>
  );
};
