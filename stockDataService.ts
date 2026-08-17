import { OHLCV, StockQuote, Timeframe } from '../src/types';
import { enrichOHLCVWithIndicators } from './technicalIndicators';

interface StockMetadata {
  ticker: string;
  name: string;
  basePrice: number;
  volatility: number;
  drift: number;
  peRatio: number;
  marketCap: string;
  beta: number;
  sector: string;
  week52High: number;
  week52Low: number;
}

export const KNOWN_STOCKS: Record<string, StockMetadata> = {
  NVDA: {
    ticker: 'NVDA',
    name: 'NVIDIA Corporation',
    basePrice: 128.5,
    volatility: 0.024,
    drift: 0.0012,
    peRatio: 48.2,
    marketCap: '$3.15T',
    beta: 1.68,
    sector: 'Semiconductors & AI Hardware',
    week52High: 140.76,
    week52Low: 45.12,
  },
  AAPL: {
    ticker: 'AAPL',
    name: 'Apple Inc.',
    basePrice: 226.8,
    volatility: 0.013,
    drift: 0.0006,
    peRatio: 33.8,
    marketCap: '$3.46T',
    beta: 1.04,
    sector: 'Consumer Electronics & Services',
    week52High: 237.23,
    week52Low: 164.08,
  },
  MSFT: {
    ticker: 'MSFT',
    name: 'Microsoft Corporation',
    basePrice: 422.4,
    volatility: 0.014,
    drift: 0.0007,
    peRatio: 35.1,
    marketCap: '$3.14T',
    beta: 1.12,
    sector: 'Cloud Infrastructure & Enterprise Software',
    week52High: 468.35,
    week52Low: 309.45,
  },
  TSLA: {
    ticker: 'TSLA',
    name: 'Tesla, Inc.',
    basePrice: 218.6,
    volatility: 0.032,
    drift: 0.0004,
    peRatio: 64.5,
    marketCap: '$698B',
    beta: 2.25,
    sector: 'Automotive & Autonomous Systems',
    week52High: 271.0,
    week52Low: 138.8,
  },
  AMZN: {
    ticker: 'AMZN',
    name: 'Amazon.com, Inc.',
    basePrice: 184.2,
    volatility: 0.017,
    drift: 0.0008,
    peRatio: 42.1,
    marketCap: '$1.92T',
    beta: 1.28,
    sector: 'E-Commerce & AWS Cloud',
    week52High: 201.2,
    week52Low: 118.35,
  },
  GOOGL: {
    ticker: 'GOOGL',
    name: 'Alphabet Inc.',
    basePrice: 165.7,
    volatility: 0.016,
    drift: 0.0007,
    peRatio: 24.3,
    marketCap: '$2.06T',
    beta: 1.08,
    sector: 'Digital Advertising & AI Services',
    week52High: 191.75,
    week52Low: 120.21,
  },
  META: {
    ticker: 'META',
    name: 'Meta Platforms, Inc.',
    basePrice: 532.1,
    volatility: 0.021,
    drift: 0.0011,
    peRatio: 26.8,
    marketCap: '$1.35T',
    beta: 1.22,
    sector: 'Social Media & Generative AI',
    week52High: 544.23,
    week52Low: 279.4,
  },
  AMD: {
    ticker: 'AMD',
    name: 'Advanced Micro Devices, Inc.',
    basePrice: 148.9,
    volatility: 0.028,
    drift: 0.0009,
    peRatio: 110.4,
    marketCap: '$241B',
    beta: 1.74,
    sector: 'Semiconductors & Datacenter GPUs',
    week52High: 227.3,
    week52Low: 94.04,
  },
  SPY: {
    ticker: 'SPY',
    name: 'SPDR S&P 500 ETF Trust',
    basePrice: 555.2,
    volatility: 0.008,
    drift: 0.0005,
    peRatio: 27.2,
    marketCap: '$580B',
    beta: 1.0,
    sector: 'Broad Market Index ETF',
    week52High: 565.16,
    week52Low: 410.07,
  },
  QQQ: {
    ticker: 'QQQ',
    name: 'Invesco QQQ Trust',
    basePrice: 479.8,
    volatility: 0.012,
    drift: 0.0007,
    peRatio: 31.4,
    marketCap: '$290B',
    beta: 1.18,
    sector: 'Nasdaq-100 Tech Index ETF',
    week52High: 503.52,
    week52Low: 342.35,
  },
};

/**
 * Seeded pseudo-random number generator for deterministic historical continuity
 */
function seededRandom(seed: number): () => number {
  let s = Math.sin(seed++) * 10000;
  return () => {
    s = Math.sin(seed++) * 10000;
    return s - Math.floor(s);
  };
}

function getTickerHash(ticker: string): number {
  return ticker.split('').reduce((acc, char, i) => acc + char.charCodeAt(0) * Math.pow(31, i % 4), 1337);
}

