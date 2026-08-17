import { OHLCV } from '../src/types';

/**
 * Calculates Simple Moving Average (SMA)
 */
export function calculateSMA(data: number[], period: number): (number | undefined)[] {
  const result: (number | undefined)[] = [];
  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) {
      result.push(undefined);
    } else {
      const sum = data.slice(i - period + 1, i + 1).reduce((acc, val) => acc + val, 0);
      result.push(Number((sum / period).toFixed(2)));
    }
  }
  return result;
}

/**
 * Calculates Exponential Moving Average (EMA)
 */
export function calculateEMA(data: number[], period: number): (number | undefined)[] {
  const result: (number | undefined)[] = [];
  const k = 2 / (period + 1);

  let initialSMA = 0;
  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) {
      result.push(undefined);
    } else if (i === period - 1) {
      initialSMA = data.slice(0, period).reduce((acc, val) => acc + val, 0) / period;
      result.push(Number(initialSMA.toFixed(2)));
    } else {
      const prevEMA = result[i - 1] ?? data[i];
      const currentEMA = data[i] * k + prevEMA * (1 - k);
      result.push(Number(currentEMA.toFixed(2)));
    }
  }
  return result;
}

/**
 * Calculates Relative Strength Index (RSI) - 14 period
 */
export function calculateRSI(closes: number[], period: number = 14): (number | undefined)[] {
  const result: (number | undefined)[] = [];
  if (closes.length <= period) {
    return closes.map(() => undefined);
  }

  const gains: number[] = [];
  const losses: number[] = [];

  for (let i = 1; i < closes.length; i++) {
    const diff = closes[i] - closes[i - 1];
    gains.push(diff >= 0 ? diff : 0);
    losses.push(diff < 0 ? Math.abs(diff) : 0);
  }

  result.push(undefined); // first point has no diff

  for (let i = 0; i < period - 1; i++) {
    result.push(undefined);
  }

  let avgGain = gains.slice(0, period).reduce((a, b) => a + b, 0) / period;
  let avgLoss = losses.slice(0, period).reduce((a, b) => a + b, 0) / period;

  let rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
  let rsi = avgLoss === 0 ? 100 : 100 - 100 / (1 + rs);
  result.push(Number(rsi.toFixed(2)));

  for (let i = period; i < gains.length; i++) {
    avgGain = (avgGain * (period - 1) + gains[i]) / period;
    avgLoss = (avgLoss * (period - 1) + losses[i]) / period;

    rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
    rsi = avgLoss === 0 ? 100 : 100 - 100 / (1 + rs);
    result.push(Number(rsi.toFixed(2)));
  }

  return result;
}

/**
 * Calculates MACD (12, 26, 9)
 */
export function calculateMACD(
  closes: number[],
  fastPeriod: number = 12,
  slowPeriod: number = 26,
  signalPeriod: number = 9
): { macd: (number | undefined)[]; signal: (number | undefined)[]; hist: (number | undefined)[] } {
  const fastEMA = calculateEMA(closes, fastPeriod);
  const slowEMA = calculateEMA(closes, slowPeriod);

  const macdLine: (number | undefined)[] = [];
  const macdValuesForSignal: number[] = [];
  const validIndices: number[] = [];

  for (let i = 0; i < closes.length; i++) {
    if (fastEMA[i] !== undefined && slowEMA[i] !== undefined) {
      const val = fastEMA[i]! - slowEMA[i]!;
      macdLine.push(Number(val.toFixed(2)));
      macdValuesForSignal.push(val);
      validIndices.push(i);
    } else {
      macdLine.push(undefined);
    }
  }

  const signalEMA = calculateEMA(macdValuesForSignal, signalPeriod);
  const signalLine: (number | undefined)[] = new Array(closes.length).fill(undefined);
  const histLine: (number | undefined)[] = new Array(closes.length).fill(undefined);

  for (let j = 0; j < signalEMA.length; j++) {
    const originalIndex = validIndices[j];
    signalLine[originalIndex] = signalEMA[j] !== undefined ? Number(signalEMA[j]!.toFixed(2)) : undefined;
    if (macdLine[originalIndex] !== undefined && signalLine[originalIndex] !== undefined) {
      histLine[originalIndex] = Number((macdLine[originalIndex]! - signalLine[originalIndex]!).toFixed(2));
    }
  }

  return { macd: macdLine, signal: signalLine, hist: histLine };
}

/**
 * Calculates Bollinger Bands (20 period, 2 std deviations)
 */
export function calculateBollingerBands(
  closes: number[],
  period: number = 20,
  stdDevMultiplier: number = 2
): {
  upper: (number | undefined)[];
  middle: (number | undefined)[];
  lower: (number | undefined)[];
} {
  const upper: (number | undefined)[] = [];
  const middle: (number | undefined)[] = [];
  const lower: (number | undefined)[] = [];

  const sma = calculateSMA(closes, period);

  for (let i = 0; i < closes.length; i++) {
    if (i < period - 1 || sma[i] === undefined) {
      upper.push(undefined);
      middle.push(undefined);
      lower.push(undefined);
    } else {
      const slice = closes.slice(i - period + 1, i + 1);
      const mean = sma[i]!;
      const variance = slice.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / period;
      const stdDev = Math.sqrt(variance);

      middle.push(mean);
      upper.push(Number((mean + stdDevMultiplier * stdDev).toFixed(2)));
      lower.push(Number((mean - stdDevMultiplier * stdDev).toFixed(2)));
    }
  }

  return { upper, middle, lower };
}

