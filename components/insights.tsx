"use client";

import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useFinanceStore } from "@/lib/store";
import { getInsights } from "@/lib/analytics";
import { formatCurrency } from "@/lib/format";

export function Insights() {
  const transactions = useFinanceStore((state) => state.transactions);

  if (transactions.length === 0) {
    return (
      <Card className="border-dashed border-border/60 bg-card/50">
        <CardContent className="p-6 text-sm text-muted-foreground">
          Add transactions to reveal spending insights.
        </CardContent>
      </Card>
    );
  }

  const insights = getInsights(transactions);

  return (
    <section className="grid gap-4 md:grid-cols-3">
      <Card className="border-border/60 bg-card/80 shadow-sm">
        <CardContent className="p-5">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <Sparkles className="h-3 w-3" />
            Highest Spend
          </div>
          <p className="mt-3 text-xl font-semibold">
            {insights.highestCategory?.name ?? "—"}
          </p>
          <p className="text-sm text-muted-foreground">
            {insights.highestCategory
              ? `${formatCurrency(insights.highestCategory.value)} total in the top category.`
              : "No expense data yet."}
          </p>
        </CardContent>
      </Card>
      <Card className="border-border/60 bg-card/80 shadow-sm">
        <CardContent className="p-5">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <ArrowUpRight className="h-3 w-3" />
            Biggest Move
          </div>
          <p className="mt-3 text-xl font-semibold">
            {insights.biggest ? insights.biggest.merchant : "—"}
          </p>
          <p className="text-sm text-muted-foreground">
            {insights.biggest
              ? `${formatCurrency(insights.biggest.amount)} on ${insights.biggest.date}.`
              : "No transactions yet."}
          </p>
        </CardContent>
      </Card>
      <Card className="border-border/60 bg-card/80 shadow-sm">
        <CardContent className="p-5">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <ArrowDownRight className="h-3 w-3" />
            Monthly Shift
          </div>
          <p className="mt-3 text-xl font-semibold">
            {insights.monthlyChange >= 0 ? `+${insights.monthlyChange}%` : `${insights.monthlyChange}%`}
          </p>
          <p className="text-sm text-muted-foreground">
            Expenses compared to last month.
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
