"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useFinanceStore } from "@/lib/store";
import { getMonthlyTrend } from "@/lib/analytics";
import { formatCurrency } from "@/lib/format";
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  type TooltipContentProps,
} from "recharts";
import type { ValueType, NameType } from "recharts/types/component/DefaultTooltipContent";

function TooltipContent({ active, payload }: TooltipContentProps<ValueType, NameType>) {
  if (!active || !payload?.length) {
    return null;
  }

  return (
    <div className="rounded-2xl border border-border/60 bg-background/90 px-4 py-2 text-xs shadow-lg">
      <div className="text-muted-foreground">Balance</div>
      <div className="text-sm font-semibold">
        {formatCurrency(Number(payload[0]?.value ?? 0))}
      </div>
    </div>
  );
}

export function BalanceChart() {
  const transactions = useFinanceStore((state) => state.transactions);
  const data = getMonthlyTrend(transactions);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <Card className="border-border/60 bg-card/80 shadow-sm">
      <CardHeader>
        <CardTitle className="text-base">Balance Trend</CardTitle>
        <p className="text-xs text-muted-foreground">Rolling 6-month net movement.</p>
      </CardHeader>
      <CardContent className="flex h-[260px] min-h-[260px] min-w-0 flex-col">
        {!mounted ? (
          <div className="h-full min-h-0 min-w-0 flex-1 rounded-lg bg-muted/20" aria-hidden />
        ) : transactions.length === 0 ? (
          <div className="flex h-full flex-1 items-center justify-center text-sm text-muted-foreground">
            Add transactions to see the balance trend.
          </div>
        ) : (
          <div className="h-full min-h-[220px] min-w-0 flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ left: -10, right: 10, top: 10 }}>
                <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                <YAxis hide />
                <Tooltip content={TooltipContent} />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="var(--chart-1)"
                  strokeWidth={3}
                  dot={{ r: 3, fill: "var(--chart-2)" }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
