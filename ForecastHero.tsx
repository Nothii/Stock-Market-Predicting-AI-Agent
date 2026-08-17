import React from 'react';
import {
  TrendingUp,
  TrendingDown,
  Target,
  Shield,
  Zap,
  AlertTriangle,
  CheckCircle2,
  Globe2,
  Clock,
  Sparkles,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import { AIPredictionResult, StockQuote } from '../types';

interface ForecastHeroProps {
  prediction: AIPredictionResult | null;
  quote: StockQuote | null;
  isLoading: boolean;
}

export const ForecastHero: React.FC<ForecastHeroProps> = ({
  prediction,
  quote,
  isLoading,
}) => {
  if (isLoading || !prediction || !quote) {
    return (
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl animate-pulse">
        <div className="flex items-center justify-between mb-4">
          <div className="h-6 bg-slate-800 rounded w-1/3" />
          <div className="h-6 bg-slate-800 rounded w-24" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="h-28 bg-slate-800/60 rounded-xl" />
          <div className="h-28 bg-slate-800/60 rounded-xl" />
          <div className="h-28 bg-slate-800/60 rounded-xl" />
          <div className="h-28 bg-slate-800/60 rounded-xl" />
        </div>
      </div>
    );
  }

  const { recommendation, convictionScore, expectedReturn30d, priceTargets, invalidationTriggers, searchGrounded } = prediction;

  const isBullish = recommendation === 'STRONG_BUY' || recommendation === 'BUY';
  const isBearish = recommendation === 'STRONG_SELL' || recommendation === 'SELL';

  const badgeColors: Record<string, string> = {
    STRONG_BUY: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-emerald-500/20',
    BUY: 'bg-teal-500/20 text-teal-300 border-teal-500/40 shadow-teal-500/20',
    NEUTRAL: 'bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-amber-500/20',
    SELL: 'bg-rose-500/20 text-rose-300 border-rose-500/40 shadow-rose-500/20',
    STRONG_SELL: 'bg-red-600/25 text-red-300 border-red-500/50 shadow-red-500/25',
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-900/95 to-slate-950 border border-slate-800 rounded-2xl p-5 sm:p-7 shadow-2xl backdrop-blur-md relative overflow-hidden">
      
      {/* Background glow accent */}
      <div
        className={`absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl pointer-events-none opacity-20 ${
          isBullish ? 'bg-emerald-500' : isBearish ? 'bg-rose-500' : 'bg-amber-500'
        }`}
      />

      {/* Header section */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-5 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl font-bold font-mono text-white tracking-tight">
              {prediction.ticker}
            </span>
            <span className="text-sm font-medium text-slate-400">
              {prediction.companyName}
            </span>
            {searchGrounded && (
              <span className="flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/25">
                <Globe2 className="w-3 h-3" />
                Live Grounded
              </span>
            )}
          </div>
          <p className="text-xs text-slate-400 font-mono">
            Sector: <span className="text-slate-300">{quote.sector}</span> • Beta:{' '}
            <span className="text-slate-300">{quote.beta}</span> • Market Cap:{' '}
            <span className="text-slate-300">{quote.marketCap}</span>
          </p>
        </div>

        {/* Action Recommendation Badge */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
              AI Consensus Signal
            </span>
            <div
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border font-mono font-bold text-xs shadow-lg uppercase tracking-wider ${
                badgeColors[recommendation] || badgeColors.NEUTRAL
              }`}
            >
              {isBullish ? (
                <TrendingUp className="w-4 h-4" />
              ) : isBearish ? (
                <TrendingDown className="w-4 h-4" />
              ) : (
                <Zap className="w-4 h-4" />
              )}
              <span>{recommendation.replace('_', ' ')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
        
        {/* Conviction Gauge */}
        <div className="bg-slate-950/70 border border-slate-800/80 rounded-xl p-4 font-mono">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1.5">
            <span>Conviction Rating</span>
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-white mb-2">
            {convictionScore}%
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full transition-all duration-1000"
              style={{ width: `${convictionScore}%` }}
            />
          </div>
          <span className="text-[10px] text-slate-500 mt-1 block">
            Multi-agent confidence score
          </span>
        </div>

        {/* 30-Day Base Target */}
        <div className="bg-slate-950/70 border border-slate-800/80 rounded-xl p-4 font-mono">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1.5">
            <span>30-Day Target</span>
            <Target className="w-3.5 h-3.5 text-cyan-400" />
          </div>
          <div className="text-2xl font-bold text-cyan-300 mb-1">
            ${priceTargets.horizon30d.base.toFixed(2)}
          </div>
          <div className="flex items-center gap-1 text-xs">
            <span
              className={`font-semibold flex items-center ${
                priceTargets.horizon30d.changePercent >= 0 ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {priceTargets.horizon30d.changePercent >= 0 ? (
                <ArrowUpRight className="w-3.5 h-3.5" />
              ) : (
                <ArrowDownRight className="w-3.5 h-3.5" />
              )}
              {priceTargets.horizon30d.changePercent >= 0 ? '+' : ''}
              {priceTargets.horizon30d.changePercent.toFixed(2)}%
            </span>
            <span className="text-[10px] text-slate-500">expected</span>
          </div>
        </div>

        {/* 7-Day Short Horizon */}
        <div className="bg-slate-950/70 border border-slate-800/80 rounded-xl p-4 font-mono">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1.5">
            <span>7-Day Tactical</span>
            <Clock className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div className="text-2xl font-bold text-white mb-1">
            ${priceTargets.horizon7d.base.toFixed(2)}
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span>Bull: ${priceTargets.horizon7d.bull.toFixed(2)}</span>
            <span>Bear: ${priceTargets.horizon7d.bear.toFixed(2)}</span>
          </div>
        </div>

        {/* Dynamic Stop-Loss & Risk */}
        <div className="bg-slate-950/70 border border-slate-800/80 rounded-xl p-4 font-mono">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1.5">
            <span>Recommended Stop</span>
            <Shield className="w-3.5 h-3.5 text-rose-400" />
          </div>
          <div className="text-2xl font-bold text-rose-400 mb-1">
            ${prediction.agents.macroRisk.recommendedStopLoss.toFixed(2)}
          </div>
          <div className="text-[11px] text-slate-400 flex items-center justify-between">
            <span>R/R: {prediction.agents.macroRisk.riskRewardRatio}x</span>
            <span className="text-slate-500">Dynamic Floor</span>
          </div>
        </div>
      </div>

      {/* Target Horizons Breakdown Table */}
      <div className="bg-slate-950/50 border border-slate-800/80 rounded-xl p-4 mb-5 font-mono text-xs overflow-x-auto">
        <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
          <Target className="w-3.5 h-3.5 text-emerald-400" />
          <span>Multivariate Scenario Horizon Targets</span>
        </div>
        <div className="grid grid-cols-4 gap-2 text-center min-w-[380px]">
          <div className="text-left font-bold text-slate-500">Horizon</div>
          <div className="font-bold text-rose-400">Bear Case (-1.5σ)</div>
          <div className="font-bold text-cyan-300">Base Prediction (μ)</div>
          <div className="font-bold text-emerald-400">Bull Case (+1.5σ)</div>

          <div className="text-left text-slate-300 py-1.5 border-t border-slate-800/80">7 Days</div>
          <div className="text-rose-400/90 py-1.5 border-t border-slate-800/80">${priceTargets.horizon7d.bear.toFixed(2)}</div>
          <div className="text-cyan-300 font-semibold py-1.5 border-t border-slate-800/80">${priceTargets.horizon7d.base.toFixed(2)}</div>
          <div className="text-emerald-400/90 py-1.5 border-t border-slate-800/80">${priceTargets.horizon7d.bull.toFixed(2)}</div>

          <div className="text-left text-slate-300 py-1.5 border-t border-slate-800/80">30 Days</div>
          <div className="text-rose-400/90 py-1.5 border-t border-slate-800/80">${priceTargets.horizon30d.bear.toFixed(2)}</div>
          <div className="text-cyan-300 font-semibold py-1.5 border-t border-slate-800/80">${priceTargets.horizon30d.base.toFixed(2)}</div>
          <div className="text-emerald-400/90 py-1.5 border-t border-slate-800/80">${priceTargets.horizon30d.bull.toFixed(2)}</div>

          <div className="text-left text-slate-300 py-1.5 border-t border-slate-800/80">90 Days</div>
          <div className="text-rose-400/90 py-1.5 border-t border-slate-800/80">${priceTargets.horizon90d.bear.toFixed(2)}</div>
          <div className="text-cyan-300 font-semibold py-1.5 border-t border-slate-800/80">${priceTargets.horizon90d.base.toFixed(2)}</div>
          <div className="text-emerald-400/90 py-1.5 border-t border-slate-800/80">${priceTargets.horizon90d.bull.toFixed(2)}</div>
        </div>
      </div>

      {/* Executive Strategy Synthesis & Invalidation Triggers */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        
        {/* Executive Summary */}
        <div className="lg:col-span-2 bg-slate-950/60 border border-slate-800/70 rounded-xl p-4 font-mono">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
            Executive Synthesis & Strategic Playbook
          </span>
          <p className="text-xs text-slate-300 leading-relaxed mb-3">
            {prediction.executiveSummary}
          </p>
          <div className="flex items-center gap-2 p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
            <span className="font-semibold">{prediction.recommendedAction}</span>
          </div>
        </div>

        {/* Invalidation Rules */}
        <div className="bg-slate-950/60 border border-slate-800/70 rounded-xl p-4 font-mono text-xs">
          <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider block mb-2 flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Thesis Invalidation Triggers</span>
          </span>
          <ul className="space-y-2 text-slate-400 text-[11px]">
            {invalidationTriggers.map((trigger, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <span className="text-amber-400/80 font-bold">•</span>
                <span>{trigger}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
