import React, { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  Copy,
  Check,
  Wallet,
  ArrowRightLeft,
  TrendingUp,
  CheckSquare,
  Square,
} from 'lucide-react';
import {
  ANTS_CONTRACT_ADDRESS,
  ANTS_LOGO_URL,
  DEXSCREENER_PAIR_URL,
  PUMPSWAP_BUY_URL,
  PUMP_FUN_URL,
  SOLSCAN_URL,
  TWITTER_URL,
} from '../utils/antsLogic';

interface HowToBuyAndFooterProps {
  copiedCA: boolean;
  onCopyCA: () => void;
}

const ONBOARDING_STORAGE_KEY = 'ants_onboarding_steps_v2';

const ONBOARDING_STEPS = [
  {
    id: 'briefcase',
    step: 'STEP 01',
    title: 'Acquire a Briefcase',
    subtitle: 'Phantom or Solflare Provisioning',
    description:
      'Download the Phantom or Solflare wallet extension on desktop or mobile. Fund your newly issued leather briefcase with Solana (SOL) from any major exchange.',
    icon: Wallet,
    actionLabel: 'Download Phantom',
    actionHref: 'https://phantom.app/',
  },
  {
    id: 'suitup',
    step: 'STEP 02',
    title: 'Suit Up on PumpSwap / Raydium',
    subtitle: 'Connect to the Institutional Desk',
    description:
      'Connect your Solana wallet to PumpSwap (via Pump.fun or DEX Screener) and paste the verified $ANTS Contract Address into the token swap terminal.',
    icon: ArrowRightLeft,
    actionLabel: 'Copy Official CA',
    isCopyButton: true,
  },
  {
    id: 'march',
    step: 'STEP 03',
    title: 'Join the March',
    subtitle: 'Execute Swap & Adjust Fedora',
    description:
      'Swap SOL for $ANTS with zero buy or sell tax. Straighten your blue tie, step onto the marble stairs, and hold with an unshakeable institutional ego.',
    icon: TrendingUp,
    actionLabel: 'Swap on PumpSwap',
    actionHref: PUMPSWAP_BUY_URL,
  },
];

