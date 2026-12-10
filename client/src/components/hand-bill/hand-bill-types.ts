export type HandBillTemplateId =
  | "crimson-wave"
  | "royal-gold"
  | "classic-cash-memo"
  | "warm-cream-ledger"
  | "corporate-blue-wave"
  | "minimal-studio"
  | "boutique-script"
  | "vintage-heritage"
  | "hardware-store"
  | "emerald-eco"
  | "compact-date-box"
  | "red-accent-modern"
  | "teal-slate-pro"
  | "monochrome-saver";

export interface HandBillConfig {
  templateId: HandBillTemplateId;
  documentTitle: string;
  companyName: string;
  slogan: string;
  addressLine1: string;
  addressLine2: string;
  phone: string;
  emailOrWebsite: string;
  logoDataUrl: string;
  primaryColor: string;
  accentColor: string;
  wordsLabel: string;
  showWordsRow: boolean;
  termsText: string;
  showTerms: boolean;
  signatureLabel: string;
  rowCount: number;
  // Print & Bill Book options
  pageLayout: "a4-single" | "a5-two-up" | "a5-single" | "a6-four-up" | "a4-three-up";
  enableSerialNumbering: boolean;
  serialPrefix: string;
  serialStart: number;
  serialPadding: number;
  bookPageCount: number;
}

export interface HandBillTemplateMeta {
  id: HandBillTemplateId;
  name: string;
  subtitle: string;
  badge: string;
  defaultTitle: string;
  defaultPrimary: string;
  defaultAccent: string;
  defaultWordsLabel: string;
}

