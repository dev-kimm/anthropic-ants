import React, { useState } from 'react';
import { Calculator, Award, Download, ArrowUpRight, UserCheck } from 'lucide-react';
import {
  ColonyMetrics,
  MARKET_CAP_MILESTONES,
  ANTS_LOGO_URL,
  calculateColonyWealth,
  formatCompactUsd,
  formatFullUsd,
  sliderPositionToMarketCap,
  marketCapToSliderPosition,
  buildExecutiveShareUrl,
} from '../utils/antsLogic';
import { downloadExecutivePassPng } from '../utils/executivePass';

interface WealthEgoCalculatorProps {
  metrics: ColonyMetrics;
  onNotify?: (message: string) => void;
}

const TOKEN_PRESETS = [
  { label: '250K $ANTS', value: 250_000 },
  { label: '1M $ANTS', value: 1_000_000 },
  { label: '5M $ANTS', value: 5_000_000 },
  { label: '15M $ANTS', value: 15_000_000 },
];

const USD_PRESETS = [
  { label: '$100', value: 100 },
  { label: '$500', value: 500 },
  { label: '$2,500', value: 2500 },
  { label: '$10,000', value: 10000 },
];

const RANK_LADDER_LABELS = [
  'Mailroom Larva',
  'Junior Analyst',
  'Hedge Fund Thorax',
  'MD Mandible',
  'Queen Pin',
];

