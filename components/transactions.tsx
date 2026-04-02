"use client";

import { useMemo, useState } from "react";
import { Plus, RefreshCcw } from "lucide-react";
import { useFinanceStore } from "@/lib/store";
import { applyFilters, sortTransactions } from "@/lib/analytics";
import { categories } from "@/lib/mock-data";
import { formatCurrency, formatDateShort } from "@/lib/format";
import { Transaction } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const sortOptions = [
  { value: "date-desc", label: "Newest" },
  { value: "date-asc", label: "Oldest" },
  { value: "amount-desc", label: "Amount: High to Low" },
  { value: "amount-asc", label: "Amount: Low to High" },
];

function TransactionDialog({
  open,
  onOpenChange,
  transaction,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  transaction?: Transaction | null;
}) {
  const addTransaction = useFinanceStore((state) => state.addTransaction);
  const updateTransaction = useFinanceStore((state) => state.updateTransaction);

  const [form, setForm] = useState({
    id: transaction?.id ?? "",
    date: transaction?.date ?? new Date().toISOString().slice(0, 10),
    amount: transaction?.amount ?? 0,
    category: transaction?.category ?? categories[0],
    type: transaction?.type ?? "expense",
    merchant: transaction?.merchant ?? "",
    note: transaction?.note ?? "",
  });


  const isEditing = Boolean(transaction);

  const handleChange = (field: keyof typeof form, value: string | number) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    const payload: Transaction = {
      id: isEditing ? form.id : `tx-${crypto.randomUUID()}`,
      date: form.date,
      amount: Number(form.amount),
      category: form.category,
      type: form.type as "income" | "expense",
      merchant: form.merchant,
      note: form.note,
    };

    if (isEditing) {
      updateTransaction(payload);
    } else {
      addTransaction(payload);
    }

    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>{isEditing ? "Edit Transaction" : "Add Transaction"}</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Merchant</label>
            <Input
              value={form.merchant}
              onChange={(event) => handleChange("merchant", event.target.value)}
              placeholder="Enter merchant name"
            />
          </div>
          <div className="grid gap-2">
            <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Date</label>
            <Input
              type="date"
              value={form.date}
              onChange={(event) => handleChange("date", event.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Amount</label>
            <Input
              type="number"
              value={form.amount}
              onChange={(event) => handleChange("amount", Number(event.target.value))}
            />
          </div>
          <div className="grid gap-2">
            <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Type</label>
            <Select
              value={form.type}
              onValueChange={(value) => {
                if (value != null) handleChange("type", value);
              }}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="income">Income</SelectItem>
                <SelectItem value="expense">Expense</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Category</label>
            <Select
              value={form.category}
              onValueChange={(value) => {
                if (value != null) handleChange("category", value);
              }}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSubmit}>{isEditing ? "Save changes" : "Add transaction"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function Transactions() {
  const transactions = useFinanceStore((state) => state.transactions);
  const filters = useFinanceStore((state) => state.filters);
  const setFilters = useFinanceStore((state) => state.setFilters);
  const resetFilters = useFinanceStore((state) => state.resetFilters);
  const role = useFinanceStore((state) => state.role);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Transaction | null>(null);

  const filtered = useMemo(() => {
    const filteredList = applyFilters(
      transactions,
      filters.search,
      filters.type,
      filters.category
    );
    return sortTransactions(filteredList, filters.sortBy, filters.sortDir);
  }, [transactions, filters]);

  const handleSortChange = (value: string | null) => {
    if (value == null) return;
    const [sortBy, sortDir] = value.split("-") as ["date" | "amount", "asc" | "desc"];
    setFilters({ sortBy, sortDir });
  };

  return (
    <Card className="border-border/60 bg-card/80 shadow-sm">
      <CardHeader className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <CardTitle className="text-base">Transactions</CardTitle>
          <p className="text-xs text-muted-foreground">Search, filter, and sort the latest activity.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Input
            placeholder="Search merchant or category"
            value={filters.search}
            onChange={(event) => setFilters({ search: event.target.value })}
            className="h-9 w-[200px]"
          />
          <Select
            value={filters.type}
            onValueChange={(value) => {
              if (value != null) setFilters({ type: value as "all" | "income" | "expense" });
            }}
          >
            <SelectTrigger className="h-9 w-[140px]">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All types</SelectItem>
              <SelectItem value="income">Income</SelectItem>
              <SelectItem value="expense">Expense</SelectItem>
            </SelectContent>
          </Select>
          <Select
            value={filters.category}
            onValueChange={(value) => {
              if (value != null) setFilters({ category: value });
            }}
          >
            <SelectTrigger className="h-9 w-[160px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All categories</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={`${filters.sortBy}-${filters.sortDir}`}
            onValueChange={handleSortChange}
          >
            <SelectTrigger className="h-9 w-[170px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button variant="ghost" size="icon" onClick={resetFilters} aria-label="Reset filters">
            <RefreshCcw className="h-4 w-4" />
          </Button>
          {role === "admin" && (
            <Button
              size="sm"
              className="gap-2"
              onClick={() => {
                setEditing(null);
                setDialogOpen(true);
              }}
            >
              <Plus className="h-4 w-4" />
              Add
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border/60 bg-background/50 p-6 text-sm text-muted-foreground">
            No transactions match your filters yet.
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Merchant</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                {role === "admin" && <TableHead className="text-right">Action</TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((tx) => (
                <TableRow key={tx.id}>
                  <TableCell className="text-sm text-muted-foreground">{formatDateShort(tx.date)}</TableCell>
                  <TableCell className="font-medium">{tx.merchant}</TableCell>
                  <TableCell>{tx.category}</TableCell>
                  <TableCell>
                    <Badge variant={tx.type === "income" ? "secondary" : "outline"}>
                      {tx.type}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-semibold">
                    {tx.type === "expense" ? "-" : "+"}
                    {formatCurrency(tx.amount)}
                  </TableCell>
                  {role === "admin" && (
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setEditing(tx);
                          setDialogOpen(true);
                        }}
                      >
                        Edit
                      </Button>
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
      <TransactionDialog
        key={`${editing?.id ?? "new"}-${dialogOpen ? "open" : "closed"}`}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        transaction={editing}
      />
    </Card>
  );
}
