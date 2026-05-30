"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion } from "motion/react";
import {
  FileText,
  Check,
  X,
  RotateCcw,
  Upload,
  Search,
  BarChart3,
  Shield,
} from "lucide-react";
import { type Locale, type Dictionary } from "@/lib/i18n";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionReveal, RevealItem } from "@/components/fx/SectionReveal";
import { STAGE_ORDER, STAGE_DURATION_MS, MOCK_INVOICE, type DemoStage } from "@/lib/demo-data";

interface SolutionsSectionProps {
  locale: Locale;
  t: Dictionary;
}

const FIELD_KEYS = [
  "supplier",
  "invoiceNo",
  "date",
  "dueDate",
  "netAmount",
  "vat",
  "grossAmount",
  "ice",
  "iban",
  "bank",
] as const;

export function SolutionsSection({ locale, t }: SolutionsSectionProps) {
  const s = t.solutions;
  const [stage, setStage] = useState<DemoStage>("idle");
  const [stageIndex, setStageIndex] = useState(-1);
  const [reducedMotion, setReducedMotion] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const advanceStage = useCallback((index: number) => {
    if (index >= STAGE_ORDER.length) return;
    setStage(STAGE_ORDER[index]);
    setStageIndex(index);
    timeoutRef.current = setTimeout(() => {
      advanceStage(index + 1);
    }, STAGE_DURATION_MS);
  }, []);

  const startDemo = useCallback(() => {
    setStage("uploading");
    setStageIndex(0);
    advanceStage(0);
  }, [advanceStage]);

  const resetDemo = useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setStage("idle");
    setStageIndex(-1);
  }, []);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const progress =
    stage === "idle"
      ? 0
      : stage === "result"
        ? 100
        : ((stageIndex + 1) / STAGE_ORDER.length) * 100;

  const currentStageLabel =
    stageIndex >= 0 && stageIndex < s.stages.length
      ? s.stages[stageIndex]
      : stage === "result"
        ? s.stages[s.stages.length - 1]
        : "";

  const isScanning = stage === "reading" || stage === "ocr";
  const showResult =
    stage === "extraction" || stage === "controls" || stage === "result";
  const showCompliance = stage === "controls" || stage === "result";
  const showVerdict = stage === "result";

  const allPass = MOCK_INVOICE.compliance.every(Boolean);

  return (
    <section
      id="solutions"
      data-section-theme="light"
      className="relative py-[var(--section-padding-mobile)] md:py-[var(--section-padding-tablet)] lg:py-[var(--section-padding-desktop)]"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-6">
        <SectionReveal>
          <RevealItem>
            <SectionHeader eyebrow={s.label} title={s.title} />
          </RevealItem>

          {/* Flagship card */}
          <RevealItem>
            <div className="rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-6 backdrop-blur-sm md:p-8">
              {/* Flagship header */}
              <div className="mb-6 flex flex-wrap items-start gap-4">
                <span className="rounded-[999px] border border-violet/30 bg-violet/10 px-3 py-1 text-xs font-medium text-violet">
                  {s.flagshipTag}
                </span>
                <h3 className="text-2xl font-bold text-[var(--text-primary)] md:text-3xl">
                  {s.flagshipName}
                </h3>
              </div>
              <p className="mb-2 text-lg font-semibold text-[var(--text-primary)]">
                {s.flagshipHeadline}
              </p>
              <p className="mb-6 max-w-2xl text-[var(--text-muted)]">
                {s.flagshipDesc}
              </p>

              {/* Tech badges */}
              <div className="mb-8 flex flex-wrap gap-2">
                {s.techBadges.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-[999px] border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs text-[var(--text-muted)]"
                  >
                    {badge}
                  </span>
                ))}
              </div>

              {/* OCR Demo Panel */}
              <div className="relative overflow-hidden rounded-[16px] border border-[var(--border)] bg-[var(--surface)] p-5 md:p-6">
                {/* Simulation badge */}
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-[999px] border border-teal/30 bg-teal/10 px-3 py-1 text-xs font-medium text-teal">
                    {s.demoBadge}
                  </span>
                  {stage !== "idle" && (
                    <span className="text-xs text-[var(--text-faint)]">
                      {s.defaultFile}
                    </span>
                  )}
                </div>

                {/* Scan line effect */}
                {isScanning && !reducedMotion && (
                  <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-full overflow-hidden">
                    <motion.div
                      className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-teal to-transparent opacity-80"
                      animate={{ top: ["0%", "100%", "0%"] }}
                      transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                  </div>
                )}

                {/* Idle state — drop zone */}
                {stage === "idle" && (
                  <button
                    onClick={startDemo}
                    className="flex w-full cursor-pointer flex-col items-center gap-3 rounded-[12px] border border-dashed border-[var(--border)] py-10 transition-colors hover:border-[var(--border-hover)] hover:bg-[var(--surface)]"
                  >
                    <Upload size={24} className="text-[var(--text-faint)]" />
                    <span className="text-sm text-[var(--text-muted)]">
                      {s.dropPrompt}
                    </span>
                    <span className="text-xs text-[var(--text-faint)]">
                      {s.fileHint}
                    </span>
                  </button>
                )}

                {/* Active / result state */}
                {stage !== "idle" && (
                  <div className="space-y-5">
                    {/* Progress bar */}
                    <div>
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-xs text-[var(--text-muted)]">
                          {currentStageLabel}
                        </span>
                        <span className="text-xs text-[var(--text-faint)]">
                          {Math.round(progress)}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-hover)]">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-violet to-teal"
                          initial={{ width: "0%" }}
                          animate={{ width: `${progress}%` }}
                          transition={{ duration: 0.4, ease: "easeOut" }}
                        />
                      </div>
                    </div>

                    {/* Engine note */}
                    {(stage === "classification" || stage === "extraction") && (
                      <p className="text-xs text-[var(--text-faint)] italic">
                        {s.engineNote}
                      </p>
                    )}

                    {/* Detected type + confidence */}
                    {showResult && (
                      <div className="flex flex-wrap items-center gap-4 rounded-[12px] border border-[var(--border)] bg-[var(--surface)] px-4 py-3">
                        <div>
                          <span className="text-xs text-[var(--text-faint)]">
                            {s.detectedType}
                          </span>
                          <p className="text-sm font-medium text-[var(--text-primary)]">
                            {s.docTypeInvoice}
                          </p>
                        </div>
                        <span className="ms-auto text-sm font-semibold text-teal">
                          {MOCK_INVOICE.confidence}
                          {s.confidenceSuffix}
                        </span>
                      </div>
                    )}

                    {/* Extracted fields */}
                    {showResult && (
                      <div>
                        <h4 className="mb-3 text-xs font-medium uppercase tracking-wider text-[var(--text-faint)]">
                          {s.extractedTitle}
                        </h4>
                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {FIELD_KEYS.map((key) => (
                            <div
                              key={key}
                              className="flex items-center justify-between gap-2 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] px-3 py-2"
                            >
                              <span className="text-xs text-[var(--text-faint)]">
                                {s.fieldLabels[key]}
                              </span>
                              <span className="text-end text-xs font-medium text-[var(--text-primary)]">
                                {MOCK_INVOICE.fields[key]}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Compliance controls */}
                    {showCompliance && (
                      <div>
                        <h4 className="mb-3 text-xs font-medium uppercase tracking-wider text-[var(--text-faint)]">
                          {s.complianceTitle}
                        </h4>
                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {s.complianceLabels.map((label, i) => (
                            <div
                              key={i}
                              className="flex items-center gap-2 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] px-3 py-2"
                            >
                              {MOCK_INVOICE.compliance[i] ? (
                                <Check
                                  size={14}
                                  className="shrink-0 text-teal"
                                />
                              ) : (
                                <X
                                  size={14}
                                  className="shrink-0 text-red-400"
                                />
                              )}
                              <span className="text-xs text-[var(--text-muted)]">
                                {label}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Verdict */}
                    {showVerdict && (
                      <div
                        className="flex items-center justify-center gap-3 rounded-[12px] border py-4"
                        style={{
                          borderColor: allPass
                            ? "rgba(13,148,136,0.4)"
                            : "rgba(239,68,68,0.4)",
                          backgroundColor: allPass
                            ? "rgba(13,148,136,0.08)"
                            : "rgba(239,68,68,0.08)",
                          boxShadow: allPass
                            ? "0 0 24px rgba(13,148,136,0.15)"
                            : "none",
                        }}
                      >
                        {allPass ? (
                          <Check size={20} className="text-teal" />
                        ) : (
                          <X size={20} className="text-red-400" />
                        )}
                        <span
                          className="text-sm font-bold tracking-wide"
                          style={{
                            color: allPass ? "#0d9488" : "#f87171",
                          }}
                        >
                          {allPass ? s.verdictPass : s.verdictFail}
                        </span>
                      </div>
                    )}

                    {/* Reset button */}
                    {showVerdict && (
                      <div className="flex justify-center">
                        <button
                          onClick={resetDemo}
                          className="inline-flex cursor-pointer items-center gap-2 rounded-[999px] border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs text-[var(--text-muted)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
                        >
                          <RotateCcw size={12} />
                          {s.reset}
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </RevealItem>

          {/* Secondary solution cards */}
          <RevealItem>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
              {s.secondary.map((card, i) => {
                const icons = [Search, Shield, BarChart3];
                const Icon = icons[i];
                return (
                  <div
                    key={i}
                    className="rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-hover)] md:p-8"
                  >
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-[12px] border border-[var(--border)] bg-[var(--surface)]">
                      <Icon size={18} className="text-violet" />
                    </div>
                    <h3 className="mb-2 text-lg font-semibold text-[var(--text-primary)]">
                      {card.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                      {card.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </RevealItem>
        </SectionReveal>
      </div>
    </section>
  );
}
