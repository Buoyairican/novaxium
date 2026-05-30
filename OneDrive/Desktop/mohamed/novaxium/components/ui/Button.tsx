import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "group relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-[999px] text-[15px] font-medium",
        "active:scale-[0.98]",
        variant === "primary" && [
          "px-[28px] py-[14px] text-white",
          "motion-safe:transition-[transform,box-shadow,background-position] motion-safe:duration-[600ms] motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]",
          "motion-safe:hover:-translate-y-[2px] motion-safe:hover:shadow-[0_8px_28px_rgba(124,58,237,0.4)]",
          "motion-reduce:transition-none motion-reduce:hover:brightness-110",
        ],
        variant === "secondary" && [
          "border border-[var(--border)] bg-transparent px-[28px] py-[14px] text-[var(--text-primary)]",
          "motion-safe:transition-[transform,background-color,border-color] motion-safe:duration-200",
          "motion-safe:hover:border-[var(--border-hover)] motion-safe:hover:bg-[var(--surface)]",
          "motion-reduce:hover:bg-[var(--surface)]",
        ],
        className
      )}
      style={
        variant === "primary"
          ? {
              backgroundImage:
                "linear-gradient(110deg, #6d28d9, #7c3aed, #4f46e5, #7c3aed, #6d28d9)",
              backgroundSize: "200% 100%",
              backgroundPosition: "left center",
            }
          : undefined
      }
      onMouseEnter={
        variant === "primary"
          ? (e) => {
              e.currentTarget.style.backgroundPosition = "right center";
            }
          : undefined
      }
      onMouseLeave={
        variant === "primary"
          ? (e) => {
              e.currentTarget.style.backgroundPosition = "left center";
            }
          : undefined
      }
      {...props}
    >
      {/* Sheen streak — primary only */}
      {variant === "primary" && (
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0 z-[1] -translate-x-[150%]",
            "motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]",
            "motion-safe:group-hover:translate-x-[150%]",
            "motion-reduce:hidden"
          )}
          style={{
            background:
              "linear-gradient(110deg, transparent 0%, rgba(255,255,255,0.25) 50%, transparent 100%)",
          }}
        />
      )}
      {/* Reduced-motion fallback hover — primary only */}
      {variant === "primary" && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100 motion-safe:hidden"
          style={{ background: "rgba(255,255,255,0.08)" }}
        />
      )}
      {/* Button text */}
      <span className="relative z-10">{children}</span>
    </button>
  );
}
