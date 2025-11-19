"use client";

import { Transaction } from "@/lib/types";
import { useMemo } from "react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";

interface MonthlyTrendChartProps {
    transactions: Transaction[];
}

export function MonthlyTrendChart({ transactions }: MonthlyTrendChartProps) {
    const monthlyData = useMemo(() => {
        // Group transactions by month
        const monthMap = new Map<string, { sales: number; cost: number; expenses: number }>();

        transactions.forEach((t) => {
            const month = t.date.slice(0, 7); // YYYY-MM

            if (!monthMap.has(month)) {
                monthMap.set(month, { sales: 0, cost: 0, expenses: 0 });
            }

            const data = monthMap.get(month)!;

            if (t.category === "売上") {
                data.sales += t.amount;
            } else if (t.category === "原価") {
                data.cost += t.amount;
            } else if (t.category === "販管費") {
                data.expenses += t.amount;
            }
        });

        // Convert to array and calculate profits
        const result = Array.from(monthMap.entries())
            .map(([month, data]) => ({
                month,
                売上: data.sales,
                原価: data.cost,
                販管費: data.expenses,
                粗利益: data.sales - data.cost,
                営業利益: data.sales - data.cost - data.expenses,
            }))
            .sort((a, b) => a.month.localeCompare(b.month));

        return result;
    }, [transactions]);

    if (monthlyData.length === 0) {
        return (
            <div className="h-[400px] flex items-center justify-center text-muted-foreground">
                データがありません
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {/* Line Chart */}
            <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={monthlyData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(139, 92, 62, 0.1)" />
                        <XAxis
                            dataKey="month"
                            stroke="rgba(45, 42, 38, 0.5)"
                            style={{ fontSize: "12px" }}
                        />
                        <YAxis
                            stroke="rgba(45, 42, 38, 0.5)"
                            style={{ fontSize: "12px" }}
                            tickFormatter={(value) => `¥${(value / 10000).toFixed(0)}万`}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: "rgba(255, 250, 240, 0.95)",
                                border: "1px solid rgba(196, 151, 108, 0.3)",
                                borderRadius: "8px",
                                color: "#2d2a26",
                            }}
                            formatter={(value: number) => `¥${value.toLocaleString()}`}
                        />
                        <Legend />
                        <Line
                            type="monotone"
                            dataKey="売上"
                            stroke="#16a34a"
                            strokeWidth={2}
                            dot={{ fill: "#16a34a" }}
                        />
                        <Line
                            type="monotone"
                            dataKey="原価"
                            stroke="#ea580c"
                            strokeWidth={2}
                            dot={{ fill: "#ea580c" }}
                        />
                        <Line
                            type="monotone"
                            dataKey="販管費"
                            stroke="#d97706"
                            strokeWidth={2}
                            dot={{ fill: "#d97706" }}
                        />
                        <Line
                            type="monotone"
                            dataKey="粗利益"
                            stroke="#059669"
                            strokeWidth={2}
                            dot={{ fill: "#059669" }}
                        />
                        <Line
                            type="monotone"
                            dataKey="営業利益"
                            stroke="#c4976c"
                            strokeWidth={3}
                            dot={{ fill: "#c4976c", r: 4 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>

            {/* Comparison Table */}
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead className="bg-secondary/30">
                        <tr>
                            <th className="p-3 text-left font-medium text-foreground">月</th>
                            <th className="p-3 text-right font-medium text-foreground">売上</th>
                            <th className="p-3 text-right font-medium text-foreground">原価</th>
                            <th className="p-3 text-right font-medium text-foreground">販管費</th>
                            <th className="p-3 text-right font-medium text-foreground">粗利益</th>
                            <th className="p-3 text-right font-medium text-foreground">営業利益</th>
                            <th className="p-3 text-right font-medium text-foreground">粗利率</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border/50">
                        {monthlyData.map((row) => (
                            <tr key={row.month} className="hover:bg-secondary/20">
                                <td className="p-3 text-foreground font-medium">{row.month}</td>
                                <td className="p-3 text-right font-mono text-foreground">
                                    ¥{row.売上.toLocaleString()}
                                </td>
                                <td className="p-3 text-right font-mono text-muted-foreground">
                                    ¥{row.原価.toLocaleString()}
                                </td>
                                <td className="p-3 text-right font-mono text-muted-foreground">
                                    ¥{row.販管費.toLocaleString()}
                                </td>
                                <td className="p-3 text-right font-mono text-emerald-600">
                                    ¥{row.粗利益.toLocaleString()}
                                </td>
                                <td className={`p-3 text-right font-mono font-bold ${row.営業利益 >= 0 ? "text-primary" : "text-destructive"}`}>
                                    ¥{row.営業利益.toLocaleString()}
                                </td>
                                <td className="p-3 text-right font-mono text-muted-foreground">
                                    {row.売上 > 0 ? ((row.粗利益 / row.売上) * 100).toFixed(1) : "0.0"}%
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
