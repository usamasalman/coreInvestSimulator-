import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import Recommendations from './Recommendations';
import { MemoryRouter } from 'react-router-dom';
import { clearAuditLogs } from '@/utils/audit';

const profile = {
  investment: 50000,
  maxPricePerStock: 500,
  riskTolerance: 'Low',
  preferredSectors: ['Banks','Materials'],
  investmentHorizon: 'Medium'
};

describe('Recommendations UI', () => {
  beforeEach(() => {
    localStorage.clear();
    clearAuditLogs();
    localStorage.setItem('userProfile', JSON.stringify(profile));
  });

  it('renders and shows ETF badges and reasons when ETFs are included', async () => {
    render(
      <MemoryRouter>
        <Recommendations />
      </MemoryRouter>
    );

    // wait for the component to populate recommendations
    await waitFor(() => expect(screen.queryByText(/Our Top Pick/i)).toBeInTheDocument());

    // ETF badge may appear in list or top pick
    const etfBadge = screen.queryAllByText(/ETF/i);
    expect(etfBadge.length).toBeGreaterThanOrEqual(1);

    // instrument reason shows as descriptive text for ETF entries
    const reasonText = screen.queryByText(/divers/i) || screen.queryByText(/stabilize/i);
    expect(reasonText).toBeTruthy();
  }, 5000);
});