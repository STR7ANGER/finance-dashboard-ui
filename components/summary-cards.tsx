"use client";

import { ArrowDownRight, ArrowUpRight, Wallet } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useFinanceStore } from "@/lib/store";
import { calculateTotals } from "@/lib/analytics";
import { formatCurrency } from "@/lib/format";

export function SummaryCards() {
  const transactions = useFinanceStore((state) => state.transactions);
  const startingBalance = useFinanceStore((state) => state.startingBalance);

  const totals = calculateTotals(transactions);
  const net = totals.income - totals.expenses;
  const balance = startingBalance + net;

  const cards = [
    {
      label: "Total Balance",
      value: formatCurrency(balance),
      icon: Wallet,
      trend: net >= 0 ? "Up this month" : "Down this month",
      accent: net >= 0 ? "text-emerald-600" : "text-rose-500",
    },
    {
      label: "Income",
      value: formatCurrency(totals.income),
      icon: ArrowUpRight,
      trend: "Avg. monthly",
      accent: "text-emerald-600",
    },
    {
      label: "Expenses",
      value: formatCurrency(totals.expenses),
      icon: ArrowDownRight,
      trend: "Tracked outflows",
      accent: "text-rose-500",
    },
    {
      label: "Net Change",
      value: formatCurrency(net),
      icon: ArrowUpRight,
      trend: net >= 0 ? "Positive momentum" : "Needs focus",
      accent: net >= 0 ? "text-emerald-600" : "text-rose-500",
    },
  ];

  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.label} className="border-border/60 bg-card/80 shadow-sm">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {card.label}
              </p>
              <p className="mt-3 text-2xl font-semibold">{card.value}</p>
              <p className={`mt-2 text-xs ${card.accent}`}>{card.trend}</p>
            </div>
            <div className="rounded-2xl border border-border/60 bg-background/80 p-3">
              <card.icon className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      ))}
    </section>
  );
}
