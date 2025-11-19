import { Transaction } from "@/lib/types";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

interface TransactionListProps {
    transactions: Transaction[];
}

export function TransactionList({ transactions }: TransactionListProps) {
    if (transactions.length === 0) {
        return (
            <div className="text-center py-20 text-slate-500">
                No transactions found. Start by adding one!
            </div>
        );
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="border-b border-slate-700 text-slate-400 text-sm uppercase tracking-wider">
                        <th className="py-4 px-4 font-medium">Date</th>
                        <th className="py-4 px-4 font-medium">Category</th>
                        <th className="py-4 px-4 font-medium">Type</th>
                        <th className="py-4 px-4 font-medium">Description</th>
                        <th className="py-4 px-4 font-medium text-right">Amount</th>
                        <th className="py-4 px-4 font-medium">Journal (Dr / Cr)</th>
                    </tr>
                </thead>
                <tbody className="text-sm">
                    {transactions.map((t) => (
                        <tr
                            key={t.id}
                            className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors group"
                        >
                            <td className="py-4 px-4 text-slate-300">
                                {format(new Date(t.date), "yyyy-MM-dd")}
                            </td>
                            <td className="py-4 px-4">
                                <span className={cn(
                                    "px-2 py-1 rounded text-xs font-medium",
                                    t.category.includes("売上") ? "bg-cyan-500/10 text-cyan-400" :
                                        t.category.includes("出金") ? "bg-rose-500/10 text-rose-400" :
                                            "bg-slate-700/50 text-slate-300"
                                )}>
                                    {t.category}
                                </span>
                            </td>
                            <td className="py-4 px-4 text-slate-300">{t.type}</td>
                            <td className="py-4 px-4 text-slate-400 max-w-[200px] truncate">
                                {t.description}
                            </td>
                            <td className="py-4 px-4 text-right font-mono font-medium text-white">
                                ¥ {t.amount.toLocaleString()}
                            </td>
                            <td className="py-4 px-4 text-xs text-slate-500 font-mono">
                                <span className="text-cyan-400/70">{t.debitAccount}</span>
                                <span className="mx-2 text-slate-700">/</span>
                                <span className="text-purple-400/70">{t.creditAccount}</span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
