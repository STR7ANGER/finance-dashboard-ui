"use client";

import { ShieldCheck, User } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { useFinanceStore } from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function Topbar() {
  const role = useFinanceStore((state) => state.role);
  const setRole = useFinanceStore((state) => state.setRole);

  return (
    <header className="flex flex-col gap-4 rounded-3xl border border-border/60 bg-card/70 p-6 shadow-sm backdrop-blur md:flex-row md:items-center md:justify-between">
      <div>
        <Badge variant="secondary" className="mb-3 gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Live Snapshot
        </Badge>
        <h1 className="text-3xl font-heading font-semibold tracking-tight">PulseBoard</h1>
        <p className="text-sm text-muted-foreground">
          Track balances, spot trends, and keep spending on point.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <div className="rounded-2xl border border-border/60 bg-background/80 px-4 py-3">
          <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Role</div>
          <div className="mt-2 flex items-center gap-2">
            <Select value={role} onValueChange={(value) => setRole(value as "viewer" | "admin")}>
              <SelectTrigger className="h-8 w-[140px]">
                <SelectValue placeholder="Select role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="viewer">Viewer</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
              </SelectContent>
            </Select>
            <div className="flex items-center gap-1 rounded-full border border-border/60 px-2 py-1 text-xs text-muted-foreground">
              {role === "admin" ? <ShieldCheck className="h-3 w-3" /> : <User className="h-3 w-3" />}
              {role === "admin" ? "Can edit" : "Read only"}
            </div>
          </div>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}
