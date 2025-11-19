import { AppShell } from "@/components/layout/app-shell";
import { MonthlySheet } from "@/components/features/monthly-sheet";
import { fetchTransactions } from "@/app/actions";

export const dynamic = "force-dynamic";

export default async function MonthlyPage({
    searchParams,
}: {
    searchParams: Promise<{ month?: string }>;
}) {
    const params = await searchParams;
    const currentMonth = params.month || new Date().toISOString().slice(0, 7); // YYYY-MM
    const transactions = await fetchTransactions();

    return (
        <AppShell>
            <div className="max-w-6xl mx-auto">
                <div className="mb-6">
                    <h1 className="text-3xl font-bold text-foreground mb-2">月次損益管理</h1>
                    <p className="text-muted-foreground">月次の財務状況を一画面で管理できます。</p>
                </div>

                <MonthlySheet
                    initialTransactions={transactions}
                    currentMonth={currentMonth}
                />
            </div>
        </AppShell>
    );
}
