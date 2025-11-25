import { useState } from "react";
import { useFinanceStore } from "../store/useFinanceStore";
import type { Transaction, TransactionType } from "../types";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Plus } from "lucide-react";

interface TransactionFormProps {
  editingTransaction?: Transaction;
  onClose?: () => void;
}

export default function TransactionForm({
  editingTransaction,
  onClose,
}: TransactionFormProps) {
  const { addTransaction, editTransaction, categories } = useFinanceStore();

  const [formData, setFormData] = useState<{
    type: TransactionType;
    amount: string;
    category: string;
    description: string;
    date: string;
  }>(
    editingTransaction
      ? {
          type: editingTransaction.type,
          amount: editingTransaction.amount.toString(),
          category: editingTransaction.category,
          description: editingTransaction.description,
          date: editingTransaction.date.split("T")[0],
        }
      : {
          type: "expense",
          amount: "",
          category: "",
          description: "",
          date: new Date().toISOString().split("T")[0],
        }
  );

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

    if (editingTransaction) {
      editTransaction(editingTransaction.id, {
        ...formData,
        amount,
        date: new Date(formData.date).toISOString(),
      });
    } else {
      addTransaction({
        ...formData,
        amount,
        date: new Date(formData.date).toISOString(),
      });
    }

    // Reset form
    setFormData({
      type: "expense",
      amount: "",
      category: "",
      description: "",
      date: new Date().toISOString().split("T")[0],
    });

    onClose?.();
  };

  const filteredCategories = categories.filter((c) => c.type === formData.type);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Plus className="h-5 w-5" />
          {editingTransaction ? "Edit Transaction" : "Add Transaction"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex gap-2">
            <Button
              type="button"
              variant={formData.type === "income" ? "default" : "outline"}
              onClick={() =>
                setFormData({ ...formData, type: "income", category: "" })
              }
              className="flex-1"
            >
              Income
            </Button>
            <Button
              type="button"
              variant={formData.type === "expense" ? "default" : "outline"}
              onClick={() =>
                setFormData({ ...formData, type: "expense", category: "" })
              }
              className="flex-1"
            >
              Expense
            </Button>
          </div>

          <div>
            <label className="text-sm font-medium">Amount</label>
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

          <div>
            <label className="text-sm font-medium">Category</label>
            <select
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              required
            >
              <option value="">Select category</option>
              {filteredCategories.map((cat) => (
                <option key={cat.id} value={cat.name}>
                  {cat.icon} {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-medium">Date</label>
            <Input
              type="date"
              value={formData.date}
              onChange={(e) =>
                setFormData({ ...formData, date: e.target.value })
              }
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium">Description</label>
            <Input
              type="text"
              placeholder="Optional description"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            />
          </div>

          <div className="flex gap-2">
            <Button type="submit" className="flex-1">
              {editingTransaction ? "Update" : "Add"} Transaction
            </Button>
            {onClose && (
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
