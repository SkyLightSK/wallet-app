import { Router } from 'express';
import type { Transaction as TransactionDto, TransactionPage } from '@wallet/shared';
import { z } from 'zod';
import type { AppDeps } from '../app.js';
import { cashbackPercent } from '../domain/rewards.js';
import { NotFoundError } from '../errors.js';
import type { Transaction } from '../generated/prisma/client.js';

const listQuery = z.object({
  limit: z.coerce.number().int().min(1).max(50).default(10),
  cursor: z.string().min(1).optional(),
});

export function toTransactionDto(tx: Transaction): TransactionDto {
  return {
    id: tx.id,
    type: tx.type === 'PAYMENT' ? 'payment' : 'credit',
    status: tx.status === 'PENDING' ? 'pending' : 'approved',
    amountCents: tx.amountCents,
    merchant: tx.merchant,
    description: tx.description,
    occurredAt: tx.occurredAt.toISOString(),
    authorizedUser: tx.authorizedUser,
    icon: tx.merchant === 'Apple' ? 'apple' : 'card',
    cashbackPercent: cashbackPercent(tx),
  };
}

export function transactionsRouter({ prisma }: AppDeps) {
  const router = Router();

  router.get('/transactions', async (req, res) => {
    const { limit, cursor } = listQuery.parse(req.query);

    // Ask for one extra row to find out whether there is a next page.
    const rows = await prisma.transaction.findMany({
      orderBy: [{ occurredAt: 'desc' }, { id: 'desc' }],
      take: limit + 1,
      ...(cursor && { cursor: { id: cursor }, skip: 1 }),
    });

    const hasMore = rows.length > limit;
    const items = hasMore ? rows.slice(0, limit) : rows;

    const page: TransactionPage = {
      items: items.map(toTransactionDto),
      nextCursor: hasMore ? (items.at(-1)?.id ?? null) : null,
    };
    res.json(page);
  });

  router.get('/transactions/:id', async (req, res) => {
    const tx = await prisma.transaction.findUnique({ where: { id: req.params.id } });
    if (!tx) throw new NotFoundError(`Transaction ${req.params.id} not found`);
    res.json(toTransactionDto(tx));
  });

  return router;
}
