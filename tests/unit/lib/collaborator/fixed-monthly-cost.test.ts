import { describe, it, expect } from 'vitest';
import { withFixedMonthlyCosts, FIXED_MONTHLY_COST } from '@/lib/collaborator/settlement';

describe('withFixedMonthlyCosts', () => {
  it('adds nothing before the start month', () => {
    expect(withFixedMonthlyCosts([], '2026-10')).toEqual([]);
  });

  it('adds one row per month from November 2026, across the year end', () => {
    const rows = withFixedMonthlyCosts([{ amount_ron: 570, period_start: '2026-09-01' }], '2027-01');
    expect(rows).toEqual([
      { amount_ron: 570, period_start: '2026-09-01' },
      { amount_ron: FIXED_MONTHLY_COST.amountRon, period_start: '2026-11-01' },
      { amount_ron: FIXED_MONTHLY_COST.amountRon, period_start: '2026-12-01' },
      { amount_ron: FIXED_MONTHLY_COST.amountRon, period_start: '2027-01-01' },
    ]);
  });
});
