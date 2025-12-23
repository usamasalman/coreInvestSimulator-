export type RiskTolerance = "Low" | "Medium" | "High";
export type InvestmentHorizon = "Short" | "Medium" | "Long";
export type InvestorCategory = "Retail" | "HNI" | "Ultra HNI";

export interface UserProfile {
  investment: number;
  maxPricePerStock: number;
  riskTolerance: RiskTolerance;
  preferredSectors: string[];
  investmentHorizon: InvestmentHorizon;
  investorCategory?: InvestorCategory;
  desiredRoi?: number;
  desiredRoiBucket?: "capital_preservation" | "conservative_growth" | "balanced_growth" | "aggressive_growth" | "high_growth";
}

export interface StockRecommendation {
  rank: number;
  name: string;
  sector: string;
  instrumentType?: "stock" | "etf" | "bond" | "other";
  instrumentReason?: string;
  currentPrice: number;
  predictedPrice: number;
  expectedGrowth: number;
  confidenceScore: number;
  riskLevel: RiskTolerance;
  aiReasoning: string[];
  sevenDayTrend: number;
  volume: number;
}

export interface Stock {
  name: string;
  sector: string;
  ticker?: string;
  price: number;
  sevenDayTrend: number;
  volume: number;
}

export const SECTORS = [
  "Software & Services",
  "Banks",
  "Materials",
  "Telecommunication Services",
  "Transportation",
  "Consumer Services",
  "Energy",
  "Retailing",
  "Capital Goods",
  "Commercial & Professional Svc",
  "Consumer Durables & Apparel",
  "Media and Entertainment",
  "Consumer Discretionary Distribution & Retail",
  "Consumer Staples Distribution & Retail",
  "Food & Beverages",
  "Household & Personal Products",
  "Health Care Equipment & Svc",
  "Pharma, Biotech & Life Science",
  "Financial Services",
  "Insurance",
  "Real Estate Mgmt & Devt",
  "REITs",
  "Utilities",
];
