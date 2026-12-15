import { Link } from "wouter";
import { useSEO } from "@/hooks/useSEO";
import { GuideReferences } from "@/components/guide-references";
import { Globe, ArrowRight, CheckCircle2, Calendar, Clock } from "lucide-react";

export default function ExportInvoiceLutGuide() {
  useSEO({
    title: "Export of Services Invoice under LUT (0% IGST India) | Invoice Genius",
    description:
      "How Indian freelancers, SaaS founders, and agencies bill US, UK, and EU clients at 0% GST using Form GST RFD-11 (LUT), FIRC, and multi-currency PDFs.",
    canonical: "https://invoicegenius.in/guides/export-invoice-lut-guide",
  });

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span>/</span>
          <Link href="/guides" className="hover:text-blue-600">Guides</Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold">Export Invoice under LUT</span>
        </nav>

        <div className="space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold">
            <Globe className="w-3.5 h-3.5" />
            <span>International Export Billing</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Export of Services Invoice under LUT (0% IGST Guide for India)
          </h1>
          <div className="flex items-center gap-4 text-xs text-slate-500 pb-4 border-b border-slate-200">
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> 6 min read</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" /> By{" "}
              <Link href="/about" className="text-blue-600 hover:underline font-medium">
                Invoice Genius Editorial Team
              </Link>{" "}
              · Updated 15 Dec 2026
            </span>
          </div>
        </div>

        <article className="prose prose-slate max-w-none text-slate-700 space-y-8 leading-relaxed">
          <section className="bg-blue-50 border-l-4 border-blue-600 p-5 rounded-r-xl not-prose">
            <h2 className="text-base font-bold text-slate-900 mb-1.5">Quick Answer</h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Under Section 16 of the IGST Act, exporting software, design, or consulting services from India to
              overseas clients is a <strong>Zero-Rated Supply</strong>. By filing a Letter of Undertaking (Form
              GST RFD-11) on the GST portal once per financial year, you can invoice foreign clients in USD, EUR,
              or GBP at <strong>0% IGST</strong> without paying tax upfront.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-slate-900">1. Mandatory Text &amp; Fields on an Export LUT Invoice</h2>
            <ul className="space-y-2 list-none pl-0">
              {[
                "Exact Declaration: 'SUPPLY MEANT FOR EXPORT UNDER BOND OR LETTER OF UNDERTAKING WITHOUT PAYMENT OF INTEGRATED TAX' plus your LUT ARN and filing date.",
                "Supplier 15-digit GSTIN, legal name, and registered Indian address.",
                "Foreign recipient name, overseas billing address, and country (Place of Supply: Outside India, Code 96).",
                "SAC Code (e.g., 998314 for IT/software consulting) and invoice amount in foreign currency (USD, EUR, GBP).",
                "SWIFT / BIC, IBAN / Routing, or Wise/Payoneer settlement details, plus FIRC / e-BRC retention.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 not-prose">
            <div>
              <h3 className="text-xl font-bold">Create a Multi-Currency Export Invoice Free</h3>
              <p className="text-slate-300 text-sm mt-1">
                Switch to USD, EUR, GBP, or 160+ currencies with zero watermarks.
              </p>
            </div>
            <Link
              href="/invoice/new"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold px-5 py-2.5 rounded-xl text-sm shrink-0"
            >
              <span>Create Export Invoice</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <GuideReferences
            citations={[
              {
                label: "GST Portal — Furnishing Letter of Undertaking (Form GST RFD-11)",
                url: "https://www.gst.gov.in/",
                source: "Goods and Services Tax Network (GSTN)",
              },
              {
                label: "IGST Act Section 16 — Zero-Rated Supply Rules",
                url: "https://cbic-gst.gov.in/",
                source: "Central Board of Indirect Taxes & Customs",
              },
            ]}
            relatedGuides={[
              { title: "Complete Freelance Invoicing Guide", href: "/guides/freelance-invoice-guide" },
              { title: "Indian GST Invoice Rules & Format Guide", href: "/guides/gst-invoice-format" },
              { title: "GST Rate & HSN/SAC Quick Reference", href: "/guides/gst-rate-hsn-code-guide" },
            ]}
          />
        </article>
      </div>
    </div>
  );
}
