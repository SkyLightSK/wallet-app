// A separate database so running the tests never wipes the dev data.
export const testDatabaseUrl =
  process.env.TEST_DATABASE_URL ?? 'postgresql://wallet:wallet@localhost:5433/wallet_test';
