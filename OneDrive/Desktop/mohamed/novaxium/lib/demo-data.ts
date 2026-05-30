export const STAGE_ORDER = [
  "uploading",
  "reading",
  "ocr",
  "classification",
  "extraction",
  "controls",
  "result",
] as const;

export type DemoStage = (typeof STAGE_ORDER)[number] | "idle";

export const STAGE_DURATION_MS = 1000;

export const MOCK_INVOICE = {
  confidence: 98.7,
  fields: {
    supplier: "Cosumar SA",
    invoiceNo: "FA-2026-0148",
    date: "12/03/2026",
    dueDate: "11/04/2026",
    netAmount: "184 500,00 MAD",
    vat: "36 900,00 MAD",
    grossAmount: "221 400,00 MAD",
    ice: "001528734000056",
    iban: "MA64 0078 0000 1234 5678 9012 34",
    bank: "Attijariwafa Bank",
  },
  compliance: [true, true, true, true, true, true, true, true],
} as const;

export const ALT_SUPPLIERS = [
  "Maghreb Steel",
  "LMS Maroc",
  "Atlas Bottling Co.",
  "Sothema",
];

export const ALT_BANKS = [
  "BMCE Bank of Africa",
  "Banque Populaire",
  "CIH Bank",
];
