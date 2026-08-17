import React, { useState } from 'react';
import {
  Newspaper,
  TrendingUp,
  TrendingDown,
  ExternalLink,
  Flame,
  Clock,
  Sparkles,
  Filter,
} from 'lucide-react';
import { NewsSentimentItem } from '../types';

interface SentimentRadarProps {
  newsItems: NewsSentimentItem[];
  ticker: string;
  isLoading: boolean;
}

export const SentimentRadar: React.FC<SentimentRadarProps> = ({
  newsItems,
  ticker,
  isLoading,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('ALL');

  const filters = ['ALL', 'EARNINGS', 'ANALYST', 'PRODUCT', 'REGULATION', 'FINANCIALS'];

  const filteredNews =
    selectedFilter === 'ALL'
      ? newsItems
      : newsItems.filter((item) => item.catalystType === selectedFilter);

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl backdrop-blur-sm">
      
      {/* Header & Filter Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400">
            <Flame className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-base font-bold font-mono text-white">
              Real-Time News & Sentiment Radar
            </h2>
            <p className="text-xs text-slate-400 font-mono">
              Live sentiment extraction & catalyst impact assessment for ${ticker}
            </p>
          </div>
        </div>

        {/* Catalyst Filters */}
        <div className="flex flex-wrap items-center gap-1 bg-slate-950/80 p-1 rounded-xl border border-slate-800 font-mono text-xs">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-2.5 py-1 rounded-lg text-[11px] transition-all ${
                selectedFilter === filter
                  ? 'bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* News Stream List */}
      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 bg-slate-950/60 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : filteredNews.length === 0 ? (
        <div className="text-center py-10 text-slate-500 font-mono text-xs">
          No news catalysts found matching category {selectedFilter}.
        </div>
      ) : (
        <div className="space-y-3.5">
          {filteredNews.map((item) => {
            const isBull = item.sentimentScore > 10;
            const isBear = item.sentimentScore < -10;

            return (
              <div
                key={item.id}
                className="bg-slate-950/70 border border-slate-800 hover:border-slate-700 rounded-xl p-4 transition-all font-mono group"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                        isBull
                          ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                          : isBear
                          ? 'bg-rose-500/15 text-rose-400 border-rose-500/30'
                          : 'bg-slate-800 text-slate-300 border-slate-700'
                      }`}
                    >
                      {item.sentimentCategory} ({item.sentimentScore > 0 ? '+' : ''}
                      {item.sentimentScore})
                    </span>
                    <span className="text-[10px] text-cyan-400 px-1.5 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20">
                      {item.catalystType}
                    </span>
                    <span className="text-[10px] text-slate-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {item.publishedAt}
                    </span>
                  </div>

                  <span className="text-[11px] text-slate-400 shrink-0 font-medium">
                    {item.source}
                  </span>
                </div>

                <h3 className="text-xs font-bold text-white mb-1.5 group-hover:text-emerald-300 transition-colors leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs text-slate-300 mb-3 leading-relaxed">
                  {item.snippet}
                </p>

                {/* AI Impact Interpretation Box */}
                <div className="bg-slate-900/90 border border-slate-800/80 rounded-lg p-2.5 flex items-start gap-2 text-[11px] text-slate-300">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-emerald-400">AI Catalyst Analysis: </span>
                    <span>{item.aiAnalysis}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
