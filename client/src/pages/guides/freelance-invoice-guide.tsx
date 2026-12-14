import { Link } from "wouter";
import { useEffect } from "react";
import { GuideReferences } from "@/components/guide-references";
import { Briefcase, ArrowRight, CheckCircle2, ShieldCheck, Clock, Calendar, DollarSign, FileText, AlertCircle } from "lucide-react";

export default function FreelanceInvoiceGuide() {
  useEffect(() => {
    document.title = "Freelance Invoicing Guide: Templates, Payment Terms & Tips | Invoice Genius";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        {/* Header Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span>/</span>
          <Link href="/guides" className="hover:text-blue-600">Guides</Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold">Freelance Invoicing Guide</span>
        </nav>

        {/* Article Header */}
        <header className="space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Freelancer Financial Handbook (2026 Edition)</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            The Complete Freelance Invoicing Guide: Terms, Templates &amp; Fast Payments
          </h1>
          <div className="flex items-center gap-4 text-xs text-slate-500 pb-4 border-b border-slate-200">
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> 7 min read</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> By <Link href="/about" className="text-blue-600 hover:underline font-medium">Invoice Genius Editorial Team</Link> · Updated 14 Dec 2026</span>
          </div>
        </header>

        {/* Content Body */}
        <article className="prose prose-slate max-w-none text-slate-700 space-y-8 leading-relaxed">
          <section className="space-y-4">
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Whether you are a software developer, graphic designer, copywriter, or marketing consultant, delivering exceptional work is only half the battle. Getting paid on time without awkward client follow-ups requires clear, professional invoicing habits from day one.
            </p>
            <p className="text-sm text-slate-600">
              This guide covers everything you need to establish a rock-solid invoicing process: choosing standard payment terms, avoiding payment delays, understanding Indian GST rules for freelancers, and creating watermark-free PDF bills.
            </p>
          </section>

          {/* Key Checklist Box */}
          <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4 shadow-xs">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-blue-600" />
              Essential Elements Every Freelance Invoice Must Include
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              {[
                "Your Full Legal Name / Business Name & Contact Info",
                "Client Billing Name, Company, and Address",
                "Unique Invoice Reference Number (e.g. INV-2026-001)",
                "Issue Date and Explicit Due Date (e.g. Net 15)",
                "Itemized Service Descriptions with Rates & Quantities",
                "Applicable Taxes (GST / VAT / Sales Tax if registered)",
                "Clear Payment Options: UPI ID, QR Code, or Bank IBAN/SWIFT",
                "Late Fee or Interest Clause for Overdue Settlements",
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-2 text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Payment Terms Comparison */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">
              Choosing the Right Payment Terms
            </h2>
            <p className="text-sm text-slate-600">
              Your payment terms dictate when the client is legally obliged to settle the bill. Here are the most effective standards for freelancers:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-2">
                <span className="font-bold text-blue-600 text-sm">Due Upon Receipt</span>
                <p className="text-slate-600 text-xs">Ideal for small milestone deliverables, one-off fixes, and brand-new clients. Payment is expected within 24 to 48 hours of invoice delivery.</p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-2">
                <span className="font-bold text-blue-600 text-sm">Net 15</span>
                <p className="text-slate-600 text-xs">The gold standard for freelance retainer work and recurring services. Gives clients two business weeks to process payment without excessive delay.</p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-2">
                <span className="font-bold text-blue-600 text-sm">50% Upfront Deposit</span>
                <p className="text-slate-600 text-xs">Essential for large projects (&gt;₹50,000 / $1,000). Issue a Proforma Invoice or Deposit Invoice before starting any creative or engineering work.</p>
              </div>
            </div>
          </section>

          {/* GST & International Billing */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">
              GST &amp; International Billing Rules for Indian Freelancers
            </h2>
            <div className="space-y-3 text-sm text-slate-600">
              <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2">
                <h3 className="font-bold text-slate-900">1. GST Registration Threshold</h3>
                <p className="text-xs">
                  In India, service providers must register for GST once their annual turnover exceeds <strong>₹20 Lakhs</strong> (₹10 Lakhs in special category states). Below this turnover, you can issue standard non-GST invoices without charging tax.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2">
                <h3 className="font-bold text-slate-900">2. Export of Services to Foreign Clients (0% GST with LUT)</h3>
                <p className="text-xs">
                  Billing overseas clients in US Dollars, Euros, or British Pounds qualifies as an <em>Export of Services</em>. By filing a simple Letter of Undertaking (LUT) on the GST portal, you can legally bill international clients with <strong>0% GST</strong> and receive foreign inward remittances with a Foreign Inward Remittance Certificate (FIRC).
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2">
                <h3 className="font-bold text-slate-900">3. Domestic Indian Clients</h3>
                <p className="text-xs">
                  For clients in the same state, apply CGST (9%) + SGST (9%). For clients in other Indian states, apply IGST (18%) on your taxable freelance services under SAC Code 9983 (IT and Consultancy).
                </p>
              </div>
            </div>
          </section>

          {/* Tips to Get Paid Faster */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">
              4 Tips to Prevent Late Payments
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1">
                <span className="font-bold text-slate-900">1. Add Scannable UPI QR Codes</span>
                <p className="text-slate-600 text-xs">Remove bank account typing friction. Clients can scan the QR on the invoice PDF with Google Pay, PhonePe, or Paytm for 0% fee instant payment.</p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1">
                <span className="font-bold text-slate-900">2. Bill Immediately Upon Delivery</span>
                <p className="text-slate-600 text-xs">Do not wait until the end of the month. Send the invoice the same day the milestone is submitted while client enthusiasm is highest.</p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1">
                <span className="font-bold text-slate-900">3. Specify the Exact Due Date</span>
                <p className="text-slate-600 text-xs">Never write vague phrases like "payable upon receipt". Always write the exact date: "Payment Due: December 10, 2026".</p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1">
                <span className="font-bold text-slate-900">4. Send Automated Polite Reminders</span>
                <p className="text-slate-600 text-xs">Follow up 3 days before due date, on the due date, and 3 days post due date with a one-click PDF copy attached.</p>
              </div>
            </div>
          </section>

          {/* CTA Box */}
          <section className="p-6 sm:p-8 rounded-2xl bg-slate-900 text-white space-y-4 shadow-lg text-center sm:text-left sm:flex sm:items-center sm:justify-between">
            <div className="space-y-2">
              <h3 className="text-xl font-bold">Generate a Professional Freelance Invoice in 60s</h3>
              <p className="text-xs text-slate-300 max-w-xl">
                Create clean, watermark-free PDF bills with UPI QR codes, multi-currency support, and itemized services. No signup required.
              </p>
            </div>
            <Link
              href="/invoice/new"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shrink-0 shadow-md transition-colors"
            >
              <span>Create Free Invoice</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </section>

          <GuideReferences
            citations={[
              {
                label: "TDS Section 194J — Fees for Professional or Technical Services",
                url: "https://www.incometax.gov.in/",
                source: "Income Tax Department, Government of India",
              },
              {
                label: "Export of Services under LUT (Zero-Rated Supply)",
                url: "https://www.gst.gov.in/",
                source: "Goods and Services Tax Network (GSTN)",
              },
            ]}
            relatedGuides={[
              { title: "Indian GST Invoice Rules & Format Guide", href: "/guides/gst-invoice-format" },
              { title: "How to Add Dynamic UPI QR Codes to Invoices", href: "/guides/upi-qr-code-invoice" },
              { title: "Proforma Invoice vs Tax Invoice vs Quotation", href: "/guides/proforma-vs-tax-invoice" },
            ]}
          />
        </article>
      </div>
    </div>
  );
}
