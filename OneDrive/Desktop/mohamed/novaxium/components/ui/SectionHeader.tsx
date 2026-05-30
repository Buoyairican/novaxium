import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  number?: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  className?: string;
  align?: "start" | "center";
}

export function SectionHeader({
  number,
  eyebrow,
  title,
  subtitle,
  className,
  align = "center",
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-16 max-w-3xl",
        align === "center" && "mx-auto text-center",
        align === "start" && "text-start",
        className
      )}
    >
      <div className="mb-4 flex items-center gap-3">
        {number && (
          <span className="text-xs font-medium tracking-widest text-[var(--text-faint)]">
            {number}
          </span>
        )}
        <span className="text-xs font-medium uppercase tracking-widest text-violet">
          {eyebrow}
        </span>
      </div>
      <h2 className="text-[clamp(2.4rem,4.5vw,4.5rem)] font-bold leading-[1.1] tracking-tight text-[var(--text-primary)]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-lg leading-relaxed text-[var(--text-muted)]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
