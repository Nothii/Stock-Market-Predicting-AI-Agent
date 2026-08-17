export type Timeframe = '1D' | '5D' | '1M' | '3M' | '6M' | '1Y' | '5Y';

export type ChartType = 'candlestick' | 'line' | 'area';

export type SignalType = 'STRONG_BUY' | 'BUY' | 'NEUTRAL' | 'SELL' | 'STRONG_SELL';

export interface OHLCV {
  date: string;
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  // Computed technical indicators
  sma20?: number;
  sma50?: number;
  sma200?: number;
  ema12?: number;
  ema26?: number;
  rsi?: number;
  macd?: number;
  macdSignal?: number;
  macdHist?: number;
  bollingerUpper?: number;
  bollingerMiddle?: number;
  bollingerLower?: number;
  atr?: number;
  stochK?: number;
  stochD?: number;
  obv?: number;
}

export interface StockQuote {
  ticker: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  open: number;
  high: number;
  low: number;
  volume: number;
  avgVolume: number;
  marketCap: string;
  peRatio: number;
  week52High: number;
  week52Low: number;
  beta: number;
  sector: string;
  updatedAt: string;
}

export interface NewsSentimentItem {
  id: string;
  title: string;
  snippet: string;
  source: string;
  url?: string;
  publishedAt: string;
  sentimentScore: number; // -100 to +100
  sentimentCategory: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
  relevanceScore: number; // 0 to 100
  impactLevel: 'HIGH' | 'MEDIUM' | 'LOW';
  catalystType: 'EARNINGS' | 'MACRO' | 'REGULATION' | 'PRODUCT' | 'ANALYST' | 'FINANCIALS';
  aiAnalysis: string;
}

export interface TechnicalAgentAnalysis {
  agentName: string;
  score: number; // 0 to 100
  signal: SignalType;
  summary: string;
  keyIndicators: {
    name: string;
    value: string | number;
    status: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
    interpretation: string;
  }[];
  supportLevels: number[];
  resistanceLevels: number[];
  chartPatternDetected?: string;
}

export interface NewsSentimentAgentAnalysis {
  agentName: string;
  overallSentimentScore: number; // -100 to +100
  sentimentSignal: SignalType;
  bullishPercentage: number;
  bearishPercentage: number;
  neutralPercentage: number;
  headlineCount: number;
  keyCatalysts: {
    catalyst: string;
    impact: 'POSITIVE' | 'NEGATIVE' | 'MIXED';
    timeframe: string;
  }[];
  sources: { title: string; url?: string; publisher?: string }[];
  summary: string;
}

export interface MacroRiskAgentAnalysis {
  agentName: string;
  riskRating: 'LOW' | 'MODERATE' | 'HIGH' | 'VERY_HIGH';
  beta: number;
  volatilityIndex: number;
  maxDrawdownRisk: number; // %
  recommendedStopLoss: number;
  recommendedTakeProfit: number;
  riskRewardRatio: number;
  macroFactors: {
    factor: string;
    stance: 'TAILWIND' | 'HEADWIND' | 'NEUTRAL';
    notes: string;
  }[];
  summary: string;
}

export interface ForecastDataPoint {
  date: string;
  timestamp: number;
  historicalClose?: number;
  projectedBase?: number;
  projectedBull?: number;
  projectedBear?: number;
  upperConfidence?: number;
  lowerConfidence?: number;
}

export interface AIPredictionResult {
  ticker: string;
  companyName: string;
  currentPrice: number;
  timestamp: string;
  recommendation: SignalType;
  convictionScore: number; // 0 to 100%
  expectedReturn30d: number; // %
  confidenceInterval: {
    lowerBound: number;
    upperBound: number;
  };
  priceTargets: {
    horizon7d: { base: number; bull: number; bear: number; changePercent: number };
    horizon30d: { base: number; bull: number; bear: number; changePercent: number };
    horizon90d: { base: number; bull: number; bear: number; changePercent: number };
  };
  agents: {
    technical: TechnicalAgentAnalysis;
    sentiment: NewsSentimentAgentAnalysis;
    macroRisk: MacroRiskAgentAnalysis;
  };
  forecastPath: ForecastDataPoint[];
  invalidationTriggers: string[];
  executiveSummary: string;
  recommendedAction: string;
  searchGrounded: boolean;
}

export interface BacktestResult {
  ticker: string;
  timeframe: string;
  totalPredictions: number;
  accuracyRate: number; // %
  directionWinRate: number; // %
  meanAbsoluteError: number; // %
  simulatedReturnPercent: number;
  benchmarkReturnPercent: number;
  sharpeRatio: number;
  maxDrawdown: number;
  trades: {
    date: string;
    actualPrice: number;
    predictedPrice: number;
    signal: SignalType;
    outcome: 'WIN' | 'LOSS' | 'NEUTRAL';
    profitPercent: number;
  }[];
}

export interface ScenarioAdjustment {
  earningsSurprise: number; // -30% to +30%
  fedRateChange: number; // -100bps to +100bps
  sectorMomentum: number; // -20% to +20%
  volatilitySpike: number; // 0 to 100%
}
