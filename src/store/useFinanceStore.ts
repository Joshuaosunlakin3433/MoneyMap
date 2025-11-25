import { create } from "zustand";
import type { Transaction, Budget, Category } from "../types";
import { storage } from "../utils/storage";

// Default categories
const DEFAULT_CATEGORIES: Category[] = [
  { id: "1", name: "Salary", type: "income", icon: "💰", color: "#10b981" },
  { id: "2", name: "Freelance", type: "income", icon: "💼", color: "#3b82f6" },
  { id: "3", name: "Investment", type: "income", icon: "📈", color: "#8b5cf6" },
  { id: "4", name: "Food", type: "expense", icon: "🍔", color: "#ef4444" },
  { id: "5", name: "Transport", type: "expense", icon: "🚗", color: "#f59e0b" },
  { id: "6", name: "Shopping", type: "expense", icon: "🛍️", color: "#ec4899" },
  { id: "7", name: "Bills", type: "expense", icon: "📄", color: "#6366f1" },
  {
    id: "8",
    name: "Entertainment",
    type: "expense",
    icon: "🎬",
    color: "#14b8a6",
  },
  {
    id: "9",
    name: "Healthcare",
    type: "expense",
    icon: "🏥",
    color: "#f97316",
  },
  {
    id: "10",
    name: "Education",
    type: "expense",
    icon: "📚",
    color: "#84cc16",
  },
];

interface FinanceStore {
  transactions: Transaction[];
  budgets: Budget[];
  categories: Category[];
  theme: "light" | "dark";
  currency: string;

  // Transaction actions
  addTransaction: (transaction: Omit<Transaction, "id" | "createdAt">) => void;
  editTransaction: (id: string, updates: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;

  // Budget actions
  addBudget: (budget: Omit<Budget, "id" | "createdAt">) => void;
  editBudget: (id: string, updates: Partial<Budget>) => void;
  deleteBudget: (id: string) => void;

  // Category actions
  addCategory: (category: Omit<Category, "id">) => void;
  deleteCategory: (id: string) => void;

  // Theme actions
  toggleTheme: () => void;

  // Currency actions
  setCurrency: (currency: string) => void;

  // Initialize from storage
  initializeStore: () => void;

  // Clear all data
  clearAllData: () => void;
}

export const useFinanceStore = create<FinanceStore>((set) => ({
  transactions: [],
  budgets: [],
  categories: DEFAULT_CATEGORIES,
  theme: "light",
  currency: "USD",

  // Transaction actions
  addTransaction: (transaction) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };

    set((state) => {
      const updated = [...state.transactions, newTransaction];
      storage.saveTransactions(updated);
      return { transactions: updated };
    });
  },

  editTransaction: (id, updates) => {
    set((state) => {
      const updated = state.transactions.map((t) =>
        t.id === id ? { ...t, ...updates } : t
      );
      storage.saveTransactions(updated);
      return { transactions: updated };
    });
  },

  deleteTransaction: (id) => {
    set((state) => {
      const updated = state.transactions.filter((t) => t.id !== id);
      storage.saveTransactions(updated);
      return { transactions: updated };
    });
  },

  // Budget actions
  addBudget: (budget) => {
    const newBudget: Budget = {
      ...budget,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };

    set((state) => {
      const updated = [...state.budgets, newBudget];
      storage.saveBudgets(updated);
      return { budgets: updated };
    });
  },

  editBudget: (id, updates) => {
    set((state) => {
      const updated = state.budgets.map((b) =>
        b.id === id ? { ...b, ...updates } : b
      );
      storage.saveBudgets(updated);
      return { budgets: updated };
    });
  },

  deleteBudget: (id) => {
    set((state) => {
      const updated = state.budgets.filter((b) => b.id !== id);
      storage.saveBudgets(updated);
      return { budgets: updated };
    });
  },

  // Category actions
  addCategory: (category) => {
    const newCategory: Category = {
      ...category,
      id: crypto.randomUUID(),
    };

    set((state) => {
      const updated = [...state.categories, newCategory];
      storage.saveCategories(updated);
      return { categories: updated };
    });
  },

  deleteCategory: (id) => {
    set((state) => {
      const updated = state.categories.filter((c) => c.id !== id);
      storage.saveCategories(updated);
      return { categories: updated };
    });
  },

  // Theme actions
  toggleTheme: () => {
    set((state) => {
      const newTheme = state.theme === "light" ? "dark" : "light";
      storage.saveTheme(newTheme);
      document.documentElement.classList.toggle("dark", newTheme === "dark");
      return { theme: newTheme };
    });
  },

  // Currency actions
  setCurrency: (currency: string) => {
    set({ currency });
    storage.saveCurrency(currency);
  },

  // Initialize from storage
  initializeStore: () => {
    const transactions = storage.getTransactions();
    const budgets = storage.getBudgets();
    const savedCategories = storage.getCategories();
    const theme = storage.getTheme();
    const currency = storage.getCurrency();

    // Use saved categories or default categories
    const categories =
      savedCategories.length > 0 ? savedCategories : DEFAULT_CATEGORIES;

    // Apply theme
    document.documentElement.classList.toggle("dark", theme === "dark");

    set({ transactions, budgets, categories, theme, currency });
  },

  // Clear all data
  clearAllData: () => {
    storage.clearAll();
    set({
      transactions: [],
      budgets: [],
      categories: DEFAULT_CATEGORIES,
      currency: "USD",
      theme: "light",
    });
  },
}));
