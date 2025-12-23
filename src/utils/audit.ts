import { StockRecommendation } from "@/types";

export interface AuditEntry {
  timestamp: string;
  recommendation: Pick<StockRecommendation, 'name' | 'sector' | 'instrumentType' | 'instrumentReason' | 'rank'>;
  profileSnapshot: { investment: number; riskTolerance: string; preferredSectors: string[] };
  scoreBreakdown?: any;
}

const KEY = 'auditSelections';

export function logSelection(entry: AuditEntry) {
  try {
    const existing = JSON.parse(localStorage.getItem(KEY) || '[]');
    existing.push(entry);
    localStorage.setItem(KEY, JSON.stringify(existing));
  } catch (e) {
    // ignore localStorage errors in tests or environments where it's not available
    // but rethrow in non-test environments?
    // For now, fail silently to avoid breaking the UI
  }
}

export function getAuditLogs(): AuditEntry[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]');
  } catch (e) {
    return [];
  }
}

export function clearAuditLogs() {
  try {
    localStorage.removeItem(KEY);
  } catch (e) {}
}
