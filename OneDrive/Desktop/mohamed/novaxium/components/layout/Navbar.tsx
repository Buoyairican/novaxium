"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { type Locale, type Dictionary } from "@/lib/i18n";
import { LocaleSwitcher } from "@/components/ui/LocaleSwitcher";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface NavbarProps {
  locale: Locale;
  t: Dictionary;
}

export function Navbar({ locale, t }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { label: t.nav.solutions, href: "#solutions" },
    { label: t.nav.security, href: "#security" },
    { label: t.nav.about, href: "#about" },
    { label: t.nav.contact, href: "#contact" },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-white/[0.03] backdrop-blur-xl">
      <nav className="mx-auto flex max-w-[var(--container-width)] items-center justify-between px-6 py-3">
        <a
          href={`/${locale}`}
          className="text-lg font-bold tracking-tight text-text-primary"
        >
          Novaxium
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-text-muted transition-colors duration-200 hover:text-text-primary"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-4 md:flex">
          <LocaleSwitcher locale={locale} />
          <Button variant="primary">{t.nav.bookDemo}</Button>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex cursor-pointer items-center justify-center rounded-lg p-2 text-text-muted transition-colors hover:text-text-primary md:hidden"
          aria-label="Menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <div
        className={cn(
          "overflow-hidden border-t border-white/[0.06] bg-bg/95 backdrop-blur-xl transition-all duration-300 md:hidden",
          mobileOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="flex flex-col gap-4 px-6 py-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-text-muted transition-colors duration-200 hover:text-text-primary"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="flex items-center gap-4 pt-4">
            <LocaleSwitcher locale={locale} />
            <Button variant="primary">{t.nav.bookDemo}</Button>
          </div>
        </div>
      </div>
    </header>
  );
}
