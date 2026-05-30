"use client";

import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const localeLabels: Record<Locale, string> = {
  fr: "FR",
  en: "EN",
  ar: "عر",
};

export function LocaleSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();

  function getLocalePath(targetLocale: Locale) {
    const segments = pathname.split("/");
    segments[1] = targetLocale;
    return segments.join("/");
  }

  return (
    <div className="flex items-center gap-1 rounded-[999px] border border-white/[0.09] p-1">
      {locales.map((l) => (
        <a
          key={l}
          href={getLocalePath(l)}
          className={cn(
            "rounded-[999px] px-3 py-1.5 text-xs font-medium transition-colors duration-200",
            l === locale
              ? "bg-white/[0.09] text-text-primary"
              : "text-text-muted hover:text-text-primary"
          )}
        >
          {localeLabels[l]}
        </a>
      ))}
    </div>
  );
}
