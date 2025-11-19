"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Transaction, Category, TransactionType, JOURNAL_RULES } from "@/lib/types";
import { createTransaction } from "@/app/actions";
import { GlassCard } from "@/components/ui/glass-card";
import { NeonButton } from "@/components/ui/neon-button";
import { ChevronLeft, ChevronRight, Plus, ChevronDown } from "lucide-react";
import { format, addMonths, subMonths, parseISO } from "date-fns";
import { cn } from "@/lib/utils";

interface MonthlySheetProps {
    initialTransactions: Transaction[];
    currentMonth: string; // YYYY-MM
}

// Group definitions for P/L structure
const SECTIONS = [
    {
        title: "Sales (売上)",
        categories: ["売上"] as Category[],
        types: ["ラボ", "SES", "受託", "その他"] as TransactionType[],
        color: "text-emerald-700",
        bg: "bg-emerald-100/50",
        borderColor: "border-emerald-300/30"
    },
    {
        title: "Cost of Sales (原価)",
        categories: ["原価"] as Category[],
        types: ["ラボ", "SES", "受託", "その他"] as TransactionType[],
        color: "text-orange-700",
        bg: "bg-orange-100/50",
        borderColor: "border-orange-300/30"
    },
    {
        title: "Expenses (販管費)",
        categories: ["販管費"] as Category[],
        types: ["役員報酬", "給与", "家賃", "通信費", "交通費", "交際費", "消耗品費", "事務", "営業", "その他"] as TransactionType[],
        color: "text-amber-700",
        bg: "bg-amber-100/50",
        borderColor: "border-amber-300/30"
    }
];

