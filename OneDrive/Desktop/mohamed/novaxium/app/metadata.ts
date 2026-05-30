import type { Metadata } from "next";
import { type Locale, getDictionary } from "@/lib/i18n";

export function generatePageMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale);

  return {
    title: t.meta.title,
    description: t.meta.description,
    metadataBase: new URL("https://novaxium.com"),
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      locale: locale === "ar" ? "ar_MA" : locale === "fr" ? "fr_MA" : "en_US",
      type: "website",
    },
  };
}