export const WealthEgoCalculator: React.FC<WealthEgoCalculatorProps> = ({
  metrics,
  onNotify,
}) => {
  const [inputMode, setInputMode] = useState<'tokens' | 'usd'>('tokens');
  const [inputValue, setInputValue] = useState<number>(2_000_000);
  const [targetMarketCap, setTargetMarketCap] = useState<number>(50_000_000);
  const [associateHandle, setAssociateHandle] = useState<string>('');
  const [isExporting, setIsExporting] = useState<boolean>(false);

  const projection = calculateColonyWealth({
    inputMode,
    inputValue,
    currentMarketCap: metrics.marketCap,
    currentPriceUsd: metrics.priceUsd,
    targetMarketCap,
  });

  const sliderPos = marketCapToSliderPosition(targetMarketCap);
  const sliderFillPct = Math.round((sliderPos / 1000) * 100);

  const handleModeSwitch = (mode: 'tokens' | 'usd') => {
    if (mode === inputMode) return;
    if (mode === 'usd') {
      setInputValue(Math.max(50, Math.round(projection.currentValueUsd)));
    } else {
      setInputValue(Math.max(100_000, Math.round(projection.tokenCount)));
    }
    setInputMode(mode);
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const pos = Number(e.target.value);
    setTargetMarketCap(sliderPositionToMarketCap(pos));
  };

  const handleDownloadPass = async () => {
    setIsExporting(true);
    try {
      const ok = await downloadExecutivePassPng({
        handle: associateHandle || '@ColonyAssociate',
        targetMarketCap,
        projection,
      });
      if (ok && onNotify) {
        onNotify('Executive Pass Exported (PNG)');
      }
    } finally {
      setIsExporting(false);
    }
  };

  const shareUrl = buildExecutiveShareUrl({
    handle: associateHandle || '@ColonyAssociate',
    corporateTitle: projection.corporateRank.title,
    projectedValueUsd: projection.projectedValueUsd,
    targetMarketCap,
  });

  return (
    <section
      id="calculator"
      className="py-14 sm:py-16 lg:py-24 bg-[#F8F6F0] border-b border-[#0B132B]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10 sm:mb-12">
          <div>
            <p className="text-xs font-mono-num uppercase tracking-widest text-[#D94E28] font-semibold">
              03. COMPENSATION &amp; HIERARCHY SIMULATOR
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="font-display font-extrabold text-3xl sm:text-5xl text-[#0B132B] mt-2"
            >
              Colony Wealth &amp; Ego Calculator
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#0B132B]/75 max-w-md">
            Model your $ANTS position along a logarithmic Wall Street valuation
            curve, earn your corporate rank, and export your Executive Floor Pass.
          </p>
        </div>

        {/* Main Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Panel: Interactive Controls */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-5 sm:p-8 border border-[#0B132B]/15 flex flex-col justify-between space-y-7">
            {/* Step 1: Holdings Input */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <label
                  htmlFor="colony-holdings-input"
                  className="text-xs font-mono-num font-bold uppercase tracking-wider text-[#0B132B]"
                >
                  1. YOUR COLONY POSITION ({inputMode === 'tokens' ? '$ANTS TOKENS' : 'USD ENTRY'})
                </label>

                {/* Interactive Mode Toggle */}
                <div className="inline-flex p-1 rounded-lg bg-[#F8F6F0] border border-[#0B132B]/15">
                  <button
                    type="button"
                    onClick={() => handleModeSwitch('tokens')}
                    className={`px-3 py-1.5 rounded-md text-xs font-mono-num font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      inputMode === 'tokens'
                        ? 'bg-[#0B132B] text-white'
                        : 'text-[#0B132B]/70 hover:text-[#0B132B]'
                    }`}
                  >
                    $ANTS Holdings
                  </button>
                  <button
                    type="button"
                    onClick={() => handleModeSwitch('usd')}
                    className={`px-3 py-1.5 rounded-md text-xs font-mono-num font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      inputMode === 'usd'
                        ? 'bg-[#0B132B] text-white'
                        : 'text-[#0B132B]/70 hover:text-[#0B132B]'
                    }`}
                  >
                    USD Entry
                  </button>
                </div>
              </div>

              <div className="relative">
                <input
                  id="colony-holdings-input"
                  type="number"
                  min={0}
                  step={inputMode === 'tokens' ? 50000 : 50}
                  value={inputValue}
                  onChange={(e) => setInputValue(Math.max(0, Number(e.target.value)))}
                  className="w-full px-4 py-3.5 pr-16 rounded-xl bg-[#F8F6F0] border border-[#0B132B]/25 focus:border-[#0B132B] focus:outline-none font-mono-num font-bold text-xl sm:text-2xl text-[#0B132B]"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 font-mono-num text-xs font-bold text-[#0B132B]/60">
                  {inputMode === 'tokens' ? '$ANTS' : 'USD'}
                </span>
              </div>

              {/* Quick Position Presets */}
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 mt-3">
                {(inputMode === 'tokens' ? TOKEN_PRESETS : USD_PRESETS).map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setInputValue(preset.value)}
                    className={`px-3 py-2 rounded-lg text-xs font-mono-num font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                      inputValue === preset.value
                        ? 'bg-[#D94E28] text-white border-[#D94E28]'
                        : 'bg-[#F8F6F0] text-[#0B132B] border-[#0B132B]/15 hover:border-[#0B132B]'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Logarithmic Target Market Cap Slider & Milestones */}
            <div className="pt-6 border-t border-[#0B132B]/10">
              <div className="flex items-baseline justify-between gap-2 mb-3">
                <label
                  htmlFor="target-mcap-slider"
                  className="text-xs font-mono-num font-bold uppercase tracking-wider text-[#0B132B]"
                >
                  2. TARGET MARKET CAP (LOG SCALE)
                </label>
                <span
                  data-testid="calculator-target-mcap"
                  className="font-mono-num font-extrabold text-xl sm:text-2xl text-[#1D4ED8]"
                >
                  {formatCompactUsd(targetMarketCap)}
                </span>
              </div>

              <div className="py-2">
                <input
                  id="target-mcap-slider"
                  type="range"
                  min={0}
                  max={1000}
                  step={1}
                  value={sliderPos}
                  onChange={handleSliderChange}
                  aria-label="Target Market Cap Logarithmic Slider"
                  style={{
                    background: `linear-gradient(to right, #D94E28 0%, #D94E28 ${sliderFillPct}%, rgba(11,19,43,0.14) ${sliderFillPct}%, rgba(11,19,43,0.14) 100%)`,
                  }}
                  className="ants-range w-full h-2.5 rounded-full cursor-pointer"
                />
              </div>

              {/* Milestone Quick Buttons ($1M, $10M, $50M, $100M, $1B Ant Group IPO) */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mt-3">
                {MARKET_CAP_MILESTONES.map((milestone) => {
                  const isActive = targetMarketCap === milestone.value;
                  return (
                    <button
                      key={milestone.label}
                      type="button"
                      onClick={() => setTargetMarketCap(milestone.value)}
                      className={`p-2.5 rounded-xl border text-left transition-transform duration-75 active:scale-[0.98] cursor-pointer ${
                        isActive
                          ? 'bg-[#0B132B] text-[#F8F6F0] border-[#0B132B] shadow-xs'
                          : 'bg-[#F8F6F0] text-[#0B132B] border-[#0B132B]/15 hover:border-[#0B132B]/45'
                      }`}
                    >
                      <div className="font-mono-num font-bold text-sm">
                        {milestone.label}
                      </div>
                      <div
                        className={`text-[11px] truncate mt-0.5 ${
                          isActive ? 'text-[#F8F6F0]/80' : 'text-[#0B132B]/65'
                        }`}
                      >
                        {milestone.sublabel}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Executive Handle Personalization */}
            <div className="pt-6 border-t border-[#0B132B]/10">
              <label
                htmlFor="associate-handle-input"
                className="flex items-center gap-1.5 text-xs font-mono-num font-bold uppercase tracking-wider text-[#0B132B] mb-2.5"
              >
                <UserCheck className="w-3.5 h-3.5 text-[#D94E28]" />
                <span>3. PERSONALIZE YOUR EXECUTIVE PASS (OPTIONAL)</span>
              </label>
              <input
                id="associate-handle-input"
                type="text"
                maxLength={28}
                placeholder="@WallStAnt"
                value={associateHandle}
                onChange={(e) => setAssociateHandle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F6F0] border border-[#0B132B]/20 focus:border-[#0B132B] focus:outline-none font-mono-num text-sm text-[#0B132B]"
              />
            </div>

            {/* Bottom Summary Footnote */}
            <div className="pt-4 border-t border-[#0B132B]/10 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs font-mono-num text-[#0B132B]/65">
              <span>
                HOLDING: {Math.round(projection.tokenCount).toLocaleString('en-US')} $ANTS (
                {projection.percentSupply.toFixed(3)}% SUPPLY)
              </span>
              <span>IMPLIED PRICE: ${projection.targetPriceUsd.toFixed(4)}</span>
            </div>
          </div>

          {/* Right Panel: Projected Portfolio Value & Official Corporate Title Card */}
          <div className="lg:col-span-5 bg-pinstripe-navy text-[#F8F6F0] rounded-2xl p-6 sm:p-8 border border-[#0B132B] flex flex-col justify-between shadow-lg">
            <div>
              <div className="flex items-center justify-between text-xs font-mono-num text-[#F8F6F0]/65 pb-4 border-b border-white/15">
                <span>EXECUTIVE COMPENSATION STATEMENT</span>
                <Calculator className="w-4 h-4 text-[#D94E28]" />
              </div>

              {/* Projected Portfolio Value */}
              <div className="mt-6">
                <div className="text-xs font-mono-num text-[#F8F6F0]/70">
                  PROJECTED PORTFOLIO VALUE
                </div>
                <div
                  data-testid="projected-portfolio-value"
                  className="font-mono-num font-extrabold text-3xl sm:text-5xl text-[#10B981] mt-1 tracking-tight break-words"
                >
                  {formatFullUsd(projection.projectedValueUsd)}
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono-num">
                  <span className="text-[#F8F6F0]/80">
                    CURRENT: {formatFullUsd(projection.currentValueUsd)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#D94E28] font-bold">
                    {projection.multiplier.toFixed(1)}x MULTIPLE
                  </span>
                </div>
              </div>

              {/* Assigned Ant Corporate Title Credential Card */}
              <div className="mt-7 p-5 rounded-xl bg-white/5 border border-white/15">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono-num text-[#D94E28]">
                      <Award className="w-3.5 h-3.5 shrink-0" />
                      <span>BADGE {projection.corporateRank.badgeCode}</span>
                      {associateHandle.trim() && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span
                            data-testid="credential-handle-display"
                            className="text-white truncate"
                          >
                            {associateHandle.trim()}
                          </span>
                        </>
                      )}
                    </div>

                    <div
                      data-testid="assigned-corporate-title"
                      className="font-display font-extrabold text-2xl sm:text-[26px] text-white mt-1 leading-tight"
                    >
                      {projection.corporateRank.title}
                    </div>
                  </div>

                  <img
                    src={ANTS_LOGO_URL}
                    alt="Colony Executive Seal"
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-lg object-cover border border-white/20 shrink-0"
                  />
                </div>

                <div className="text-xs font-mono-num text-[#F8F6F0]/75 mt-1.5">
                  {projection.corporateRank.department}
                </div>

                <div className="mt-4 pt-4 border-t border-white/10 space-y-2 text-xs">
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-mono-num text-[#F8F6F0]/60 shrink-0">
                      PERKS:
                    </span>
                    <span className="text-right text-[#F8F6F0]/90">
                      {projection.corporateRank.perks}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono-num text-[#F8F6F0]/60">EGO RATING:</span>
                    <span className="font-mono-num font-bold text-[#10B981] text-right">
                      {projection.corporateRank.egoRating}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Hierarchy Ladder + Export/Share Actions */}
            <div className="mt-7 pt-5 border-t border-white/15 space-y-5">
              <div>
                <div className="flex items-center justify-between text-[11px] font-mono-num text-[#F8F6F0]/60 mb-2">
                  <span>CORPORATE LADDER</span>
                  <span>
                    TIER {projection.corporateRank.tierIndex + 1} / 5 ·{' '}
                    {RANK_LADDER_LABELS[projection.corporateRank.tierIndex].toUpperCase()}
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-1.5">
                  {RANK_LADDER_LABELS.map((label, step) => (
                    <div
                      key={label}
                      title={label}
                      className={`h-2 rounded-sm transition-colors ${
                        step <= projection.corporateRank.tierIndex
                          ? 'bg-[#D94E28]'
                          : 'bg-white/15'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Action Buttons: Download PNG Credential + Flex on X */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleDownloadPass}
                  disabled={isExporting}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-mono-num font-bold bg-[#D94E28] hover:bg-[#B83D1B] text-white transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{isExporting ? 'Generating...' : 'Download Pass PNG'}</span>
                </button>

                <a
                  href={shareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-mono-num font-bold bg-white/10 hover:bg-white/18 text-white border border-white/20 transition-colors whitespace-nowrap"
                >
                  <span>Share Rank on X</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
