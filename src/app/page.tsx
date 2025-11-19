import { AppShell } from "@/components/layout/app-shell";
import { GlassCard } from "@/components/ui/glass-card";
import { NeonButton } from "@/components/ui/neon-button";
import { ArrowUpRight, ArrowDownRight, DollarSign, TrendingUp } from "lucide-react";
import { CashFlowChart } from "@/components/features/cash-flow-chart";
import { SalesOverview } from "@/components/features/sales-overview";
import { fetchTransactions } from "@/app/actions";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function Home() {
  const transactions = await fetchTransactions();

  // Calculate KPIs
  const totalCashIn = transactions
    .filter(t => t.debitAccount === "預金")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalCashOut = transactions
    .filter(t => t.creditAccount === "預金")
    .reduce((sum, t) => sum + t.amount, 0);

  const currentCash = totalCashIn - totalCashOut;

  const monthlySales = transactions
    .filter(t => t.category === "売上") // Simplified: should filter by current month
    .reduce((sum, t) => sum + t.amount, 0);

  const monthlyExpenses = transactions
    .filter(t => t.category === "原価" || t.category === "販管費")
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-foreground tracking-tight mb-2">財務概況</h1>
            <p className="text-muted-foreground">お帰りなさい。本日の状況をご確認ください。</p>
          </div>
          <Link href="/monthly">
            <NeonButton size="lg" className="gap-2">
              <DollarSign size={20} />
              新規取引
            </NeonButton>
          </Link>
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <GlassCard gradient className="relative overflow-hidden group">
            <div className="absolute -right-6 -top-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl group-hover:bg-primary/30 transition-all duration-500" />
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-muted-foreground text-sm font-medium uppercase tracking-wider">総預金残高</p>
                <h3 className="text-3xl font-bold text-foreground mt-1">¥ {currentCash.toLocaleString()}</h3>
              </div>
              <div className="p-3 bg-primary/10 rounded-xl text-primary">
                <DollarSign size={24} />
              </div>
            </div>
            <div className="flex items-center gap-2 text-emerald-600 text-sm font-medium">
              <ArrowUpRight size={16} />
              <span>リアルタイム更新</span>
            </div>
          </GlassCard>

          <GlassCard className="relative overflow-hidden group">
            <div className="absolute -right-6 -top-6 w-32 h-32 bg-amber-500/20 rounded-full blur-3xl group-hover:bg-amber-500/30 transition-all duration-500" />
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-muted-foreground text-sm font-medium uppercase tracking-wider">総売上</p>
                <h3 className="text-3xl font-bold text-foreground mt-1">¥ {monthlySales.toLocaleString()}</h3>
              </div>
              <div className="p-3 bg-amber-500/10 rounded-xl text-amber-700">
                <TrendingUp size={24} />
              </div>
            </div>
            <div className="flex items-center gap-2 text-emerald-600 text-sm font-medium">
              <ArrowUpRight size={16} />
              <span>累計</span>
            </div>
          </GlassCard>

          <GlassCard className="relative overflow-hidden group">
            <div className="absolute -right-6 -top-6 w-32 h-32 bg-rose-500/20 rounded-full blur-3xl group-hover:bg-rose-500/30 transition-all duration-500" />
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-muted-foreground text-sm font-medium uppercase tracking-wider">総経費</p>
                <h3 className="text-3xl font-bold text-foreground mt-1">¥ {monthlyExpenses.toLocaleString()}</h3>
              </div>
              <div className="p-3 bg-destructive/10 rounded-xl text-destructive">
                <ArrowDownRight size={24} />
              </div>
            </div>
            <div className="flex items-center gap-2 text-destructive text-sm font-medium">
              <ArrowUpRight size={16} />
              <span>累計</span>
            </div>
          </GlassCard>
        </div>

        {/* Charts Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <GlassCard className="lg:col-span-2 min-h-[400px] flex flex-col">
            <h3 className="text-lg font-bold text-foreground mb-6">キャッシュフロー推移</h3>
            <div className="flex-1">
              <CashFlowChart transactions={transactions} />
            </div>
          </GlassCard>
          <GlassCard className="min-h-[400px] flex flex-col">
            <h3 className="text-lg font-bold text-foreground mb-6">売上内訳</h3>
            <div className="flex-1">
              <SalesOverview transactions={transactions} />
            </div>
          </GlassCard>
        </div>
      </div>
    </AppShell>
  );
}
