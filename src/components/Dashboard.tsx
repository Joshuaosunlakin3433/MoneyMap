import { useFinanceStore } from "../store/useFinanceStore";
import { getMonthlyStats, formatCurrency } from "../utils/calculations";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import type { LucideIcon } from "lucide-react";
import { TrendingUp, TrendingDown, Wallet, Receipt } from "lucide-react";

const StatCard = ({
  title,
  value,
  icon: Icon,
  trend,
  color,
}: {
  title: string;
  value: string;
  icon: LucideIcon;
  trend?: "up" | "down";
  color: string;
}) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
      <Icon className={`h-4 w-4 ${color}`} />
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
      {trend && (
        <p
          className={`text-xs ${
            trend === "up" ? "text-green-600" : "text-red-600"
          } flex items-center mt-1`}
        >
          {trend === "up" ? (
            <TrendingUp className="h-3 w-3 mr-1" />
          ) : (
            <TrendingDown className="h-3 w-3 mr-1" />
          )}
          This month
        </p>
      )}
    </CardContent>
  </Card>
);

export default function Dashboard() {
  const transactions = useFinanceStore((state) => state.transactions);
  const currency = useFinanceStore((state) => state.currency);

  const stats = getMonthlyStats(transactions);
  const allTimeBalance = transactions.reduce(
    (acc, t) => acc + (t.type === "income" ? t.amount : -t.amount),
    0
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground">
          Your financial overview for{" "}
          {new Date().toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          })}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Balance"
          value={formatCurrency(allTimeBalance, currency)}
          icon={Wallet}
          color="text-blue-600"
        />
        <StatCard
          title="Monthly Income"
          value={formatCurrency(stats.totalIncome, currency)}
          icon={TrendingUp}
          trend="up"
          color="text-green-600"
        />
        <StatCard
          title="Monthly Expenses"
          value={formatCurrency(stats.totalExpense, currency)}
          icon={TrendingDown}
          trend="down"
          color="text-red-600"
        />
        <StatCard
          title="Transactions"
          value={stats.transactionCount.toString()}
          icon={Receipt}
          color="text-purple-600"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Monthly Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Total Income</span>
              <span className="text-sm font-bold text-green-600">
                {formatCurrency(stats.totalIncome, currency)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Total Expenses</span>
              <span className="text-sm font-bold text-red-600">
                {formatCurrency(stats.totalExpense, currency)}
              </span>
            </div>
            <div className="flex items-center justify-between pt-4 border-t">
              <span className="text-sm font-medium">Net Balance</span>
              <span
                className={`text-sm font-bold ${
                  stats.balance >= 0 ? "text-green-600" : "text-red-600"
                }`}
              >
                {formatCurrency(stats.balance, currency)}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          {transactions.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No transactions yet. Add your first transaction to get started!
            </p>
          ) : (
            <p className="text-sm text-muted-foreground">
              You have {stats.transactionCount} transactions this month
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
