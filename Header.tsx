import React, { useState } from 'react';
import { 
  TrendingUp, 
  Search, 
  Cpu, 
  Activity, 
  RefreshCw, 
  Sliders, 
  History, 
  Globe2, 
  ShieldCheck,
  Zap
} from 'lucide-react';
import { KNOWN_STOCKS } from '../../server/stockDataService';

interface HeaderProps {
  currentTicker: string;
  onSelectTicker: (ticker: string) => void;
  onRunPrediction: () => void;
  isLoading: boolean;
  onOpenBacktest: () => void;
  onOpenScenario: () => void;
  activeView: 'forecast' | 'agents' | 'news' | 'technical';
  setActiveView: (view: 'forecast' | 'agents' | 'news' | 'technical') => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTicker,
  onSelectTicker,
  onRunPrediction,
  isLoading,
  onOpenBacktest,
  onOpenScenario,
  activeView,
  setActiveView,
}) => {
  const [searchInput, setSearchInput] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const popularSymbols = Object.keys(KNOWN_STOCKS);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      onSelectTicker(searchInput.trim().toUpperCase());
      setSearchInput('');
      setIsDropdownOpen(false);
    }
  };

  const filteredSymbols = popularSymbols.filter((s) =>
    s.toLowerCase().includes(searchInput.toLowerCase()) ||
    KNOWN_STOCKS[s]?.name.toLowerCase().includes(searchInput.toLowerCase())
  );

  return (
    <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo & Identity */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 via-teal-600 to-cyan-600 p-[1px] shadow-lg shadow-emerald-500/20">
              <div className="w-full h-full bg-slate-950 rounded-xl flex items-center justify-center">
                <Cpu className="w-5 h-5 text-emerald-400 animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-base font-bold tracking-tight text-white">
                  QUANTUM<span className="text-emerald-400">.AI</span>
                </span>
                <span className="text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Agent v3.7
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Predictive Synthesis • Technicals • Live Sentiment
              </p>
            </div>
          </div>

          {/* Search Ticker Input */}
          <div className="relative flex-1 max-w-md">
            <form onSubmit={handleSearchSubmit} className="relative">
              <div className="relative flex items-center">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => {
                    setSearchInput(e.target.value);
                    setIsDropdownOpen(true);
                  }}
                  onFocus={() => setIsDropdownOpen(true)}
                  placeholder="Search ticker (e.g. NVDA, AAPL, TSLA, SPY)..."
                  className="w-full bg-slate-900/90 border border-slate-800 focus:border-emerald-500/50 rounded-lg pl-9 pr-20 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all font-mono"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 px-2.5 py-1 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 text-[11px] font-mono font-medium rounded border border-emerald-500/30 transition-all"
                >
                  Lookup
                </button>
              </div>
            </form>

            {/* Dropdown Suggestions */}
            {isDropdownOpen && searchInput && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-slate-900 border border-slate-800 rounded-lg shadow-2xl overflow-hidden z-50 max-h-60 overflow-y-auto font-mono text-xs">
                {filteredSymbols.length > 0 ? (
                  filteredSymbols.map((ticker) => {
                    const meta = KNOWN_STOCKS[ticker];
                    return (
                      <button
                        key={ticker}
                        onClick={() => {
                          onSelectTicker(ticker);
                          setSearchInput('');
                          setIsDropdownOpen(false);
                        }}
                        className="w-full text-left px-3 py-2 hover:bg-slate-800/80 flex items-center justify-between border-b border-slate-800/40 last:border-0 transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white">{ticker}</span>
                          <span className="text-slate-400 text-[11px] truncate max-w-[180px]">
                            {meta?.name}
                          </span>
                        </div>
                        <span className="text-[10px] text-emerald-400 font-semibold">
                          ${meta?.basePrice.toFixed(2)}
                        </span>
                      </button>
                    );
                  })
                ) : (
                  <button
                    onClick={() => {
                      onSelectTicker(searchInput.trim().toUpperCase());
                      setSearchInput('');
                      setIsDropdownOpen(false);
                    }}
                    className="w-full text-left px-3 py-2.5 hover:bg-slate-800 text-slate-300 flex items-center justify-between"
                  >
                    <span>Analyze Custom Symbol: <strong className="text-emerald-400">{searchInput.toUpperCase()}</strong></span>
                    <Zap className="w-3.5 h-3.5 text-emerald-400" />
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Action Tools & Tabs */}
          <div className="flex items-center gap-2">
            
            {/* View Switcher Tabs */}
            <div className="hidden lg:flex items-center bg-slate-900/80 p-1 rounded-lg border border-slate-800 text-xs font-mono">
              <button
                onClick={() => setActiveView('forecast')}
                className={`px-3 py-1.5 rounded-md transition-all ${
                  activeView === 'forecast'
                    ? 'bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Forecast View
              </button>
              <button
                onClick={() => setActiveView('agents')}
                className={`px-3 py-1.5 rounded-md transition-all ${
                  activeView === 'agents'
                    ? 'bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Multi-Agents
              </button>
              <button
                onClick={() => setActiveView('news')}
                className={`px-3 py-1.5 rounded-md transition-all ${
                  activeView === 'news'
                    ? 'bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                News Sentiment
              </button>
              <button
                onClick={() => setActiveView('technical')}
                className={`px-3 py-1.5 rounded-md transition-all ${
                  activeView === 'technical'
                    ? 'bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Indicators
              </button>
            </div>

            {/* Backtest Button */}
            <button
              onClick={onOpenBacktest}
              className="px-2.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-all shadow-sm"
              title="Run Historical Backtest"
            >
              <History className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden sm:inline">Backtest</span>
            </button>

            {/* Scenario Simulator Button */}
            <button
              onClick={onOpenScenario}
              className="px-2.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-all shadow-sm"
              title="Scenario Stress Testing"
            >
              <Sliders className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Scenario</span>
            </button>

            {/* Run Prediction Button */}
            <button
              onClick={onRunPrediction}
              disabled={isLoading}
              className="px-3.5 py-1.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold text-xs font-mono rounded-lg flex items-center gap-1.5 shadow-lg shadow-emerald-500/25 transition-all disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
              <span>{isLoading ? 'Synthesizing...' : 'Predict AI'}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
