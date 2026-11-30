import express from 'express';
import type { PrismaClient } from './db.js';
import { errorHandler, notFoundHandler } from './middleware/error-handler.js';
import { cardRouter } from './routes/card.js';
import { transactionsRouter } from './routes/transactions.js';

export interface AppDeps {
  prisma: PrismaClient;
  /** Injected so tests can pin "today" for the daily points calculation. */
  now: () => Date;
}

export function createApp(deps: AppDeps) {
  const app = express();
  app.disable('x-powered-by');

  app.get('/health', async (_req, res) => {
    await deps.prisma.$queryRaw`SELECT 1`;
    res.json({ status: 'ok' });
  });

  app.use('/api', cardRouter(deps));
  app.use('/api', transactionsRouter(deps));

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
