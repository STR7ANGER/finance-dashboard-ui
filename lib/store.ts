import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Filters, Role, Transaction } from "./types";
import { mockTransactions, startingBalance } from "./mock-data";

interface FinanceState {
  startingBalance: number;
  transactions: Transaction[];
  filters: Filters;
  role: Role;
  addTransaction: (tx: Transaction) => void;
  updateTransaction: (tx: Transaction) => void;
  setFilters: (filters: Partial<Filters>) => void;
  resetFilters: () => void;
  setRole: (role: Role) => void;
}

const defaultFilters: Filters = {
  search: "",
  type: "all",
  category: "all",
  sortBy: "date",
  sortDir: "desc",
};

export const useFinanceStore = create<FinanceState>()(
  persist(
    (set) => ({
      startingBalance,
      transactions: mockTransactions,
      filters: defaultFilters,
      role: "viewer",
      addTransaction: (tx) =>
        set((state) => ({
          transactions: [tx, ...state.transactions],
        })),
      updateTransaction: (tx) =>
        set((state) => ({
          transactions: state.transactions.map((item) => (item.id === tx.id ? tx : item)),
        })),
      setFilters: (filters) =>
        set((state) => ({
          filters: { ...state.filters, ...filters },
        })),
      resetFilters: () => set({ filters: defaultFilters }),
      setRole: (role) => set({ role }),
    }),
    {
      name: "finance-dashboard-store",
      partialize: (state) => ({
        transactions: state.transactions,
        role: state.role,
      }),
    }
  )
);
