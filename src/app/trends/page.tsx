import { AppShell } from "@/components/layout/app-shell";
import { GlassCard } from "@/components/ui/glass-card";
import { MonthlyTrendChart } from "@/components/features/monthly-trend-chart";
import { fetchTransactions } from "@/app/actions";

export const dynamic = "force-dynamic";

export default async function TrendsPage() {
    const transactions = await fetchTransactions();

    return (
        <AppShell>
            <div className="space-y-8">
                {/* Header */}
                <div>
                    <h1 className="text-4xl font-bold text-foreground tracking-tight mb-2">月次推移</h1>
                    <p className="text-muted-foreground">財務データの月次推移を確認できます。</p>
                </div>

                {/* Charts */}
                <GlassCard className="p-6">
                    <h2 className="text-xl font-bold text-foreground mb-6">売上・費用・利益の推移</h2>
                    <MonthlyTrendChart transactions={transactions} />
                </GlassCard>
            </div>
        </AppShell>
    );
}
