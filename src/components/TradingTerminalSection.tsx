import React, { useState } from 'react';
import {
  ExternalLink,
  Copy,
  Check,
  RefreshCw,
  Terminal,
  Sun,
  Moon,
  Maximize2,
  Minimize2,
  ListOrdered,
} from 'lucide-react';
import {
  ANTS_CONTRACT_ADDRESS,
  ANTS_PAIR_ADDRESS,
  DEXSCREENER_PAIR_URL,
  ColonyMetrics,
  buildDexScreenerEmbedUrl,
  estimateSolSwap,
  formatCompactTokens,
  formatContractShort,
  formatFullUsd,
} from '../utils/antsLogic';

interface TradingTerminalSectionProps {
  metrics: ColonyMetrics;
  copiedCA: boolean;
  onCopyCA: () => void;
}

const SOL_PRESETS = [0.5, 1, 5, 10];

export const TradingTerminalSection: React.FC<TradingTerminalSectionProps> = ({
  metrics,
  copiedCA,
  onCopyCA,
}) => {
  const [iframeKey, setIframeKey] = useState(0);
  const [chartTheme, setChartTheme] = useState<'dark' | 'light'>('dark');
  const [showTrades, setShowTrades] = useState<boolean>(false);
  const [expanded, setExpanded] = useState<boolean>(false);
  const [selectedSol, setSelectedSol] = useState<number>(1);

  const embedUrl = buildDexScreenerEmbedUrl({
    theme: chartTheme,
    showTrades,
  });

  const swapEstimate = estimateSolSwap(selectedSol, metrics);

  return (
    <section
      id="chart"
      className="py-14 sm:py-16 lg:py-24 bg-pinstripe-navy text-[#F8F6F0] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 sm:mb-10">
          <div>
            <p className="text-xs font-mono-num uppercase tracking-widest text-[#D94E28] font-semibold">
              04. INSTITUTIONAL BLOOMBERG / DEX TERMINAL
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="font-display font-extrabold text-3xl sm:text-5xl text-[#F8F6F0] mt-2"
            >
              Live PumpSwap Orderbook &amp; Chart
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={onCopyCA}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg text-xs font-mono-num font-semibold bg-white/10 hover:bg-white/15 text-[#F8F6F0] border border-white/15 transition-colors cursor-pointer whitespace-nowrap"
            >
              {copiedCA ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#10B981]" />
                  <span>CA Copied ({formatContractShort(ANTS_CONTRACT_ADDRESS)})</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#D94E28]" />
                  <span>Copy CA ({formatContractShort(ANTS_CONTRACT_ADDRESS)})</span>
                </>
              )}
            </button>

            <a
              href={DEXSCREENER_PAIR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-mono-num font-bold bg-[#D94E28] hover:bg-[#B83D1B] text-white transition-colors whitespace-nowrap"
            >
              <span>Open Full DEX Screener</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Institutional Terminal Window Frame */}
        <div className="rounded-2xl bg-[#060B19] border border-white/15 shadow-2xl overflow-hidden">
          {/* Terminal Interactive Toolbar */}
          <div className="px-4 py-3 bg-[#0B132B] border-b border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono-num">
            <div className="flex items-center gap-2.5">
              <Terminal className="w-4 h-4 text-[#D94E28] shrink-0" />
              <span className="font-bold text-[#F8F6F0]">
                TERMINAL · ANTS-SOL · PUMPSWAP
              </span>
              <span className="hidden md:inline text-[#F8F6F0]/50">
                PAIR: {ANTS_PAIR_ADDRESS.slice(0, 8)}...{ANTS_PAIR_ADDRESS.slice(-6)}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                aria-pressed={showTrades}
                onClick={() => setShowTrades((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                  showTrades
                    ? 'bg-[#D94E28] border-[#D94E28] text-white font-bold'
                    : 'bg-white/5 border-white/15 text-[#F8F6F0]/80 hover:text-white'
                }`}
              >
                <ListOrdered className="w-3.5 h-3.5" />
                <span>{showTrades ? 'Trades On' : 'Show Trades'}</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setChartTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
                }
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white/5 border border-white/15 text-[#F8F6F0]/80 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                {chartTheme === 'dark' ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-[#F8F6F0]" />
                    <span>Light Chart</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-[#F8F6F0]" />
                    <span>Dark Chart</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white/5 border border-white/15 text-[#F8F6F0]/80 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                {expanded ? (
                  <>
                    <Minimize2 className="w-3.5 h-3.5" />
                    <span>Compact</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Expand</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setIframeKey((prev) => prev + 1)}
                aria-label="Reload DEX Screener Terminal"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white/5 border border-white/15 text-[#F8F6F0]/80 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Reload</span>
              </button>
            </div>
          </div>

          {/* Embedded DEX Screener Iframe */}
          <div
            className={`relative w-full bg-[#060B19] transition-all duration-300 ${
              expanded ? 'h-[560px] sm:h-[740px]' : 'h-[430px] sm:h-[560px]'
            }`}
          >
            <iframe
              key={`${iframeKey}-${chartTheme}-${showTrades}`}
              data-testid="dexscreener-iframe"
              src={embedUrl}
              title="Anthropic ($ANTS) Live DEX Screener Trading Chart"
              className="w-full h-full border-0"
              allow="clipboard-write"
              loading="lazy"
            />
          </div>

          {/* Live Quick SOL-to-$ANTS Desk Estimator Footer */}
          <div className="px-4 py-3.5 bg-[#0B132B] border-t border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs font-mono-num">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[#F8F6F0]/60">QUICK DESK QUOTE:</span>
              {SOL_PRESETS.map((sol) => (
                <button
                  key={sol}
                  type="button"
                  onClick={() => setSelectedSol(sol)}
                  className={`px-2.5 py-1 rounded-md border transition-colors cursor-pointer ${
                    selectedSol === sol
                      ? 'bg-[#D94E28] border-[#D94E28] text-white font-bold'
                      : 'bg-white/5 border-white/15 text-[#F8F6F0]/80 hover:text-white'
                  }`}
                >
                  {sol} SOL
                </button>
              ))}
            </div>

            <div
              data-testid="quick-swap-quote"
              className="flex flex-wrap items-center gap-2 text-[#F8F6F0]"
            >
              <span className="text-[#F8F6F0]/65">
                {selectedSol} SOL ({formatFullUsd(swapEstimate.usdValue)}) ≈
              </span>
              <span className="font-bold text-[#10B981]">
                {formatCompactTokens(swapEstimate.antsReceived)} $ANTS
              </span>
              <span className="text-[#F8F6F0]/45 hidden sm:inline">· 0% TAX</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
