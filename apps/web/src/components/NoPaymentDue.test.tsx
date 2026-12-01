import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { NoPaymentDue } from './NoPaymentDue';

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(2026, 11, 1, 12, 0));
});

afterEach(() => {
  vi.useRealTimers();
  cleanup();
});

describe('NoPaymentDue', () => {
  it('names the previous month as paid', () => {
    render(<NoPaymentDue />);

    expect(screen.getByText("You've paid your November balance.")).toBeTruthy();
  });
});
