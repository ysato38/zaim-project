"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Transaction } from "@/lib/types";
import { format, parseISO, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay } from "date-fns";
import { useMemo } from "react";

interface CashFlowChartProps {
    transactions: Transaction[];
}

export function CashFlowChart({ transactions }: CashFlowChartProps) {
    const data = useMemo(() => {
        // Generate last 30 days or current month data
        const today = new Date();
        const start = startOfMonth(today);
        const end = endOfMonth(today);
        const days = eachDayOfInterval({ start, end });

        let runningBalance = 0; // This should ideally come from an initial balance, assuming 0 for now or calculating from all history

        // Calculate daily cash flow
        return days.map(day => {
            const dayTransactions = transactions.filter(t => isSameDay(parseISO(t.date), day));

            let dailyInflow = 0;
            let dailyOutflow = 0;

            dayTransactions.forEach(t => {
                if (t.debitAccount === "預金") {
                    dailyInflow += t.amount;
                }
                if (t.creditAccount === "預金") {
                    dailyOutflow += t.amount;
                }
            });

            runningBalance += (dailyInflow - dailyOutflow);

            return {
                date: format(day, "dd"),
                fullDate: format(day, "yyyy-MM-dd"),
                balance: runningBalance,
                inflow: dailyInflow,
                outflow: dailyOutflow,
            };
        });
    }, [transactions]);

    return (
        <div className="w-full h-full min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                        <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                    <XAxis
                        dataKey="date"
                        stroke="#64748b"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                    />
                    <YAxis
                        stroke="#64748b"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(value) => `¥${value / 1000}k`}
                    />
                    <Tooltip
                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
                        itemStyle={{ color: '#f8fafc' }}
                        formatter={(value: number) => [`¥ ${value.toLocaleString()}`, "Balance"]}
                        labelFormatter={(label) => `Day ${label}`}
                    />
                    <Area
                        type="monotone"
                        dataKey="balance"
                        stroke="#06b6d4"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorBalance)"
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}
