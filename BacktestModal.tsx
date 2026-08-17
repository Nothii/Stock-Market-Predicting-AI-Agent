import React, { useState, useEffect } from 'react';
import {
  History,
  X,
  TrendingUp,
  Award,
  CheckCircle,
  XCircle,
  BarChart3,
  Percent,
  Layers,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import { BacktestResult } from '../types';

interface BacktestModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentTicker: string;
}

export const BacktestModal: React.FC<BacktestModalProps> = ({
  isOpen,
  onClose,
  currentTicker,
}) => {
  const [lookbackDays, setLookbackDays] = useState<number>(60);
  const [result, setResult] = useState<BacktestResult | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchBacktest = async (days: number) => {
    setLoading(true);
    try {
      const res = await fetch('/api/stocks/backtest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ticker: currentTicker, lookbackDays: days }),
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error('Failed to run backtest:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchBacktest(lookbackDays);
    }
  }, [isOpen, currentTicker]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl max-w-2xl w-full p-6 shadow-2xl font-mono text-xs max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-400">
              <History className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white">
                Historical AI Accuracy & Backtest Engine (${currentTicker})
              </h2>
              <p className="text-[11px] text-slate-400">
                Evaluating model accuracy and simulated P&L on historical test samples
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Lookback Range Selectors */}
        <div className="flex items-center justify-between gap-3 mb-5 shrink-0">
          <span className="text-slate-400">Test Period:</span>
          <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
            {[30, 60, 90, 180].map((days) => (
              <button
                key={days}
                onClick={() => {
                  setLookbackDays(days);
                  fetchBacktest(days);
                }}
                className={`px-3 py-1 rounded-lg transition-all ${
                  lookbackDays === days
                    ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/30'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {days} Days
              </button>
            ))}
          </div>
        </div>

        {/* Results Body */}
        {loading ? (
          <div className="py-20 text-center text-slate-400">
            <div className="w-8 h-8 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <span>Simulating algorithmic walk-forward execution...</span>
          </div>
        ) : result ? (
          <div className="overflow-y-auto flex-1 pr-1 space-y-5 scrollbar-thin scrollbar-thumb-slate-700">
            
            {/* Stat Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              
              <div className="bg-slate-950/70 p-3.5 rounded-xl border border-slate-800">
                <span className="text-slate-500 text-[10px] block mb-1">Directional Accuracy</span>
                <span className="text-xl font-bold text-emerald-400">
                  {result.accuracyRate}%
                </span>
                <span className="text-[10px] text-slate-500 block mt-0.5">
                  {result.totalPredictions} sample points
                </span>
              </div>

              <div className="bg-slate-950/70 p-3.5 rounded-xl border border-slate-800">
                <span className="text-slate-500 text-[10px] block mb-1">Simulated Strategy Return</span>
                <span
                  className={`text-xl font-bold ${
                    result.simulatedReturnPercent >= 0 ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {result.simulatedReturnPercent >= 0 ? '+' : ''}
                  {result.simulatedReturnPercent}%
                </span>
                <span className="text-[10px] text-slate-500 block mt-0.5">
                  vs Benchmark: {result.benchmarkReturnPercent}%
                </span>
              </div>

              <div className="bg-slate-950/70 p-3.5 rounded-xl border border-slate-800">
                <span className="text-slate-500 text-[10px] block mb-1">Sharpe Ratio</span>
                <span className="text-xl font-bold text-cyan-300">
                  {result.sharpeRatio}
                </span>
                <span className="text-[10px] text-slate-500 block mt-0.5">
                  Risk-adjusted return
                </span>
              </div>

              <div className="bg-slate-950/70 p-3.5 rounded-xl border border-slate-800">
                <span className="text-slate-500 text-[10px] block mb-1">Max Drawdown</span>
                <span className="text-xl font-bold text-rose-400">
                  -{result.maxDrawdown}%
                </span>
                <span className="text-[10px] text-slate-500 block mt-0.5">
                  Controlled downside
                </span>
              </div>
            </div>

            {/* Simulated Execution Log Table */}
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                Simulated Signal Execution History
              </span>
              <div className="bg-slate-950/70 rounded-xl border border-slate-800 overflow-hidden">
                <table className="w-full text-left text-[11px]">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-500 bg-slate-900/50">
                      <th className="p-2.5">Date</th>
                      <th className="p-2.5">Predicted Signal</th>
                      <th className="p-2.5">Predicted Target</th>
                      <th className="p-2.5">Actual Close</th>
                      <th className="p-2.5">Outcome</th>
                      <th className="p-2.5 text-right">P&L</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {result.trades.map((trade, idx) => (
                      <tr key={idx} className="hover:bg-slate-800/30">
                        <td className="p-2.5 text-slate-300">{trade.date}</td>
                        <td className="p-2.5 font-bold text-slate-200">
                          {trade.signal.replace('_', ' ')}
                        </td>
                        <td className="p-2.5 text-cyan-300">${trade.predictedPrice.toFixed(2)}</td>
                        <td className="p-2.5 text-white font-medium">${trade.actualPrice.toFixed(2)}</td>
                        <td className="p-2.5">
                          <span
                            className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                              trade.outcome === 'WIN'
                                ? 'bg-emerald-500/20 text-emerald-400'
                                : trade.outcome === 'LOSS'
                                ? 'bg-rose-500/20 text-rose-400'
                                : 'bg-slate-800 text-slate-400'
                            }`}
                          >
                            {trade.outcome}
                          </span>
                        </td>
                        <td
                          className={`p-2.5 text-right font-bold ${
                            trade.profitPercent >= 0 ? 'text-emerald-400' : 'text-rose-400'
                          }`}
                        >
                          {trade.profitPercent >= 0 ? '+' : ''}
                          {trade.profitPercent}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : null}

        {/* Footer */}
        <div className="pt-4 mt-4 border-t border-slate-800 flex justify-end shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-bold transition-colors"
          >
            Close Backtest
          </button>
        </div>
      </div>
    </div>
  );
};
