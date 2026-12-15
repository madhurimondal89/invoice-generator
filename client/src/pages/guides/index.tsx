import { Link } from "wouter";
import { useEffect } from "react";
import { BookOpen, FileText, QrCode, Layers, Briefcase, ArrowRight, ShieldCheck, CheckCircle2, Sparkles, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const guides = [
  {
    slug: "/guides/gst-invoice-format",
    title: "Indian GST Invoice Rules & Format: Complete 2026 Guide",
    desc: "Everything you need to know about GST tax invoices in India: mandatory GSTIN fields, state codes, HSN/SAC codes, and itemized CGST, SGST, IGST tax calculations.",
    readTime: "6 min read",
    category: "GST & Compliance",
    badgeColor: "bg-indigo-100 text-indigo-700",
    icon: Layers,
    toolLink: "/tax-invoice/new",
    toolName: "Generate GST Invoice",
  },
  {
    slug: "/guides/upi-qr-code-invoice",
    title: "How to Add Dynamic UPI QR Code to Invoices (0% Fees)",
    desc: "Step-by-step guide to generating scannable UPI QR codes on invoice PDFs. Allow clients to pay instantly via PhonePe, Google Pay, or Paytm directly to your bank account.",
    readTime: "5 min read",
    category: "Digital Payments",
    badgeColor: "bg-blue-100 text-blue-700",
    icon: QrCode,
    toolLink: "/invoice/new",
    toolName: "Create UPI Invoice",
  },
  {
    slug: "/guides/proforma-vs-tax-invoice",
    title: "Proforma Invoice vs Tax Invoice vs Quotation: Key Differences",
    desc: "Understand the legal, financial, and accounting differences between Proforma Invoices, Commercial Tax Invoices, and Price Estimates with a side-by-side comparison table.",
    readTime: "7 min read",
    category: "Business Basics",
    badgeColor: "bg-emerald-100 text-emerald-700",
    icon: FileText,
    toolLink: "/proforma-invoice/new",
    toolName: "Make Proforma Invoice",
  },
  {
    slug: "/guides/freelance-invoice-guide",
    title: "The Complete Freelance Invoicing Guide: Terms, Templates & Tips",
    desc: "Essential billing handbook for Indian and global freelancers. Learn payment terms (Net 15 vs upfront), GST registration limits, international 0% LUT billing, and zero-fee UPI QR payments.",
    readTime: "7 min read",
    category: "Freelance Finance",
    badgeColor: "bg-purple-100 text-purple-700",
    icon: Briefcase,
    toolLink: "/invoice/new",
    toolName: "Make Freelance Invoice",
  },
  {
    slug: "/guides/hand-bill-book-guide",
    title: "How to Design & Print Blank Hand Bills and Sequential Bill Books",
    desc: "Complete guide for shops and small businesses: customize your header once, pick from 14 bill book templates, print A4, A5 2-Up, 3-Up, or A6 4-Up pages, and add sequential serial numbers.",
    readTime: "5 min read",
    category: "Retail & Print",
    badgeColor: "bg-rose-100 text-rose-700",
    icon: BookOpen,
    toolLink: "/hand-bill/new",
    toolName: "Open Hand Bill Maker",
  },
  {
    slug: "/guides/invoice-genius-vs-zoho-vyapar",
    title: "Invoice Genius vs Zoho Invoice vs Vyapar (2026 Comparison)",
    desc: "Side-by-side comparison of pricing, guest mode, dynamic NPCI UPI QR codes, GST compliance, and printable hand bill books.",
    readTime: "7 min read",
    category: "Comparisons",
    badgeColor: "bg-indigo-100 text-indigo-700",
    icon: Sparkles,
    toolLink: "/invoice/new",
    toolName: "Try Invoice Genius Free",
  },
  {
    slug: "/guides/gst-rate-hsn-code-guide",
    title: "Indian GST Rate Slabs & Common HSN / SAC Codes (2026 Reference)",
    desc: "Quick lookup table of standard GST tax slabs (0%, 5%, 12%, 18%, 28%) and common HSN & SAC codes for IT, freelancing, retail, and hardware.",
    readTime: "6 min read",
    category: "GST Reference",
    badgeColor: "bg-blue-100 text-blue-700",
    icon: Layers,
    toolLink: "/tax-invoice/new",
    toolName: "Create GST Invoice",
  },
  {
    slug: "/guides/invoicing-billing-glossary",
    title: "Invoicing, GST & Business Billing Glossary (A–Z)",
    desc: "Plain-English definitions of 24+ essential billing terms: GSTIN, HSN, SAC, ITC, LUT, RCM, TDS 194J, Proforma, Credit Note, and Cash Memo.",
    readTime: "6 min read",
    category: "Glossary",
    badgeColor: "bg-emerald-100 text-emerald-700",
    icon: BookOpen,
    toolLink: "/templates",
    toolName: "Browse Templates",
  },
  {
    slug: "/guides/rent-receipt-cash-voucher-guide",
    title: "Payment Receipt, Rent Receipt & Cash Voucher Format Guide",
    desc: "Mandatory fields for HRA rent receipts, cash vouchers, and formal payment receipts—plus free PDF generation.",
    readTime: "5 min read",
    category: "Receipts & Vouchers",
    badgeColor: "bg-sky-100 text-sky-700",
    icon: FileText,
    toolLink: "/receipt/new",
    toolName: "Create Payment Receipt",
  },
  {
    slug: "/guides/export-invoice-lut-guide",
    title: "Export of Services Invoice under LUT (0% IGST India)",
    desc: "How Indian freelancers, SaaS founders, and agencies bill US, UK, and EU clients at 0% IGST using Form GST RFD-11 (LUT) and FIRC.",
    readTime: "6 min read",
    category: "Exports & LUT",
    badgeColor: "bg-blue-100 text-blue-700",
    icon: Sparkles,
    toolLink: "/invoice/new",
    toolName: "Create Export Invoice",
  },
  {
    slug: "/guides/delivery-challan-vs-tax-invoice",
    title: "Delivery Challan vs Tax Invoice (CGST Rule 55 Guide)",
    desc: "When to issue a Delivery Challan instead of a Tax Invoice for job work, branch transfers, and goods on approval.",
    readTime: "5 min read",
    category: "Logistics & GST",
    badgeColor: "bg-amber-100 text-amber-700",
    icon: Layers,
    toolLink: "/delivery-note/new",
    toolName: "Create Delivery Note",
  },
  {
    slug: "/guides/purchase-order-vs-invoice",
    title: "Purchase Order (PO) vs Invoice: Complete B2B Guide",
    desc: "Difference between buyer-issued Purchase Orders and seller-issued Invoices, plus how 3-way matching works.",
    readTime: "5 min read",
    category: "B2B Procurement",
    badgeColor: "bg-teal-100 text-teal-700",
    icon: Briefcase,
    toolLink: "/purchase-order/new",
    toolName: "Create Purchase Order",
  },
];

export default function GuidesHub() {
  useEffect(() => {
    document.title = "Invoicing Guides & GST Compliance Hub | Invoice Genius";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Hero Section */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Invoicing Guides, GST Rules &amp; Best Practices
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Practical, in-depth resources created for Indian and international freelancers, consultants, contractors, and small business owners.
          </p>
        </div>

        {/* Guides Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {guides.map((guide, idx) => (
            <article
              key={idx}
              className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm hover:shadow-xl hover:border-blue-400/80 transition-[box-shadow,border-color] duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${guide.badgeColor}`}>
                    {guide.category}
                  </span>
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {guide.readTime}
                  </span>
                </div>

                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-blue-600 mb-4">
                  <guide.icon className="w-5 h-5" />
                </div>

                <h2 className="text-lg font-bold text-slate-900 hover:text-blue-600 transition-colors mb-2.5 leading-snug">
                  <Link href={guide.slug}>{guide.title}</Link>
                </h2>

                <p className="text-xs text-slate-600 leading-relaxed mb-6">
                  {guide.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                <Link
                  href={guide.slug}
                  className="font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                >
                  <span>Read Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href={guide.toolLink}
                  className="text-slate-500 hover:text-slate-800 underline font-medium"
                >
                  {guide.toolName}
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Quick CTA Box */}
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white rounded-2xl p-8 sm:p-10 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-left">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Need to generate a bill right now?</h2>
            <p className="text-blue-100 text-sm max-w-xl">
              Create and download a 100% watermark-free, GST-compliant PDF invoice with dynamic UPI QR code in under 60 seconds.
            </p>
          </div>
          <Link
            href="/invoice/new"
            className="shrink-0 bg-white text-blue-600 hover:bg-blue-50 font-bold px-6 py-3.5 rounded-xl text-sm shadow-md transition-all hover:scale-105"
          >
            Create Free Invoice
          </Link>
        </div>
      </div>
    </div>
  );
}

