# MoneyMap Finance Tracker - Copilot Instructions

## Project Overview

MoneyMap is a comprehensive finance tracking web application built with React, TypeScript, and Vite.

## Tech Stack

- React 18+ with TypeScript
- Vite for build tooling
- Tailwind CSS + shadcn/ui for styling
- Zustand for state management
- Recharts for data visualization
- date-fns for date handling
- LocalStorage for data persistence

## Project Structure

```
src/
├── components/        # React components
│   ├── Dashboard.tsx
│   ├── TransactionForm.tsx
│   ├── TransactionList.tsx
│   ├── BudgetManager.tsx
│   ├── Analytics.tsx
│   └── ui/           # shadcn/ui components
├── store/            # Zustand store
│   └── useFinanceStore.ts
├── types/            # TypeScript type definitions
│   └── index.ts
├── utils/            # Utility functions
│   ├── calculations.ts
│   └── storage.ts
├── App.tsx
└── main.tsx
```

## Development Guidelines

- Use TypeScript for all files
- Follow React hooks best practices
- Use Tailwind CSS utility classes for styling
- Implement responsive design (mobile-first)
- Use Zustand for global state management
- Persist data in LocalStorage
- Add proper error handling
- Use semantic HTML elements

## Code Style

- Use functional components with hooks
- Use named exports for components
- Use PascalCase for component names
- Use camelCase for functions and variables
- Add JSDoc comments for complex functions
- Keep components small and focused

## State Management

- All financial data managed through Zustand store
- Actions: addTransaction, editTransaction, deleteTransaction, setBudget
- Selectors for computed values (balance, monthly totals, etc.)

## UI/UX Requirements

- Clean, modern interface
- Color-coded transactions (green=income, red=expense)
- Responsive layout for all screen sizes
- Loading states and error messages
- Form validation
- Confirmation dialogs for delete actions