/**
 * Calculates Average True Range (ATR)
 */
export function calculateATR(
  highs: number[],
  lows: number[],
  closes: number[],
  period: number = 14
): (number | undefined)[] {
  const result: (number | undefined)[] = [];
  const trueRanges: number[] = [];

  for (let i = 0; i < closes.length; i++) {
    if (i === 0) {
      trueRanges.push(highs[i] - lows[i]);
    } else {
      const tr = Math.max(
        highs[i] - lows[i],
        Math.abs(highs[i] - closes[i - 1]),
        Math.abs(lows[i] - closes[i - 1])
      );
      trueRanges.push(tr);
    }
  }

  let atr = 0;
  for (let i = 0; i < closes.length; i++) {
    if (i < period - 1) {
      result.push(undefined);
    } else if (i === period - 1) {
      atr = trueRanges.slice(0, period).reduce((a, b) => a + b, 0) / period;
      result.push(Number(atr.toFixed(2)));
    } else {
      atr = (atr * (period - 1) + trueRanges[i]) / period;
      result.push(Number(atr.toFixed(2)));
    }
  }

  return result;
}

/**
 * Calculates Stochastic Oscillator (%K, %D)
 */
export function calculateStochastic(
  highs: number[],
  lows: number[],
  closes: number[],
  kPeriod: number = 14,
  dPeriod: number = 3
): { k: (number | undefined)[]; d: (number | undefined)[] } {
  const kLine: (number | undefined)[] = [];
  const kValuesForD: number[] = [];
  const validIndices: number[] = [];

  for (let i = 0; i < closes.length; i++) {
    if (i < kPeriod - 1) {
      kLine.push(undefined);
    } else {
      const highSlice = highs.slice(i - kPeriod + 1, i + 1);
      const lowSlice = lows.slice(i - kPeriod + 1, i + 1);
      const highestHigh = Math.max(...highSlice);
      const lowestLow = Math.min(...lowSlice);

      const range = highestHigh - lowestLow;
      const k = range === 0 ? 50 : ((closes[i] - lowestLow) / range) * 100;
      kLine.push(Number(k.toFixed(2)));
      kValuesForD.push(k);
      validIndices.push(i);
    }
  }

  const dSMA = calculateSMA(kValuesForD, dPeriod);
  const dLine: (number | undefined)[] = new Array(closes.length).fill(undefined);

  for (let j = 0; j < dSMA.length; j++) {
    const originalIndex = validIndices[j];
    dLine[originalIndex] = dSMA[j] !== undefined ? Number(dSMA[j]!.toFixed(2)) : undefined;
  }

  return { k: kLine, d: dLine };
}

/**
 * Calculates On-Balance Volume (OBV)
 */
export function calculateOBV(closes: number[], volumes: number[]): number[] {
  const obv: number[] = [0];
  for (let i = 1; i < closes.length; i++) {
    const prev = obv[i - 1];
    if (closes[i] > closes[i - 1]) {
      obv.push(prev + volumes[i]);
    } else if (closes[i] < closes[i - 1]) {
      obv.push(prev - volumes[i]);
    } else {
      obv.push(prev);
    }
  }
  return obv;
}

/**
 * Enriches a raw series of OHLCV candles with all indicators
 */
export function enrichOHLCVWithIndicators(candles: OHLCV[]): OHLCV[] {
  if (!candles || candles.length === 0) return [];

  const closes = candles.map((c) => c.close);
  const highs = candles.map((c) => c.high);
  const lows = candles.map((c) => c.low);
  const volumes = candles.map((c) => c.volume);

  const sma20 = calculateSMA(closes, 20);
  const sma50 = calculateSMA(closes, 50);
  const sma200 = calculateSMA(closes, 200);
  const ema12 = calculateEMA(closes, 12);
  const ema26 = calculateEMA(closes, 26);
  const rsi = calculateRSI(closes, 14);
  const macdData = calculateMACD(closes, 12, 26, 9);
  const bbData = calculateBollingerBands(closes, 20, 2);
  const atr = calculateATR(highs, lows, closes, 14);
  const stochData = calculateStochastic(highs, lows, closes, 14, 3);
  const obv = calculateOBV(closes, volumes);

  return candles.map((candle, idx) => ({
    ...candle,
    sma20: sma20[idx],
    sma50: sma50[idx],
    sma200: sma200[idx],
    ema12: ema12[idx],
    ema26: ema26[idx],
    rsi: rsi[idx],
    macd: macdData.macd[idx],
    macdSignal: macdData.signal[idx],
    macdHist: macdData.hist[idx],
    bollingerUpper: bbData.upper[idx],
    bollingerMiddle: bbData.middle[idx],
    bollingerLower: bbData.lower[idx],
    atr: atr[idx],
    stochK: stochData.k[idx],
    stochD: stochData.d[idx],
    obv: obv[idx],
  }));
}
