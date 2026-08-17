import React, { useState } from 'react';
import {
  Activity,
  Cpu,
  Newspaper,
  ShieldAlert,
  Sliders,
  TrendingUp,
  TrendingDown,
  Layers,
  CheckCircle2,
  ExternalLink,
  ChevronRight,
} from 'lucide-react';
import { AIPredictionResult } from '../types';

interface MultiAgentDeliberationProps {
  prediction: AIPredictionResult | null;
}

export const MultiAgentDeliberation: React.FC<MultiAgentDeliberationProps> = ({
  prediction,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'technical' | 'sentiment' | 'macro'>('all');

  if (!prediction) return null;

  const { technical, sentiment, macroRisk } = prediction.agents;

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl backdrop-blur-sm">
      
      {/* Title & Agent Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-emerald-400" />
            <h2 className="text-base font-bold font-mono text-white">
              Autonomous Multi-Agent Deliberation Network
            </h2>
          </div>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            4 specialized AI agents evaluating independent market dimensions
          </p>
        </div>

        <div className="flex items-center bg-slate-950/80 p-1 rounded-xl border border-slate-800 font-mono text-xs">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'all'
                ? 'bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            All Agents
          </button>
          <button
            onClick={() => setActiveTab('technical')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'technical'
                ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Technical
          </button>
          <button
            onClick={() => setActiveTab('sentiment')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'sentiment'
                ? 'bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Sentiment
          </button>
          <button
            onClick={() => setActiveTab('macro')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'macro'
                ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Macro / Risk
          </button>
        </div>
      </div>

      {/* Agents Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        
        {/* Agent 1: AlphaTech Quantitative Agent */}
        {(activeTab === 'all' || activeTab === 'technical') && (
          <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-5 flex flex-col justify-between font-mono hover:border-cyan-500/30 transition-all">
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-400">
                    <Activity className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-white tracking-wide">
                      {technical.agentName}
                    </h3>
                    <span className="text-[10px] text-cyan-400">Technicals & Oscillators</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                    {technical.signal.replace('_', ' ')}
                  </span>
                  <span className="text-[10px] text-slate-500 block mt-0.5">Score: {technical.score}/100</span>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                {technical.summary}
              </p>

              {/* Key Indicators list */}
              <div className="space-y-2 mb-4">
                {technical.keyIndicators.map((ind, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2 rounded-lg bg-slate-900/80 border border-slate-800 text-[11px]"
                  >
                    <div>
                      <span className="font-bold text-white">{ind.name}: </span>
                      <span className="text-slate-400">{ind.value}</span>
                    </div>
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                        ind.status === 'BULLISH'
                          ? 'bg-emerald-500/15 text-emerald-400'
                          : ind.status === 'BEARISH'
                          ? 'bg-rose-500/15 text-rose-400'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {ind.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pivot Support & Resistance */}
            <div className="pt-3 border-t border-slate-800/80 text-[11px] text-slate-400 flex justify-between">
              <div>
                <span className="text-slate-500 block text-[10px]">Support Pivots</span>
                <span className="font-bold text-emerald-400">
                  ${technical.supportLevels?.join(', $') || 'N/A'}
                </span>
              </div>
              <div className="text-right">
                <span className="text-slate-500 block text-[10px]">Resistance Pivots</span>
                <span className="font-bold text-rose-400">
                  ${technical.resistanceLevels?.join(', $') || 'N/A'}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Agent 2: SentioPulse News & Sentiment Agent */}
        {(activeTab === 'all' || activeTab === 'sentiment') && (
          <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-5 flex flex-col justify-between font-mono hover:border-emerald-500/30 transition-all">
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400">
                    <Newspaper className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-white tracking-wide">
                      {sentiment.agentName}
                    </h3>
                    <span className="text-[10px] text-emerald-400">Grounded Media Radar</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    {sentiment.sentimentSignal.replace('_', ' ')}
                  </span>
                  <span className="text-[10px] text-slate-500 block mt-0.5">Index: {sentiment.overallSentimentScore > 0 ? '+' : ''}{sentiment.overallSentimentScore}</span>
                </div>
              </div>

              {/* Sentiment Ratio Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                  <span className="text-emerald-400">Bullish {sentiment.bullishPercentage}%</span>
                  <span className="text-slate-400">Neutral {sentiment.neutralPercentage}%</span>
                  <span className="text-rose-400">Bearish {sentiment.bearishPercentage}%</span>
                </div>
                <div className="flex h-2 rounded-full overflow-hidden bg-slate-800">
                  <div
                    style={{ width: `${sentiment.bullishPercentage}%` }}
                    className="bg-emerald-400"
                  />
                  <div
                    style={{ width: `${sentiment.neutralPercentage}%` }}
                    className="bg-slate-500"
                  />
                  <div
                    style={{ width: `${sentiment.bearishPercentage}%` }}
                    className="bg-rose-400"
                  />
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                {sentiment.summary}
              </p>

              {/* Key Catalysts */}
              <div className="space-y-2 mb-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Identified Catalysts
                </span>
                {sentiment.keyCatalysts?.slice(0, 3).map((cat, idx) => (
                  <div
                    key={idx}
                    className="p-2 rounded-lg bg-slate-900/80 border border-slate-800 text-[11px]"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span
                        className={`text-[9px] font-bold px-1.5 py-0.2 rounded ${
                          cat.impact === 'POSITIVE'
                            ? 'bg-emerald-500/15 text-emerald-400'
                            : cat.impact === 'NEGATIVE'
                            ? 'bg-rose-500/15 text-rose-400'
                            : 'bg-amber-500/15 text-amber-400'
                        }`}
                      >
                        {cat.impact}
                      </span>
                      <span className="text-[10px] text-slate-500">{cat.timeframe}</span>
                    </div>
                    <span className="text-slate-300 text-[11px] leading-snug">{cat.catalyst}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sources Citation */}
            <div className="pt-3 border-t border-slate-800/80 text-[10px] text-slate-400">
              <span className="text-slate-500 block mb-1">Verified News Grounding</span>
              <div className="space-y-1">
                {sentiment.sources?.slice(0, 2).map((src, idx) => (
                  <div key={idx} className="flex items-center gap-1 text-slate-300 truncate">
                    <ChevronRight className="w-3 h-3 text-emerald-400 shrink-0" />
                    <span className="truncate">{src.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Agent 3: Aegis Macro & Risk Evaluation Agent */}
        {(activeTab === 'all' || activeTab === 'macro') && (
          <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-5 flex flex-col justify-between font-mono hover:border-amber-500/30 transition-all">
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-400">
                    <ShieldAlert className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-white tracking-wide">
                      {macroRisk.agentName}
                    </h3>
                    <span className="text-[10px] text-amber-400">Macro Risk & Regime</span>
                  </div>
                </div>
                <div className="text-right">
                  <span
                    className={`text-xs font-bold px-2 py-0.5 rounded border ${
                      macroRisk.riskRating === 'HIGH' || macroRisk.riskRating === 'VERY_HIGH'
                        ? 'bg-rose-500/15 text-rose-300 border-rose-500/30'
                        : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                    }`}
                  >
                    {macroRisk.riskRating} RISK
                  </span>
                  <span className="text-[10px] text-slate-500 block mt-0.5">Beta: {macroRisk.beta}</span>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                {macroRisk.summary}
              </p>

              {/* Macro Factors Table */}
              <div className="space-y-2 mb-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Regime Pressures
                </span>
                {macroRisk.macroFactors?.map((mf, idx) => (
                  <div
                    key={idx}
                    className="p-2 rounded-lg bg-slate-900/80 border border-slate-800 text-[11px]"
                  >
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="font-bold text-white text-[11px]">{mf.factor}</span>
                      <span
                        className={`text-[9px] font-bold px-1.5 py-0.2 rounded ${
                          mf.stance === 'TAILWIND'
                            ? 'bg-emerald-500/15 text-emerald-400'
                            : mf.stance === 'HEADWIND'
                            ? 'bg-rose-500/15 text-rose-400'
                            : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {mf.stance}
                      </span>
                    </div>
                    <span className="text-slate-400 text-[10px]">{mf.notes}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Risk Ratios */}
            <div className="pt-3 border-t border-slate-800/80 text-[11px] text-slate-400 grid grid-cols-2 gap-2">
              <div>
                <span className="text-slate-500 block text-[10px]">Max Drawdown Risk</span>
                <span className="font-bold text-rose-400">-{macroRisk.maxDrawdownRisk}%</span>
              </div>
              <div className="text-right">
                <span className="text-slate-500 block text-[10px]">Reward-to-Risk</span>
                <span className="font-bold text-emerald-400">{macroRisk.riskRewardRatio} : 1</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
