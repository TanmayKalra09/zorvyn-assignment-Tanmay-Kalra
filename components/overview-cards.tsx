"use client";

import { useDashboard } from "@/context/DashboardContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowDownRight, ArrowUpRight, IndianRupee, Wallet } from "lucide-react";

export function OverviewCards() {
  const { transactions } = useDashboard();

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalBalance = totalIncome - totalExpense;
  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome) * 100 : 0;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card className="hover:shadow-lg hover:-translate-y-1 transition-all duration-300 bg-card/60 backdrop-blur-xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.2)] border-white/20 dark:border-white/10 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Balance</CardTitle>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500/10">
            <Wallet className="h-4 w-4 text-blue-500" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold tracking-tight">₹{totalBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
          <p className="text-xs text-muted-foreground mt-1">Available funds</p>
        </CardContent>
      </Card>
      
      <Card className="hover:shadow-lg hover:-translate-y-1 transition-all duration-300 bg-card/60 backdrop-blur-xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.2)] border-white/20 dark:border-white/10 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Income</CardTitle>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/10">
            <ArrowUpRight className="h-4 w-4 text-emerald-500" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold tracking-tight text-emerald-600 dark:text-emerald-400">
            ₹{totalIncome.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <p className="text-xs text-muted-foreground mt-1">Across all sources</p>
        </CardContent>
      </Card>
      
      <Card className="hover:shadow-lg hover:-translate-y-1 transition-all duration-300 bg-card/60 backdrop-blur-xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.2)] border-white/20 dark:border-white/10 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-1 h-full bg-rose-500"></div>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-rose-500/10">
            <ArrowDownRight className="h-4 w-4 text-rose-500" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold tracking-tight text-rose-600 dark:text-rose-400">
            ₹{totalExpense.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <p className="text-xs text-muted-foreground mt-1">Across all categories</p>
        </CardContent>
      </Card>
      
      <Card className="hover:shadow-lg hover:-translate-y-1 transition-all duration-300 bg-card/60 backdrop-blur-xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.2)] border-white/20 dark:border-white/10 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500"></div>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Net Savings Rate</CardTitle>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-500/10">
            <IndianRupee className="h-4 w-4 text-indigo-500" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold tracking-tight">
            {savingsRate.toFixed(1)}%
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            {savingsRate >= 20 ? "Great job saving!" : "Keep an eye on expenses"}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
