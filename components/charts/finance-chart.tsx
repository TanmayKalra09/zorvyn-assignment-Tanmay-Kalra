"use client";

import { useMemo } from "react";
import { format, parseISO } from "date-fns";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

import { useDashboard } from "@/context/DashboardContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

const chartConfig = {
  income: {
    label: "Income",
    color: "var(--chart-2)",
  },
  expense: {
    label: "Expense",
    color: "var(--chart-4)",
  },
} satisfies ChartConfig;

export function FinanceChart() {
  const { transactions } = useDashboard();

  const chartData = useMemo(() => {
    const grouped = transactions.reduce((acc, tx) => {
      const key = tx.date.substring(0, 7);
      if (!acc[key]) {
        acc[key] = { month: key, income: 0, expense: 0 };
      }
      if (tx.type === "income") {
        acc[key].income += tx.amount;
      } else {
        acc[key].expense += tx.amount;
      }
      return acc;
    }, {} as Record<string, { month: string; income: number; expense: number }>);

    const sortedVals = Object.values(grouped).sort((a, b) => a.month.localeCompare(b.month));
    
    return sortedVals.map(val => ({
      ...val,
      displayMonth: format(parseISO(val.month + "-01"), "MMM yy"),
    })).slice(-6);
  }, [transactions]);

  return (
    <Card className="col-span-1 lg:col-span-2 shadow-sm border-border/50">
      <CardHeader>
        <CardTitle>Income vs Expense</CardTitle>
        <CardDescription>Your financial trend over the last 6 months</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.3} />
            <XAxis
              dataKey="displayMonth"
              axisLine={false}
              tickLine={false}
              tickMargin={10}
              className="text-xs"
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) => `₹${value}`}
              className="text-xs"
            />
            <ChartTooltip cursor={{ fill: 'var(--muted)', opacity: 0.2 }} content={<ChartTooltipContent />} />
            <Bar dataKey="income" fill="var(--color-income)" radius={[4, 4, 0, 0]} maxBarSize={40} />
            <Bar dataKey="expense" fill="var(--color-expense)" radius={[4, 4, 0, 0]} maxBarSize={40} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
