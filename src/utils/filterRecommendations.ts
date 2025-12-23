import { StockRecommendation, UserProfile, InvestorCategory } from "@/types";

export function filterRecommendationsByProfile(
  recommendations: StockRecommendation[],
  profile: UserProfile
): StockRecommendation[] {
  return recommendations.filter(stock => {
    // Filter by max price per stock
    if (stock.currentPrice > profile.maxPricePerStock) {
      return false;
    }

    // Filter by preferred sectors
    if (profile.preferredSectors.length > 0) {
      // Allow ETFs to appear in results even if their sector isn't explicitly selected by the user.
      // ETFs are instruments (outputs) that compete with stocks and should not be blocked by sector filters.
      if (stock.instrumentType !== "etf" && !profile.preferredSectors.includes(stock.sector)) {
        return false;
      }
    }

    // Filter by risk tolerance
    if (profile.riskTolerance === "Low" && stock.riskLevel !== "Low") {
      return false;
    }
    if (profile.riskTolerance === "Medium" && stock.riskLevel === "High") {
      return false;
    }
    // High risk tolerance accepts all risk levels

    // Filter by desired ROI (user-entered). If user specifies desiredRoi, only include stocks
    // whose expectedGrowth is >= desiredRoi.
    if (typeof profile.desiredRoi === 'number' && !isNaN(profile.desiredRoi)) {
      if (stock.expectedGrowth < profile.desiredRoi) {
        return false;
      }
    }

    return true;
  });
}

export function getRoiRangeForRisk(riskLevel: string): string {
  switch (riskLevel) {
    case "Low":
      return "0-5%";
    case "Medium":
      return "5-8%";
    case "High":
      return "9-12%";
    default:
      return "N/A";
  }
}

export function getInvestorCategory(investment: number): InvestorCategory {
  if (investment < 100000) {
    return "Retail";
  } else if (investment <= 1000000) {
    return "HNI";
  } else {
    return "Ultra HNI";
  }
}

export function getInvestorCategoryDescription(category: InvestorCategory): string {
  switch (category) {
    case "Retail":
      return "Individual investor with modest capital";
    case "HNI":
      return "High Net Worth Individual with significant capital";
    case "Ultra HNI":
      return "Ultra High Net Worth Individual with substantial capital";
    default:
      return "";
  }
}
