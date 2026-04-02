import { BalanceChart } from "@/components/balance-chart";
import { CategoryChart } from "@/components/category-chart";
import { Insights } from "@/components/insights";
import { SummaryCards } from "@/components/summary-cards";
import { Topbar } from "@/components/topbar";
import { Transactions } from "@/components/transactions";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-4 py-10 md:px-6">
      <Topbar />

      <section className="space-y-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Overview</p>
          <h2 className="text-2xl font-heading font-semibold">Your money at a glance</h2>
        </div>
        <SummaryCards />
        <div className="grid gap-4 lg:grid-cols-2">
          <BalanceChart />
          <CategoryChart />
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Transactions</p>
          <h2 className="text-2xl font-heading font-semibold">Activity stream</h2>
        </div>
        <Transactions />
      </section>

      <section className="space-y-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Insights</p>
          <h2 className="text-2xl font-heading font-semibold">Highlights & takeaways</h2>
        </div>
        <Insights />
      </section>
    </main>
  );
}
