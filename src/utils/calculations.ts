import type { Transaction, MonthlyStats, CategorySpending } from "../types";
import { startOfMonth, endOfMonth, isWithinInterval, parseISO } from "date-fns";

/**
 * Calculate total amount for filtered transactions
 */
export const calculateTotal = (
  transactions: Transaction[],
  type?: "income" | "expense"
): number => {
  return transactions
    .filter((t) => !type || t.type === type)
    .reduce((sum, t) => sum + t.amount, 0);
};

/**
 * Calculate current balance (total income - total expense)
 */
export const calculateBalance = (transactions: Transaction[]): number => {
  const income = calculateTotal(transactions, "income");
  const expense = calculateTotal(transactions, "expense");
  return income - expense;
};

/**
 * Get transactions within a date range
 */
export const filterTransactionsByDate = (
  transactions: Transaction[],
  startDate: Date,
  endDate: Date
): Transaction[] => {
  return transactions.filter((t) => {
    const transactionDate = parseISO(t.date);
    return isWithinInterval(transactionDate, {
      start: startDate,
      end: endDate,
    });
  });
};

/**
 * Get monthly statistics
 */
export const getMonthlyStats = (
  transactions: Transaction[],
  date: Date = new Date()
): MonthlyStats => {
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);

  const monthTransactions = filterTransactionsByDate(
    transactions,
    monthStart,
    monthEnd
  );

  return {
    totalIncome: calculateTotal(monthTransactions, "income"),
    totalExpense: calculateTotal(monthTransactions, "expense"),
    balance: calculateBalance(monthTransactions),
    transactionCount: monthTransactions.length,
  };
};

/**
 * Get spending by category
 */
export const getCategorySpending = (
  transactions: Transaction[],
  type: "income" | "expense" = "expense"
): CategorySpending[] => {
  const filtered = transactions.filter((t) => t.type === type);
  const total = calculateTotal(filtered);

  const categoryMap = new Map<string, number>();

  filtered.forEach((t) => {
    const current = categoryMap.get(t.category) || 0;
    categoryMap.set(t.category, current + t.amount);
  });

  return Array.from(categoryMap.entries())
    .map(([category, amount]) => ({
      category,
      amount,
      percentage: total > 0 ? (amount / total) * 100 : 0,
      color: getCategoryColor(category),
    }))
    .sort((a, b) => b.amount - a.amount);
};

/**
 * Get color for category (for charts)
 */
export const getCategoryColor = (category: string): string => {
  const colors = [
    "#3b82f6",
    "#ef4444",
    "#10b981",
    "#f59e0b",
    "#8b5cf6",
    "#ec4899",
    "#14b8a6",
    "#f97316",
    "#6366f1",
    "#84cc16",
  ];

  let hash = 0;
  for (let i = 0; i < category.length; i++) {
    hash = category.charCodeAt(i) + ((hash << 5) - hash);
  }

  return colors[Math.abs(hash) % colors.length];
};

/**
 * Format currency
 * Supports multiple currencies: USD, EUR, GBP, JPY, CNY, INR, NGN, ZAR, BTC, ETH
 */
export const formatCurrency = (
  amount: number,
  currency: string = "USD"
): string => {
  // Handle crypto currencies specially
  if (currency === "BTC") {
    return `₿${amount.toFixed(8)}`;
  }
  if (currency === "ETH") {
    return `Ξ${amount.toFixed(6)}`;
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency,
  }).format(amount);
};

/**
 * Calculate budget usage percentage
 */
export const calculateBudgetUsage = (spent: number, budget: number): number => {
  if (budget === 0) return 0;
  return (spent / budget) * 100;
};

/**
 * Check if budget is exceeded
 */
export const isBudgetExceeded = (spent: number, budget: number): boolean => {
  return spent > budget;
};
