import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ANTS_CONTRACT_ADDRESS,
  FALLBACK_COLONY_METRICS,
  formatContractShort,
  formatCompactUsd,
  formatCompactTokens,
  calculateBuySellRatio,
  getCorporateTitle,
  calculateColonyWealth,
  getEgoMeterStatus,
  parseDexScreenerResponse,
  sliderPositionToMarketCap,
  marketCapToSliderPosition,
  buildDexScreenerEmbedUrl,
  estimateSolSwap,
  getInstitutionalRatios,
  buildExecutiveShareUrl,
} from './antsLogic';

test('formatContractShort formats Solana CA with Vbj43...pump pattern', () => {
  assert.equal(formatContractShort(ANTS_CONTRACT_ADDRESS), 'Vbj43...pump');
});

test('formatCompactUsd and formatCompactTokens format numbers accurately', () => {
  assert.equal(formatCompactUsd(560000), '$560.0K');
  assert.equal(formatCompactUsd(10_000_000), '$10.00M');
  assert.equal(formatCompactUsd(1_000_000_000), '$1.00B');
  assert.equal(formatCompactTokens(1_920_000), '1.92M');
  assert.equal(formatCompactTokens(192_000), '192.0K');
});

test('calculateBuySellRatio computes accurate buy/sell pressure and net order flow', () => {
  const ratio = calculateBuySellRatio(3643, 1926);
  assert.equal(ratio.totalTxns, 5569);
  assert.equal(ratio.buyPercent, 65);
  assert.equal(ratio.sellPercent, 35);
  assert.equal(ratio.netOrderFlow, 1717);
});

test('logarithmic slider maps smoothly between $500K and $1B', () => {
  assert.equal(sliderPositionToMarketCap(0), 500_000);
  assert.equal(sliderPositionToMarketCap(1000), 1_000_000_000);
  const pos10M = marketCapToSliderPosition(10_000_000);
  assert.ok(pos10M > 350 && pos10M < 450, `Expected pos10M near 394, got ${pos10M}`);
  const roundTrip = sliderPositionToMarketCap(pos10M);
  assert.equal(roundTrip, 10_000_000);
});

test('getCorporateTitle assigns progressive Wall Street Ant ranks and badge codes', () => {
  assert.equal(getCorporateTitle(10_000, 500).title, 'Mailroom Larva');
  assert.equal(getCorporateTitle(10_000, 500).badgeCode, 'INT-01');
  assert.equal(getCorporateTitle(250_000, 10_000).title, 'Junior Analyst Ant');
  assert.equal(getCorporateTitle(1_500_000, 120_000).title, 'Hedge Fund Thorax');
  assert.equal(getCorporateTitle(6_000_000, 750_000).title, 'Managing Director Mandible');
  assert.equal(getCorporateTitle(20_000_000, 10_000_000).title, 'Wall Street Queen Pin');
  assert.equal(getCorporateTitle(20_000_000, 10_000_000).badgeCode, 'EXEC-05');
});

test('calculateColonyWealth computes projected value and multiple at $1B Ant Group IPO', () => {
  const result = calculateColonyWealth({
    inputMode: 'tokens',
    inputValue: 2_000_000, // 2M $ANTS (0.2% supply)
    currentMarketCap: 500_000,
    currentPriceUsd: 0.0005,
    targetMarketCap: 1_000_000_000, // $1B
  });

  assert.equal(result.currentValueUsd, 1000);
  assert.equal(result.targetPriceUsd, 1);
  assert.equal(result.projectedValueUsd, 2_000_000);
  assert.equal(result.multiplier, 2000);
  assert.equal(result.corporateRank.title, 'Managing Director Mandible');
});

test('getEgoMeterStatus escalates Colony Ego levels, tilt angle, and briefcase weight', () => {
  const initial = getEgoMeterStatus(0);
  assert.equal(initial.level, 100);
  assert.equal(initial.fedoraTiltDeg, 15);
  assert.equal(initial.briefcaseWeightX, 50);
  assert.equal(initial.isMaxed, false);

  const pumped = getEgoMeterStatus(16);
  assert.equal(pumped.level, 500);
  assert.equal(pumped.isMaxed, true);
  assert.equal(pumped.statusLabel, 'SYSTEMIC WALL STREET CONTAGION');
  assert.equal(pumped.fedoraTiltDeg, 45);
});

test('buildDexScreenerEmbedUrl constructs theme and trades parameters', () => {
  const url = buildDexScreenerEmbedUrl({ theme: 'light', showTrades: true });
  assert.ok(url.includes('theme=light'));
  assert.ok(url.includes('trades=1'));
});

test('estimateSolSwap and getInstitutionalRatios calculate accurate token outputs and ratios', () => {
  const swap = estimateSolSwap(1, FALLBACK_COLONY_METRICS);
  assert.ok(swap.antsReceived > 190_000 && swap.antsReceived < 195_000);
  assert.ok(swap.impliedSolUsd > 100);

  const ratios = getInstitutionalRatios(FALLBACK_COLONY_METRICS);
  assert.ok(ratios.liquidityToMcapPct > 11 && ratios.liquidityToMcapPct < 12);
  assert.ok(ratios.turnover24hPct > 90 && ratios.turnover24hPct < 95);
});

test('buildExecutiveShareUrl encodes handle, rank, and CA for X intent', () => {
  const url = buildExecutiveShareUrl({
    handle: '@WallStAnt',
    corporateTitle: 'Wall Street Queen Pin',
    projectedValueUsd: 15_000_000,
    targetMarketCap: 1_000_000_000,
  });
  assert.ok(url.startsWith('https://x.com/intent/tweet?text='));
  assert.ok(decodeURIComponent(url).includes('@WallStAnt'));
  assert.ok(decodeURIComponent(url).includes('Wall Street Queen Pin'));
  assert.ok(decodeURIComponent(url).includes(ANTS_CONTRACT_ADDRESS));
});

test('parseDexScreenerResponse parses multi-timeframe live payload and rejects invalid payloads', () => {
  const validPayload = {
    pairs: [
      {
        priceUsd: '0.0005323',
        priceNative: '0.000005210',
        marketCap: 519340,
        fdv: 519340,
        liquidity: { usd: 61645.72 },
        volume: { m5: 1360.38, h1: 18608.92, h6: 312000, h24: 527914.87 },
        txns: {
          m5: { buys: 7, sells: 13 },
          h1: { buys: 154, sells: 132 },
          h6: { buys: 2100, sells: 1200 },
          h24: { buys: 3643, sells: 1926 },
        },
        priceChange: { m5: 2.21, h1: -17.78, h6: 410, h24: 829 },
      },
    ],
  };

  const parsed = parseDexScreenerResponse(validPayload);
  assert.ok(parsed);
  assert.equal(parsed.isLive, true);
  assert.equal(parsed.marketCap, 519340);
  assert.equal(parsed.timeframes.m5.buys, 7);
  assert.equal(parsed.timeframes.h1.volumeUsd, 18608.92);
  assert.equal(parsed.timeframes.h6.priceChangePct, 410);
  assert.equal(parsed.timeframes.h24.sells, 1926);

  assert.equal(parseDexScreenerResponse(null), null);
  assert.equal(parseDexScreenerResponse({ pairs: [] }), null);
});
