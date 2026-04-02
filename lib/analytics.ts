import { Transaction } from "./types";
import { formatMonthLabel } from "./format";

export function calculateTotals(transactions: Transaction[]) {
  return transactions.reduce(
    (acc, tx) => {
      if (tx.type === "income") {
        acc.income += tx.amount;
      } else {
        acc.expenses += tx.amount;
      }
      return acc;
    },
    { income: 0, expenses: 0 }
  );
}

export function groupExpensesByCategory(transactions: Transaction[]) {
  const map = new Map<string, number>();
  transactions
    .filter((tx) => tx.type === "expense")
    .forEach((tx) => {
      map.set(tx.category, (map.get(tx.category) ?? 0) + tx.amount);
    });

  return Array.from(map.entries())
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}

export function getMonthlyTrend(transactions: Transaction[], months = 6) {
  const now = new Date();
  const buckets: { label: string; income: number; expenses: number }[] = [];

  for (let i = months - 1; i >= 0; i -= 1) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    buckets.push({
      label: formatMonthLabel(date),
      income: 0,
      expenses: 0,
    });
  }

  transactions.forEach((tx) => {
    const txDate = new Date(tx.date);
    const monthDiff =
      now.getFullYear() * 12 + now.getMonth() - (txDate.getFullYear() * 12 + txDate.getMonth());

    if (monthDiff >= 0 && monthDiff < months) {
      const index = months - 1 - monthDiff;
      if (tx.type === "income") {
        buckets[index].income += tx.amount;
      } else {
        buckets[index].expenses += tx.amount;
      }
    }
  });

  let running = 0;
  return buckets.map((bucket) => {
    running += bucket.income - bucket.expenses;
    return {
      label: bucket.label,
      value: running,
    };
  });
}

export function getInsights(transactions: Transaction[]) {
  const expenseCategories = groupExpensesByCategory(transactions);
  const highestCategory = expenseCategories[0];

  const sorted = [...transactions].sort((a, b) => b.amount - a.amount);
  const biggest = sorted[0];

  const now = new Date();
  const currentMonth = now.getMonth();
  const prevMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1).getMonth();

  const monthTotals = transactions.reduce(
    (acc, tx) => {
      const txDate = new Date(tx.date);
      if (txDate.getMonth() === currentMonth && tx.type === "expense") {
        acc.current += tx.amount;
      }
      if (txDate.getMonth() === prevMonth && tx.type === "expense") {
        acc.previous += tx.amount;
      }
      return acc;
    },
    { current: 0, previous: 0 }
  );

  const change = monthTotals.previous
    ? Math.round(((monthTotals.current - monthTotals.previous) / monthTotals.previous) * 100)
    : 0;

  return {
    highestCategory,
    biggest,
    monthlyChange: change,
  };
}

export function applyFilters(transactions: Transaction[], search: string, type: string, category: string) {
  return transactions.filter((tx) => {
    const matchesSearch =
      tx.merchant.toLowerCase().includes(search.toLowerCase()) ||
      tx.category.toLowerCase().includes(search.toLowerCase());

    const matchesType = type === "all" ? true : tx.type === type;
    const matchesCategory = category === "all" ? true : tx.category === category;

    return matchesSearch && matchesType && matchesCategory;
  });
}

export function sortTransactions(
  transactions: Transaction[],
  sortBy: "date" | "amount",
  sortDir: "asc" | "desc"
) {
  return [...transactions].sort((a, b) => {
    const multiplier = sortDir === "asc" ? 1 : -1;
    if (sortBy === "amount") {
      return (a.amount - b.amount) * multiplier;
    }
    return (new Date(a.date).getTime() - new Date(b.date).getTime()) * multiplier;
  });
}
