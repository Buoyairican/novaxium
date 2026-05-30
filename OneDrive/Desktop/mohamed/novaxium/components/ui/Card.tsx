import { cn } from "@/lib/utils";
import type { HTMLAttributes, ReactNode } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function Card({ children, className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[24px] border border-white/[0.09] bg-white/[0.03] p-6 backdrop-blur-sm transition-all duration-300 md:p-8",
        "hover:-translate-y-1 hover:border-white/[0.18]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
