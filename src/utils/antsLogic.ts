export const ANTS_CONTRACT_ADDRESS = 'Vbj43iug1XjeuLs1MZAMZ8PYG3QBjxZtfHPEM7zpump';
export const ANTS_PAIR_ADDRESS = 'gpp2w5y6fudmkv9sld5ag9qn36pw2gx7chbgjt7pgaqs';
export const ANTS_TOTAL_SUPPLY = 1_000_000_000; // 1B standard Pump.fun supply
export const ANTS_LOGO_URL = '/assets/aistudio/ants-logo.png';

export const DEXSCREENER_API_URL = `https://api.dexscreener.com/latest/dex/pairs/solana/${ANTS_PAIR_ADDRESS}`;
export const DEXSCREENER_PAIR_URL = `https://dexscreener.com/solana/${ANTS_PAIR_ADDRESS}`;
export const DEXSCREENER_EMBED_BASE_URL = `https://dexscreener.com/solana/${ANTS_PAIR_ADDRESS}`;
export const DEXSCREENER_EMBED_URL = `${DEXSCREENER_EMBED_BASE_URL}?embed=1&theme=dark&trades=0&info=0`;
export const PUMPSWAP_BUY_URL = `https://dexscreener.com/solana/${ANTS_PAIR_ADDRESS}`;
export const PUMP_FUN_URL = `https://pump.fun/coin/${ANTS_CONTRACT_ADDRESS}`;
export const SOLSCAN_URL = `https://solscan.io/token/${ANTS_CONTRACT_ADDRESS}`;
export const TWITTER_URL = 'https://x.com/AnthropicAI/status/2114705042817110293';

export type MetricTimeframe = 'm5' | 'h1' | 'h6' | 'h24';

export interface TimeframeStats {
  volumeUsd: number;
  buys: number;
  sells: number;
  priceChangePct: number;
}

export interface ColonyMetrics {
  priceUsd: number;
  priceNative: number;
  marketCap: number;
  fdv: number;
  liquidityUsd: number;
  volume24h: number;
  txns24hBuys: number;
  txns24hSells: number;
  priceChange24h: number;
  priceChange1h: number;
  timeframes: Record<MetricTimeframe, TimeframeStats>;
  isLive: boolean;
  lastUpdated: string;
}

export const FALLBACK_COLONY_METRICS: ColonyMetrics = {
  priceUsd: 0.00056,
  priceNative: 0.00000521,
  marketCap: 560000,
  fdv: 560000,
  liquidityUsd: 64000,
  volume24h: 524000,
  txns24hBuys: 3643,
  txns24hSells: 1926,
  priceChange24h: 829.0,
  priceChange1h: 14.2,
  timeframes: {
    m5: { volumeUsd: 2840, buys: 14, sells: 9, priceChangePct: 2.4 },
    h1: { volumeUsd: 24650, buys: 168, sells: 112, priceChangePct: 14.2 },
    h6: { volumeUsd: 218400, buys: 1842, sells: 964, priceChangePct: 184.5 },
    h24: { volumeUsd: 524000, buys: 3643, sells: 1926, priceChangePct: 829.0 },
  },
  isLive: false,
  lastUpdated: 'Institutional Snapshot',
};

export interface MarketCapMilestone {
  label: string;
  sublabel: string;
  value: number;
}

export const MARKET_CAP_MILESTONES: MarketCapMilestone[] = [
  { label: '$1M', sublabel: 'Seed Colony', value: 1_000_000 },
  { label: '$10M', sublabel: 'Series A Anthill', value: 10_000_000 },
  { label: '$50M', sublabel: 'Trading Floor', value: 50_000_000 },
  { label: '$100M', sublabel: 'S&P Sidewalk', value: 100_000_000 },
  { label: '$1B', sublabel: 'Ant Group IPO', value: 1_000_000_000 },
];

export interface CorporateTitleInfo {
  title: string;
  department: string;
  perks: string;
  egoRating: string;
  tierIndex: number;
  badgeCode: string;
}

export const SLIDER_MIN_MCAP = 500_000; // $500K
export const SLIDER_MAX_MCAP = 1_000_000_000; // $1B

