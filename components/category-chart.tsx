"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useFinanceStore } from "@/lib/store";
import { groupExpensesByCategory } from "@/lib/analytics";
import { formatCurrency } from "@/lib/format";
import {
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  Cell,
  Legend,
  type TooltipContentProps,
} from "recharts";
import type { ValueType, NameType } from "recharts/types/component/DefaultTooltipContent";

const COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
];

function TooltipContent({ active, payload }: TooltipContentProps<ValueType, NameType>) {
  if (!active || !payload?.length) {
    return null;
  }

  return (
    <div className="rounded-2xl border border-border/60 bg-background/90 px-4 py-2 text-xs shadow-lg">
      <div className="text-muted-foreground">{payload[0].name}</div>
      <div className="text-sm font-semibold">
        {formatCurrency(Number(payload[0]?.value ?? 0))}
      </div>
    </div>
  );
}

export function CategoryChart() {
  const transactions = useFinanceStore((state) => state.transactions);
  const data = groupExpensesByCategory(transactions).slice(0, 5);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <Card className="border-border/60 bg-card/80 shadow-sm">
      <CardHeader>
        <CardTitle className="text-base">Spending Breakdown</CardTitle>
        <p className="text-xs text-muted-foreground">Top 5 expense categories.</p>
      </CardHeader>
      <CardContent className="flex h-[260px] min-h-[260px] min-w-0 flex-col">
        {!mounted ? (
          <div className="h-full min-h-0 min-w-0 flex-1 rounded-lg bg-muted/20" aria-hidden />
        ) : data.length === 0 ? (
          <div className="flex h-full flex-1 items-center justify-center text-sm text-muted-foreground">
            Add expense data to see category breakdowns.
          </div>
        ) : (
          <div className="h-full min-h-[220px] min-w-0 flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={4}
                >
                  {data.map((entry, index) => (
                    <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={TooltipContent} />
                <Legend
                  layout="vertical"
                  align="right"
                  verticalAlign="middle"
                  iconType="circle"
                  wrapperStyle={{ fontSize: "12px" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
