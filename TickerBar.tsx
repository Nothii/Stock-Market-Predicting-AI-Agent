import React from 'react';
import { ArrowUpRight, ArrowDownRight, TrendingUp } from 'lucide-react';
import { StockQuote } from '../types';

interface TickerBarProps {
  watchlist: StockQuote[];
  selectedTicker: string;
  onSelectTicker: (ticker: string) => void;
}

export const TickerBar: React.FC<TickerBarProps> = ({
  watchlist,
  selectedTicker,
  onSelectTicker,
}) => {
  return (
    <div className="bg-slate-900/60 border-b border-slate-800/60 overflow-x-auto py-2.5 scrollbar-thin scrollbar-thumb-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 min-w-max">
          <div className="flex items-center gap-1.5 px-2 py-1 bg-slate-800/80 rounded border border-slate-700/50 text-[10px] font-mono text-slate-400 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            <span className="font-semibold text-slate-300">LIVE FEED</span>
          </div>

          {watchlist.map((item) => {
            const isSelected = item.ticker === selectedTicker;
            const isPositive = item.changePercent >= 0;

            return (
              <button
                key={item.ticker}
                onClick={() => onSelectTicker(item.ticker)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border font-mono text-xs transition-all ${
                  isSelected
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 shadow-sm'
                    : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white'
                }`}
              >
                <span className="font-bold text-white tracking-wider">{item.ticker}</span>
                <span className="font-medium text-slate-200">${item.price.toFixed(2)}</span>
                <span
                  className={`flex items-center text-[11px] font-semibold ${
                    isPositive ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {isPositive ? (
                    <ArrowUpRight className="w-3 h-3" />
                  ) : (
                    <ArrowDownRight className="w-3 h-3" />
                  )}
                  {isPositive ? '+' : ''}
                  {item.changePercent.toFixed(2)}%
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
