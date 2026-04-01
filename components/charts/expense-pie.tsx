"use client";

import { useMemo } from "react";
import { Cell, Pie, PieChart } from "recharts";

import { useDashboard } from "@/context/DashboardContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

const COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
];

const chartConfig = {
  amount: {
    label: "Amount",
  },
} satisfies ChartConfig;

export function ExpensePie() {
  const { transactions } = useDashboard();

  const chartData = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === "expense");
    
    const byCategory = expenses.reduce((acc, tx) => {
      if (!acc[tx.category]) {
        acc[tx.category] = 0;
      }
      acc[tx.category] += tx.amount;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(byCategory)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);
  }, [transactions]);

  return (
    <Card className="col-span-1 shadow-sm border-border/50">
      <CardHeader>
        <CardTitle>Spending by Category</CardTitle>
        <CardDescription>Top 5 expense categories</CardDescription>
      </CardHeader>
      <CardContent>
        {chartData.length > 0 ? (
          <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <PieChart>
              <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={2}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ChartContainer>
        ) : (
          <div className="h-[300px] w-full flex items-center justify-center text-muted-foreground text-sm">
            No expenses found.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
