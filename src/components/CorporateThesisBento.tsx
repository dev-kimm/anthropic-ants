import React, { useState, useEffect } from 'react';
import { Flame, ShieldCheck, Briefcase, Award, RotateCcw } from 'lucide-react';
import { getEgoMeterStatus } from '../utils/antsLogic';

const ROADMAP_PHASES = [
  {
    phase: 'Phase 1',
    title: 'Put on the Suit',
    subtitle: 'Fair Launch on Pump.fun & PumpSwap Graduation',
    detail:
      'Discard thorax casualwear. Tailor 1,000,000,000 crisp navy pinstripe suits, press the A\\ fedoras, and graduate liquidity directly to PumpSwap.',
    metric: 'STATUS: COMPLETED',
    progressPct: 100,
  },
  {
    phase: 'Phase 2',
    title: 'March Up the Steps',
    subtitle: 'Colony Expansion & DEX Screener Trending',
    detail:
      'Form an unstoppable column of red ants carrying leather briefcases up the neoclassical marble steps of Lower Manhattan.',
    metric: 'STATUS: IN PROGRESS',
    progressPct: 65,
  },
  {
    phase: 'Phase 3',
    title: 'Ring the Opening Bell',
    subtitle: 'Institutional Meme Dominance & Tier-1 Listings',
    detail:
      'Stack 10,000 ants on each other’s shoulders to reach the NYSE podium button. Refuse to leave the podium until $ANTS hits $100M.',
    metric: 'TARGET: $50M–$100M MCAP',
    progressPct: 25,
  },
  {
    phase: 'Phase 4',
    title: 'Hostile Takeover of the Picnic',
    subtitle: 'Global Colony Sovereign Wealth Fund',
    detail:
      'Acquire every sugar cube, crumb, and liquidity pool from Wall Street to Silicon Valley. Establish the Ant Group IPO standard on Solana.',
    metric: 'TARGET: $1B ANT GROUP IPO',
    progressPct: 10,
  },
];

const EGO_STORAGE_KEY = 'ants_colony_ego_clicks_v2';

