import 'dotenv/config';
import { min, set, subDays } from 'date-fns';
import { createPrismaClient } from '../src/db.js';
import type { TransactionStatus, TransactionType } from '../src/generated/prisma/client.js';

interface SeedTransaction {
  daysAgo: number;
  time: [hours: number, minutes: number];
  type: TransactionType;
  status?: TransactionStatus;
  amountCents: number;
  merchant: string;
  description: string;
  authorizedUser?: string;
}

const BANK = 'From JPMorgan Chase Bank National Association';

// Same data as the original wallet-data.json mock, plus a few more rows so
// there is a second page. Dates are relative to the seed time, otherwise the
// "Today" / "Yesterday" / weekday labels would never show up.
// prettier-ignore
const transactions: SeedTransaction[] = [
  { daysAgo: 0, time: [9, 41], type: 'CREDIT', status: 'PENDING', amountCents: 1406, merchant: 'Apple', description: 'Card Number Used', authorizedUser: 'Diana' },
  { daysAgo: 1, time: [18, 0], type: 'PAYMENT', amountCents: 17400, merchant: 'Payment', description: BANK },
  { daysAgo: 2, time: [12, 15], type: 'CREDIT', amountCents: 324, merchant: 'Apple', description: 'Card Number Used', authorizedUser: 'Diana' },
  { daysAgo: 4, time: [10, 30], type: 'PAYMENT', amountCents: 9971, merchant: 'Payment', description: BANK },
  { daysAgo: 5, time: [16, 5], type: 'CREDIT', amountCents: 7358, merchant: 'Target', description: 'Cedar Park, TX' },
  { daysAgo: 6, time: [20, 12], type: 'CREDIT', amountCents: 4599, merchant: 'Apple', description: 'Digital Purchase' },
  { daysAgo: 9, time: [13, 40], type: 'CREDIT', amountCents: 1234, merchant: 'Target', description: 'Cedar Park, TX' },
  { daysAgo: 11, time: [8, 55], type: 'CREDIT', amountCents: 8999, merchant: 'Apple', description: 'App Store Purchase' },
  { daysAgo: 14, time: [11, 20], type: 'PAYMENT', amountCents: 7358, merchant: 'Payment', description: BANK },
  { daysAgo: 20, time: [19, 3], type: 'CREDIT', amountCents: 2161, merchant: 'IKEA', description: 'Round Rock, TX' },
  { daysAgo: 23, time: [17, 45], type: 'CREDIT', amountCents: 3420, merchant: 'H-E-B', description: 'Austin, TX', authorizedUser: 'Diana' },
  { daysAgo: 27, time: [7, 30], type: 'CREDIT', amountCents: 299, merchant: 'Apple', description: 'iCloud+ Subscription' },
  { daysAgo: 31, time: [12, 0], type: 'PAYMENT', amountCents: 25000, merchant: 'Payment', description: BANK },
  { daysAgo: 35, time: [15, 22], type: 'CREDIT', amountCents: 6475, merchant: 'Whole Foods', description: 'Austin, TX' },
  { daysAgo: 41, time: [21, 10], type: 'CREDIT', amountCents: 1099, merchant: 'Apple', description: 'Apple Music' },
  { daysAgo: 48, time: [10, 5], type: 'CREDIT', amountCents: 11899, merchant: 'Best Buy', description: 'Round Rock, TX' },
];

async function main() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) throw new Error('DATABASE_URL is not set');

  const prisma = createPrismaClient(databaseUrl);
  try {
    // The Docker image runs the seed on every start; --if-empty keeps existing data.
    if (process.argv.includes('--if-empty') && (await prisma.card.count()) > 0) {
      console.log('Database already has data, skipping seed');
      return;
    }

    const now = new Date();
    await prisma.card.deleteMany();
    await prisma.card.create({
      data: {
        limitCents: 150_000,
        balanceCents: 1_730,
        transactions: {
          create: transactions.map(({ daysAgo, time: [hours, minutes], ...tx }) => ({
            ...tx,
            // Today's row could end up in the future if the seed runs early in the morning.
            occurredAt: min([
              set(subDays(now, daysAgo), { hours, minutes, seconds: 0, milliseconds: 0 }),
              now,
            ]),
          })),
        },
      },
    });
    console.log(`Seeded 1 card with ${transactions.length} transactions`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((err: unknown) => {
  console.error(err);
  process.exit(1);
});
