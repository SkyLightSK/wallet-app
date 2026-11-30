import { Router } from 'express';
import type { CardSummary } from '@wallet/shared';
import type { AppDeps } from '../app.js';
import { dailyPoints } from '../domain/rewards.js';
import { NotFoundError } from '../errors.js';

export function cardRouter({ prisma, now }: AppDeps) {
  const router = Router();

  // Single-card demo: there are no users yet, so this returns the first card.
  router.get('/card', async (_req, res) => {
    const card = await prisma.card.findFirst({ orderBy: { createdAt: 'asc' } });
    if (!card) throw new NotFoundError('Card not found');

    const summary: CardSummary = {
      limitCents: card.limitCents,
      balanceCents: card.balanceCents,
      availableCents: card.limitCents - card.balanceCents,
      dailyPoints: dailyPoints(now()),
    };
    res.json(summary);
  });

  return router;
}
