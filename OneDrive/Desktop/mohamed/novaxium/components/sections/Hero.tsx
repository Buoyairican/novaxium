"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, ChevronDown } from "lucide-react";
import { type Locale, type Dictionary } from "@/lib/i18n";
import { Button } from "@/components/ui/Button";
import { Logo3D } from "@/components/fx/Logo3D";

interface HeroProps {
  locale: Locale;
  t: Dictionary;
}

export function Hero({ locale, t }: HeroProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const logoRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const animatedPos = useRef({ x: 0, y: 0 });
  const rafId = useRef<number>(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((i) => (i + 1) % t.hero.rotatingWords.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [t.hero.rotatingWords.length]);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (reducedMotion) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      mousePos.current = { x: nx * 18, y: ny * 12 };
    },
    [reducedMotion]
  );

  useEffect(() => {
    if (reducedMotion) return;

    window.addEventListener("mousemove", handleMouseMove);

    function animate() {
      const target = mousePos.current;
      const current = animatedPos.current;
      current.x += (target.x - current.x) * 0.04;
      current.y += (target.y - current.y) * 0.04;

      if (logoRef.current) {
        logoRef.current.style.transform = `translate(${current.x}px, ${current.y}px)`;
      }
      rafId.current = requestAnimationFrame(animate);
    }

    rafId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafId.current);
    };
  }, [reducedMotion, handleMouseMove]);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09 } },
  };

  const item = {
    hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <section data-section-theme="dark" className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden pt-24 text-center">
      {/* Logo background visual — bottom-end corner, out of text zone */}
      <div
        ref={logoRef}
        className="pointer-events-none absolute bottom-[5%] z-0 w-[450px] max-w-[55vw] opacity-70 md:w-[550px] lg:opacity-70"
        style={{
          insetInlineEnd: "-5%",
          transform: "translate(0, 0)",
        }}
      >
        {/* Radial glow behind logo */}
        <div
          className="absolute inset-0 -z-10 scale-150 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(124,58,237,0.2) 0%, rgba(13,148,136,0.12) 45%, transparent 70%)",
            filter: "blur(50px)",
          }}
        />
        <Logo3D />
      </div>

      {/* Content stack */}
      <motion.div
        className="relative z-10 mx-auto flex max-w-[1000px] flex-col items-center px-6 pb-20"
        variants={container}
        initial={reducedMotion ? "show" : "hidden"}
        animate="show"
      >
        {/* Kicker badge */}
        <motion.div className="mb-6" variants={item}>
          <span className="inline-flex items-center gap-2 rounded-[999px] border border-white/[0.09] bg-white/[0.03] px-4 py-1.5 text-xs font-medium text-text-muted">
            <MapPin size={12} className="text-violet" />
            {t.hero.kickerBadge}
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          className="text-[clamp(2.2rem,5vw,4.5rem)] font-bold leading-[1.05] tracking-tight text-text-primary"
          variants={item}
        >
          {t.hero.titleLines.map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
          <motion.span
            className="mt-[0.18em] block min-h-[1.2em] overflow-visible"
            variants={item}
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={wordIndex}
                className="inline-block pb-[0.1em] text-violet"
                initial={{ opacity: 0, y: "0.3em" }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: "-0.3em" }}
                transition={{
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1] as [
                    number,
                    number,
                    number,
                    number,
                  ],
                }}
              >
                {t.hero.rotatingWords[wordIndex]}
              </motion.span>
            </AnimatePresence>
          </motion.span>
          {t.hero.titleSuffix && (
            <span className="block">{t.hero.titleSuffix}</span>
          )}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="mt-6 max-w-[600px] text-lg leading-relaxed text-text-muted"
          variants={item}
        >
          {t.hero.subtitle}
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
          variants={item}
        >
          <Button variant="primary">{t.hero.cta}</Button>
          <Button variant="secondary">{t.hero.secondaryCta}</Button>
        </motion.div>

        {/* Sovereignty badge */}
        <motion.div
          className="mt-6 inline-flex items-center gap-2 rounded-[999px] border border-teal/25 bg-teal/5 px-4 py-2 text-xs text-teal"
          variants={item}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-teal" />
          {t.hero.sovereigntyBadge}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
        initial={reducedMotion ? "show" : "hidden"}
        animate="show"
        variants={{
          hidden: { opacity: 0 },
          show: { opacity: 1, transition: { delay: 0.7 } },
        }}
      >
        <span className="text-xs text-text-faint">{t.hero.scrollCue}</span>
        <motion.div
          animate={reducedMotion ? undefined : { y: [0, 6, 0] }}
          transition={
            reducedMotion
              ? undefined
              : { duration: 2, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <ChevronDown size={16} className="text-text-faint" />
        </motion.div>
      </motion.div>
    </section>
  );
}
