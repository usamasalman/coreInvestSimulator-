import { StockRecommendation, Stock } from "@/types";
import { expandedStocks } from "./expandedStocks";

// Risk-based ROI bands:
// Low risk: 0-5% ROI
// Medium risk: 5-8% ROI
// High risk: 9-12% ROI

export const mockRecommendations: StockRecommendation[] = [
  {
    rank: 1,
    name: "Al Rajhi Bank",
    sector: "Banks",
    currentPrice: 95.20,
    predictedPrice: 99.50,
    expectedGrowth: 4.5,
    confidenceScore: 88,
    riskLevel: "Low",
    aiReasoning: [
      "Strong banking sector fundamentals",
      "Consistent growth pattern",
      "High trading volume indicates stability",
      "Positive analyst ratings"
    ],
    sevenDayTrend: 1.8,
    volume: 340000
  },
  {
    rank: 2,
    name: "Saudi Telecom Company",
    sector: "Telecommunication Services",
    currentPrice: 78.50,
    predictedPrice: 82.00,
    expectedGrowth: 4.5,
    confidenceScore: 85,
    riskLevel: "Low",
    aiReasoning: [
      "5G infrastructure expansion",
      "Strong dividend history",
      "Market leader position",
      "Government support for digital transformation"
    ],
    sevenDayTrend: 2.3,
    volume: 285000
  },
  {
    rank: 3,
    name: "Saudi Basic Industries",
    sector: "Materials",
    currentPrice: 89.30,
    predictedPrice: 95.60,
    expectedGrowth: 7.1,
    confidenceScore: 78,
    riskLevel: "Medium",
    aiReasoning: [
      "Global commodity price recovery",
      "Export growth momentum",
      "Diversification initiatives",
      "Strong quarterly results"
    ],
    sevenDayTrend: 3.2,
    volume: 420000
  },
  {
    rank: 4,
    name: "Alinma Bank",
    sector: "Banks",
    currentPrice: 45.80,
    predictedPrice: 48.10,
    expectedGrowth: 5.0,
    confidenceScore: 82,
    riskLevel: "Low",
    aiReasoning: [
      "Islamic banking sector growth",
      "Expanding retail customer base",
      "Successful digital transformation",
      "Improved profit margins"
    ],
    sevenDayTrend: 1.5,
    volume: 195000
  },
  {
    rank: 5,
    name: "Saudi Electricity Company",
    sector: "Energy",
    currentPrice: 28.60,
    predictedPrice: 30.90,
    expectedGrowth: 8.0,
    confidenceScore: 75,
    riskLevel: "Medium",
    aiReasoning: [
      "Renewable energy investments",
      "Infrastructure modernization program",
      "Vision 2030 strategic alignment",
      "Capacity expansion projects"
    ],
    sevenDayTrend: 4.1,
    volume: 580000
  },
  {
    rank: 6,
    name: "Saudi Mining Company",
    sector: "Materials",
    currentPrice: 52.30,
    predictedPrice: 58.50,
    expectedGrowth: 11.9,
    confidenceScore: 72,
    riskLevel: "High",
    aiReasoning: [
      "Global metals demand surge",
      "Major expansion projects underway",
      "Strategic mineral reserves",
      "Export market opportunities"
    ],
    sevenDayTrend: 5.8,
    volume: 320000
  },
  {
    rank: 7,
    name: "Saudi Aramco",
    sector: "Energy",
    currentPrice: 32.40,
    predictedPrice: 33.70,
    expectedGrowth: 4.0,
    confidenceScore: 90,
    riskLevel: "Low",
    aiReasoning: [
      "World's leading oil producer",
      "Strong dividend yield",
      "Stable production capacity",
      "Government backing"
    ],
    sevenDayTrend: 2.1,
    volume: 1250000
  },
  {
    rank: 8,
    name: "Elm Company",
    sector: "Software & Services",
    currentPrice: 72.80,
    predictedPrice: 80.50,
    expectedGrowth: 10.6,
    confidenceScore: 70,
    riskLevel: "High",
    aiReasoning: [
      "Digital transformation demand",
      "Government contracts pipeline",
      "Expanding service portfolio",
      "Regional tech leader"
    ],
    sevenDayTrend: 5.2,
    volume: 210000
  },
  {
    rank: 9,
    name: "Saudi Equity ETF",
    sector: "Diversified",
    instrumentType: "etf",
    instrumentReason: "Provides broad-market exposure and reduces volatility",
    currentPrice: 15.40,
    predictedPrice: 16.50,
    expectedGrowth: 7.1,
    confidenceScore: 80,
    riskLevel: "Medium",
    aiReasoning: [
      "Broad market exposure",
      "Low tracking error",
      "Diversifies across sectors"
    ],
    sevenDayTrend: 1.0,
    volume: 150000
  },
  {
    rank: 10,
    name: "Saudi Sukuk ETF",
    sector: "Fixed Income",
    instrumentType: "etf",
    instrumentReason: "Designed to stabilize returns and lower portfolio volatility",
    currentPrice: 10.20,
    predictedPrice: 10.80,
    expectedGrowth: 5.9,
    confidenceScore: 78,
    riskLevel: "Low",
    aiReasoning: [
      "Low volatility asset",
      "Diversifies equity exposure",
      "Income-oriented"
    ],
    sevenDayTrend: 0.4,
    volume: 120000
  }
];

// Use expanded stocks list (100 stocks)
export const mockStocks: Stock[] = expandedStocks;

export const modelAccuracy = 87.3;
export const stocksAnalyzed = 100;
