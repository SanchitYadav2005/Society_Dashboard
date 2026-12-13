# Society Maintenance Transparency Dashboard

A responsive dashboard that helps residents see how their society's maintenance collections are spent. It uses typed mock data for Green Heights and displays monthly totals, collection rate, and individual transactions.

## Features

- Monthly summary for collected maintenance, expenses, balance, and collection rate.
- Month and transaction-type filters, with data for September–November 2026.
- Typed mock API at `/api/society/[id]/transactions`.
- Loading skeleton, request error with retry, and responsive transaction table.
- Unit tests for summary calculations and a component test for transaction rows.

## Setup

1. Install [Node.js](https://nodejs.org/) (version 20 or newer recommended).
2. Clone this repository and open its project directory.
3. Install dependencies with `npm install`.
4. Start the development server with `npm run dev`, then open the local URL printed in the terminal.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run check` | Run Svelte and TypeScript checks |
| `npm test` | Run the Vitest test suite |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |

To see the retryable error state, open the dashboard with `?fail` in the URL. The mock endpoint intentionally returns an error when that query parameter is present.

## Project structure

```text
src/
├── lib/
│   ├── components/
│   │   ├── FilterBar.svelte
│   │   ├── SummaryCard.svelte
│   │   ├── TransactionTable.svelte
│   │   └── TransactionTable.spec.ts
│   ├── server/
│   │   └── data.ts
│   ├── transactions.svelte.ts
│   ├── types.ts
│   ├── utils.ts
│   └── utils.spec.ts
└── routes/
    ├── api/society/[id]/transactions/+server.ts
    ├── +layout.svelte
    ├── +page.svelte
    └── layout.css
```

`types.ts` defines the shared domain types, `server/data.ts` provides demo records, and `transactions.svelte.ts` manages the loading, success, and error states. The route page derives the selected month's summary and filtered transactions from that state.




