import { Link } from "wouter";
import { useSEO } from "@/hooks/useSEO";
import { GuideReferences } from "@/components/guide-references";
import {
  BookOpen,
  ArrowRight,
  CheckCircle2,
  Clock,
  Calendar,
  Printer,
  Scissors,
  Hash,
} from "lucide-react";

export default function HandBillBookGuide() {
  useSEO({
    title: "Hand Bill & Bill Book Printing Guide: A4, A5 & A6 Cash Memo Templates | Invoice Genius",
    description:
      "Learn how to design, customize, and print blank hand bills and sequential bill books (A4, A5 2-Up, 3-Up, A6 4-Up) for retail shops and small businesses.",
    canonical: "https://invoicegenius.in/guides/hand-bill-book-guide",
  });

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span>/</span>
          <Link href="/guides" className="hover:text-blue-600">Guides</Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold">Hand Bill &amp; Bill Book Guide</span>
        </nav>

        {/* Article Header */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Retail &amp; Counter Billing Guide</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            How to Design &amp; Print Blank Hand Bills and Sequential Bill Books
          </h1>
          <div className="flex items-center gap-4 text-xs text-slate-500 pb-4 border-b border-slate-200">
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> 5 min read</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> By <Link href="/about" className="text-blue-600 hover:underline font-medium">Invoice Genius Editorial Team</Link> · Updated 14 Dec 2026</span>
          </div>
        </div>

        {/* Content Body */}
        <article className="prose prose-slate max-w-none text-slate-700 space-y-8 leading-relaxed">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose">
            <figure className="bg-white rounded-xl border border-slate-200 p-3 shadow-sm">
              <img
                src="/images/hand-bill-crimson-wave-sample.svg"
                alt="Crimson Wave printable hand bill book template with blank item rows for handwriting"
                width={600}
                height={420}
                className="w-full rounded-lg"
              />
              <figcaption className="text-center text-xs text-slate-500 mt-2">
                Crimson Wave Hand Bill Template
              </figcaption>
            </figure>
            <figure className="bg-white rounded-xl border border-slate-200 p-3 shadow-sm">
              <img
                src="/images/hand-bill-royal-gold-sample.svg"
                alt="Royal Gold Emblem printable cash memo bill book template with logo and dotted writing lines"
                width={600}
                height={420}
                className="w-full rounded-lg"
              />
              <figcaption className="text-center text-xs text-slate-500 mt-2">
                Royal Gold Emblem Bill Book Template
              </figcaption>
            </figure>
          </div>
          <p className="text-base sm:text-lg text-slate-800 font-medium">
            Even in a digital world, thousands of retail shops, hardware stores, boutiques, and local
            service providers rely on handwritten paper bills (Cash Memos / Hand Bills) for fast counter
            checkout. Instead of paying a print shop for expensive custom pads, you can design your
            header once and print blank bill books directly from your printer.
          </p>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-slate-900">1. What Goes on a Hand Bill Header?</h2>
            <p>
              In a hand bill, the <strong>header and footer are pre-printed</strong> while the customer
              details, item rows, and totals stay <strong>blank for handwriting</strong>. Make sure your
              header includes:
            </p>
            <ul className="space-y-2 list-none pl-0">
              {[
                "Business / Shop Name and optional Slogan or Tagline",
                "Full Shop Address (2 lines) for customer trust and returns",
                "Phone / Mobile Number and Email or Website",
                "Optional Logo and clear Document Title (INVOICE, CASH MEMO, or BILL)",
                "Terms & Conditions (e.g., Goods once sold will not be taken back) & Signature line",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-slate-900">2. Choosing the Right Paper Size</h2>
            <p>
              Our{" "}
              <Link href="/hand-bill/new" className="text-blue-600 font-semibold hover:underline">
                Hand Bill Designer
              </Link>{" "}
              supports 5 print layouts so you can save paper and match your counter space:
            </p>
            <div className="overflow-x-auto bg-white rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200 text-slate-900">
                    <th className="p-3 font-bold">Layout</th>
                    <th className="p-3 font-bold">Bills per Sheet</th>
                    <th className="p-3 font-bold">Best For</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="p-3 font-semibold">A4 Full Page</td>
                    <td className="p-3">1 (A4 Portrait)</td>
                    <td className="p-3">Wholesale orders, long item lists, detailed estimates</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">A5 Single</td>
                    <td className="p-3">1 (A5 Portrait)</td>
                    <td className="p-3">Printing directly onto pre-cut A5 bill book paper</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">A5 2-Up (Side by Side)</td>
                    <td className="p-3">2 (A4 Landscape)</td>
                    <td className="p-3">Standard retail cash memos—print on A4 and cut in half</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">3-Up Strip</td>
                    <td className="p-3">3 (A4 Landscape)</td>
                    <td className="p-3">Compact counter receipts and quick delivery slips</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">A6 4-Up Pocket Pad</td>
                    <td className="p-3">4 (2×2 on A4)</td>
                    <td className="p-3">Small pocket cash memos, kiosks, and repair shops</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <Hash className="w-5 h-5 text-blue-600" />
              <span>3. Printing a Sequential Bill Book</span>
            </h2>
            <p>
              To create a numbered bill book (for example <code className="bg-slate-100 px-1.5 py-0.5 rounded">HB-001</code> to{" "}
              <code className="bg-slate-100 px-1.5 py-0.5 rounded">HB-050</code>), open the{" "}
              <strong>Bill Book Print</strong> tab, enable <strong>Auto-Serial Numbering</strong>, and set your
              prefix, starting number, and total pages. Click <strong>Print</strong> or{" "}
              <strong>Download PDF</strong> to generate every page with its unique sequential number ready for
              stapling or binding.
            </p>
          </section>

          <div className="bg-blue-600 text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold">Ready to print your own Hand Bill?</h3>
              <p className="text-blue-100 text-sm mt-1">
                Choose from 14 customizable templates, including Crimson Wave, Royal Gold, Classic Cash Memo, and Ink-Saver.
              </p>
            </div>
            <Link
              href="/hand-bill/new"
              className="inline-flex items-center gap-2 bg-white text-blue-700 font-bold px-5 py-2.5 rounded-xl hover:bg-blue-50 transition-colors shrink-0 text-sm no-underline"
            >
              <Printer className="w-4 h-4" />
              <span>Open Hand Bill Maker</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <GuideReferences
            citations={[
              {
                label: "ISO 216 Paper Sizes (A4, A5, A6 Dimensions)",
                url: "https://www.iso.org/standard/36631.html",
                source: "International Organization for Standardization (ISO)",
              },
              {
                label: "GST Cash Memo & Retail Invoice Rules",
                url: "https://www.gst.gov.in/",
                source: "Goods and Services Tax Network (GSTN)",
              },
            ]}
            relatedGuides={[
              { title: "Indian GST Invoice Rules & Format Guide", href: "/guides/gst-invoice-format" },
              { title: "Proforma Invoice vs Tax Invoice vs Quotation", href: "/guides/proforma-vs-tax-invoice" },
              { title: "How to Add Dynamic UPI QR Codes to Invoices", href: "/guides/upi-qr-code-invoice" },
            ]}
          />
        </article>
      </div>
    </div>
  );
}
