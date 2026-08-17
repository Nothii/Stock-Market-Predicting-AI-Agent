import React, { useState, useMemo } from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Line,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
} from 'recharts';
import {
  Layers,
  TrendingUp,
  Eye,
  EyeOff,
  Sparkles,
  Maximize2,
  Minimize2,
  Calendar,
} from 'lucide-react';
import { AIPredictionResult, OHLCV, Timeframe } from '../types';

interface StockChartProps {
  candles: OHLCV[];
  prediction: AIPredictionResult | null;
  timeframe: Timeframe;
  setTimeframe: (tf: Timeframe) => void;
  ticker: string;
}

export const StockChart: React.FC<StockChartProps> = ({
  candles,
  prediction,
  timeframe,
  setTimeframe,
  ticker,
}) => {
  // Indicator toggles
  const [showSMA20, setShowSMA20] = useState(true);
  const [showSMA50, setShowSMA50] = useState(true);
  const [showSMA200, setShowSMA200] = useState(false);
  const [showBollinger, setShowBollinger] = useState(true);
  const [showVolume, setShowVolume] = useState(true);
  const [showAIForecast, setShowAIForecast] = useState(true);
  const [activeSubChart, setActiveSubChart] = useState<'rsi' | 'macd' | 'none'>('rsi');

  const timeframes: Timeframe[] = ['1D', '5D', '1M', '3M', '6M', '1Y', '5Y'];

  // Combine historical candles and projected forecast path seamlessly
  const chartData = useMemo(() => {
    if (!candles || candles.length === 0) return [];

    const historicalMapped = candles.map((c) => ({
      date: c.date,
      timestamp: c.timestamp,
      close: c.close,
      open: c.open,
      high: c.high,
      low: c.low,
      volume: c.volume,
      sma20: c.sma20,
      sma50: c.sma50,
      sma200: c.sma200,
      bollingerUpper: c.bollingerUpper,
      bollingerMiddle: c.bollingerMiddle,
      bollingerLower: c.bollingerLower,
      rsi: c.rsi,
      macd: c.macd,
      macdSignal: c.macdSignal,
      macdHist: c.macdHist,
      isForecast: false,
    }));

    if (!showAIForecast || !prediction?.forecastPath || prediction.forecastPath.length === 0) {
      return historicalMapped;
    }

    // Connect last historical close to start of forecast
    const lastHistorical = historicalMapped[historicalMapped.length - 1];

    const forecastMapped = prediction.forecastPath.map((f, idx) => ({
      date: f.date,
      timestamp: f.timestamp,
      close: undefined,
      open: undefined,
      high: undefined,
      low: undefined,
      volume: undefined,
      sma20: undefined,
      sma50: undefined,
      sma200: undefined,
      bollingerUpper: undefined,
      bollingerMiddle: undefined,
      bollingerLower: undefined,
      rsi: undefined,
      macd: undefined,
      macdSignal: undefined,
      macdHist: undefined,
      isForecast: true,
      projectedBase: f.projectedBase,
      projectedBull: f.projectedBull,
      projectedBear: f.projectedBear,
      upperConfidence: f.upperConfidence,
      lowerConfidence: f.lowerConfidence,
      // Anchor first point to last historical close
      forecastAnchor: idx === 0 ? lastHistorical?.close : undefined,
    }));

    return [...historicalMapped, ...forecastMapped];
  }, [candles, prediction, showAIForecast]);

  // Calculate domain bounds
  const prices = candles.map((c) => c.close).filter((p) => typeof p === 'number');
  if (showAIForecast && prediction?.forecastPath) {
    prediction.forecastPath.forEach((f) => {
      if (f.projectedBull) prices.push(f.projectedBull);
      if (f.projectedBear) prices.push(f.projectedBear);
    });
  }

  const minPrice = prices.length > 0 ? Math.min(...prices) * 0.96 : 0;
  const maxPrice = prices.length > 0 ? Math.max(...prices) * 1.04 : 100;

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload || !payload.length) return null;

    const data = payload[0]?.payload;
    if (!data) return null;

    return (
      <div className="bg-slate-950/95 border border-slate-700/80 rounded-xl p-3.5 shadow-2xl backdrop-blur-md font-mono text-xs max-w-xs z-50">
        <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800">
          <span className="font-bold text-white flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-emerald-400" />
            {data.date}
          </span>
          {data.isForecast && (
            <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              AI Forecast
            </span>
          )}
        </div>

        {data.close !== undefined && (
          <div className="space-y-1 text-slate-300">
            <div className="flex justify-between">
              <span className="text-slate-400">Close:</span>
              <span className="font-bold text-white">${data.close?.toFixed(2)}</span>
            </div>
            {data.open !== undefined && (
              <div className="flex justify-between text-[11px]">
                <span className="text-slate-400">Range:</span>
                <span>${data.low?.toFixed(2)} - ${data.high?.toFixed(2)}</span>
              </div>
            )}
            {data.volume && (
              <div className="flex justify-between text-[11px]">
                <span className="text-slate-400">Volume:</span>
                <span>{(data.volume / 1000000).toFixed(2)}M</span>
              </div>
            )}
            {data.sma20 !== undefined && showSMA20 && (
              <div className="flex justify-between text-[11px] text-cyan-300">
                <span>SMA 20:</span>
                <span>${data.sma20?.toFixed(2)}</span>
              </div>
            )}
            {data.sma50 !== undefined && showSMA50 && (
              <div className="flex justify-between text-[11px] text-amber-300">
                <span>SMA 50:</span>
                <span>${data.sma50?.toFixed(2)}</span>
              </div>
            )}
            {data.rsi !== undefined && (
              <div className="flex justify-between text-[11px] text-emerald-300">
                <span>RSI (14):</span>
                <span>{data.rsi?.toFixed(1)}</span>
              </div>
            )}
          </div>
        )}

        {data.isForecast && (
          <div className="space-y-1.5 text-slate-300">
            <div className="flex justify-between font-bold text-emerald-400">
              <span>Base Prediction:</span>
              <span>${data.projectedBase?.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-[11px] text-teal-300">
              <span>Bull Target:</span>
              <span>${data.projectedBull?.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-[11px] text-rose-300">
              <span>Bear Target:</span>
              <span>${data.projectedBear?.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-800">
              <span>Confidence:</span>
              <span>${data.lowerConfidence?.toFixed(2)} - ${data.upperConfidence?.toFixed(2)}</span>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800/90 rounded-2xl p-4 sm:p-6 shadow-xl backdrop-blur-sm">
      
      {/* Chart Top Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-slate-800">
        
        {/* Timeframe selector */}
        <div className="flex items-center bg-slate-950/80 p-1 rounded-xl border border-slate-800 font-mono text-xs">
          {timeframes.map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                timeframe === tf
                  ? 'bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>

        {/* Technical Overlays Toggles */}
        <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
          
          {/* AI Forecast Toggle */}
          <button
            onClick={() => setShowAIForecast(!showAIForecast)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-all ${
              showAIForecast
                ? 'bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 border-emerald-500/40 text-emerald-300 font-semibold shadow-sm'
                : 'bg-slate-950/60 border-slate-800 text-slate-500 hover:text-slate-400'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>AI Projection Cone</span>
          </button>

          {/* SMA 20 */}
          <button
            onClick={() => setShowSMA20(!showSMA20)}
            className={`px-2.5 py-1 rounded-lg border text-[11px] transition-all ${
              showSMA20
                ? 'bg-cyan-500/15 border-cyan-500/30 text-cyan-300 font-medium'
                : 'bg-slate-950/60 border-slate-800 text-slate-500'
            }`}
          >
            SMA 20
          </button>

          {/* SMA 50 */}
          <button
            onClick={() => setShowSMA50(!showSMA50)}
            className={`px-2.5 py-1 rounded-lg border text-[11px] transition-all ${
              showSMA50
                ? 'bg-amber-500/15 border-amber-500/30 text-amber-300 font-medium'
                : 'bg-slate-950/60 border-slate-800 text-slate-500'
            }`}
          >
            SMA 50
          </button>

          {/* SMA 200 */}
          <button
            onClick={() => setShowSMA200(!showSMA200)}
            className={`px-2.5 py-1 rounded-lg border text-[11px] transition-all ${
              showSMA200
                ? 'bg-purple-500/15 border-purple-500/30 text-purple-300 font-medium'
                : 'bg-slate-950/60 border-slate-800 text-slate-500'
            }`}
          >
            SMA 200
          </button>

          {/* Bollinger Bands */}
          <button
            onClick={() => setShowBollinger(!showBollinger)}
            className={`px-2.5 py-1 rounded-lg border text-[11px] transition-all ${
              showBollinger
                ? 'bg-indigo-500/15 border-indigo-500/30 text-indigo-300 font-medium'
                : 'bg-slate-950/60 border-slate-800 text-slate-500'
            }`}
          >
            Bollinger
          </button>

          {/* Volume */}
          <button
            onClick={() => setShowVolume(!showVolume)}
            className={`px-2.5 py-1 rounded-lg border text-[11px] transition-all ${
              showVolume
                ? 'bg-slate-800 border-slate-700 text-slate-200 font-medium'
                : 'bg-slate-950/60 border-slate-800 text-slate-500'
            }`}
          >
            Volume
          </button>

          {/* Sub-Chart Selector */}
          <div className="flex items-center bg-slate-950/80 p-0.5 rounded-lg border border-slate-800 ml-1">
            <button
              onClick={() => setActiveSubChart('rsi')}
              className={`px-2 py-1 rounded text-[11px] ${
                activeSubChart === 'rsi' ? 'bg-emerald-500/20 text-emerald-300 font-bold' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              RSI
            </button>
            <button
              onClick={() => setActiveSubChart('macd')}
              className={`px-2 py-1 rounded text-[11px] ${
                activeSubChart === 'macd' ? 'bg-emerald-500/20 text-emerald-300 font-bold' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              MACD
            </button>
            <button
              onClick={() => setActiveSubChart('none')}
              className={`px-2 py-1 rounded text-[11px] ${
                activeSubChart === 'none' ? 'bg-slate-800 text-slate-300 font-medium' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              Off
            </button>
          </div>
        </div>
      </div>

      {/* Main Price & Forecast Chart */}
      <div className="w-full h-[380px] sm:h-[420px]">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <defs>
              {/* Historical Price Gradient */}
              <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
              </linearGradient>

              {/* AI Forecast Confidence Cone Gradient */}
              <linearGradient id="forecastConeGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.03} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />

            <XAxis
              dataKey="date"
              stroke="#64748b"
              fontSize={10}
              tickLine={false}
              axisLine={{ stroke: '#334155' }}
              minTickGap={30}
              fontFamily="monospace"
            />
            <YAxis
              domain={[minPrice, maxPrice]}
              stroke="#64748b"
              fontSize={10}
              tickLine={false}
              axisLine={{ stroke: '#334155' }}
              tickFormatter={(val) => `$${val.toFixed(0)}`}
              orientation="right"
              fontFamily="monospace"
            />

            <Tooltip content={<CustomTooltip />} />

            {/* Bollinger Band Upper & Lower */}
            {showBollinger && (
              <>
                <Line
                  type="monotone"
                  dataKey="bollingerUpper"
                  stroke="#6366f1"
                  strokeWidth={1}
                  strokeDasharray="2 2"
                  dot={false}
                  name="BB Upper"
                />
                <Line
                  type="monotone"
                  dataKey="bollingerLower"
                  stroke="#6366f1"
                  strokeWidth={1}
                  strokeDasharray="2 2"
                  dot={false}
                  name="BB Lower"
                />
              </>
            )}

            {/* SMA 20 */}
            {showSMA20 && (
              <Line
                type="monotone"
                dataKey="sma20"
                stroke="#06b6d4"
                strokeWidth={1.5}
                dot={false}
                name="SMA 20"
              />
            )}

            {/* SMA 50 */}
            {showSMA50 && (
              <Line
                type="monotone"
                dataKey="sma50"
                stroke="#f59e0b"
                strokeWidth={1.5}
                dot={false}
                name="SMA 50"
              />
            )}

            {/* SMA 200 */}
            {showSMA200 && (
              <Line
                type="monotone"
                dataKey="sma200"
                stroke="#a855f7"
                strokeWidth={1.5}
                dot={false}
                name="SMA 200"
              />
            )}

            {/* Volume Overlay Bars (scaled) */}
            {showVolume && (
              <Bar
                dataKey="volume"
                yAxisId={0}
                fill="#334155"
                opacity={0.3}
                barSize={4}
              />
            )}

            {/* Historical Price Area */}
            <Area
              type="monotone"
              dataKey="close"
              stroke="#10b981"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#priceGradient)"
              dot={false}
              name="Price"
            />

            {/* AI Projected Base Trajectory */}
            {showAIForecast && (
              <>
                {/* Confidence Interval Upper/Lower Area */}
                <Area
                  type="monotone"
                  dataKey="upperConfidence"
                  stroke="transparent"
                  fill="url(#forecastConeGradient)"
                  fillOpacity={1}
                  dot={false}
                  name="Upper Conf"
                />
                
                {/* Projected Bull Line */}
                <Line
                  type="monotone"
                  dataKey="projectedBull"
                  stroke="#10b981"
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                  dot={false}
                  name="Bull Trajectory"
                />

                {/* Projected Base Line */}
                <Line
                  type="monotone"
                  dataKey="projectedBase"
                  stroke="#38bdf8"
                  strokeWidth={2.5}
                  dot={false}
                  name="Base Trajectory"
                />

                {/* Projected Bear Line */}
                <Line
                  type="monotone"
                  dataKey="projectedBear"
                  stroke="#f43f5e"
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                  dot={false}
                  name="Bear Trajectory"
                />
              </>
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Sub-Chart (RSI or MACD) */}
      {activeSubChart !== 'none' && (
        <div className="mt-4 pt-3 border-t border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider">
              {activeSubChart === 'rsi' ? 'RSI (14) Momentum Indicator' : 'MACD (12, 26, 9) Convergence / Divergence'}
            </span>
            {activeSubChart === 'rsi' && (
              <div className="flex items-center gap-3 text-[10px] font-mono">
                <span className="text-rose-400">Overbought: 70</span>
                <span className="text-emerald-400">Oversold: 30</span>
              </div>
            )}
          </div>

          <div className="w-full h-24 sm:h-28">
            <ResponsiveContainer width="100%" height="100%">
              {activeSubChart === 'rsi' ? (
                <ComposedChart data={chartData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="date" hide />
                  <YAxis
                    domain={[0, 100]}
                    ticks={[30, 50, 70]}
                    stroke="#64748b"
                    fontSize={9}
                    tickLine={false}
                    axisLine={{ stroke: '#334155' }}
                    orientation="right"
                    fontFamily="monospace"
                  />
                  <ReferenceLine y={70} stroke="#f43f5e" strokeDasharray="3 3" strokeWidth={1} />
                  <ReferenceLine y={30} stroke="#10b981" strokeDasharray="3 3" strokeWidth={1} />
                  <ReferenceLine y={50} stroke="#475569" strokeDasharray="2 2" />
                  <Line
                    type="monotone"
                    dataKey="rsi"
                    stroke="#38bdf8"
                    strokeWidth={2}
                    dot={false}
                  />
                </ComposedChart>
              ) : (
                <ComposedChart data={chartData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="date" hide />
                  <YAxis
                    stroke="#64748b"
                    fontSize={9}
                    tickLine={false}
                    axisLine={{ stroke: '#334155' }}
                    orientation="right"
                    fontFamily="monospace"
                  />
                  <ReferenceLine y={0} stroke="#475569" />
                  <Bar
                    dataKey="macdHist"
                    fill="#10b981"
                    barSize={3}
                  />
                  <Line
                    type="monotone"
                    dataKey="macd"
                    stroke="#38bdf8"
                    strokeWidth={1.5}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="macdSignal"
                    stroke="#f59e0b"
                    strokeWidth={1.5}
                    dot={false}
                  />
                </ComposedChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
};