/**
 * Logarithmic slider mapping (0..1000) -> Market Cap ($500K..$1B)
 * Gives smooth, fine-grained control across orders of magnitude.
 */
export function sliderPositionToMarketCap(position: number): number {
  const clamped = Math.max(0, Math.min(1000, position));
  const minLog = Math.log10(SLIDER_MIN_MCAP);
  const maxLog = Math.log10(SLIDER_MAX_MCAP);
  const raw = Math.pow(10, minLog + (clamped / 1000) * (maxLog - minLog));

  if (raw >= 100_000_000) return Math.round(raw / 5_000_000) * 5_000_000;
  if (raw >= 10_000_000) return Math.round(raw / 1_000_000) * 1_000_000;
  if (raw >= 1_000_000) return Math.round(raw / 100_000) * 100_000;
  return Math.round(raw / 50_000) * 50_000;
}

export function marketCapToSliderPosition(marketCap: number): number {
  const clamped = Math.max(SLIDER_MIN_MCAP, Math.min(SLIDER_MAX_MCAP, marketCap));
  const minLog = Math.log10(SLIDER_MIN_MCAP);
  const maxLog = Math.log10(SLIDER_MAX_MCAP);
  return Math.round(((Math.log10(clamped) - minLog) / (maxLog - minLog)) * 1000);
}

export function buildDexScreenerEmbedUrl(options: {
  theme: 'dark' | 'light';
  showTrades: boolean;
}): string {
  const tradesFlag = options.showTrades ? '1' : '0';
  return `${DEXSCREENER_EMBED_BASE_URL}?embed=1&theme=${options.theme}&trades=${tradesFlag}&info=0`;
}

export function estimateSolSwap(solAmount: number, metrics: ColonyMetrics): {
  antsReceived: number;
  usdValue: number;
  impliedSolUsd: number;
} {
  const safeSol = Math.max(0, solAmount || 0);
  const safePriceNative = metrics.priceNative > 0 ? metrics.priceNative : FALLBACK_COLONY_METRICS.priceNative;
  const safePriceUsd = metrics.priceUsd > 0 ? metrics.priceUsd : FALLBACK_COLONY_METRICS.priceUsd;
  const impliedSolUsd = safePriceUsd / safePriceNative;
  const antsReceived = safeSol / safePriceNative;
  const usdValue = safeSol * impliedSolUsd;
  return { antsReceived, usdValue, impliedSolUsd };
}

export function getInstitutionalRatios(metrics: ColonyMetrics): {
  liquidityToMcapPct: number;
  turnover24hPct: number;
  impliedSolUsd: number;
} {
  const safeMcap = Math.max(1, metrics.marketCap || 1);
  const liquidityToMcapPct = (metrics.liquidityUsd / safeMcap) * 100;
  const turnover24hPct = (metrics.volume24h / safeMcap) * 100;
  const impliedSolUsd =
    metrics.priceNative > 0 ? metrics.priceUsd / metrics.priceNative : 107.5;
  return {
    liquidityToMcapPct,
    turnover24hPct,
    impliedSolUsd,
  };
}

export function formatContractShort(address: string): string {
  if (!address || address.length <= 12) return address;
  return `${address.slice(0, 5)}...${address.slice(-4)}`;
}

