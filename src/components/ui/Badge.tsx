import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type BadgeVariant = "primary" | "secondary" | "outline" | "accent" | "green";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  primary: "bg-primary/10 text-primary",
  secondary: "bg-navy/10 text-navy",
  outline: "border border-primary text-primary",
  accent: "bg-accent/10 text-accent",
  green: "bg-green/10 text-green",
};

export function Badge({ children, variant = "primary", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-full text-sm font-medium",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
