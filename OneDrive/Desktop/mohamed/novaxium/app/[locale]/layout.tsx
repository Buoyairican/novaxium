import { Inter, Cairo } from "next/font/google";
import { notFound } from "next/navigation";
import { isValidLocale, getDirection, locales, type Locale } from "@/lib/i18n";
import { BackgroundFX } from "@/components/fx/BackgroundFX";
import { ThemeOnScroll } from "@/components/fx/ThemeOnScroll";
import "@/app/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic"],
  variable: "--font-cairo",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dir = getDirection(locale as Locale);
  const fontClass =
    locale === "ar"
      ? `${cairo.variable} font-sans`
      : `${inter.variable} font-sans`;

  return (
    <html lang={locale} dir={dir} data-theme="dark">
      <body className={fontClass}>
        <BackgroundFX />
        <ThemeOnScroll>{children}</ThemeOnScroll>
      </body>
    </html>
  );
}
