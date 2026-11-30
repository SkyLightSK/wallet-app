import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Transaction } from '@wallet/shared';
import { TransactionItem } from './TransactionItem';

const purchase: Transaction = {
  id: 'tx-1',
  type: 'credit',
  status: 'approved',
  amountCents: 1406,
  merchant: 'Apple',
  description: 'Card Number Used',
  occurredAt: new Date(2026, 10, 29, 18, 0).toISOString(),
  authorizedUser: null,
  icon: 'apple',
  cashbackPercent: 3,
};

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(2026, 10, 30, 12, 0));
});

afterEach(() => {
  vi.useRealTimers();
  cleanup();
});

describe('TransactionItem', () => {
  it('shows a purchase with its cashback and links to the details page', () => {
    render(<TransactionItem transaction={purchase} />);

    expect(screen.getByRole('link')).toHaveProperty('pathname', '/transaction/tx-1');
    expect(screen.getByText('Apple')).toBeTruthy();
    expect(screen.getByText('$14.06')).toBeTruthy();
    expect(screen.getByText('3%')).toBeTruthy();
    expect(screen.getByText('Yesterday')).toBeTruthy();
  });

  it('marks payments with a plus sign and no cashback', () => {
    render(
      <TransactionItem
        transaction={{ ...purchase, type: 'payment', merchant: 'Payment', cashbackPercent: null }}
      />,
    );

    expect(screen.getByText('+$14.06')).toBeTruthy();
    expect(screen.queryByText(/%$/)).toBeNull();
  });

  it('shows pending status and the authorized user', () => {
    render(
      <TransactionItem transaction={{ ...purchase, status: 'pending', authorizedUser: 'Diana' }} />,
    );

    expect(screen.getByText('Pending - Card Number Used')).toBeTruthy();
    expect(screen.getByText('Diana - Yesterday')).toBeTruthy();
  });
});
