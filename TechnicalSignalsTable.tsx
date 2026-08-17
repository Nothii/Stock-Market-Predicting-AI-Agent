import React from 'react';
import {
  Activity,
  CheckCircle,
  XCircle,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
} from 'lucide-react';
import { OHLCV, StockQuote } from '../types';

interface TechnicalSignalsTableProps {
  candles: OHLCV[];
  quote: StockQuote | null;
}

export const TechnicalSignalsTable: React.FC<TechnicalSignalsTableProps> = ({
  candles,
  quote,
}) => {
  if (!candles || candles.length === 0 || !quote) return null;

  const last = candles[candles.length - 1];
  const prev = candles[candles.length - 2] || last;

  const rsi = last.rsi ?? 50;
  const macd = last.macd ?? 0;
  const macdSignal = last.macdSignal ?? 0;
  const macdHist = last.macdHist ?? 0;
  const sma20 = last.sma20 ?? quote.price;
  const sma50 = last.sma50 ?? quote.price;
  const sma200 = last.sma200 ?? quote.price;
  const bbUpper = last.bollingerUpper ?? quote.price * 1.05;
  const bbLower = last.bollingerLower ?? quote.price * 0.95;
  const stochK = last.stochK ?? 50;
  const atr = last.atr ?? 3.5;

  const signals = [
    {
      indicator: 'RSI (14 Period)',
      value: rsi.toFixed(1),
      status: rsi < 35 ? 'OVERSOLD (BUY)' : rsi > 68 ? 'OVERBOUGHT (SELL)' : 'NEUTRAL',
      bias: rsi < 35 ? 'BULLISH' : rsi > 68 ? 'BEARISH' : 'NEUTRAL',
      details: rsi < 35 ? 'Mean reversion bounce likely' : rsi > 68 ? 'Momentum overextended' : 'Balanced oscillator momentum',
    },
    {
      indicator: 'MACD (12, 26, 9)',
      value: `Hist: ${macdHist > 0 ? '+' : ''}${macdHist.toFixed(2)}`,
      status: macdHist > 0 ? 'BULLISH CROSSOVER' : 'BEARISH DIVERGENCE',
      bias: macdHist > 0 ? 'BULLISH' : 'BEARISH',
      details: macd > macdSignal ? 'Positive momentum velocity expanding' : 'Signal line dominating histogram',
    },
    {
      indicator: '20-Day SMA Trend',
      value: `$${sma20.toFixed(2)}`,
      status: quote.price > sma20 ? 'ABOVE (SUPPORT)' : 'BELOW (RESISTANCE)',
      bias: quote.price > sma20 ? 'BULLISH' : 'BEARISH',
      details: quote.price > sma20 ? 'Short-term trend momentum intact' : 'Short-term pullback below moving average',
    },
    {
      indicator: '50-Day vs 200-Day SMA',
      value: `$${sma50.toFixed(2)} / $${sma200.toFixed(2)}`,
      status: sma50 > sma200 ? 'GOLDEN CROSS ALIGNMENT' : 'DEATH CROSS ALIGNMENT',
      bias: sma50 > sma200 ? 'BULLISH' : 'BEARISH',
      details: sma50 > sma200 ? 'Long-term structural bull regime' : 'Long-term structural bear regime',
    },
    {
      indicator: 'Bollinger Bands %B',
      value: `[$${bbLower.toFixed(1)} - $${bbUpper.toFixed(1)}]`,
      status: quote.price > bbUpper ? 'UPPER BAND TEST' : quote.price < bbLower ? 'LOWER BAND REBOUND' : 'IN-BAND EQUILIBRIUM',
      bias: quote.price < bbLower ? 'BULLISH' : quote.price > bbUpper ? 'BEARISH' : 'NEUTRAL',
      details: 'Statistical volatility band position',
    },
    {
      indicator: 'Stochastic Oscillator (%K)',
      value: `${stochK.toFixed(1)}%`,
      status: stochK < 20 ? 'OVERSOLD ZONE' : stochK > 80 ? 'OVERBOUGHT ZONE' : 'MID-RANGE',
      bias: stochK < 20 ? 'BULLISH' : stochK > 80 ? 'BEARISH' : 'NEUTRAL',
      details: 'Fast cycle momentum positioning',
    },
    {
      indicator: 'Average True Range (ATR 14)',
      value: `$${atr.toFixed(2)} / day`,
      status: atr > quote.price * 0.03 ? 'HIGH VOLATILITY' : 'NORMAL VOLATILITY',
      bias: 'NEUTRAL',
      details: `Implied daily price move range ±$${atr.toFixed(2)}`,
    },
  ];

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl backdrop-blur-sm">
      <div className="flex items-center justify-between mb-5 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-400">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-base font-bold font-mono text-white">
              Quantitative Technical Indicator Matrix
            </h2>
            <p className="text-xs text-slate-400 font-mono">
              Live mathematical oscillator and moving average signals
            </p>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left font-mono text-xs">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 text-[11px]">
              <th className="pb-3 font-semibold">Indicator</th>
              <th className="pb-3 font-semibold">Current Value</th>
              <th className="pb-3 font-semibold">Signal Status</th>
              <th className="pb-3 font-semibold">Directional Bias</th>
              <th className="pb-3 font-semibold">Interpretation</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {signals.map((sig, idx) => (
              <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                <td className="py-3 font-bold text-white">{sig.indicator}</td>
                <td className="py-3 text-cyan-300 font-medium">{sig.value}</td>
                <td className="py-3 text-slate-300 font-semibold">{sig.status}</td>
                <td className="py-3">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold ${
                      sig.bias === 'BULLISH'
                        ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                        : sig.bias === 'BEARISH'
                        ? 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                        : 'bg-slate-800 text-slate-400 border border-slate-700'
                    }`}
                  >
                    {sig.bias === 'BULLISH' ? (
                      <ArrowUpRight className="w-3 h-3" />
                    ) : sig.bias === 'BEARISH' ? (
                      <ArrowDownRight className="w-3 h-3" />
                    ) : (
                      <Minus className="w-3 h-3" />
                    )}
                    {sig.bias}
                  </span>
                </td>
                <td className="py-3 text-slate-400 text-[11px]">{sig.details}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
