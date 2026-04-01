"use client";

import { useMemo } from "react";
import { format, subMonths } from "date-fns";
import { Lightbulb, TrendingDown, TrendingUp } from "lucide-react";

import { useDashboard } from "@/context/DashboardContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function Insights() {
  const { transactions } = useDashboard();

  const insights = useMemo(() => {
    if (transactions.length === 0) return [];

    const result = [];
    const expenses = transactions.filter((t) => t.type === "expense");
    
    const byCategory = expenses.reduce((acc, tx) => {
      acc[tx.category] = (acc[tx.category] || 0) + tx.amount;
      return acc;
    }, {} as Record<string, number>);

    if (Object.keys(byCategory).length > 0) {
      const topCategory = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0];
      result.push({
        title: "Highest Spending Area",
        description: `You have spent the most on ${topCategory[0]} (₹${topCategory[1].toLocaleString()}) across all recorded transactions.`,
        icon: <TrendingDown className="h-5 w-5 text-rose-500" />,
      });
    }

    const now = new Date();
    const currentMonthPrefix = format(now, "yyyy-MM");
    const lastMonthPrefix = format(subMonths(now, 1), "yyyy-MM");

    let currentMonthExp = 0;
    let lastMonthExp = 0;

    expenses.forEach((tx) => {
      if (tx.date.startsWith(currentMonthPrefix)) currentMonthExp += tx.amount;
      if (tx.date.startsWith(lastMonthPrefix)) lastMonthExp += tx.amount;
    });

    if (currentMonthExp > 0 && lastMonthExp > 0) {
      const diff = currentMonthExp - lastMonthExp;
      const percentage = ((diff / lastMonthExp) * 100).toFixed(1);
      
      if (diff > 0) {
        result.push({
          title: "Spending increased",
          description: `Your spending this month is ${percentage}% higher than last month.`,
          icon: <TrendingDown className="h-5 w-5 text-rose-500" />,
        });
      } else {
        result.push({
          title: "Spending decreased",
          description: `Great! Your spending this month is ${Math.abs(Number(percentage))}% lower than last month.`,
          icon: <TrendingUp className="h-5 w-5 text-emerald-500" />,
        });
      }
    }

    return result;
  }, [transactions]);

  return (
    <Card className="col-span-1 shadow-sm border-border/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-yellow-500" />
          Key Insights
        </CardTitle>
      </CardHeader>
      <CardContent>
        {insights.length > 0 ? (
          <div className="space-y-6">
            {insights.map((insight, idx) => (
              <div key={idx} className="flex gap-4 items-start">
                <div className="mt-0.5 bg-muted p-2 rounded-full">
                  {insight.icon}
                </div>
                <div>
                  <h4 className="text-sm font-semibold">{insight.title}</h4>
                  <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                    {insight.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-sm text-muted-foreground py-8 text-center">
            Not enough data to generate insights. Add more transactions!
          </div>
        )}
      </CardContent>
    </Card>
  );
}
