import { AppShell } from "@/components/layout/app-shell";
import { TransactionList } from "@/components/features/transaction-list";
import { fetchTransactions } from "@/app/actions";
import { GlassCard } from "@/components/ui/glass-card";

export const dynamic = "force-dynamic";

export default async function TransactionsPage() {
    const transactions = await fetchTransactions();

    // Sort by date desc
    const sortedTransactions = [...transactions].sort((a, b) =>
        new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    return (
        <AppShell>
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-2">Transactions</h1>
                        <p className="text-slate-400">Manage your financial records.</p>
                    </div>
                </div>

                <GlassCard>
                    <TransactionList transactions={sortedTransactions} />
                </GlassCard>
            </div>
        </AppShell>
    );
}
