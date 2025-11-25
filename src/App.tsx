import { useEffect, useState } from "react";
import { useFinanceStore } from "./store/useFinanceStore";
import Dashboard from "./components/Dashboard";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import BudgetManager from "./components/BudgetManager";
import Analytics from "./components/Analytics";
import { Wallet, Plus, List, Target, BarChart3, Moon, Sun } from "lucide-react";
import { Button } from "./components/ui/button";

type Tab = "dashboard" | "add" | "transactions" | "budgets" | "analytics";

function App() {
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");
  const { initializeStore, theme, toggleTheme, currency, setCurrency } =
    useFinanceStore();

  useEffect(() => {
    initializeStore();
  }, [initializeStore]);

  const currencies = [
    { code: "USD", symbol: "$", name: "US Dollar" },
    { code: "EUR", symbol: "€", name: "Euro" },
    { code: "GBP", symbol: "£", name: "British Pound" },
    { code: "JPY", symbol: "¥", name: "Japanese Yen" },
    { code: "CNY", symbol: "¥", name: "Chinese Yuan" },
    { code: "INR", symbol: "₹", name: "Indian Rupee" },
    { code: "NGN", symbol: "₦", name: "Nigerian Naira" },
    { code: "ZAR", symbol: "R", name: "South African Rand" },
    { code: "BTC", symbol: "₿", name: "Bitcoin" },
    { code: "ETH", symbol: "Ξ", name: "Ethereum" },
  ];

  const tabs = [
    { id: "dashboard" as Tab, label: "Dashboard", icon: Wallet },
    { id: "add" as Tab, label: "Add Transaction", icon: Plus },
    { id: "transactions" as Tab, label: "Transactions", icon: List },
    { id: "budgets" as Tab, label: "Budgets", icon: Target },
    { id: "analytics" as Tab, label: "Analytics", icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Wallet className="h-6 w-6 text-primary" />
              <h1 className="text-2xl font-bold">MoneyMap</h1>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="px-3 py-1.5 text-sm border rounded-md bg-background"
              >
                {currencies.map((curr) => (
                  <option key={curr.code} value={curr.code}>
                    {curr.symbol} {curr.code}
                  </option>
                ))}
              </select>
              <Button variant="outline" size="icon" onClick={toggleTheme}>
                {theme === "light" ? (
                  <Moon className="h-5 w-5" />
                ) : (
                  <Sun className="h-5 w-5" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="border-b bg-card">
        <div className="container mx-auto px-4">
          <div className="flex gap-1 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? "border-b-2 border-primary text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {activeTab === "dashboard" && <Dashboard />}
        {activeTab === "add" && <TransactionForm />}
        {activeTab === "transactions" && <TransactionList />}
        {activeTab === "budgets" && <BudgetManager />}
        {activeTab === "analytics" && <Analytics />}
      </main>

      {/* Footer */}
      <footer className="border-t mt-12">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
          Built with 💙 by drcj.btc
        </div>
      </footer>
    </div>
  );
}

export default App;
