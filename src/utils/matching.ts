import { StockRecommendation, UserProfile } from "@/types";

interface ScoreBreakdown {
  baseScore: number;
  diversification: number;
  volatilityReduction: number;
  feePenalty: number;
  total: number;
}

// Normalize helper
function normalize(value: number, min: number, max: number) {
  if (max === min) return 0;
  return (value - min) / (max - min);
}

export function scoreETF(
  etf: StockRecommendation,
  universe: StockRecommendation[],
  profile: UserProfile
): ScoreBreakdown {
  // Base score uses confidence and expectedGrowth
  const baseScore = (etf.confidenceScore || 50) * 0.6 + (etf.expectedGrowth || 0) * 4;

  // Diversification: how many distinct sectors covered by the ETF relative to universe
  // For mock/demo data we use the sector field and heuristics via instrumentReason keywords
  const keywords = (etf.instrumentReason || "").toLowerCase();
  const diversification = keywords.includes("divers") || keywords.includes("broad") ? 15 : 5;

  // Volatility reduction: reward if ETF is lower risk than profile risk tolerance
  let volatilityReduction = 0;
  if (profile.riskTolerance === "Low" && etf.riskLevel === "Low") volatilityReduction = 12;
  else if (profile.riskTolerance === "Medium" && (etf.riskLevel === "Low" || etf.riskLevel === "Medium")) volatilityReduction = 8;
  else volatilityReduction = 2;

  // Fee penalty: small penalty for ETF fees (mocked)
  const feePenalty = 2; // placeholder

  const total = baseScore + diversification + volatilityReduction - feePenalty;
  return { baseScore, diversification, volatilityReduction, feePenalty, total };
}

export function scoreStock(stock: StockRecommendation): number {
  return (stock.confidenceScore || 50) * 0.6 + (stock.expectedGrowth || 0) * 4;
}

export type ScoredRecommendation = StockRecommendation & {
  score: number;
  scoreBreakdown?: ScoreBreakdown | null;
};

// Generate ranked recommendations mixing stocks and ETFs
import { logSelection } from "@/utils/audit";

export function generateRecommendations(
  candidates: StockRecommendation[],
  profile: UserProfile,
  limit = 8
): ScoredRecommendation[] {
  // First, filter by price, risk, desiredRoi similar to filterRecommendationsByProfile
  const filtered = candidates.filter((c) => {
    if (c.currentPrice > profile.maxPricePerStock) return false;
    if (profile.riskTolerance === "Low" && c.riskLevel !== "Low") return false;
    if (profile.riskTolerance === "Medium" && c.riskLevel === "High") return false;
    if (typeof profile.desiredRoi === 'number' && !isNaN(profile.desiredRoi)) {
      if (c.expectedGrowth < profile.desiredRoi) return false;
    }
    // Sector filtering: allow ETFs through even if their sector isn't selected
    if (profile.preferredSectors.length > 0) {
      if (c.instrumentType !== "etf" && !profile.preferredSectors.includes(c.sector)) return false;
    }
    return true;
  });

  // Score each candidate
  const scored: ScoredRecommendation[] = filtered.map((c) => {
    if (c.instrumentType === "etf") {
      const breakdown = scoreETF(c, candidates, profile);
      return { ...c, score: breakdown.total, scoreBreakdown: breakdown };
    }
    const s = scoreStock(c);
    return { ...c, score: s, scoreBreakdown: null };
  });

  // Sort by score desc and prepare final list
  scored.sort((a, b) => b.score - a.score);
  const top = scored.slice(0, limit);

  // Log ETF selections for audit / compliance reasons
  top.forEach((r) => {
    if (r.instrumentType === 'etf') {
      try {
        logSelection({
          timestamp: new Date().toISOString(),
          recommendation: {
            name: r.name,
            sector: r.sector,
            instrumentType: r.instrumentType,
            instrumentReason: r.instrumentReason,
            rank: r.rank
          },
          profileSnapshot: {
            investment: profile.investment,
            riskTolerance: profile.riskTolerance,
            preferredSectors: profile.preferredSectors
          },
          scoreBreakdown: r.scoreBreakdown
        });
      } catch (e) {
        // ignore logging errors
      }
    }
  });

  return top;
}
