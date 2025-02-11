# Wallet App

A modern wallet application built with Next.js that displays transaction history and daily points.

## Features

### Transaction List Page
![Transaction List Page](./screenshots/transactions.png)

- Card balance display
- Daily points calculation based on seasonal rules
- Transaction history with:
  - Payment and credit transactions
  - Authorized user indication
  - Transaction status (pending/completed)
  - Dynamic cashback percentage (3% for Apple, 2% for other purchases)
  - Date formatting (Today, Yesterday, Day of week, or MM/dd/yy)

### Transaction Details Page
![Transaction Details Page](./screenshots/transaction-details.png)

- Detailed transaction information
- Status with description
- Payment method details
- Transaction amount with payment indicator
- Authorized user information (when applicable)

## Daily Points Calculation

Points are calculated based on the current day of the season:
- First day of season: 2 points
- Second day of season: 3 points
- Third day onwards: 
  - 100% of points from two days ago
  - Plus 60% of points from previous day
- Points over 1000 are displayed in "K" format (e.g., 28745 becomes 29K)

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) with your browser

## Tech Stack

- Next.js 14
- TypeScript
- Tailwind CSS
- FontAwesome Icons
- date-fns for date formatting

## Project Structure

- `/src/app/page.tsx` - Main transactions list
- `/src/app/transaction/[id]/page.tsx` - Transaction details page
- `/src/components` - Reusable components
- `/src/utils` - Helper functions
- `/src/data` - Mock data
- `/src/types` - TypeScript definitions

## Notes

- The app uses mock data from `wallet-data.json`
- All dates and calculations are dynamic
- Responsive design with mobile-first approach

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