export function formatCompactUsd(value: number): string {
  if (!Number.isFinite(value) || value < 0) return '$0';
  if (value >= 1_000_000_000) {
    return `$${(value / 1_000_000_000).toFixed(2)}B`;
  }
  if (value >= 1_000_000) {
    return `$${(value / 1_000_000).toFixed(2)}M`;
  }
  if (value >= 1_000) {
    return `$${(value / 1_000).toFixed(1)}K`;
  }
  if (value >= 1) {
    return `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  return `$${value.toFixed(6)}`;
}

export function formatCompactTokens(value: number): string {
  if (!Number.isFinite(value) || value < 0) return '0';
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(2)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return Math.round(value).toLocaleString('en-US');
}

export function formatFullUsd(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return '$0.00';
  if (value >= 1_000_000_000) {
    return `$${(value / 1_000_000_000).toFixed(2)}B`;
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: value >= 100 ? 0 : 2,
  }).format(value);
}

export function calculateBuySellRatio(buys: number, sells: number): {
  totalTxns: number;
  buyPercent: number;
  sellPercent: number;
  netOrderFlow: number;
} {
  const safeBuys = Math.max(0, Math.floor(buys || 0));
  const safeSells = Math.max(0, Math.floor(sells || 0));
  const totalTxns = safeBuys + safeSells;
  const netOrderFlow = safeBuys - safeSells;
  if (totalTxns === 0) {
    return { totalTxns: 0, buyPercent: 50, sellPercent: 50, netOrderFlow: 0 };
  }
  const buyPercent = Math.round((safeBuys / totalTxns) * 100);
  const sellPercent = 100 - buyPercent;
  return { totalTxns, buyPercent, sellPercent, netOrderFlow };
}

export function getCorporateTitle(
  tokenAmount: number,
  projectedUsd: number
): CorporateTitleInfo {
  const safeTokens = Math.max(0, tokenAmount || 0);
  const safeUsd = Math.max(0, projectedUsd || 0);

  if (safeUsd >= 5_000_000 || safeTokens >= 15_000_000) {
    return {
      title: 'Wall Street Queen Pin',
      department: 'Executive Boardroom · Penthouse Anthill',
      perks: 'Corner office overlooking the NYSE & gold-plated mandibles',
      egoRating: '99.9th Percentile Institutional Ego',
      tierIndex: 4,
      badgeCode: 'EXEC-05',
    };
  }
  if (safeUsd >= 500_000 || safeTokens >= 5_000_000) {
    return {
      title: 'Managing Director Mandible',
      department: 'Hostile Takeover & Picnic M&A Division',
      perks: 'Bespoke double-breasted navy pinstripe & private helicopter leaf',
      egoRating: 'Unreasonably Leveraged',
      tierIndex: 3,
      badgeCode: 'DIR-04',
    };
  }
  if (safeUsd >= 50_000 || safeTokens >= 1_000_000) {
    return {
      title: 'Hedge Fund Thorax',
      department: 'Proprietary Sugar-Cube Desk',
      perks: 'Monogrammed leather briefcase & Silk Road tie clip',
      egoRating: '100x Body Weight Alpha',
      tierIndex: 2,
      badgeCode: 'VP-03',
    };
  }
  if (safeUsd >= 5_000 || safeTokens >= 200_000) {
    return {
      title: 'Junior Analyst Ant',
      department: 'Quantitative Crumb Research',
      perks: '90-hour workweek, espresso rations & off-the-rack fedora',
      egoRating: 'Rising Floor Trader',
      tierIndex: 1,
      badgeCode: 'ANL-02',
    };
  }
  return {
    title: 'Mailroom Larva',
    department: 'Sub-Basement Tunnel Operations',
    perks: 'Shared cubicle, clip-on blue tie & dreams of ringing the bell',
    egoRating: 'Entry-Level Ambition',
    tierIndex: 0,
    badgeCode: 'INT-01',
  };
}

export interface WealthProjection {
  tokenCount: number;
  currentValueUsd: number;
  targetPriceUsd: number;
  projectedValueUsd: number;
  netProfitUsd: number;
  multiplier: number;
  percentSupply: number;
  corporateRank: CorporateTitleInfo;
}

export function calculateColonyWealth(params: {
  inputMode: 'tokens' | 'usd';
  inputValue: number;
  currentMarketCap: number;
  currentPriceUsd: number;
  targetMarketCap: number;
}): WealthProjection {
  const safeCurrentMcap = Math.max(1000, params.currentMarketCap || 560000);
  const safeCurrentPrice =
    params.currentPriceUsd > 0
      ? params.currentPriceUsd
      : safeCurrentMcap / ANTS_TOTAL_SUPPLY;
  const safeTargetMcap = Math.max(safeCurrentMcap, params.targetMarketCap || 1_000_000);
  const safeInput = Math.max(0, params.inputValue || 0);

  const tokenCount =
    params.inputMode === 'tokens'
      ? safeInput
      : safeInput / safeCurrentPrice;

  const currentValueUsd = tokenCount * safeCurrentPrice;
  const targetPriceUsd = safeTargetMcap / ANTS_TOTAL_SUPPLY;
  const projectedValueUsd = tokenCount * targetPriceUsd;
  const netProfitUsd = Math.max(0, projectedValueUsd - currentValueUsd);
  const multiplier = safeCurrentMcap > 0 ? safeTargetMcap / safeCurrentMcap : 1;
  const percentSupply = (tokenCount / ANTS_TOTAL_SUPPLY) * 100;
  const corporateRank = getCorporateTitle(tokenCount, projectedValueUsd);

  return {
    tokenCount,
    currentValueUsd,
    targetPriceUsd,
    projectedValueUsd,
    netProfitUsd,
    multiplier,
    percentSupply,
    corporateRank,
  };
}

export function buildExecutiveShareUrl(params: {
  handle: string;
  corporateTitle: string;
  projectedValueUsd: number;
  targetMarketCap: number;
}): string {
  const cleanHandle = params.handle.trim() || 'Colony Associate';
  const text = `${cleanHandle} just secured "${params.corporateTitle}" status in the $ANTS Colony — projected ${formatFullUsd(params.projectedValueUsd)} at ${formatCompactUsd(params.targetMarketCap)} MCAP.\n\nTINY ANTS. MASSIVE EGOS.\nCA: ${ANTS_CONTRACT_ADDRESS}`;
  return `https://x.com/intent/tweet?text=${encodeURIComponent(text)}`;
}

export interface EgoMeterStatus {
  level: number;
  statusLabel: string;
  suitDescription: string;
  boardroomDecree: string;
  fedoraTiltDeg: number;
  briefcaseWeightX: number;
  isMaxed: boolean;
}

export function getEgoMeterStatus(clicks: number, basePercent = 100): EgoMeterStatus {
  const safeClicks = Math.max(0, Math.floor(clicks || 0));
  const level = basePercent + safeClicks * 25;
  const fedoraTiltDeg = Math.min(45, 15 + safeClicks * 2);
  const briefcaseWeightX = 50 + safeClicks * 15;

  if (level >= 500) {
    return {
      level,
      statusLabel: 'SYSTEMIC WALL STREET CONTAGION',
      suitDescription: 'Federal Reserve chairmanship demanded by the Queen.',
      boardroomDecree: 'BREAKING: Colony votes 100–0 to rename Lower Manhattan to Lower Anthill.',
      fedoraTiltDeg,
      briefcaseWeightX,
      isMaxed: true,
    };
  }
  if (level >= 350) {
    return {
      level,
      statusLabel: 'HOSTILE TAKEOVER IMMINENT',
      suitDescription: 'Cufflinks polished. Boardroom doors kicked open.',
      boardroomDecree: 'MEMO: All competing picnics have been placed under involuntary liquidation.',
      fedoraTiltDeg,
      briefcaseWeightX,
      isMaxed: false,
    };
  }
  if (level >= 225) {
    return {
      level,
      statusLabel: 'OVER-LEVERAGED & UNBOTHERED',
      suitDescription: 'Three briefcases per thorax. Zero stop-losses.',
      boardroomDecree: 'DESK ALERT: Pinstripe tailors working triple shifts on Solana mainnet.',
      fedoraTiltDeg,
      briefcaseWeightX,
      isMaxed: false,
    };
  }
  if (level >= 150) {
    return {
      level,
      statusLabel: 'BELL-RINGING DELUSION',
      suitDescription: 'Pinstripe lapels widened by 40 basis points.',
      boardroomDecree: 'FLOOR UPDATE: 4,000 suited ants spotted forming a ladder to the NYSE bell.',
      fedoraTiltDeg,
      briefcaseWeightX,
      isMaxed: false,
    };
  }
  return {
    level,
    statusLabel: 'INSTITUTIONAL GRADE BRAVADO',
    suitDescription: 'Fedoras tilted at a sharp 15-degree alpha angle.',
    boardroomDecree: 'OPENING NOTE: Dress code strictly enforced—navy pinstripe and blue silk tie.',
    fedoraTiltDeg,
    briefcaseWeightX,
    isMaxed: false,
  };
}

function parseTimeframeBucket(
  tf: MetricTimeframe,
  txnsObj: Record<string, unknown>,
  volumeObj: Record<string, unknown>,
  priceChangeObj: Record<string, unknown>,
  fallback: TimeframeStats
): TimeframeStats {
  const bucket = (txnsObj[tf] as Record<string, unknown>) || {};
  const buys = Number(bucket.buys);
  const sells = Number(bucket.sells);
  const volumeUsd = Number(volumeObj[tf]);
  const priceChangePct = Number(priceChangeObj[tf]);

  return {
    volumeUsd: Number.isFinite(volumeUsd) && volumeUsd >= 0 ? volumeUsd : fallback.volumeUsd,
    buys: Number.isFinite(buys) && buys >= 0 ? buys : fallback.buys,
    sells: Number.isFinite(sells) && sells >= 0 ? sells : fallback.sells,
    priceChangePct: Number.isFinite(priceChangePct) ? priceChangePct : fallback.priceChangePct,
  };
}

export function parseDexScreenerResponse(data: unknown): ColonyMetrics | null {
  if (!data || typeof data !== 'object') return null;
  const record = data as Record<string, unknown>;
  const pairs = Array.isArray(record.pairs) ? record.pairs : [];
  const pair = (pairs[0] || record.pair) as Record<string, unknown> | undefined;
  if (!pair || typeof pair !== 'object') return null;

  const priceUsd = Number(pair.priceUsd);
  const priceNative = Number(pair.priceNative);
  const marketCap = Number(pair.marketCap || pair.fdv);
  const fdv = Number(pair.fdv || pair.marketCap);

  const liquidityObj = (pair.liquidity as Record<string, unknown>) || {};
  const liquidityUsd = Number(liquidityObj.usd);

  const volumeObj = (pair.volume as Record<string, unknown>) || {};
  const txnsObj = (pair.txns as Record<string, unknown>) || {};
  const priceChangeObj = (pair.priceChange as Record<string, unknown>) || {};

  if (!Number.isFinite(priceUsd) || priceUsd <= 0) {
    return null;
  }

  const timeframes: Record<MetricTimeframe, TimeframeStats> = {
    m5: parseTimeframeBucket('m5', txnsObj, volumeObj, priceChangeObj, FALLBACK_COLONY_METRICS.timeframes.m5),
    h1: parseTimeframeBucket('h1', txnsObj, volumeObj, priceChangeObj, FALLBACK_COLONY_METRICS.timeframes.h1),
    h6: parseTimeframeBucket('h6', txnsObj, volumeObj, priceChangeObj, FALLBACK_COLONY_METRICS.timeframes.h6),
    h24: parseTimeframeBucket('h24', txnsObj, volumeObj, priceChangeObj, FALLBACK_COLONY_METRICS.timeframes.h24),
  };

  return {
    priceUsd,
    priceNative: Number.isFinite(priceNative) && priceNative > 0 ? priceNative : FALLBACK_COLONY_METRICS.priceNative,
    marketCap: Number.isFinite(marketCap) && marketCap > 0 ? marketCap : FALLBACK_COLONY_METRICS.marketCap,
    fdv: Number.isFinite(fdv) && fdv > 0 ? fdv : FALLBACK_COLONY_METRICS.fdv,
    liquidityUsd: Number.isFinite(liquidityUsd) && liquidityUsd > 0 ? liquidityUsd : FALLBACK_COLONY_METRICS.liquidityUsd,
    volume24h: timeframes.h24.volumeUsd,
    txns24hBuys: timeframes.h24.buys,
    txns24hSells: timeframes.h24.sells,
    priceChange24h: timeframes.h24.priceChangePct,
    priceChange1h: timeframes.h1.priceChangePct,
    timeframes,
    isLive: true,
    lastUpdated: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
  };
}
