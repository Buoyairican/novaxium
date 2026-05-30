import { cn } from "@/lib/utils";
import type { HTMLAttributes, ReactNode } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function Card({ children, className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-6 backdrop-blur-sm transition-all duration-300 md:p-8",
        "hover:-translate-y-1 hover:border-[var(--border-hover)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