/**
 * Generates rich historical candlestick data
 */
export function getStockHistory(tickerInput: string, timeframe: Timeframe = '1Y'): { quote: StockQuote; history: OHLCV[] } {
  const ticker = tickerInput.toUpperCase().trim();
  const meta: StockMetadata = KNOWN_STOCKS[ticker] || {
    ticker,
    name: `${ticker} Equity Asset`,
    basePrice: 150.0 + (getTickerHash(ticker) % 300),
    volatility: 0.02,
    drift: 0.0006,
    peRatio: 28.5,
    marketCap: '$120B',
    beta: 1.15,
    sector: 'Equities & Global Markets',
    week52High: 210.0,
    week52Low: 95.0,
  };

  // Determine number of candles and interval
  let totalDays = 365;
  let sampleCount = 250;
  if (timeframe === '1D') {
    totalDays = 1;
    sampleCount = 78; // 5-minute intervals in a trading day
  } else if (timeframe === '5D') {
    totalDays = 5;
    sampleCount = 75; // ~30-min intervals
  } else if (timeframe === '1M') {
    totalDays = 30;
    sampleCount = 30;
  } else if (timeframe === '3M') {
    totalDays = 90;
    sampleCount = 65;
  } else if (timeframe === '6M') {
    totalDays = 180;
    sampleCount = 125;
  } else if (timeframe === '1Y') {
    totalDays = 365;
    sampleCount = 250;
  } else if (timeframe === '5Y') {
    totalDays = 1825;
    sampleCount = 300;
  }

  const rand = seededRandom(getTickerHash(ticker) + totalDays);
  const now = new Date('2026-08-16T23:50:00Z');
  const history: OHLCV[] = [];

  // Start price before history
  const startPrice = meta.basePrice * (1 - meta.drift * sampleCount + (rand() - 0.5) * 0.15);
  let currentClose = Math.max(5, startPrice);
  const baseVolume = 15000000 * (1 + (rand() - 0.5) * 0.5);

  const stepMs = (totalDays * 24 * 60 * 60 * 1000) / sampleCount;
  const startTime = now.getTime() - totalDays * 24 * 60 * 60 * 1000;

  for (let i = 0; i < sampleCount; i++) {
    const candleTime = new Date(startTime + i * stepMs);
    const dayOfWeek = candleTime.getUTCDay();
    
    // Skip weekends for multi-day daily charts
    if (totalDays > 5 && (dayOfWeek === 0 || dayOfWeek === 6)) {
      continue;
    }

    const shock = (rand() - 0.49) * meta.volatility * currentClose;
    const trend = meta.drift * currentClose;
    const open = currentClose;
    const close = Math.max(1, open + shock + trend);
    const candleHigh = Math.max(open, close) + Math.abs(rand() * meta.volatility * currentClose * 0.8);
    const candleLow = Math.min(open, close) - Math.abs(rand() * meta.volatility * currentClose * 0.8);
    const volume = Math.round(baseVolume * (0.6 + rand() * 0.9 + (Math.abs(close - open) / open) * 5));

    currentClose = close;

    const dateStr =
      timeframe === '1D' || timeframe === '5D'
        ? candleTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        : candleTime.toISOString().split('T')[0];

    history.push({
      date: dateStr,
      timestamp: candleTime.getTime(),
      open: Number(open.toFixed(2)),
      high: Number(candleHigh.toFixed(2)),
      low: Number(candleLow.toFixed(2)),
      close: Number(close.toFixed(2)),
      volume,
    });
  }

  // Last candle is current quote
  const last = history[history.length - 1] || { open: meta.basePrice, close: meta.basePrice, high: meta.basePrice, low: meta.basePrice, volume: 1000000 };
  const prev = history[history.length - 2] || last;
  const change = Number((last.close - prev.close).toFixed(2));
  const changePercent = Number(((change / prev.close) * 100).toFixed(2));

  const quote: StockQuote = {
    ticker,
    name: meta.name,
    price: last.close,
    change,
    changePercent,
    open: last.open,
    high: last.high,
    low: last.low,
    volume: last.volume,
    avgVolume: Math.round(baseVolume),
    marketCap: meta.marketCap,
    peRatio: meta.peRatio,
    week52High: Math.max(meta.week52High, last.high),
    week52Low: Math.min(meta.week52Low, last.low),
    beta: meta.beta,
    sector: meta.sector,
    updatedAt: now.toISOString(),
  };

  const enrichedHistory = enrichOHLCVWithIndicators(history);

  return {
    quote,
    history: enrichedHistory,
  };
}

/**
 * Returns watchlist summary for top market equities
 */
export function getWatchlistSummary(): StockQuote[] {
  return Object.keys(KNOWN_STOCKS).map((ticker) => {
    const { quote } = getStockHistory(ticker, '1M');
    return quote;
  });
}