export const HAND_BILL_TEMPLATES: HandBillTemplateMeta[] = [
  {
    id: "crimson-wave",
    name: "Crimson Wave",
    subtitle: "Curved top wave, rounded pink borders & centered header",
    badge: "Popular",
    defaultTitle: "INVOICE",
    defaultPrimary: "#c80028",
    defaultAccent: "#f472b6",
    defaultWordsLabel: "Rupees in words :",
  },
  {
    id: "royal-gold",
    name: "Royal Gold Emblem",
    subtitle: "Gold corner wave, left circular logo & dotted writing lines",
    badge: "Classic",
    defaultTitle: "INVOICE",
    defaultPrimary: "#c59b27",
    defaultAccent: "#b91c1c",
    defaultWordsLabel: "Rupees in words :",
  },
  {
    id: "classic-cash-memo",
    name: "Classic Cash Memo",
    subtitle: "Crisp black grid with Cash / Card / Check payment boxes",
    badge: "Retail",
    defaultTitle: "SALES RECEIPT",
    defaultPrimary: "#111827",
    defaultAccent: "#374151",
    defaultWordsLabel: "Amount in words :",
  },
  {
    id: "warm-cream-ledger",
    name: "Warm Cream Ledger",
    subtitle: "Warm cream header block, bold serif title & structured grid",
    badge: "Shop",
    defaultTitle: "INVOICE",
    defaultPrimary: "#1f2937",
    defaultAccent: "#f3e5ab",
    defaultWordsLabel: "Amount in words :",
  },
  {
    id: "corporate-blue-wave",
    name: "Corporate Blue Wave",
    subtitle: "Modern blue header wave with clean left-aligned branding",
    badge: "Modern",
    defaultTitle: "INVOICE",
    defaultPrimary: "#1d4ed8",
    defaultAccent: "#93c5fd",
    defaultWordsLabel: "Amount in words :",
  },
  {
    id: "minimal-studio",
    name: "Minimal Studio Pad",
    subtitle: "Clean white pad with light horizontal ruled lines",
    badge: "Minimal",
    defaultTitle: "Invoice",
    defaultPrimary: "#1e293b",
    defaultAccent: "#cbd5e1",
    defaultWordsLabel: "Amount in words :",
  },
  {
    id: "boutique-script",
    name: "Boutique Script Receipt",
    subtitle: "Elegant script title, Thank You footer & payment icons",
    badge: "Boutique",
    defaultTitle: "Receipt",
    defaultPrimary: "#1f2937",
    defaultAccent: "#6b7280",
    defaultWordsLabel: "Amount in words :",
  },
  {
    id: "vintage-heritage",
    name: "Vintage Heritage Ledger",
    subtitle: "Classic double-line border with traditional ledger feel",
    badge: "Vintage",
    defaultTitle: "CASH MEMO",
    defaultPrimary: "#451a03",
    defaultAccent: "#d97706",
    defaultWordsLabel: "Rupees in words :",
  },
  {
    id: "hardware-store",
    name: "Hardware & Store Pad",
    subtitle: "Bold top store banner with ruled columns & bottom stamp",
    badge: "Store",
    defaultTitle: "BILL / MEMO",
    defaultPrimary: "#1e3a8a",
    defaultAccent: "#60a5fa",
    defaultWordsLabel: "Amount in words :",
  },
  {
    id: "emerald-eco",
    name: "Emerald Eco Bill Book",
    subtitle: "Fresh emerald header accent with rounded clean boxes",
    badge: "Fresh",
    defaultTitle: "CASH BILL",
    defaultPrimary: "#047857",
    defaultAccent: "#6ee7b7",
    defaultWordsLabel: "Taka in words :",
  },
  {
    id: "compact-date-box",
    name: "Compact Date-Box Memo",
    subtitle: "Segmented DAY / MONTH / YEAR boxes & rounded table",
    badge: "Compact",
    defaultTitle: "INVOICE",
    defaultPrimary: "#111827",
    defaultAccent: "#4b5563",
    defaultWordsLabel: "Amount in words :",
  },
  {
    id: "red-accent-modern",
    name: "Red Accent Modern",
    subtitle: "Clean white layout with bold red title & hairline dividers",
    badge: "Clean",
    defaultTitle: "Invoice",
    defaultPrimary: "#b91c1c",
    defaultAccent: "#fca5a5",
    defaultWordsLabel: "Amount in words :",
  },
  {
    id: "teal-slate-pro",
    name: "Teal & Slate Pro",
    subtitle: "Two-tone teal header band with structured party box",
    badge: "Pro",
    defaultTitle: "TAX / HAND BILL",
    defaultPrimary: "#0f766e",
    defaultAccent: "#5eead4",
    defaultWordsLabel: "Amount in words :",
  },
  {
    id: "monochrome-saver",
    name: "Monochrome Print-Saver",
    subtitle: "Pure black-and-white ink-saver layout for bulk printing",
    badge: "Ink-Saver",
    defaultTitle: "CASH MEMO",
    defaultPrimary: "#000000",
    defaultAccent: "#9ca3af",
    defaultWordsLabel: "Amount in words :",
  },
];

export const DEFAULT_HAND_BILL_CONFIG: HandBillConfig = {
  templateId: "crimson-wave",
  documentTitle: "INVOICE",
  companyName: "Company Name",
  slogan: "Your Slogan",
  addressLine1: "Address line 1, Address line 2",
  addressLine2: "Address line 3, City - PIN",
  phone: "Mobile: +91 98765 43210, Phone: 033-2200-1100",
  emailOrWebsite: "yourname@email.com, www.companyname.com",
  logoDataUrl: "",
  primaryColor: "#c80028",
  accentColor: "#f472b6",
  wordsLabel: "Rupees in words :",
  showWordsRow: true,
  termsText: "Goods once sold will not be taken back.\nSubject to local jurisdiction only.",
  showTerms: true,
  signatureLabel: "Signature",
  rowCount: 12,
  pageLayout: "a4-single",
  enableSerialNumbering: false,
  serialPrefix: "HB-",
  serialStart: 1,
  serialPadding: 3,
  bookPageCount: 5,
};

export function formatSerialNumber(config: HandBillConfig, pageIndex: number): string {
  if (!config.enableSerialNumbering) return "";
  const num = (config.serialStart || 1) + pageIndex;
  const padded = String(num).padStart(config.serialPadding || 3, "0");
  return `${config.serialPrefix || ""}${padded}`;
}
