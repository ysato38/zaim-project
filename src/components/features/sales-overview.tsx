"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { Transaction } from "@/lib/types";
import { useMemo } from "react";

interface SalesOverviewProps {
    transactions: Transaction[];
}

const COLORS = ['#06b6d4', '#8b5cf6', '#f43f5e', '#10b981', '#f59e0b'];

export function SalesOverview({ transactions }: SalesOverviewProps) {
    const data = useMemo(() => {
        // Filter for Sales (売上)
        const salesTransactions = transactions.filter(t => t.category === "売上");

        // Group by Type (Lab, SES, Contract, etc.)
        const grouped = salesTransactions.reduce((acc, t) => {
            const type = t.type;
            acc[type] = (acc[type] || 0) + t.amount;
            return acc;
        }, {} as Record<string, number>);

        return Object.entries(grouped).map(([name, value]) => ({
            name,
            value
        }));
    }, [transactions]);

    if (data.length === 0) {
        return (
            <div className="flex items-center justify-center h-full text-slate-500 text-sm">
                No sales data available.
            </div>
        );
    }

    return (
        <div className="w-full h-full min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="rgba(0,0,0,0.1)" />
                        ))}
                    </Pie>
                    <Tooltip
                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
                        formatter={(value: number) => `¥ ${value.toLocaleString()}`}
                    />
                    <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}
