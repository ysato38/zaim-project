import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface NeonButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "danger";
    size?: "sm" | "md" | "lg";
}

export const NeonButton = forwardRef<HTMLButtonElement, NeonButtonProps>(
    ({ className, variant = "primary", size = "md", ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    "relative inline-flex items-center justify-center rounded-lg font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
                    // Variants
                    variant === "primary" &&
                    "bg-primary/15 text-primary border border-primary/50 hover:bg-primary/25 hover:shadow-[0_0_20px_rgba(196,151,108,0.3)] hover:border-primary",
                    variant === "secondary" &&
                    "bg-secondary/50 text-foreground border border-border hover:bg-secondary hover:border-primary/30",
                    variant === "danger" &&
                    "bg-destructive/10 text-destructive border border-destructive/50 hover:bg-destructive/20 hover:shadow-[0_0_20px_rgba(220,107,95,0.3)]",

                    // Sizes
                    size === "sm" && "h-8 px-3 text-xs",
                    size === "md" && "h-10 px-4 py-2",
                    size === "lg" && "h-12 px-6 text-lg",
                    className
                )}
                {...props}
            />
        );
    }
);

NeonButton.displayName = "NeonButton";
