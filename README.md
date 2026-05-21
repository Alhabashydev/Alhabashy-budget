# BudgetFlow

BudgetFlow is a frontend-only personal expense and budget tracker built with React, TypeScript, Tailwind CSS, Framer Motion, Lucide React, Recharts, and LocalStorage.

It is designed to feel like a calm Linear-inspired product: dark, minimal, fast, mobile-first, and easy to understand in a few seconds.

## Features

- Monthly budget tracking
- Weekly budget tracking
- Add, edit, and delete expenses
- Expense title, amount, category, date, payment method, notes, and place/store
- Dashboard cards for budget, spent, remaining, safe-to-spend, and biggest category
- Spending progress with status labels
- Transactions search, filters, date range, and sorting
- Mobile transaction cards grouped by date
- Desktop transaction table
- Reports with category, weekly, and daily spending charts
- Settings page for language, currency, first day of week, demo data, export, import, and reset
- Full English and Arabic translation system
- RTL support for Arabic
- Multi-currency display formatting
- LocalStorage persistence after refresh
- Realistic demo data on first visit

## Tech Stack

- React
- Vite
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- Recharts
- LocalStorage

## Installation

```bash
npm install
```

## Run locally

```bash
npm run dev
```

Then open the local Vite URL shown in your terminal.

## Build

```bash
npm run build
```

## Folder Structure

```txt
src/
  components/
    layout/
    ui/
    dashboard/
    expenses/
    budgets/
    reports/
    settings/
  data/
  hooks/
  i18n/
  lib/
  types/
  pages/
  App.tsx
  main.tsx
  index.css
```

## LocalStorage

BudgetFlow stores all app data locally in the browser using the key:

```txt
budgetflow:v1
```

Stored data includes:

- Expenses
- Budgets
- Settings
- Categories

No backend, database, login, authentication, payment, or live exchange-rate API is used.

## Multi-language System

Translations live in:

```txt
src/i18n/en.ts
src/i18n/ar.ts
src/i18n/index.ts
```

The app uses a translation helper with fallback to English if a key is missing.

Arabic mode updates the document direction to `rtl` and English mode updates it to `ltr`.

## Multi-currency System

Currency helpers live in:

```txt
src/lib/currency.ts
```

Supported currencies:

- AED
- SAR
- USD
- EUR
- EGP
- KWD
- QAR
- BHD
- OMR

BudgetFlow uses `Intl.NumberFormat` for readable formatting.

Changing currency only changes how amounts are displayed. It does not convert historical or existing numbers using exchange rates.

## Future Backend Ideas

- User accounts and cloud sync
- Supabase or Firebase database
- Recurring expenses
- Shared family budgets
- Bank import integration
- Real exchange-rate conversion
- Advanced analytics
- Budget alerts
- PWA offline install support

## Notes

This is a complete frontend-only app. Every main action is implemented with LocalStorage persistence.