export function MonthlySheet({ initialTransactions, currentMonth }: MonthlySheetProps) {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
    const [viewMode, setViewMode] = useState<"card" | "table">("card");

    // Filter transactions for current month
    const monthlyTransactions = useMemo(() => {
        return initialTransactions.filter(t => t.date.startsWith(currentMonth));
    }, [initialTransactions, currentMonth]);

    // Navigation handlers
    const handlePrevMonth = () => {
        const date = parseISO(`${currentMonth}-01`);
        const newMonth = format(subMonths(date, 1), "yyyy-MM");
        router.push(`/monthly?month=${newMonth}`);
    };

    const handleNextMonth = () => {
        const date = parseISO(`${currentMonth}-01`);
        const newMonth = format(addMonths(date, 1), "yyyy-MM");
        router.push(`/monthly?month=${newMonth}`);
    };

    const toggleSection = (title: string) => {
        setCollapsed(prev => ({ ...prev, [title]: !prev[title] }));
    };

    // Quick Add Handler
    async function handleQuickAdd(category: Category, type: TransactionType, amount: number, description: string) {
        if (!amount) return;
        setIsSubmitting(true);

        const formData = new FormData();
        formData.append("amount", amount.toString());
        formData.append("category", category);
        formData.append("type", type);
        formData.append("description", description);
        formData.append("date", `${currentMonth}-01`);

        await createTransaction(formData);
        setIsSubmitting(false);
        router.refresh();
    }

    // Calculations
    const calculateTotal = (categories: Category[]) => {
        return monthlyTransactions
            .filter(t => categories.includes(t.category))
            .reduce((sum, t) => sum + t.amount, 0);
    };

    const totalSales = calculateTotal(["売上"]);
    const totalCost = calculateTotal(["原価"]);
    const totalExpenses = calculateTotal(["販管費"]);

    const grossProfit = totalSales - totalCost;
    const operatingProfit = grossProfit - totalExpenses;

    return (
        <div className="space-y-8">
            {/* Header & Navigation */}
            <div className="flex items-center justify-between bg-secondary/50 p-4 rounded-xl border border-border">
                <div className="flex items-center gap-4">
                    <NeonButton variant="secondary" size="sm" onClick={handlePrevMonth}>
                        <ChevronLeft size={16} />
                    </NeonButton>
                    <h2 className="text-2xl font-bold text-foreground font-mono tracking-wider">
                        {currentMonth}
                    </h2>
                    <NeonButton variant="secondary" size="sm" onClick={handleNextMonth}>
                        <ChevronRight size={16} />
                    </NeonButton>
                </div>

                <div className="flex bg-secondary/50 p-1 rounded-lg">
                    <button
                        onClick={() => setViewMode("card")}
                        className={cn(
                            "px-3 py-1 text-xs font-medium rounded-md transition-all",
                            viewMode === "card" ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"
                        )}
                    >
                        カード表示
                    </button>
                    <button
                        onClick={() => setViewMode("table")}
                        className={cn(
                            "px-3 py-1 text-xs font-medium rounded-md transition-all",
                            viewMode === "table" ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"
                        )}
                    >
                        テーブル表示
                    </button>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <GlassCard className="p-4">
                    <p className="text-muted-foreground text-xs uppercase">売上</p>
                    <p className="text-2xl font-bold text-emerald-700">¥ {totalSales.toLocaleString()}</p>
                </GlassCard>
                <GlassCard className="p-4">
                    <p className="text-muted-foreground text-xs uppercase">粗利益</p>
                    <p className="text-2xl font-bold text-emerald-600">¥ {grossProfit.toLocaleString()}</p>
                </GlassCard>
                <GlassCard className="p-4">
                    <p className="text-muted-foreground text-xs uppercase">販管費</p>
                    <p className="text-2xl font-bold text-orange-600">¥ {totalExpenses.toLocaleString()}</p>
                </GlassCard>
                <GlassCard className="p-4">
                    <p className="text-muted-foreground text-xs uppercase">営業利益</p>
                    <p className={cn(
                        "text-2xl font-bold",
                        operatingProfit >= 0 ? "text-foreground" : "text-destructive"
                    )}>
                        ¥ {operatingProfit.toLocaleString()}
                    </p>
                </GlassCard>
            </div>

            {/* P/L Sections */}
            <div className="space-y-6">
                {SECTIONS.map((section) => {
                    const isCollapsed = collapsed[section.title];
                    const sectionTransactions = monthlyTransactions.filter(t => section.categories.includes(t.category));

                    return (
                        <div key={section.title} className="space-y-2">
                            <div
                                className={cn(
                                    "flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors select-none",
                                    section.bg,
                                    "hover:bg-opacity-20"
                                )}
                                onClick={() => toggleSection(section.title)}
                            >
                                <h3 className={cn("text-lg font-bold flex items-center gap-2", section.color)}>
                                    <ChevronDown
                                        size={20}
                                        className={cn("transition-transform duration-200", isCollapsed && "-rotate-90")}
                                    />
                                    {section.title}
                                </h3>
                                <span className="text-sm font-mono font-bold text-foreground">
                                    ¥ {calculateTotal(section.categories).toLocaleString()}
                                </span>
                            </div>

                            {!isCollapsed && (
                                <div className="animate-in slide-in-from-top-2 duration-300">
                                    {viewMode === "card" ? (
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                            {section.types.map((type) => {
                                                const typeTransactions = sectionTransactions.filter(t => t.type === type);
                                                const typeTotal = typeTransactions.reduce((sum, t) => sum + t.amount, 0);

                                                return (
                                                    <GlassCard key={type} className={cn("relative group", section.borderColor)}>
                                                        <div className="flex justify-between items-start mb-2">
                                                            <span className="text-foreground/80 font-medium">{type}</span>
                                                            <span className="text-foreground font-mono font-bold">¥ {typeTotal.toLocaleString()}</span>
                                                        </div>

                                                        <div className="space-y-1 mb-3 min-h-[40px]">
                                                            {typeTransactions.slice(0, 3).map(t => (
                                                                <div key={t.id} className="text-xs text-muted-foreground flex justify-between truncate gap-2">
                                                                    <span className="text-muted-foreground/60">{t.date.slice(8, 10)}日</span>
                                                                    <span className="truncate flex-1">{t.description}</span>
                                                                    <span className="font-mono">{t.amount.toLocaleString()}</span>
                                                                </div>
                                                            ))}
                                                            {typeTransactions.length > 3 && (
                                                                <div className="text-xs text-muted-foreground/70 text-center">
                                                                    + {typeTransactions.length - 3} more
                                                                </div>
                                                            )}
                                                        </div>

                                                        <div className="mt-2 pt-2 border-t border-slate-800/50">
                                                            <form
                                                                onSubmit={(e) => {
                                                                    e.preventDefault();
                                                                    const formData = new FormData(e.currentTarget);
                                                                    const amt = Number(formData.get("amount"));
                                                                    const desc = formData.get("description") as string;
                                                                    const date = formData.get("date") as string;
                                                                    if (amt && date) {
                                                                        const fullFormData = new FormData();
                                                                        fullFormData.append("amount", amt.toString());
                                                                        fullFormData.append("category", section.categories[0]);
                                                                        fullFormData.append("type", type);
                                                                        fullFormData.append("description", desc || "");
                                                                        fullFormData.append("date", date);
                                                                        setIsSubmitting(true);
                                                                        createTransaction(fullFormData).then(() => {
                                                                            setIsSubmitting(false);
                                                                            e.currentTarget.reset();
                                                                            router.refresh();
                                                                        });
                                                                    }
                                                                }}
                                                                className="space-y-2"
                                                            >
                                                                <div className="flex gap-2">
                                                                    <input
                                                                        name="date"
                                                                        type="date"
                                                                        defaultValue={`${currentMonth}-01`}
                                                                        className="w-28 bg-secondary/30 border border-border rounded px-2 py-1 text-xs text-foreground focus:border-primary outline-none"
                                                                        required
                                                                    />
                                                                    <input
                                                                        name="amount"
                                                                        type="number"
                                                                        placeholder="金額"
                                                                        className="w-24 bg-secondary/30 border border-border rounded px-2 py-1 text-xs text-foreground focus:border-primary outline-none"
                                                                        required
                                                                    />
                                                                </div>
                                                                <div className="flex gap-2">
                                                                    <input
                                                                        name="description"
                                                                        type="text"
                                                                        placeholder="摘要"
                                                                        className="flex-1 bg-secondary/30 border border-border rounded px-2 py-1 text-xs text-foreground focus:border-primary outline-none"
                                                                    />
                                                                    <button
                                                                        type="submit"
                                                                        disabled={isSubmitting}
                                                                        className="bg-primary/20 hover:bg-primary/30 text-primary rounded px-2 py-1 transition-colors disabled:opacity-50"
                                                                    >
                                                                        <Plus size={14} />
                                                                    </button>
                                                                </div>
                                                            </form>
                                                        </div>
                                                    </GlassCard>
                                                );
                                            })}
                                        </div>
                                    ) : (
                                        <GlassCard className="overflow-hidden p-0">
                                            <table className="w-full text-left text-sm">
                                                <thead className="bg-secondary/30 text-muted-foreground">
                                                    <tr>
                                                        <th className="p-3 font-medium">日付</th>
                                                        <th className="p-3 font-medium">種別</th>
                                                        <th className="p-3 font-medium">摘要</th>
                                                        <th className="p-3 font-medium text-right">金額</th>
                                                        <th className="p-3 w-10"></th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-border/50">
                                                    {sectionTransactions.map((t) => (
                                                        <tr key={t.id} className="hover:bg-secondary/20">
                                                            <td className="p-3 text-muted-foreground text-sm">{t.date.slice(5, 10)}</td>
                                                            <td className="p-3 text-foreground/80">{t.type}</td>
                                                            <td className="p-3 text-muted-foreground">{t.description}</td>
                                                            <td className="p-3 text-right font-mono text-foreground">¥ {t.amount.toLocaleString()}</td>
                                                            <td className="p-3"></td>
                                                        </tr>
                                                    ))}
                                                    <tr className="bg-secondary/20">
                                                        <td className="p-2">
                                                            <select
                                                                id={`type-${section.title}`}
                                                                className="w-full bg-secondary/30 border border-border rounded px-2 py-1 text-xs text-foreground"
                                                            >
                                                                {section.types.map(t => <option key={t} value={t}>{t}</option>)}
                                                            </select>
                                                        </td>
                                                        <td className="p-2">
                                                            <div className="flex gap-1">
                                                                <input
                                                                    id={`date-${section.title}`}
                                                                    type="date"
                                                                    defaultValue={`${currentMonth}-01`}
                                                                    className="w-28 bg-secondary/30 border border-border rounded px-2 py-1 text-xs text-foreground"
                                                                />
                                                                <input
                                                                    id={`desc-${section.title}`}
                                                                    type="text"
                                                                    placeholder="摘要"
                                                                    className="flex-1 bg-secondary/30 border border-border rounded px-2 py-1 text-xs text-foreground"
                                                                />
                                                            </div>
                                                        </td>
                                                        <td className="p-2">
                                                            <input
                                                                id={`amt-${section.title}`}
                                                                type="number"
                                                                placeholder="金額"
                                                                className="w-full bg-secondary/30 border border-border rounded px-2 py-1 text-xs text-foreground text-right"
                                                            />
                                                        </td>
                                                        <td className="p-2 text-center">
                                                            <button
                                                                onClick={() => {
                                                                    const typeEl = document.getElementById(`type-${section.title}`) as HTMLSelectElement;
                                                                    const dateEl = document.getElementById(`date-${section.title}`) as HTMLInputElement;
                                                                    const descEl = document.getElementById(`desc-${section.title}`) as HTMLInputElement;
                                                                    const amtEl = document.getElementById(`amt-${section.title}`) as HTMLInputElement;
                                                                    if (amtEl.value && dateEl.value) {
                                                                        const formData = new FormData();
                                                                        formData.append("amount", amtEl.value);
                                                                        formData.append("category", section.categories[0]);
                                                                        formData.append("type", typeEl.value);
                                                                        formData.append("description", descEl.value || "");
                                                                        formData.append("date", dateEl.value);
                                                                        setIsSubmitting(true);
                                                                        createTransaction(formData).then(() => {
                                                                            setIsSubmitting(false);
                                                                            descEl.value = "";
                                                                            amtEl.value = "";
                                                                            dateEl.value = `${currentMonth}-01`;
                                                                            router.refresh();
                                                                        });
                                                                    }
                                                                }}
                                                                disabled={isSubmitting}
                                                                className="bg-primary/20 hover:bg-primary/30 text-primary rounded p-1 transition-colors disabled:opacity-50"
                                                            >
                                                                <Plus size={16} />
                                                            </button>
                                                        </td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </GlassCard>
                                    )}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div >
    );
}
