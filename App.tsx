import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { TickerBar } from './components/TickerBar';
import { StockChart } from './components/StockChart';
import { ForecastHero } from './components/ForecastHero';
import { MultiAgentDeliberation } from './components/MultiAgentDeliberation';
import { SentimentRadar } from './components/SentimentRadar';
import { TechnicalSignalsTable } from './components/TechnicalSignalsTable';
import { ScenarioSimulator } from './components/ScenarioSimulator';
import { BacktestModal } from './components/BacktestModal';
import { AIPredictionResult, NewsSentimentItem, OHLCV, ScenarioAdjustment, StockQuote, Timeframe } from './types';
import { AlertCircle, RefreshCw, Cpu, Sparkles, TrendingUp, Layers } from 'lucide-react';

export default function App() {
  const [currentTicker, setCurrentTicker] = useState<string>('NVDA');
  const [timeframe, setTimeframe] = useState<Timeframe>('1Y');
  const [activeView, setActiveView] = useState<'forecast' | 'agents' | 'news' | 'technical'>('forecast');

  const [watchlist, setWatchlist] = useState<StockQuote[]>([]);
  const [quote, setQuote] = useState<StockQuote | null>(null);
  const [candles, setCandles] = useState<OHLCV[]>([]);
  const [prediction, setPrediction] = useState<AIPredictionResult | null>(null);
  const [newsItems, setNewsItems] = useState<NewsSentimentItem[]>([]);

  const [isLoadingStock, setIsLoadingStock] = useState<boolean>(true);
  const [isPredicting, setIsPredicting] = useState<boolean>(false);
  const [isLoadingNews, setIsLoadingNews] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Modals
  const [isScenarioOpen, setIsScenarioOpen] = useState<boolean>(false);
  const [isBacktestOpen, setIsBacktestOpen] = useState<boolean>(false);
  const [activeScenario, setActiveScenario] = useState<ScenarioAdjustment | undefined>(undefined);

  // Fetch Watchlist
  const fetchWatchlist = useCallback(async () => {
    try {
      const res = await fetch('/api/stocks/watchlist');
      if (res.ok) {
        const data = await res.json();
        setWatchlist(data);
      }
    } catch (err) {
      console.warn('Watchlist fetch warning:', err);
    }
  }, []);

  // Fetch Stock Data
  const fetchStockData = useCallback(async (ticker: string, tf: Timeframe) => {
    setIsLoadingStock(true);
    setError(null);
    try {
      const res = await fetch(`/api/stocks/${ticker}/data?timeframe=${tf}`);
      if (!res.ok) throw new Error(`Could not fetch data for ${ticker}`);
      const data = await res.json();
      setQuote(data.quote);
      setCandles(data.history);
    } catch (err: any) {
      setError(err.message || 'Failed to load stock data');
    } finally {
      setIsLoadingStock(false);
    }
  }, []);

  // Fetch News Sentiment
  const fetchNews = useCallback(async (ticker: string) => {
    setIsLoadingNews(true);
    try {
      const res = await fetch(`/api/stocks/${ticker}/news`);
      if (res.ok) {
        const data = await res.json();
        setNewsItems(data);
      }
    } catch (err) {
      console.warn('News fetch error:', err);
    } finally {
      setIsLoadingNews(false);
    }
  }, []);

  // Run AI Prediction
  const runPrediction = useCallback(async (ticker: string, scenario?: ScenarioAdjustment) => {
    setIsPredicting(true);
    try {
      const res = await fetch('/api/stocks/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ticker,
          scenario,
        }),
      });
      if (!res.ok) throw new Error('Prediction agent failed');
      const data: AIPredictionResult = await res.json();
      setPrediction(data);
    } catch (err: any) {
      console.error('Prediction error:', err);
    } finally {
      setIsPredicting(false);
    }
  }, []);

  // Initial Load
  useEffect(() => {
    fetchWatchlist();
  }, [fetchWatchlist]);

  // When Ticker changes
  useEffect(() => {
    fetchStockData(currentTicker, timeframe);
    fetchNews(currentTicker);
    runPrediction(currentTicker, activeScenario);
  }, [currentTicker, timeframe, fetchStockData, fetchNews, runPrediction]);

  const handleSelectTicker = (newTicker: string) => {
    if (newTicker !== currentTicker) {
      setCurrentTicker(newTicker);
      setActiveScenario(undefined);
    }
  };

  const handleApplyScenario = (scenario: ScenarioAdjustment) => {
    setActiveScenario(scenario);
    setIsScenarioOpen(false);
    runPrediction(currentTicker, scenario);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      
      {/* Top Header */}
      <Header
        currentTicker={currentTicker}
        onSelectTicker={handleSelectTicker}
        onRunPrediction={() => runPrediction(currentTicker, activeScenario)}
        isLoading={isPredicting || isLoadingStock}
        onOpenBacktest={() => setIsBacktestOpen(true)}
        onOpenScenario={() => setIsScenarioOpen(true)}
        activeView={activeView}
        setActiveView={setActiveView}
      />

      {/* Ticker Ribbon */}
      <TickerBar
        watchlist={watchlist}
        selectedTicker={currentTicker}
        onSelectTicker={handleSelectTicker}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* Error Alert */}
        {error && (
          <div className="p-4 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 flex items-center gap-2 font-mono text-xs">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Applied Scenario Banner */}
        {activeScenario && (
          <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-center justify-between font-mono text-xs text-amber-300">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>
                Active Scenario Stress Test Applied:{' '}
                {activeScenario.earningsSurprise !== 0 && `Earnings (${activeScenario.earningsSurprise > 0 ? '+' : ''}${activeScenario.earningsSurprise}%) `}
                {activeScenario.fedRateChange !== 0 && `Fed Rate (${activeScenario.fedRateChange > 0 ? '+' : ''}${activeScenario.fedRateChange}bps) `}
                {activeScenario.volatilitySpike > 0 && `VIX Shock (+${activeScenario.volatilitySpike}%)`}
              </span>
            </div>
            <button
              onClick={() => {
                setActiveScenario(undefined);
                runPrediction(currentTicker, undefined);
              }}
              className="px-2 py-0.5 rounded bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-500/40 text-[10px] font-bold"
            >
              Clear Shock
            </button>
          </div>
        )}

        {/* Hero Prediction Overview */}
        <ForecastHero
          prediction={prediction}
          quote={quote}
          isLoading={isPredicting || isLoadingStock}
        />

        {/* Interactive Chart with Overlays & AI Projection */}
        <StockChart
          candles={candles}
          prediction={prediction}
          timeframe={timeframe}
          setTimeframe={setTimeframe}
          ticker={currentTicker}
        />

        {/* View-Specific or All Layout Sections */}
        {activeView === 'forecast' && (
          <div className="space-y-6">
            <MultiAgentDeliberation prediction={prediction} />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <SentimentRadar
                newsItems={newsItems}
                ticker={currentTicker}
                isLoading={isLoadingNews}
              />
              <TechnicalSignalsTable candles={candles} quote={quote} />
            </div>
          </div>
        )}

        {activeView === 'agents' && (
          <div className="space-y-6">
            <MultiAgentDeliberation prediction={prediction} />
          </div>
        )}

        {activeView === 'news' && (
          <div className="space-y-6">
            <SentimentRadar
              newsItems={newsItems}
              ticker={currentTicker}
              isLoading={isLoadingNews}
            />
          </div>
        )}

        {activeView === 'technical' && (
          <div className="space-y-6">
            <TechnicalSignalsTable candles={candles} quote={quote} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950/80 py-6 mt-12 text-slate-500 font-mono text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-emerald-400" />
            <span>Autonomous Stock Market Predicting AI System</span>
          </div>
          <p className="text-[11px] text-slate-600 text-center sm:text-right">
            Historical Data Engine • Technical Indicator Suite • Grounded News Sentiment • Predictive Cones
          </p>
        </div>
      </footer>

      {/* Modals */}
      <ScenarioSimulator
        isOpen={isScenarioOpen}
        onClose={() => setIsScenarioOpen(false)}
        onApplyScenario={handleApplyScenario}
        isLoading={isPredicting}
        currentTicker={currentTicker}
      />

      <BacktestModal
        isOpen={isBacktestOpen}
        onClose={() => setIsBacktestOpen(false)}
        currentTicker={currentTicker}
      />
    </div>
  );
}
