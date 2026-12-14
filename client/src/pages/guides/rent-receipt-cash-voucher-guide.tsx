import { Link } from "wouter";
import { useSEO } from "@/hooks/useSEO";
import { GuideReferences } from "@/components/guide-references";
import { Receipt, ArrowRight, CheckCircle2, Calendar, Clock } from "lucide-react";

export default function RentReceiptCashVoucherGuide() {
  useSEO({
    title: "Rent Receipt, Cash Voucher & Payment Receipt Format Guide | Invoice Genius",
    description:
      "Learn the mandatory fields for Indian HRA rent receipts, cash vouchers, and formal payment receipts—plus generate free watermark-free PDFs online.",
    canonical: "https://invoicegenius.in/guides/rent-receipt-cash-voucher-guide",
  });

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span>/</span>
          <Link href="/guides" className="hover:text-blue-600">Guides</Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold">Rent Receipt &amp; Cash Voucher Guide</span>
        </nav>

        <div className="space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs font-semibold">
            <Receipt className="w-3.5 h-3.5" />
            <span>Receipts &amp; Vouchers</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Payment Receipt, Rent Receipt &amp; Cash Voucher Format Guide (2026)
          </h1>
          <div className="flex items-center gap-4 text-xs text-slate-500 pb-4 border-b border-slate-200">
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> 5 min read</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" /> By{" "}
              <Link href="/about" className="text-blue-600 hover:underline font-medium">
                Invoice Genius Editorial Team
              </Link>{" "}
              · Updated 14 Dec 2026
            </span>
          </div>
        </div>

        <article className="prose prose-slate max-w-none text-slate-700 space-y-8 leading-relaxed">
          <section className="bg-sky-50 border-l-4 border-sky-600 p-5 rounded-r-xl not-prose">
            <h2 className="text-base font-bold text-slate-900 mb-1.5">When Do You Issue a Receipt Instead of an Invoice?</h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              An <strong>invoice</strong> is a request for payment sent before money changes hands. A{" "}
              <strong>receipt</strong> (or cash voucher) is formal proof of payment issued{" "}
              <strong>after</strong> the customer, tenant, or client has paid via cash, UPI, card, or bank transfer.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-slate-900">1. Essential Fields on a Payment Receipt or Rent Receipt</h2>
            <ul className="space-y-2 list-none pl-0">
              {[
                "Unique Receipt Number and exact Date of Payment",
                "Name & Address of the Payer (Tenant or Customer) and Payee (Landlord or Business)",
                "Exact Amount Received (both in numbers and in words)",
                "Payment Mode (UPI / Bank Transfer / Cash / Cheque No.) and Reference ID",
                "Landlord PAN (mandatory under Indian Income Tax HRA rules if annual rent exceeds ₹1,00,000)",
                "Authorized Signature (and Revenue Stamp where applicable for cash receipts above ₹5,000)",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-slate-900">2. Digital Receipt vs Printable Cash Receipt Pad</h2>
            <p>
              If you collect payments online or send PDF acknowledgments over WhatsApp and email, use our{" "}
              <Link href="/receipt/new" className="text-blue-600 font-semibold hover:underline">
                Payment Receipt Generator
              </Link>{" "}
              or{" "}
              <Link href="/cash-receipt/new" className="text-blue-600 font-semibold hover:underline">
                Cash Receipt Maker
              </Link>
              . For physical shops that prefer writing receipts by hand at the counter, use our{" "}
              <Link href="/hand-bill/new" className="text-blue-600 font-semibold hover:underline">
                Hand Bill &amp; Cash Memo Maker
              </Link>{" "}
              to print blank numbered receipt pads in A5 or A6 format.
            </p>
          </section>

          <div className="bg-sky-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 not-prose">
            <div>
              <h3 className="text-xl font-bold">Generate a Payment or Cash Receipt Free</h3>
              <p className="text-sky-200 text-sm mt-1">
                Zero watermarks, instant PDF download, and WhatsApp-ready formatting.
              </p>
            </div>
            <Link
              href="/receipt/new"
              className="inline-flex items-center gap-2 bg-white text-sky-900 font-bold px-5 py-2.5 rounded-xl text-sm shrink-0"
            >
              <span>Create Receipt</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <GuideReferences
            citations={[
              {
                label: "Income Tax HRA Exemption & Rent Receipt Rules (Section 10(13A))",
                url: "https://www.incometax.gov.in/",
                source: "Income Tax Department, Government of India",
              },
              {
                label: "Indian Stamp Act — Receipt Stamp Duty Threshold",
                url: "https://legislative.gov.in/",
                source: "Ministry of Law and Justice, India",
              },
            ]}
            relatedGuides={[
              { title: "Printable Hand Bill & Bill Book Guide", href: "/guides/hand-bill-book-guide" },
              { title: "Proforma Invoice vs Tax Invoice vs Quotation", href: "/guides/proforma-vs-tax-invoice" },
              { title: "How to Add Dynamic UPI QR Codes to Invoices", href: "/guides/upi-qr-code-invoice" },
            ]}
          />
        </article>
      </div>
    </div>
  );
}