export const CorporateThesisBento: React.FC = () => {
  const [egoClicks, setEgoClicks] = useState<number>(() => {
    try {
      const saved = window.localStorage.getItem(EGO_STORAGE_KEY);
      const parsed = saved ? parseInt(saved, 10) : 0;
      return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
    } catch {
      return 0;
    }
  });
  const [activePhase, setActivePhase] = useState(1);
  const [burstCounter, setBurstCounter] = useState(0);

  useEffect(() => {
    try {
      window.localStorage.setItem(EGO_STORAGE_KEY, String(egoClicks));
    } catch {
      // Ignore storage quota errors in restricted frames
    }
  }, [egoClicks]);

  const egoStatus = getEgoMeterStatus(egoClicks);
  const gaugeFillPercent = Math.min(100, Math.round((egoStatus.level / 500) * 100));

  const handlePumpEgo = () => {
    setEgoClicks((prev) => prev + 1);
    setBurstCounter((prev) => prev + 1);
  };

  return (
    <section
      id="thesis"
      className="py-14 sm:py-16 lg:py-24 bg-[#F8F6F0] border-b border-[#0B132B]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mb-10 sm:mb-12">
          <p className="text-xs font-mono-num uppercase tracking-widest text-[#1D4ED8] font-semibold">
            02. THE CORPORATE THESIS &amp; COLONY DOCTRINE
          </p>
          <h2
            style={{ textWrap: 'balance' }}
            className="font-display font-extrabold text-3xl sm:text-5xl text-[#0B132B] mt-2 leading-tight"
          >
            Why Tiny Ants Run the Concrete Jungle
          </h2>
          <p className="text-sm sm:text-lg text-[#0B132B]/75 mt-3 leading-relaxed">
            While Silicon Valley labs file S-1 paperwork and Wall Street funds
            rebalance their bond yields, our colony put on bespoke suits and
            captured the Solana trading floor.
          </p>
        </div>

        {/* 4-Card Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Card 1: 100x Our Body Weight in Leverage */}
          <article className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-[#0B132B]/15 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-mono-num text-[#0B132B]/60 mb-4">
                <span>THESIS 01 · BIOLOGICAL LEVERAGE</span>
                <Briefcase className="w-4 h-4 text-[#D94E28]" />
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#0B132B]">
                01. 100x Our Body Weight in Leverage
              </h3>
              <p className="text-sm sm:text-base text-[#0B132B]/80 mt-3 leading-relaxed">
                Biologically, an ant lifts 50 to 100 times its own body weight
                before breakfast. Financially, a Wall Street ant in a double-breasted
                navy suit applies that exact same ratio to Solana liquidity. Individual
                ants are tiny; a coordinated colony of 10,000 suited degenerates moves
                markets.
              </p>
            </div>

            <div className="mt-7 pt-5 border-t border-[#0B132B]/10 grid grid-cols-3 gap-3 sm:gap-4 font-mono-num">
              <div>
                <div className="text-[10px] sm:text-xs text-[#0B132B]/60">WALL ST BANKER</div>
                <div className="text-base sm:text-xl font-bold text-[#0B132B] mt-0.5">
                  10x Margin
                </div>
              </div>
              <div>
                <div className="text-[10px] sm:text-xs text-[#0B132B]/60">FIELD WORKER</div>
                <div className="text-base sm:text-xl font-bold text-[#1D4ED8] mt-0.5">
                  50x Weight
                </div>
              </div>
              <div>
                <div className="text-[10px] sm:text-xs text-[#0B132B]/60">$ANTS EXEC</div>
                <div className="text-base sm:text-xl font-bold text-[#D94E28] mt-0.5">
                  100x Ego
                </div>
              </div>
            </div>
          </article>

          {/* Card 2: Tailored for Volatility */}
          <article className="lg:col-span-5 bg-pinstripe-navy text-[#F8F6F0] rounded-2xl p-6 sm:p-8 border border-[#0B132B] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-mono-num text-[#F8F6F0]/60 mb-4">
                <span>THESIS 02 · INSTITUTIONAL STRUCTURE</span>
                <ShieldCheck className="w-4 h-4 text-[#10B981]" />
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#F8F6F0]">
                02. Tailored for Volatility
              </h3>
              <p className="text-sm sm:text-base text-[#F8F6F0]/80 mt-3 leading-relaxed">
                No venture capital overhang, no private boardroom unlocks, and zero
                corporate bureaucracy. Every $ANTS token entered circulation via a
                transparent Pump.fun fair launch and trades cleanly on PumpSwap.
              </p>
            </div>

            <dl className="mt-7 pt-5 border-t border-white/15 grid grid-cols-2 gap-y-4 gap-x-6 font-mono-num text-xs">
              <div>
                <dt className="text-[#F8F6F0]/60">BUY / SELL TAX</dt>
                <dd className="text-base font-bold text-[#10B981] mt-0.5">0.00% / 0.00%</dd>
              </div>
              <div>
                <dt className="text-[#F8F6F0]/60">LAUNCH PROTOCOL</dt>
                <dd className="text-base font-bold text-[#F8F6F0] mt-0.5">Pump.fun Fair</dd>
              </div>
              <div>
                <dt className="text-[#F8F6F0]/60">MINT &amp; FREEZE</dt>
                <dd className="text-base font-bold text-[#10B981] mt-0.5">Revoked</dd>
              </div>
              <div>
                <dt className="text-[#F8F6F0]/60">OWNERSHIP</dt>
                <dd className="text-base font-bold text-[#F8F6F0] mt-0.5">100% Colony</dd>
              </div>
            </dl>
          </article>

          {/* Card 3: The Wall Street Takeover (Interactive Satirical Roadmap) */}
          <article className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-[#0B132B]/15 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-mono-num text-[#0B132B]/60 mb-4">
                <span>THESIS 03 · MASTER MERGER TIMELINE</span>
                <Award className="w-4 h-4 text-[#1D4ED8]" />
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#0B132B]">
                03. The Wall Street Takeover
              </h3>
              <p className="text-[#0B132B]/75 mt-2 text-sm sm:text-base">
                Inspect the Colony’s four-phase ascension from sidewalk cracks to
                the NYSE opening bell podium:
              </p>

              {/* Interactive Phase Selector Tabs */}
              <div
                role="tablist"
                aria-label="Wall Street Takeover Phases"
                className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-5"
              >
                {ROADMAP_PHASES.map((item, idx) => {
                  const isSelected = activePhase === idx;
                  return (
                    <button
                      key={item.phase}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActivePhase(idx)}
                      className={`px-3 py-2.5 rounded-lg text-left border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#0B132B] text-[#F8F6F0] border-[#0B132B]'
                          : 'bg-[#F8F6F0] text-[#0B132B] border-[#0B132B]/15 hover:border-[#0B132B]/40'
                      }`}
                    >
                      <div className="font-mono-num text-[11px] opacity-75">
                        {item.phase}
                      </div>
                      <div className="font-semibold text-xs mt-0.5 truncate">
                        {item.title}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Phase Detail Display */}
            <div className="mt-6 pt-5 border-t border-[#0B132B]/10 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-mono-num font-bold text-[#D94E28]">
                    {ROADMAP_PHASES[activePhase].phase.toUpperCase()} —{' '}
                    {ROADMAP_PHASES[activePhase].subtitle}
                  </div>
                  <p className="text-sm text-[#0B132B]/80 mt-1.5 leading-relaxed">
                    {ROADMAP_PHASES[activePhase].detail}
                  </p>
                </div>
                <div className="font-mono-num text-xs font-bold text-[#1D4ED8] shrink-0">
                  {ROADMAP_PHASES[activePhase].metric}
                </div>
              </div>

              <div className="w-full h-1.5 rounded-full bg-[#0B132B]/10 overflow-hidden">
                <div
                  style={{ width: `${ROADMAP_PHASES[activePhase].progressPct}%` }}
                  className="h-full bg-[#1D4ED8] transition-all duration-300"
                />
              </div>
            </div>
          </article>

          {/* Card 4: Interactive Executive Ego Meter 2.0 */}
          <article className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-8 border border-[#0B132B]/15 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-mono-num text-[#0B132B]/60 mb-4">
                <span>THESIS 04 · LIVE SENTIMENT GAUGE</span>
                <Flame className="w-4 h-4 text-[#D94E28]" />
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#0B132B]">
                04. Executive Ego Meter
              </h3>
              <p className="text-sm text-[#0B132B]/75 mt-2">
                Tiny thorax, colossal self-importance. Pump below to escalate the
                colony’s Wall Street bravado:
              </p>

              {/* Ego Readout Box */}
              <div className="relative mt-5 p-4 rounded-xl bg-[#F8F6F0] border border-[#0B132B]/15">
                {burstCounter > 0 && (
                  <span
                    key={burstCounter}
                    aria-hidden="true"
                    className="pointer-events-none absolute right-5 top-2 font-mono-num font-extrabold text-sm text-[#D94E28] animate-ego-burst"
                  >
                    +25% EGO
                  </span>
                )}

                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-mono-num text-[#0B132B]/65">
                    COLONY EGO INDEX
                  </span>
                  <span
                    data-testid="ego-level-value"
                    className="font-mono-num font-extrabold text-2xl sm:text-3xl text-[#D94E28]"
                  >
                    {egoStatus.level}%
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-3 rounded-full bg-[#0B132B]/10 overflow-hidden mt-2.5">
                  <div
                    style={{ width: `${gaugeFillPercent}%` }}
                    className="h-full bg-gradient-to-r from-[#1D4ED8] via-[#D94E28] to-[#10B981] transition-all duration-200"
                  />
                </div>

                <div className="mt-3 flex items-center justify-between text-xs font-mono-num">
                  <span
                    data-testid="ego-status-label"
                    className="font-bold text-[#0B132B]"
                  >
                    {egoStatus.statusLabel}
                  </span>
                  <span className="text-[#0B132B]/60">{egoClicks} PUMPS</span>
                </div>

                <p className="text-xs text-[#0B132B]/80 mt-1.5 italic font-editorial">
                  “{egoStatus.suitDescription}”
                </p>

                {/* Suit Diagnostics & Boardroom Decree */}
                <div className="mt-3 pt-3 border-t border-[#0B132B]/10 grid grid-cols-2 gap-2 text-[11px] font-mono-num text-[#0B132B]/70">
                  <div>
                    FEDORA TILT:{' '}
                    <span className="font-bold text-[#0B132B]">
                      {egoStatus.fedoraTiltDeg}°
                    </span>
                  </div>
                  <div className="text-right">
                    LOAD:{' '}
                    <span className="font-bold text-[#1D4ED8]">
                      {egoStatus.briefcaseWeightX}x WEIGHT
                    </span>
                  </div>
                </div>
                <p
                  data-testid="ego-boardroom-decree"
                  className="mt-2 text-[11px] font-mono-num text-[#0B132B]/75 leading-snug"
                >
                  {egoStatus.boardroomDecree}
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePumpEgo}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-bold text-white bg-[#D94E28] hover:bg-[#B83D1B] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
              >
                <Flame className="w-4 h-4" />
                <span>Pump Colony Ego (+25%)</span>
              </button>

              {egoClicks > 0 && (
                <button
                  type="button"
                  onClick={() => setEgoClicks(0)}
                  aria-label="Reset Ego Meter"
                  className="px-3.5 py-3 rounded-lg text-xs font-mono-num text-[#0B132B]/70 hover:text-[#0B132B] border border-[#0B132B]/20 hover:border-[#0B132B] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
