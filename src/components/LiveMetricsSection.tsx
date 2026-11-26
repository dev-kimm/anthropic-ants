import React, { useState } from 'react';
import { RefreshCw, Lock, TrendingUp, Activity, DollarSign, Layers } from 'lucide-react';
import {
  ColonyMetrics,
  MetricTimeframe,
  calculateBuySellRatio,
  formatCompactUsd,
  getInstitutionalRatios,
} from '../utils/antsLogic';

interface LiveMetricsSectionProps {
  metrics: ColonyMetrics;
  isRefreshing: boolean;
  secondsUntilRefresh: number;
  syncVersion: number;
  onManualRefresh: () => void;
}

const TIMEFRAME_OPTIONS: { key: MetricTimeframe; label: string }[] = [
  { key: 'm5', label: '5M' },
  { key: 'h1', label: '1H' },
  { key: 'h6', label: '6H' },
  { key: 'h24', label: '24H' },
];

export const LiveMetricsSection: React.FC<LiveMetricsSectionProps> = ({
  metrics,
  isRefreshing,
  secondsUntilRefresh,
  syncVersion,
  onManualRefresh,
}) => {
  const [timeframe, setTimeframe] = useState<MetricTimeframe>('h24');

  const activeStats = metrics.timeframes[timeframe];
  const { totalTxns, buyPercent, sellPercent, netOrderFlow } = calculateBuySellRatio(
    activeStats.buys,
    activeStats.sells
  );
  const ratios = getInstitutionalRatios(metrics);
  const activeTfLabel = TIMEFRAME_OPTIONS.find((t) => t.key === timeframe)?.label || '24H';

  return (
    <section
      id="metrics"
      className="py-14 sm:py-16 lg:py-22 bg-[#F8F6F0] border-b border-[#0B132B]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Multi-Timeframe Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-7 mb-8 border-b border-[#0B132B]/15">
          <div>
            <p className="text-xs font-mono-num uppercase tracking-widest text-[#D94E28] font-semibold">
              01. QUARTERLY EARNINGS &amp; ON-CHAIN TELEMETRY
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="font-display font-extrabold text-3xl sm:text-4xl text-[#0B132B] mt-1.5"
            >
              Live Colony Balance Sheet
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Multi-Timeframe Segmented Control */}
            <div
              role="group"
              aria-label="Metrics Timeframe Filter"
              className="inline-flex p-1 rounded-lg bg-white border border-[#0B132B]/15"
            >
              {TIMEFRAME_OPTIONS.map((opt) => {
                const isSelected = timeframe === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setTimeframe(opt.key)}
                    className={`px-3 py-1.5 rounded-md text-xs font-mono-num font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#0B132B] text-[#F8F6F0]'
                        : 'text-[#0B132B]/70 hover:text-[#0B132B]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onManualRefresh}
              disabled={isRefreshing}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#0B132B]/20 hover:border-[#0B132B] text-xs font-mono-num font-semibold text-[#0B132B] transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-[#D94E28]' : ''}`}
              />
              <span>Refresh ({secondsUntilRefresh}s)</span>
            </button>
          </div>
        </div>

        {/* 4-Column Institutional Quarterly Earnings Report Cards */}
        <div
          key={syncVersion}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 animate-tick-flash"
        >
          {/* Card 1: Price USD & SOL Price */}
          <article className="bg-white rounded-xl p-6 border border-[#0B132B]/15 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-mono-num text-[#0B132B]/60 mb-3">
                <span>01 / SPOT VALUATION</span>
                <DollarSign className="w-4 h-4 text-[#D94E28]" />
              </div>
              <div
                data-testid="metric-price-usd"
                className="font-mono-num font-bold text-2xl sm:text-3xl text-[#0B132B]"
              >
                ${metrics.priceUsd.toFixed(6)}
              </div>
              <p className="font-mono-num text-xs text-[#0B132B]/70 mt-1.5">
                {metrics.priceNative.toFixed(8)} SOL per $ANTS
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#0B132B]/10 flex items-center justify-between text-xs font-mono-num">
              <span className="text-[#0B132B]/60">{activeTfLabel} DELTA</span>
              <span
                data-testid="metric-price-delta"
                className={`font-bold ${
                  activeStats.priceChangePct >= 0 ? 'text-[#10B981]' : 'text-[#D94E28]'
                }`}
              >
                {activeStats.priceChangePct >= 0 ? '+' : ''}
                {activeStats.priceChangePct.toFixed(2)}%
              </span>
            </div>
          </article>

          {/* Card 2: Market Cap / FDV */}
          <article className="bg-white rounded-xl p-6 border border-[#0B132B]/15 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-mono-num text-[#0B132B]/60 mb-3">
                <span>02 / MARKET CAP &amp; FDV</span>
                <TrendingUp className="w-4 h-4 text-[#1D4ED8]" />
              </div>
              <div
                data-testid="metric-market-cap"
                className="font-mono-num font-bold text-2xl sm:text-3xl text-[#0B132B]"
              >
                {formatCompactUsd(metrics.marketCap)}
              </div>
              <p className="font-mono-num text-xs text-[#0B132B]/70 mt-1.5">
                FDV: {formatCompactUsd(metrics.fdv)} · 1B Supply
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#0B132B]/10 flex items-center justify-between text-xs font-mono-num">
              <span className="text-[#0B132B]/60">24H TURNOVER</span>
              <span className="font-bold text-[#0B132B]">
                {ratios.turnover24hPct.toFixed(1)}% OF MCAP
              </span>
            </div>
          </article>

          {/* Card 3: Liquidity Pool Status */}
          <article className="bg-white rounded-xl p-6 border border-[#0B132B]/15 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-mono-num text-[#0B132B]/60 mb-3">
                <span>03 / LIQUIDITY VAULT</span>
                <Layers className="w-4 h-4 text-[#10B981]" />
              </div>
              <div
                data-testid="metric-liquidity"
                className="font-mono-num font-bold text-2xl sm:text-3xl text-[#0B132B]"
              >
                {formatCompactUsd(metrics.liquidityUsd)}
              </div>
              <p className="font-mono-num text-xs text-[#0B132B]/70 mt-1.5">
                LP Depth: {ratios.liquidityToMcapPct.toFixed(1)}% of Market Cap
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#0B132B]/10 flex items-center justify-between text-xs font-mono-num">
              <span className="text-[#0B132B]/60">LP STATUS</span>
              <span className="inline-flex items-center gap-1 font-bold text-[#10B981]">
                <Lock className="w-3.5 h-3.5" />
                <span>LOCKED &amp; BURNED</span>
              </span>
            </div>
          </article>

          {/* Card 4: Dynamic Timeframe Volume & Buy/Sell Pressure Progress Bar */}
          <article className="bg-white rounded-xl p-6 border border-[#0B132B]/15 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-mono-num text-[#0B132B]/60 mb-3">
                <span>04 / {activeTfLabel} VOLUME &amp; FLOW</span>
                <Activity className="w-4 h-4 text-[#D94E28]" />
              </div>
              <div
                data-testid="metric-volume"
                className="font-mono-num font-bold text-2xl sm:text-3xl text-[#0B132B]"
              >
                {formatCompactUsd(activeStats.volumeUsd)}
              </div>
              <p className="font-mono-num text-xs text-[#0B132B]/70 mt-1.5">
                {totalTxns.toLocaleString('en-US')} Txns ·{' '}
                <span className={netOrderFlow >= 0 ? 'text-[#10B981] font-semibold' : 'text-[#D94E28] font-semibold'}>
                  {netOrderFlow >= 0 ? `+${netOrderFlow.toLocaleString('en-US')}` : netOrderFlow.toLocaleString('en-US')} Net
                </span>
              </p>
            </div>

            <div className="mt-5 pt-3 border-t border-[#0B132B]/10">
              <div className="flex items-center justify-between text-[11px] font-mono-num mb-1.5">
                <span className="text-[#10B981] font-bold">
                  BUYS {buyPercent}% ({activeStats.buys.toLocaleString('en-US')})
                </span>
                <span className="text-[#D94E28] font-bold">
                  SELLS {sellPercent}% ({activeStats.sells.toLocaleString('en-US')})
                </span>
              </div>
              <div
                role="progressbar"
                aria-valuenow={buyPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${activeTfLabel} Buy Pressure Percentage`}
                className="w-full h-2.5 rounded-full bg-[#D94E28]/25 overflow-hidden flex"
              >
                <div
                  style={{ width: `${buyPercent}%` }}
                  className="h-full bg-[#10B981] transition-all duration-300"
                />
              </div>
            </div>
          </article>
        </div>

        {/* Institutional Filing Footnote Strip */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono-num text-[#0B132B]/65">
          <div className="flex flex-wrap items-center gap-2">
            <span>SOURCE: {metrics.isLive ? 'DEX SCREENER MAINNET API' : 'VERIFIED SNAPSHOT'}</span>
            <span aria-hidden="true">·</span>
            <span>IMPLIED SOL: ${ratios.impliedSolUsd.toFixed(2)}</span>
          </div>
          <div>LAST AUDIT: {metrics.lastUpdated}</div>
        </div>
      </div>
    </section>
  );
};
