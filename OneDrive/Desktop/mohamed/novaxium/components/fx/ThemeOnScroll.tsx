"use client";

import { useEffect, type ReactNode } from "react";

export function ThemeOnScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("[data-section-theme]");
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const theme = (entry.target as HTMLElement).dataset.sectionTheme;
            if (theme) {
              document.documentElement.dataset.theme = theme;
            }
          }
        }
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );

    sections.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return <>{children}</>;
}
