"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, PenTool, Receipt, Settings, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
    { href: "/", label: "ダッシュボード", icon: LayoutDashboard },
    { href: "/monthly", label: "月次損益", icon: Receipt },
    { href: "/trends", label: "月次推移", icon: TrendingUp },
    { href: "/transactions", label: "取引履歴", icon: Settings },
];

export function MainNav() {
    const pathname = usePathname();

    return (
        <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
            <div className="glass rounded-full px-6 py-3 flex items-center gap-8">
                <div className="font-bold text-xl tracking-tighter bg-gradient-to-r from-primary to-accent-foreground bg-clip-text text-transparent mr-4">
                    ZAIM
                </div>
                <ul className="flex items-center gap-2">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        const Icon = item.icon;
                        return (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    className={cn(
                                        "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
                                        isActive
                                            ? "bg-primary/20 text-primary shadow-[0_0_15px_rgba(196,151,108,0.2)]"
                                            : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                                    )}
                                >
                                    <Icon size={16} />
                                    <span>{item.label}</span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </nav>
    );
}
