import type { Metadata } from "next";
import { isValidLocale, type Locale, getDictionary } from "@/lib/i18n";
import { generatePageMetadata } from "@/app/metadata";
import { notFound } from "next/navigation";

import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
// import { SolutionsSection } from "@/components/sections/SolutionsSection";
// import { SecuritySection } from "@/components/sections/SecuritySection";
// import { ComparisonSection } from "@/components/sections/ComparisonSection";
// import { FusionSection } from "@/components/sections/FusionSection";
// import { VisionSection } from "@/components/sections/VisionSection";
// import { TeamSection } from "@/components/sections/TeamSection";
// import { PartnersSection } from "@/components/sections/PartnersSection";
// import { StatsSection } from "@/components/sections/StatsSection";
// import { TrustSection } from "@/components/sections/TrustSection";
// import { CTASection } from "@/components/sections/CTASection";
// import { Footer } from "@/components/layout/Footer";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  return generatePageMetadata(locale);
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const t = getDictionary(locale as Locale);

  return (
    <main>
      <Navbar locale={locale as Locale} t={t} />
      <Hero locale={locale as Locale} t={t} />
      {/* <SolutionsSection locale={locale} t={t} /> */}
      {/* <SecuritySection locale={locale} t={t} /> */}
      {/* <ComparisonSection locale={locale} t={t} /> */}
      {/* <FusionSection locale={locale} t={t} /> */}
      {/* <VisionSection locale={locale} t={t} /> */}
      {/* <TeamSection locale={locale} t={t} /> */}
      {/* <PartnersSection locale={locale} t={t} /> */}
      {/* <StatsSection locale={locale} t={t} /> */}
      {/* <TrustSection locale={locale} t={t} /> */}
      {/* <CTASection locale={locale} t={t} /> */}
      {/* <Footer locale={locale} t={t} /> */}
    </main>
  );
}
