import { StockRecommendation } from "@/types";
import { UserProfile } from "@/types";

export function generateInvestmentReport(
  recommendations: StockRecommendation[],
  profile: UserProfile
): string {
  const date = new Date().toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Investment Report</title>
  <style>
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      line-height: 1.6;
      color: #333;
      max-width: 900px;
      margin: 0 auto;
      padding: 40px 20px;
      background: #f5f5f5;
    }
    .container {
      background: white;
      padding: 40px;
      border-radius: 8px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
    .header {
      text-align: center;
      border-bottom: 3px solid #D4AF37;
      padding-bottom: 20px;
      margin-bottom: 30px;
    }
    h1 {
      color: #1a1a2e;
      margin: 0 0 10px 0;
      font-size: 32px;
    }
    .date {
      color: #666;
      font-size: 14px;
    }
    .section {
      margin: 30px 0;
    }
    .section-title {
      color: #1a1a2e;
      font-size: 20px;
      margin-bottom: 15px;
      padding-bottom: 10px;
      border-bottom: 2px solid #D4AF37;
    }
    .profile-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 15px;
      background: #f9f9f9;
      padding: 20px;
      border-radius: 8px;
      margin: 15px 0;
    }
    .profile-item {
      padding: 10px;
    }
    .profile-label {
      font-weight: 600;
      color: #666;
      font-size: 12px;
      text-transform: uppercase;
      margin-bottom: 5px;
    }
    .profile-value {
      font-size: 16px;
      color: #1a1a2e;
    }
    .stock-card {
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      padding: 20px;
      margin: 15px 0;
      background: #fafafa;
    }
    .stock-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 15px;
    }
    .stock-rank {
      background: #D4AF37;
      color: white;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      font-size: 18px;
    }
    .stock-name {
      font-size: 20px;
      font-weight: 600;
      color: #1a1a2e;
      flex: 1;
      margin: 0 15px;
    }
    .sector-badge {
      background: #e8e8e8;
      padding: 5px 12px;
      border-radius: 15px;
      font-size: 12px;
      color: #666;
    }
    .metrics {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 15px;
      margin: 15px 0;
    }
    .metric {
      text-align: center;
      padding: 10px;
      background: white;
      border-radius: 6px;
    }
    .metric-label {
      font-size: 11px;
      color: #666;
      text-transform: uppercase;
      margin-bottom: 5px;
    }
    .metric-value {
      font-size: 18px;
      font-weight: 600;
      color: #1a1a2e;
    }
    .metric-value.positive {
      color: #10b981;
    }
    .metric-value.negative {
      color: #ef4444;
    }
    .reasoning {
      background: white;
      padding: 15px;
      border-radius: 6px;
      margin-top: 15px;
    }
    .reasoning-title {
      font-weight: 600;
      color: #1a1a2e;
      margin-bottom: 10px;
      font-size: 14px;
    }
    .reasoning-list {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    .reasoning-list li {
      padding: 5px 0 5px 20px;
      position: relative;
      font-size: 13px;
      color: #555;
    }
    .reasoning-list li:before {
      content: "✓";
      position: absolute;
      left: 0;
      color: #10b981;
      font-weight: bold;
    }
    .footer {
      margin-top: 40px;
      padding-top: 20px;
      border-top: 2px solid #e0e0e0;
      text-align: center;
      color: #666;
      font-size: 12px;
    }
    .risk-badge {
      display: inline-block;
      padding: 4px 10px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 600;
      margin-left: 10px;
    }
    .risk-low {
      background: #d1fae5;
      color: #065f46;
    }
    .risk-medium {
      background: #fef3c7;
      color: #92400e;
    }
    .risk-high {
      background: #fee2e2;
      color: #991b1b;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Investment Analysis Report</h1>
      <p class="date">Generated on ${date}</p>
    </div>

    <div class="section">
      <h2 class="section-title">Your Investment Profile</h2>
      <div class="profile-grid">
        <div class="profile-item">
          <div class="profile-label">Total Investment</div>
          <div class="profile-value">${profile.investment.toLocaleString()} SAR</div>
        </div>
        ${(() => {
          // calculate expected profit based on equal allocation across recommendations
          const count = Math.max(1, recommendations.length);
          const investPerStock = profile.investment / count;
          const totalProfit = recommendations.reduce((acc, s) => acc + (investPerStock * (s.expectedGrowth / 100)), 0);
          const totalWithProfit = profile.investment + totalProfit;
          return `
        <div class="profile-item">
          <div class="profile-label">Estimated Profit</div>
          <div class="profile-value">${totalProfit.toFixed(2).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")} SAR</div>
        </div>
        <div class="profile-item">
          <div class="profile-label">Total With Profit</div>
          <div class="profile-value">${totalWithProfit.toFixed(2).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")} SAR</div>
        </div>
          `;
        })()}
        <div class="profile-item">
          <div class="profile-label">Max Price Per Stock</div>
          <div class="profile-value">${profile.maxPricePerStock.toLocaleString()} SAR</div>
        </div>
        <div class="profile-item">
          <div class="profile-label">Risk Tolerance</div>
          <div class="profile-value">${profile.riskTolerance}</div>
        </div>
        <div class="profile-item">
          <div class="profile-label">Investment Horizon</div>
          <div class="profile-value">${profile.investmentHorizon}-term</div>
        </div>
        <div class="profile-item">
          <div class="profile-label">Investor Category</div>
          <div class="profile-value">${profile.investorCategory || 'N/A'}</div>
        </div>
        <div class="profile-item">
          <div class="profile-label">Preferred Sectors</div>
          <div class="profile-value">${profile.preferredSectors.length > 0 ? profile.preferredSectors.join(', ') : 'All Sectors'}</div>
        </div>
        <div class="profile-item">
          <div class="profile-label">Desired ROI</div>
          <div class="profile-value">${profile.desiredRoiBucket ? (
            profile.desiredRoiBucket === 'capital_preservation' ? 'Capital preservation (0–5%)' :
            profile.desiredRoiBucket === 'conservative_growth' ? 'Conservative growth (5–10%)' :
            profile.desiredRoiBucket === 'balanced_growth' ? 'Balanced growth (10–15%)' :
            profile.desiredRoiBucket === 'aggressive_growth' ? 'Aggressive growth (15–25%)' :
            'High growth (25%+)'
          ) : (profile.desiredRoi ?? '-') + '%'}</div>
        </div>
      </div>
    </div>

    <div class="section">
      <h2 class="section-title">AI-Powered Stock Recommendations</h2>
      <p style="color: #666; margin-bottom: 20px;">
        Based on your profile, our AI has analyzed and ranked the following stocks. 
        Each recommendation includes detailed metrics and reasoning.
      </p>

      ${recommendations.map(stock => `
        <div class="stock-card">
          <div class="stock-header">
            <div class="stock-rank">#${stock.rank}</div>
            <div class="stock-name">${stock.name}</div>
            <div>
              ${stock.instrumentType ? `<span class="sector-badge">${stock.instrumentType.toUpperCase()}</span>` : ''}

          <div class="metrics">
            <div class="metric">
              <div class="metric-label">Current Price</div>
              <div class="metric-value">${stock.currentPrice.toFixed(2)} SAR</div>
            </div>
            <div class="metric">
              <div class="metric-label">Target Price</div>
              <div class="metric-value">${stock.predictedPrice.toFixed(2)} SAR</div>
            </div>
            <div class="metric">
              <div class="metric-label">Expected Growth</div>
              <div class="metric-value positive">+${stock.expectedGrowth.toFixed(1)}%</div>
            </div>
            <div class="metric">
              <div class="metric-label">Confidence Score</div>
              <div class="metric-value">${stock.confidenceScore}%</div>
            </div>
            <div class="metric">
              <div class="metric-label">7-Day Trend</div>
              <div class="metric-value ${stock.sevenDayTrend > 0 ? 'positive' : 'negative'}">
                ${stock.sevenDayTrend > 0 ? '+' : ''}${stock.sevenDayTrend}%
              </div>
            </div>
            <div class="metric">
              <div class="metric-label">Volume</div>
              <div class="metric-value">${stock.volume.toLocaleString()}</div>
            </div>
          </div>

          <div class="reasoning">
            <div class="reasoning-title">AI Analysis & Reasoning</div>
            <ul class="reasoning-list">
              ${stock.aiReasoning.map(reason => `<li>${reason}</li>`).join('')}
            </ul>
            ${stock.instrumentType === 'etf' && stock.instrumentReason ? `<div style="margin-top:10px;color:#555;font-size:13px;">${stock.instrumentReason}</div>` : ''}
          </div>
        </div>
      `).join('')}
    </div>

    <div class="footer">
      <p><strong>Disclaimer:</strong> This report is for informational purposes only and does not constitute financial advice. 
      Please consult with a qualified financial advisor before making investment decisions.</p>
      <p style="margin-top: 10px;">© ${new Date().getFullYear()} Robo Advisory Platform - Tadawul Market Analysis</p>
    </div>
  </div>
</body>
</html>
  `;

  return html;
}

export function downloadReport(html: string, filename: string = 'investment-report.html') {
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
