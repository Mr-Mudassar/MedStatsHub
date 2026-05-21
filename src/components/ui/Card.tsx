"use client";

import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  padding?: "sm" | "md" | "lg";
}

const paddingStyles = {
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export function Card({
  children,
  className,
  hover = true,
  padding = "md",
}: CardProps) {
  if (hover) {
    return (
      <motion.div
        className={cn(
          "rounded-2xl bg-white border border-border shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-primary/5",
          paddingStyles[padding],
          className
        )}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3 }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div
      className={cn(
        "rounded-2xl bg-white border border-border shadow-sm",
        paddingStyles[padding],
        className
      )}
    >
      {children}
    </div>
  );
}