export const HowToBuyAndFooter: React.FC<HowToBuyAndFooterProps> = ({
  copiedCA,
  onCopyCA,
}) => {
  const [footerLogoError, setFooterLogoError] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(ONBOARDING_STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(
        ONBOARDING_STORAGE_KEY,
        JSON.stringify(completedSteps)
      );
    } catch {
      // Ignore storage errors
    }
  }, [completedSteps]);

  const toggleStep = (id: string) => {
    setCompletedSteps((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const completedCount = completedSteps.length;
  const allComplete = completedCount === ONBOARDING_STEPS.length;

  return (
    <>
      {/* 8. HOW TO BUY ("ONBOARDING TO THE FIRM") */}
      <section
        id="onboarding"
        className="py-14 sm:py-16 lg:py-24 bg-[#F8F6F0] border-b border-[#0B132B]/15"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-10 border-b border-[#0B132B]/15">
            <div>
              <p className="text-xs font-mono-num uppercase tracking-widest text-[#D94E28] font-semibold">
                05. HUMAN RESOURCES &amp; COLONY RECRUITMENT MEMO
              </p>
              <h2
                style={{ textWrap: 'balance' }}
                className="font-display font-extrabold text-3xl sm:text-5xl text-[#0B132B] mt-2"
              >
                Onboarding to the Firm
              </h2>
            </div>

            {/* Interactive Onboarding Completion Tracker */}
            <div className="bg-white border border-[#0B132B]/15 rounded-xl px-4 py-3 min-w-[240px]">
              <div className="flex items-center justify-between text-xs font-mono-num mb-2">
                <span className="text-[#0B132B]/70">FLOOR CLEARANCE</span>
                <span
                  data-testid="onboarding-progress-label"
                  className={`font-bold ${
                    allComplete ? 'text-[#10B981]' : 'text-[#D94E28]'
                  }`}
                >
                  {allComplete
                    ? '3/3 ONBOARDING COMPLETE'
                    : `${completedCount}/3 STEPS CHECKED`}
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-[#0B132B]/10 overflow-hidden">
                <div
                  style={{ width: `${Math.round((completedCount / 3) * 100)}%` }}
                  className={`h-full transition-all duration-300 ${
                    allComplete ? 'bg-[#10B981]' : 'bg-[#D94E28]'
                  }`}
                />
              </div>
            </div>
          </div>

          {/* 3-Step Horizontal Timeline */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {ONBOARDING_STEPS.map((item) => {
              const IconComponent = item.icon;
              const isChecked = completedSteps.includes(item.id);
              return (
                <article
                  key={item.step}
                  className={`rounded-2xl p-6 sm:p-7 border flex flex-col justify-between transition-colors ${
                    isChecked
                      ? 'bg-white border-[#10B981]'
                      : 'bg-white border-[#0B132B]/15'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono-num text-[#0B132B]/60 pb-4 mb-5 border-b border-[#0B132B]/10">
                      <span className="font-bold text-[#D94E28]">{item.step}</span>
                      <div className="flex items-center gap-3">
                        <IconComponent className="w-4 h-4 text-[#0B132B]" />
                        <button
                          type="button"
                          onClick={() => toggleStep(item.id)}
                          aria-pressed={isChecked}
                          aria-label={`Mark ${item.title} as complete`}
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0B132B] hover:text-[#D94E28] transition-colors cursor-pointer"
                        >
                          {isChecked ? (
                            <>
                              <CheckSquare className="w-4 h-4 text-[#10B981]" />
                              <span className="text-[#10B981]">Done</span>
                            </>
                          ) : (
                            <>
                              <Square className="w-4 h-4 text-[#0B132B]/40" />
                              <span>Check off</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <h3 className="font-display font-bold text-2xl text-[#0B132B]">
                      {item.title}
                    </h3>
                    <p className="text-xs font-mono-num text-[#1D4ED8] font-semibold mt-1">
                      {item.subtitle}
                    </p>
                    <p className="text-sm text-[#0B132B]/80 mt-4 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-[#0B132B]/10">
                    {item.isCopyButton ? (
                      <button
                        type="button"
                        onClick={() => {
                          onCopyCA();
                          if (!isChecked) toggleStep(item.id);
                        }}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-xs font-mono-num font-bold text-[#0B132B] bg-[#F8F6F0] hover:bg-[#0B132B] hover:text-white border border-[#0B132B]/20 transition-colors cursor-pointer"
                      >
                        {copiedCA ? (
                          <>
                            <Check className="w-4 h-4 text-[#10B981]" />
                            <span>Briefcase Secured! CA Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4 text-[#D94E28]" />
                            <span>{item.actionLabel}</span>
                          </>
                        )}
                      </button>
                    ) : (
                      <a
                        href={item.actionHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-lg text-xs font-mono-num font-bold text-[#0B132B] bg-[#F8F6F0] hover:bg-[#0B132B] hover:text-white border border-[#0B132B]/20 transition-colors"
                      >
                        <span>{item.actionLabel}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. FOOTER & LEGAL DISCLAIMER */}
      <footer className="bg-[#0B132B] text-[#F8F6F0] pt-14 sm:pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
            {/* Brand Column */}
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-lg overflow-hidden bg-[#F8F6F0] border border-white/20 flex items-center justify-center shrink-0">
                  {!footerLogoError ? (
                    <img
                      src={ANTS_LOGO_URL}
                      alt="Anthropic ($ANTS) Official Logo"
                      referrerPolicy="no-referrer"
                      onError={() => setFooterLogoError(true)}
                      data-testid="footer-project-logo"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="font-display font-extrabold text-sm text-[#0B132B]">
                      A\
                    </span>
                  )}
                </span>
                <span className="font-display font-extrabold text-xl sm:text-2xl tracking-tight text-white">
                  ANTHROPIC ($ANTS)
                </span>
              </div>
              <p className="font-editorial italic text-base sm:text-lg text-[#F8F6F0]/85">
                “As Anthropic eyes Wall Street, Ant Group dons a suit.”
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono-num text-[#F8F6F0]/65">
                <span className="break-all">CA: {ANTS_CONTRACT_ADDRESS}</span>
                <button
                  type="button"
                  onClick={onCopyCA}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                >
                  {copiedCA ? (
                    <>
                      <Check className="w-3 h-3 text-[#10B981]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3 text-[#D94E28]" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Quick Links Column */}
            <div className="lg:col-span-6 grid grid-cols-2 sm:flex sm:justify-end gap-8 sm:gap-12">
              <div>
                <div className="text-xs font-mono-num uppercase tracking-wider text-[#D94E28] font-bold mb-3">
                  ON-CHAIN TERMINALS
                </div>
                <ul className="space-y-2.5 text-sm text-[#F8F6F0]/80">
                  <li>
                    <a
                      href={DEXSCREENER_PAIR_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white inline-flex items-center gap-1 transition-colors"
                    >
                      <span>DEX Screener</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={SOLSCAN_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white inline-flex items-center gap-1 transition-colors"
                    >
                      <span>Solscan Explorer</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={PUMP_FUN_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white inline-flex items-center gap-1 transition-colors"
                    >
                      <span>Pump.fun Coin Page</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={TWITTER_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white inline-flex items-center gap-1 transition-colors"
                    >
                      <span>X (Twitter)</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <div className="text-xs font-mono-num uppercase tracking-wider text-[#D94E28] font-bold mb-3">
                  COLONY DIRECTORY
                </div>
                <ul className="space-y-2.5 text-sm text-[#F8F6F0]/80">
                  <li>
                    <a href="#metrics" className="hover:text-white transition-colors">
                      Live Colony Metrics
                    </a>
                  </li>
                  <li>
                    <a href="#thesis" className="hover:text-white transition-colors">
                      The Corporate Thesis
                    </a>
                  </li>
                  <li>
                    <a href="#calculator" className="hover:text-white transition-colors">
                      Ego &amp; Wealth Calculator
                    </a>
                  </li>
                  <li>
                    <a href="#chart" className="hover:text-white transition-colors">
                      Trading Terminal
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bold ANTS Lockup & Legal Disclaimer */}
          <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="font-display font-extrabold text-3xl sm:text-6xl tracking-tighter text-white select-none">
              ANTS · $ANTS
            </div>

            <div className="max-w-xl text-xs text-[#F8F6F0]/65 leading-relaxed">
              <p className="font-semibold text-[#F8F6F0]/85 mb-1">
                INSTITUTIONAL MEMECOIN DISCLAIMER:
              </p>
              <p>
                $ANTS is a satirical memecoin on Solana. Our ants wear suits, not
                financial advisor licenses. $ANTS has no intrinsic value, no
                expectation of financial return, and no affiliation with Anthropic
                PBC or Ant Group Co., Ltd. Always do your own research before
                marching up the steps.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
