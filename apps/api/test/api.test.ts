import request from 'supertest';
import { afterAll, beforeEach, describe, expect, it } from 'vitest';
import type { CardSummary, Transaction, TransactionPage } from '@wallet/shared';
import { createApp } from '../src/app.js';
import { createPrismaClient } from '../src/db.js';

const prisma = createPrismaClient(process.env.DATABASE_URL!);
// Sep 3 is day 3 of autumn, which is worth 4 points
const today = new Date(2026, 8, 3, 12, 0);
const app = createApp({ prisma, now: () => today });

const hoursAgo = (h: number) => new Date(today.getTime() - h * 3_600_000);

async function seedCard(transactionCount: number) {
  await prisma.card.deleteMany();
  return prisma.card.create({
    data: {
      limitCents: 150_000,
      balanceCents: 1_730,
      transactions: {
        create: Array.from({ length: transactionCount }, (_, i) => ({
          type: i % 3 === 0 ? ('PAYMENT' as const) : ('CREDIT' as const),
          amountCents: 1000 + i,
          merchant: i % 3 === 0 ? 'Payment' : i % 2 === 0 ? 'Apple' : 'Target',
          description: `Transaction #${i}`,
          occurredAt: hoursAgo(i * 5),
        })),
      },
    },
  });
}

beforeEach(async () => {
  await seedCard(12);
});

afterAll(async () => {
  await prisma.$disconnect();
});

describe('GET /health', () => {
  it('reports ok when the database is reachable', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });
});

describe('GET /api/card', () => {
  it('returns the balance, available credit and daily points', async () => {
    const res = await request(app).get('/api/card');

    expect(res.status).toBe(200);
    expect(res.body).toEqual<CardSummary>({
      limitCents: 150_000,
      balanceCents: 1_730,
      availableCents: 148_270,
      dailyPoints: 4,
    });
  });

  it('returns 404 when there is no card', async () => {
    await prisma.card.deleteMany();
    const res = await request(app).get('/api/card');
    expect(res.status).toBe(404);
  });
});

describe('GET /api/transactions', () => {
  it('returns the newest transactions first, 10 by default', async () => {
    const res = await request(app).get('/api/transactions');
    const page = res.body as TransactionPage;

    expect(res.status).toBe(200);
    expect(page.items).toHaveLength(10);
    expect(page.items[0]?.description).toBe('Transaction #0');
    const times = page.items.map((t) => Date.parse(t.occurredAt));
    expect(times).toEqual([...times].sort((a, b) => b - a));
    expect(page.nextCursor).toBe(page.items[9]?.id);
  });

  it('walks through all pages with the cursor without repeating rows', async () => {
    const seen: string[] = [];
    let cursor: string | null = null;

    do {
      const res = await request(app)
        .get('/api/transactions')
        .query({ limit: 5, ...(cursor && { cursor }) });
      const page = res.body as TransactionPage;
      seen.push(...page.items.map((t) => t.id));
      cursor = page.nextCursor;
    } while (cursor);

    expect(seen).toHaveLength(12);
    expect(new Set(seen).size).toBe(12);
  });

  it('keeps a stable order when transactions share a timestamp', async () => {
    const card = await prisma.card.findFirstOrThrow();
    await prisma.transaction.createMany({
      data: Array.from({ length: 4 }, () => ({
        cardId: card.id,
        type: 'CREDIT' as const,
        amountCents: 500,
        merchant: 'Target',
        description: 'Same time',
        occurredAt: today,
      })),
    });

    const first = await request(app).get('/api/transactions').query({ limit: 2 });
    const second = await request(app)
      .get('/api/transactions')
      .query({ limit: 2, cursor: first.body.nextCursor });

    const ids = [...first.body.items, ...second.body.items].map((t: Transaction) => t.id);
    expect(new Set(ids).size).toBe(4);
  });

  it.each(['0', '51', 'abc'])('rejects limit=%s', async (limit) => {
    const res = await request(app).get('/api/transactions').query({ limit });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Invalid request');
    expect(res.body.details[0].field).toBe('limit');
  });
});

describe('GET /api/transactions/:id', () => {
  it('maps a purchase to the API shape', async () => {
    const tx = await prisma.transaction.findFirstOrThrow({ where: { merchant: 'Apple' } });
    const res = await request(app).get(`/api/transactions/${tx.id}`);

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject<Partial<Transaction>>({
      id: tx.id,
      type: 'credit',
      status: 'approved',
      merchant: 'Apple',
      icon: 'apple',
      cashbackPercent: 3,
      authorizedUser: null,
      occurredAt: tx.occurredAt.toISOString(),
    });
  });

  it('does not give cashback on payments', async () => {
    const tx = await prisma.transaction.findFirstOrThrow({ where: { type: 'PAYMENT' } });
    const res = await request(app).get(`/api/transactions/${tx.id}`);

    expect(res.body.type).toBe('payment');
    expect(res.body.cashbackPercent).toBeNull();
    expect(res.body.icon).toBe('card');
  });

  it('returns 404 for an unknown id', async () => {
    const res = await request(app).get('/api/transactions/does-not-exist');
    expect(res.status).toBe(404);
    expect(res.body.error).toMatch(/not found/i);
  });
});

it('returns JSON 404 for unknown routes', async () => {
  const res = await request(app).get('/api/nope');
  expect(res.status).toBe(404);
  expect(res.body).toEqual({ error: 'Not found' });
});
