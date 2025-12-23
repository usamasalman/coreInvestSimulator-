import { describe, it, expect, beforeEach } from 'vitest';
import { generateRecommendations, scoreETF } from './matching';
import { mockRecommendations } from '@/data/mockData';
import { getAuditLogs, clearAuditLogs } from './audit';

const profileLowRisk = {
  investment: 50000,
  maxPricePerStock: 200,
  riskTolerance: 'Low',
  preferredSectors: ['Banks','Materials'],
  investmentHorizon: 'Medium'
};

beforeEach(() => {
  clearAuditLogs();
});

describe('matching', () => {
  it('scores ETFs higher when they improve diversification for low-risk profiles', () => {
    const candidates = mockRecommendations;
    const etf = candidates.find((c) => (c as any).instrumentType === 'etf');
    expect(etf).toBeTruthy();
    const breakdown = scoreETF(etf as any, candidates as any, profileLowRisk as any);
    expect(breakdown.diversification).toBeGreaterThan(0);
    expect(breakdown.volatilityReduction).toBeGreaterThanOrEqual(12);
  });

  it('generates recommendations including ETFs when beneficial and logs selections', () => {
    const ranked = generateRecommendations(mockRecommendations, profileLowRisk as any, 10);
    // ensure ETFs can be present
    const hasETF = ranked.some((r) => (r as any).instrumentType === 'etf');
    expect(hasETF).toBe(true);

    const logs = getAuditLogs();
    expect(Array.isArray(logs)).toBe(true);
    expect(logs.length).toBeGreaterThanOrEqual(1);
    expect(logs[0].recommendation.instrumentType).toBe('etf');
  });
});