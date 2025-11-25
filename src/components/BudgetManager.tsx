import { useState } from "react";
import { useFinanceStore } from "../store/useFinanceStore";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  formatCurrency,
  calculateBudgetUsage,
  isBudgetExceeded,
} from "../utils/calculations";
import { Target, Plus, Trash2, AlertTriangle } from "lucide-react";

export default function BudgetManager() {
  const {
    budgets,
    addBudget,
    deleteBudget,
    transactions,
    categories,
    currency,
  } = useFinanceStore();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    category: "",
    amount: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(formData.amount);
    if (isNaN(amount) || amount <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    if (!formData.category) {
      alert("Please select a category");
      return;
    }

    addBudget({
      category: formData.category,
      amount,
      period: "monthly",
    });

    setFormData({ category: "", amount: "" });
    setShowForm(false);
  };

  const getCategorySpending = (category: string): number => {
    return transactions
      .filter(
        (t) =>
          t.type === "expense" &&
          t.category === category &&
          new Date(t.date).getMonth() === new Date().getMonth()
      )
      .reduce((sum, t) => sum + t.amount, 0);
  };

  const expenseCategories = categories.filter((c) => c.type === "expense");

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Budget Manager
            </CardTitle>
            <Button onClick={() => setShowForm(!showForm)} size="sm">
              <Plus className="h-4 w-4 mr-2" />
              {showForm ? "Cancel" : "Add Budget"}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {showForm && (
            <form
              onSubmit={handleSubmit}
              className="space-y-4 mb-6 p-4 border rounded-lg"
            >
              <div>
                <label className="text-sm font-medium">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2"
                  required
                >
                  <option value="">Select category</option>
                  {expenseCategories.map((cat) => (
                    <option key={cat.id} value={cat.name}>
                      {cat.icon} {cat.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Monthly Budget</label>
                <Input
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={formData.amount}
                  onChange={(e) =>
                    setFormData({ ...formData, amount: e.target.value })
                  }
                  required
                />
              </div>
              <Button type="submit" className="w-full">
                Add Budget
              </Button>
            </form>
          )}

          {budgets.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No budgets set. Add one to start tracking your spending!
            </div>
          ) : (
            <div className="space-y-4">
              {budgets.map((budget) => {
                const spent = getCategorySpending(budget.category);
                const usage = calculateBudgetUsage(spent, budget.amount);
                const exceeded = isBudgetExceeded(spent, budget.amount);
                const category = categories.find(
                  (c) => c.name === budget.category
                );

                return (
                  <div
                    key={budget.id}
                    className="space-y-2 p-4 border rounded-lg"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{category?.icon}</span>
                        <div>
                          <div className="font-medium">{budget.category}</div>
                          <div className="text-sm text-muted-foreground">
                            {formatCurrency(spent, currency)} /{" "}
                            {formatCurrency(budget.amount, currency)}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {exceeded && (
                          <AlertTriangle className="h-5 w-5 text-red-600" />
                        )}
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => {
                            if (window.confirm("Delete this budget?")) {
                              deleteBudget(budget.id);
                            }
                          }}
                        >
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>{usage.toFixed(0)}% used</span>
                        <span
                          className={exceeded ? "text-red-600 font-medium" : ""}
                        >
                          {formatCurrency(budget.amount - spent, currency)}{" "}
                          remaining
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                        <div
                          className={`h-2.5 rounded-full transition-all ${
                            exceeded
                              ? "bg-red-600"
                              : usage > 80
                              ? "bg-yellow-500"
                              : "bg-green-600"
                          }`}
                          style={{ width: `${Math.min(usage, 100)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
