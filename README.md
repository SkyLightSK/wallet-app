# Wallet App

A small card wallet: balance, daily points and the latest transactions, with a details page for each transaction.

It started as a front-end only Next.js app reading a mock JSON file. The data and the business rules now live in a Node.js API with a Postgres database, and the Next.js app renders what the API returns.

<p>
  <img src="screenshots/transactions.png" alt="Transactions list" width="300" />
  <img src="screenshots/transaction-details.png" alt="Transaction details" width="300" />
</p>

## Stack

- **apps/web**: Next.js 16 (App Router, server components), React 19, TypeScript, Tailwind CSS
- **apps/api**: Node.js, Express 5, Prisma 7, PostgreSQL, zod
- **packages/shared**: the API response types, used by both apps
- Vitest, Testing Library, Supertest, ESLint, Prettier, GitHub Actions, Docker

## Running it

With Docker:

```bash
docker compose up --build
```

The web app is on http://localhost:3000 and the API on http://localhost:4100. If a port is taken, override it with `WEB_PORT`, `API_PORT` or `DB_PORT`.

Without Docker (Node 22.12+), Postgres still runs in a container:

```bash
npm install
docker compose up -d db
cp apps/api/.env.example apps/api/.env
npm run db:deploy -w @wallet/api
npm run db:seed -w @wallet/api
npm run dev
```

### Tests

```bash
npm test
```

The API integration tests need the `db` container. They use a separate `wallet_test` database, so they don't touch the data you see in the app.

## API

| Method | Path                                  | Returns                                             |
| ------ | ------------------------------------- | --------------------------------------------------- |
| GET    | `/api/card`                           | Balance, available credit and today's points        |
| GET    | `/api/transactions?limit=10&cursor=…` | Newest first, with a `nextCursor` for the next page |
| GET    | `/api/transactions/:id`               | One transaction, or 404                             |
| GET    | `/health`                             | `{ "status": "ok" }` if the database is reachable   |

Errors are JSON: `{ "error": "…" }`. Invalid query parameters return 400 with a `details` list.

## Business rules

- **Daily points.** Seasons start on Mar 1, Jun 1, Sep 1 and Dec 1. The first day of a season earns 2 points and the second day 3. After that, each day earns 100% of the day before yesterday plus 60% of yesterday.
- Points over 1000 are shortened, so 28745 becomes 29K. The sequence grows fast and reaches billions by the end of a season, so compact notation is used (775B rather than 774713468K).
- **Cashback.** 3% on Apple purchases, 2% on other purchases, nothing on payments.
- **Dates.** Today, Yesterday, the weekday for the last week, otherwise MM/dd/yy.

## Decisions and trade-offs

- Money is stored as integer cents, so amounts are never rounded through floating point.
- The transaction list uses cursor pagination ordered by `(occurredAt, id)`. Unlike offset pagination, it doesn't skip or repeat rows when new transactions arrive, and the `id` keeps the order stable when two transactions share a timestamp.
- Points and cashback are calculated in the API. The rules live in one place and are covered by unit tests.
- The web app calls the API only from the server, so the API URL is not exposed to the browser and there is no CORS setup.
- There is one demo card and no authentication. Users and auth would come first in a real version.
- Dates are formatted on the server, in the server's time zone (UTC in Docker). That's fine for a demo, but real users should see their own time zone.
- The seed dates transactions relative to the moment it runs, otherwise "Today" and "Yesterday" would never show up.

## What I'd do next

- Users, authentication and more than one card
- Infinite scroll on the list (the API already supports cursors)
- Dates in the viewer's time zone
- An end-to-end test with Playwright

## Project layout

```
apps/api           Express API, Prisma schema, migrations, seed
apps/web           Next.js app
packages/shared    Types shared between the API and the web app
docker/            Postgres init script (creates the test database)
```
