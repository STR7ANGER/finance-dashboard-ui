export type Role = "viewer" | "admin";

export type TransactionType = "income" | "expense";

export interface Transaction {
  id: string;
  date: string; // YYYY-MM-DD
  amount: number;
  category: string;
  type: TransactionType;
  merchant: string;
  note?: string;
}

export interface Filters {
  search: string;
  type: "all" | TransactionType;
  category: "all" | string;
  sortBy: "date" | "amount";
  sortDir: "asc" | "desc";
}

export interface ChartPoint {
  label: string;
  value: number;
}
