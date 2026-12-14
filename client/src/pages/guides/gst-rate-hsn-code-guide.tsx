import { Link } from "wouter";
import { useSEO } from "@/hooks/useSEO";
import { GuideReferences } from "@/components/guide-references";
import { Layers, ArrowRight, Calendar, Clock } from "lucide-react";

export default function GstRateHsnCodeGuide() {
  useSEO({
    title: "GST Rate Chart & Common HSN / SAC Codes (2026 India) | Invoice Genius",
    description:
      "Quick reference guide to Indian GST tax slabs (0%, 5%, 12%, 18%, 28%) and common HSN & SAC codes for IT services, freelancing, retail, and construction.",
    canonical: "https://invoicegenius.in/guides/gst-rate-hsn-code-guide",
  });

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span>/</span>
          <Link href="/guides" className="hover:text-blue-600">Guides</Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold">GST Rate &amp; HSN/SAC Guide</span>
        </nav>

        <div className="space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold">
            <Layers className="w-3.5 h-3.5" />
            <span>GST Reference Handbook</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Indian GST Rate Slabs &amp; Common HSN / SAC Codes Quick Reference (2026)
          </h1>
          <div className="flex items-center gap-4 text-xs text-slate-500 pb-4 border-b border-slate-200">
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> 6 min read</span>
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
          <section className="bg-indigo-50 border-l-4 border-indigo-600 p-5 rounded-r-xl not-prose">
            <h2 className="text-base font-bold text-slate-900 mb-1.5">What are HSN and SAC Codes?</h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              <strong>HSN (Harmonized System of Nomenclature)</strong> classifies physical goods, while{" "}
              <strong>SAC (Services Accounting Code)</strong> classifies services under Indian GST. Businesses
              with turnover up to ₹5 crore must print at least 4 digits of HSN/SAC on B2B tax invoices; those
              above ₹5 crore must print 6 digits.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">1. Common SAC Codes for Services &amp; Freelancers</h2>
            <div className="overflow-x-auto bg-white rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200 text-slate-900">
                    <th className="p-3 font-bold">SAC Code</th>
                    <th className="p-3 font-bold">Service Description</th>
                    <th className="p-3 font-bold">Standard GST Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr><td className="p-3 font-mono font-semibold">998314</td><td className="p-3">IT Design, Software Development &amp; Consulting</td><td className="p-3">18% (9% CGST + 9% SGST)</td></tr>
                  <tr><td className="p-3 font-mono font-semibold">998313</td><td className="p-3">IT Support &amp; Infrastructure Management</td><td className="p-3">18%</td></tr>
                  <tr><td className="p-3 font-mono font-semibold">998361</td><td className="p-3">Advertising, Digital Marketing &amp; SEO Services</td><td className="p-3">18%</td></tr>
                  <tr><td className="p-3 font-mono font-semibold">998391</td><td className="p-3">Graphic Design, UI/UX &amp; Creative Design</td><td className="p-3">18%</td></tr>
                  <tr><td className="p-3 font-mono font-semibold">998221</td><td className="p-3">Accounting, Auditing &amp; Bookkeeping</td><td className="p-3">18%</td></tr>
                  <tr><td className="p-3 font-mono font-semibold">995411</td><td className="p-3">Construction &amp; Civil Works Contracting</td><td className="p-3">18% / 12%</td></tr>
                  <tr><td className="p-3 font-mono font-semibold">999293</td><td className="p-3">Commercial Training &amp; Coaching Services</td><td className="p-3">18%</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">2. Common HSN Codes for Goods &amp; Retail</h2>
            <div className="overflow-x-auto bg-white rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200 text-slate-900">
                    <th className="p-3 font-bold">HSN Code</th>
                    <th className="p-3 font-bold">Goods Category</th>
                    <th className="p-3 font-bold">Typical GST Slab</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr><td className="p-3 font-mono font-semibold">8471</td><td className="p-3">Laptops, Desktops &amp; Computer Hardware</td><td className="p-3">18%</td></tr>
                  <tr><td className="p-3 font-mono font-semibold">8517</td><td className="p-3">Smartphones &amp; Telecom Equipment</td><td className="p-3">18%</td></tr>
                  <tr><td className="p-3 font-mono font-semibold">6109 / 6205</td><td className="p-3">Apparel &amp; Readymade Garments</td><td className="p-3">5% / 12%</td></tr>
                  <tr><td className="p-3 font-mono font-semibold">9403</td><td className="p-3">Office &amp; Home Furniture</td><td className="p-3">18%</td></tr>
                  <tr><td className="p-3 font-mono font-semibold">7318</td><td className="p-3">Hardware: Screws, Bolts, Nuts &amp; Fasteners</td><td className="p-3">18%</td></tr>
                  <tr><td className="p-3 font-mono font-semibold">4901</td><td className="p-3">Printed Books &amp; Educational Material</td><td className="p-3">0% (Exempt)</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <div className="bg-indigo-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 not-prose">
            <div>
              <h3 className="text-xl font-bold">Generate a GST Invoice with HSN/SAC Codes</h3>
              <p className="text-indigo-200 text-sm mt-1">
                Auto-split CGST + SGST or IGST with 15-digit GSTIN and dynamic UPI QR code.
              </p>
            </div>
            <Link
              href="/tax-invoice/new"
              className="inline-flex items-center gap-2 bg-white text-indigo-900 font-bold px-5 py-2.5 rounded-xl text-sm shrink-0"
            >
              <span>Create GST Invoice</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <GuideReferences
            citations={[
              {
                label: "Official GST HSN & SAC Code Lookup Portal",
                url: "https://services.gst.gov.in/services/searchhsnsac",
                source: "Goods and Services Tax Network (GSTN)",
              },
              {
                label: "CBIC GST Tariff & Rate Notifications",
                url: "https://cbic-gst.gov.in/",
                source: "Central Board of Indirect Taxes & Customs",
              },
            ]}
            relatedGuides={[
              { title: "Indian GST Invoice Rules & Format Guide", href: "/guides/gst-invoice-format" },
              { title: "Invoice Genius vs Zoho vs Vyapar", href: "/guides/invoice-genius-vs-zoho-vyapar" },
              { title: "Invoicing & Tax Glossary (40+ Terms)", href: "/guides/invoicing-billing-glossary" },
            ]}
          />
        </article>
      </div>
    </div>
  );
}
