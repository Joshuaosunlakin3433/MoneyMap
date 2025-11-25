import type { Transaction, Budget, Category } from "../types";

const STORAGE_KEYS = {
  TRANSACTIONS: "moneymap_transactions",
  BUDGETS: "moneymap_budgets",
  CATEGORIES: "moneymap_categories",
  THEME: "moneymap_theme",
  CURRENCY: "moneymap_currency",
};

export const storage = {
  // Transactions
  getTransactions(): Transaction[] {
    const data = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
    return data ? JSON.parse(data) : [];
  },

  saveTransactions(transactions: Transaction[]): void {
    localStorage.setItem(
      STORAGE_KEYS.TRANSACTIONS,
      JSON.stringify(transactions)
    );
  },

  // Budgets
  getBudgets(): Budget[] {
    const data = localStorage.getItem(STORAGE_KEYS.BUDGETS);
    return data ? JSON.parse(data) : [];
  },

  saveBudgets(budgets: Budget[]): void {
    localStorage.setItem(STORAGE_KEYS.BUDGETS, JSON.stringify(budgets));
  },

  // Categories
  getCategories(): Category[] {
    const data = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
    return data ? JSON.parse(data) : [];
  },

  saveCategories(categories: Category[]): void {
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
  },

  // Theme
  getTheme(): "light" | "dark" {
    const theme = localStorage.getItem(STORAGE_KEYS.THEME);
    return (theme as "light" | "dark") || "light";
  },

  saveTheme(theme: "light" | "dark"): void {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  },

  // Currency
  getCurrency(): string {
    return localStorage.getItem(STORAGE_KEYS.CURRENCY) || "USD";
  },

  saveCurrency(currency: string): void {
    localStorage.setItem(STORAGE_KEYS.CURRENCY, currency);
  },

  // Clear all data
  clearAll(): void {
    Object.values(STORAGE_KEYS).forEach((key) => {
      localStorage.removeItem(key);
    });
  },
};
