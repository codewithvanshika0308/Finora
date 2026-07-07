<div align="center">
  <img src="public/logo.png" alt="Finora" width="220" />

  # Finora — Personal Expense Tracker

  A clean, responsive personal finance dashboard for tracking income, expenses, budgets, and spending insights.

  **[🔗 Live Demo](https://finora-sigma-ivory.vercel.app/)**
</div>

---

## Overview

Finora is a single-page finance app that gives you a real-time view of your money. Log transactions, filter and manage them, set category budgets with health tracking, and explore spending through interactive charts — all in a polished, mobile-responsive interface. Data persists in the browser, so nothing is lost on refresh.

## Features

- **Dashboard** — live KPI cards (balance, income, expenses) and a recent-activity feed, all derived from your transactions.
- **Transactions ledger** — add, delete, and filter transactions by category and payment method, with a styled data table.
- **Budgets** — set an editable monthly limit per category and track spending against it with progress bars and Healthy / At Risk / Over Budget status.
- **Analytics** — monthly income-vs-expense bar chart, spending-by-category donut, and a top-merchants ranking.
- **Persistent data** — transactions and budgets are saved to `localStorage` and survive refreshes.
- **Responsive** — a fixed sidebar on desktop that collapses into a slide-in drawer on mobile.

## Tech Stack

- **React** — component-based UI
- **Vite** — build tool and dev server
- **React Router** — client-side routing across pages
- **Tailwind CSS** — utility-first styling
- **Recharts** — charts and data visualization

## Getting Started

```bash
# Clone the repository
git clone https://github.com/codewithvanshika0308/Finora.git
cd Finora

# Install dependencies
npm install

# Start the dev server (http://localhost:5173)
npm run dev
```

To create a production build:

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── Sidebar.jsx              # Navigation + mobile drawer
│   ├── Dashboard.jsx            # KPIs + recent transactions
│   ├── KpiCards.jsx             # Summary metric cards
│   ├── Transactions.jsx         # Ledger screen (filters, add, delete)
│   ├── TransactionTable.jsx     # The data table
│   ├── AddTransactionModal.jsx  # Add-transaction form modal
│   ├── Budgets.jsx              # Editable budgets + health
│   ├── Analytics.jsx           # Charts + top merchants
│   └── SpendingByCategory.jsx   # Donut chart
├── data/
│   └── transactions.js          # Seed data
├── App.jsx                      # Layout, routing, shared state
└── main.jsx                     # App entry point
```

## Architecture Notes

State lives in `App.jsx` as a single source of truth (the transactions array) and flows down to each screen via props. Every derived value — balances, budget health, chart data — is computed from that array on render rather than stored separately, so the whole app stays in sync automatically when a transaction is added or removed.

---

<div align="center">
  Built with React, Vite &amp; Tailwind CSS.
</div>
