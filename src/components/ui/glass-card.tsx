import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
    gradient?: boolean;
}

export function GlassCard({ className, children, gradient, ...props }: GlassCardProps) {
    return (
        <div
            className={cn(
                "glass rounded-xl p-6 transition-all duration-300",
                gradient && "bg-gradient-to-br from-slate-900/80 to-slate-900/40",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}
