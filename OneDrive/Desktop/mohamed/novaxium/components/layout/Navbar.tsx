"use client";

import { useState, useEffect, useRef } from "react";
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
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const onScroll = () => {
      const currentY = window.scrollY;
      if (currentY <= 80) {
        setHidden(false);
      } else if (currentY > lastScrollY.current) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reducedMotion]);

  const links = [
    { label: t.nav.solutions, href: "#solutions" },
    { label: t.nav.security, href: "#security" },
    { label: t.nav.about, href: "#about" },
    { label: t.nav.contact, href: "#contact" },
  ];

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-[var(--border)] backdrop-blur-xl",
        "transition-transform duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
        hidden && !reducedMotion && "-translate-y-full"
      )}
      style={{ backgroundColor: "color-mix(in srgb, var(--bg) 80%, transparent)" }}
    >
      <nav className="mx-auto flex max-w-[var(--container-width)] items-center justify-between px-6 py-3">
        <a
          href={`/${locale}`}
          className="text-lg font-bold tracking-tight text-[var(--text-primary)]"
        >
          Novaxium
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[var(--text-muted)] transition-colors duration-200 hover:text-[var(--text-primary)]"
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
          className="inline-flex cursor-pointer items-center justify-center rounded-lg p-2 text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)] md:hidden"
          aria-label="Menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <div
        className={cn(
          "overflow-hidden border-t border-[var(--border)] backdrop-blur-xl transition-all duration-300 md:hidden",
          mobileOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        )}
        style={{ backgroundColor: "color-mix(in srgb, var(--bg) 95%, transparent)" }}
      >
        <div className="flex flex-col gap-4 px-6 py-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[var(--text-muted)] transition-colors duration-200 hover:text-[var(--text-primary)]"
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
