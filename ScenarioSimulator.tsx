import React, { useState } from 'react';
import { Sliders, RefreshCw, X, Sparkles, Check, AlertCircle } from 'lucide-react';
import { ScenarioAdjustment } from '../types';

interface ScenarioSimulatorProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyScenario: (scenario: ScenarioAdjustment) => void;
  isLoading: boolean;
  currentTicker: string;
}

export const ScenarioSimulator: React.FC<ScenarioSimulatorProps> = ({
  isOpen,
  onClose,
  onApplyScenario,
  isLoading,
  currentTicker,
}) => {
  const [earningsSurprise, setEarningsSurprise] = useState<number>(0);
  const [fedRateChange, setFedRateChange] = useState<number>(0);
  const [sectorMomentum, setSectorMomentum] = useState<number>(0);
  const [volatilitySpike, setVolatilitySpike] = useState<number>(0);

  if (!isOpen) return null;

  const handleReset = () => {
    setEarningsSurprise(0);
    setFedRateChange(0);
    setSectorMomentum(0);
    setVolatilitySpike(0);
  };

  const handleApply = () => {
    onApplyScenario({
      earningsSurprise,
      fedRateChange,
      sectorMomentum,
      volatilitySpike,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl max-w-lg w-full p-6 shadow-2xl font-mono text-xs">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Sliders className="w-5 h-5 text-amber-400" />
            <div>
              <h2 className="text-sm font-bold text-white">
                Scenario Stress-Testing Engine (${currentTicker})
              </h2>
              <p className="text-[11px] text-slate-400">
                Simulate macro & financial shocks on AI target trajectories
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Sliders Form */}
        <div className="space-y-4 mb-6">
          
          {/* Earnings Surprise Slider */}
          <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80">
            <div className="flex justify-between items-center mb-1.5">
              <span className="font-semibold text-slate-300">Earnings EPS Surprise:</span>
              <span
                className={`font-bold ${
                  earningsSurprise > 0
                    ? 'text-emerald-400'
                    : earningsSurprise < 0
                    ? 'text-rose-400'
                    : 'text-slate-400'
                }`}
              >
                {earningsSurprise > 0 ? '+' : ''}
                {earningsSurprise}%
              </span>
            </div>
            <input
              type="range"
              min="-30"
              max="30"
              step="5"
              value={earningsSurprise}
              onChange={(e) => setEarningsSurprise(Number(e.target.value))}
              className="w-full accent-emerald-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-1">
              <span>-30% Miss</span>
              <span>Baseline (0%)</span>
              <span>+30% Beat</span>
            </div>
          </div>

          {/* Fed Interest Rate Shift */}
          <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80">
            <div className="flex justify-between items-center mb-1.5">
              <span className="font-semibold text-slate-300">Federal Reserve Rate Action:</span>
              <span
                className={`font-bold ${
                  fedRateChange < 0
                    ? 'text-emerald-400'
                    : fedRateChange > 0
                    ? 'text-rose-400'
                    : 'text-slate-400'
                }`}
              >
                {fedRateChange > 0 ? '+' : ''}
                {fedRateChange} bps
              </span>
            </div>
            <input
              type="range"
              min="-100"
              max="100"
              step="25"
              value={fedRateChange}
              onChange={(e) => setFedRateChange(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-1">
              <span>-100 bps Cut (Dovish)</span>
              <span>0 bps</span>
              <span>+100 bps Hike (Hawkish)</span>
            </div>
          </div>

          {/* Sector Momentum Shift */}
          <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80">
            <div className="flex justify-between items-center mb-1.5">
              <span className="font-semibold text-slate-300">Broad Sector Momentum:</span>
              <span
                className={`font-bold ${
                  sectorMomentum > 0
                    ? 'text-emerald-400'
                    : sectorMomentum < 0
                    ? 'text-rose-400'
                    : 'text-slate-400'
                }`}
              >
                {sectorMomentum > 0 ? '+' : ''}
                {sectorMomentum}%
              </span>
            </div>
            <input
              type="range"
              min="-20"
              max="20"
              step="5"
              value={sectorMomentum}
              onChange={(e) => setSectorMomentum(Number(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-1">
              <span>-20% Sector Outflow</span>
              <span>Neutral</span>
              <span>+20% Inflow Wave</span>
            </div>
          </div>

          {/* Volatility Spike */}
          <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80">
            <div className="flex justify-between items-center mb-1.5">
              <span className="font-semibold text-slate-300">Market Volatility (VIX Shock):</span>
              <span className="font-bold text-rose-400">+{volatilitySpike}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="80"
              step="10"
              value={volatilitySpike}
              onChange={(e) => setVolatilitySpike(Number(e.target.value))}
              className="w-full accent-rose-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-1">
              <span>Normal Regime</span>
              <span>+40% Shock</span>
              <span>+80% Liquidity Crisis</span>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-800">
          <button
            onClick={handleReset}
            className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium rounded-lg transition-colors"
          >
            Reset Shock Values
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-3 py-2 bg-slate-800/60 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleApply}
              disabled={isLoading}
              className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold rounded-lg transition-all flex items-center gap-1.5 shadow-lg shadow-emerald-500/20"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isLoading ? 'Recalculating...' : 'Apply Shock & Re-Predict'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
