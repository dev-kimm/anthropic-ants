/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Briefcase, CheckCircle2, ArrowUp, X } from 'lucide-react';
import {
  ANTS_CONTRACT_ADDRESS,
  DEXSCREENER_API_URL,
  FALLBACK_COLONY_METRICS,
  ColonyMetrics,
  parseDexScreenerResponse,
} from './utils/antsLogic';
import { TickerAndNavbar } from './components/TickerAndNavbar';
import { HeroSection } from './components/HeroSection';
import { LiveMetricsSection } from './components/LiveMetricsSection';
import { CorporateThesisBento } from './components/CorporateThesisBento';
import { WealthEgoCalculator } from './components/WealthEgoCalculator';
import { TradingTerminalSection } from './components/TradingTerminalSection';
import { HowToBuyAndFooter } from './components/HowToBuyAndFooter';

const TRACKED_SECTIONS = ['metrics', 'thesis', 'calculator', 'chart', 'onboarding'];

export default function App() {
  const [metrics, setMetrics] = useState<ColonyMetrics>(FALLBACK_COLONY_METRICS);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [secondsUntilRefresh, setSecondsUntilRefresh] = useState<number>(30);
  const [syncVersion, setSyncVersion] = useState<number>(0);
  const [copiedCA, setCopiedCA] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string>('');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      setCopiedCA(false);
    }, 3200);
  }, []);

  const fetchLiveMetrics = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const response = await fetch(DEXSCREENER_API_URL, {
        headers: { Accept: 'application/json' },
      });
      if (response.ok) {
        const json = await response.json();
        const parsed = parseDexScreenerResponse(json);
        if (parsed) {
          setMetrics(parsed);
          setSyncVersion((prev) => prev + 1);
        }
      }
    } catch {
      // Keep resilient snapshot data on offline / CORS fallback
    } finally {
      setIsRefreshing(false);
      setSecondsUntilRefresh(30);
    }
  }, []);

  useEffect(() => {
    fetchLiveMetrics();
  }, [fetchLiveMetrics]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSecondsUntilRefresh((prev) => {
        if (prev <= 1) {
          fetchLiveMetrics();
          return 30;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [fetchLiveMetrics]);

  // Reading progress bar + Back-to-top visibility + Active section scroll-spy
  useEffect(() => {
    let rafId = 0;
    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const scrollTop = window.scrollY;
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
        setScrollProgress(ratio);
        setShowBackToTop(scrollTop > 700);

        let current = '';
        for (const id of TRACKED_SECTIONS) {
          const el = document.getElementById(id);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= 160) {
              current = id;
            }
          }
        }
        setActiveSection(current);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleCopyCA = useCallback(() => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(ANTS_CONTRACT_ADDRESS).catch(() => {
        // Fallback if clipboard permissions restricted in iframe
      });
    }
    setCopiedCA(true);
    showToast('Briefcase Secured! CA Copied');
  }, [showToast]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6F0] text-[#0B132B]">
      {/* Fixed Top NYSE Ticker & Sticky Glassmorphism Navbar */}
      <TickerAndNavbar
        metrics={metrics}
        copiedCA={copiedCA}
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        onCopyCA={handleCopyCA}
      />

      {/* Main Content */}
      <main className="flex-1">
        <HeroSection
          metrics={metrics}
          copiedCA={copiedCA}
          onCopyCA={handleCopyCA}
        />

        <LiveMetricsSection
          metrics={metrics}
          isRefreshing={isRefreshing}
          secondsUntilRefresh={secondsUntilRefresh}
          syncVersion={syncVersion}
          onManualRefresh={fetchLiveMetrics}
        />

        <CorporateThesisBento />

        <WealthEgoCalculator metrics={metrics} onNotify={showToast} />

        <TradingTerminalSection
          metrics={metrics}
          copiedCA={copiedCA}
          onCopyCA={handleCopyCA}
        />

        <HowToBuyAndFooter
          copiedCA={copiedCA}
          onCopyCA={handleCopyCA}
        />
      </main>

      {/* Subtle Back-to-Top Floating Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className="fixed bottom-5 left-5 z-40 w-10 h-10 rounded-lg bg-[#0B132B]/90 hover:bg-[#D94E28] text-white border border-white/15 shadow-lg flex items-center justify-center transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Celebratory Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          data-testid="ca-toast-notification"
          className="fixed bottom-5 right-5 z-50 max-w-[calc(100vw-2.5rem)] flex items-center gap-3 px-4 py-3 rounded-xl bg-[#0B132B] text-[#F8F6F0] border border-[#D94E28] shadow-xl transition-all duration-200"
        >
          <span className="w-8 h-8 rounded-lg bg-[#D94E28] text-white flex items-center justify-center shrink-0">
            <Briefcase className="w-4 h-4" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 font-display font-bold text-sm text-white">
              <span className="truncate">{toastMessage}</span>
              <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
            </div>
            <div className="font-mono-num text-[11px] text-[#F8F6F0]/75 truncate">
              {ANTS_CONTRACT_ADDRESS}
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setCopiedCA(false);
            }}
            aria-label="Dismiss notification"
            className="p-1 rounded-md text-[#F8F6F0]/65 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
