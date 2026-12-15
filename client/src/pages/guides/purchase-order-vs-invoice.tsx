import { Link } from "wouter";
import { useSEO } from "@/hooks/useSEO";
import { GuideReferences } from "@/components/guide-references";
import { ClipboardCheck, ArrowRight, Calendar, Clock } from "lucide-react";

export default function PurchaseOrderVsInvoice() {
  useSEO({
    title: "Purchase Order (PO) vs Invoice: Complete B2B Guide | Invoice Genius",
    description:
      "Understand the difference between a Purchase Order (issued by the buyer) and a Commercial Invoice (issued by the seller), plus how 3-way matching works.",
    canonical: "https://invoicegenius.in/guides/purchase-order-vs-invoice",
  });

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span>/</span>
          <Link href="/guides" className="hover:text-blue-600">Guides</Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold">Purchase Order vs Invoice</span>
        </nav>

        <div className="space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-xs font-semibold">
            <ClipboardCheck className="w-3.5 h-3.5" />
            <span>B2B Procurement Workflow</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Purchase Order (PO) vs Invoice: How B2B Procurement &amp; 3-Way Matching Work
          </h1>
          <div className="flex items-center gap-4 text-xs text-slate-500 pb-4 border-b border-slate-200">
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> 5 min read</span>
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
          <section className="bg-teal-50 border-l-4 border-teal-600 p-5 rounded-r-xl not-prose">
            <h2 className="text-base font-bold text-slate-900 mb-1.5">Quick Answer</h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              A <strong>Purchase Order (PO)</strong> is created by the <strong>buyer</strong> to formally order
              goods or services at agreed prices. An <strong>Invoice</strong> is created by the{" "}
              <strong>seller</strong> after delivery to request payment. Once the seller accepts the PO, it
              becomes a legally binding contract.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">Side-by-Side Comparison</h2>
            <div className="overflow-x-auto bg-white rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200 text-slate-900">
                    <th className="p-3 font-bold">Attribute</th>
                    <th className="p-3 font-bold">Purchase Order (PO)</th>
                    <th className="p-3 font-bold">Commercial / Tax Invoice</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr><td className="p-3 font-semibold">Issued By</td><td className="p-3">Buyer / Procurement Team</td><td className="p-3">Seller / Vendor</td></tr>
                  <tr><td className="p-3 font-semibold">Timing</td><td className="p-3">Before delivery (order confirmation)</td><td className="p-3">Upon or after delivery</td></tr>
                  <tr><td className="p-3 font-semibold">Purpose</td><td className="p-3">Authorize purchase &amp; lock price</td><td className="p-3">Request payment &amp; record tax</td></tr>
                  <tr><td className="p-3 font-semibold">Cross-Reference</td><td className="p-3">Unique PO Number</td><td className="p-3">Quotes the buyer&apos;s PO Number</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <div className="bg-teal-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 not-prose">
            <div>
              <h3 className="text-xl font-bold">Generate a Purchase Order Free</h3>
              <p className="text-teal-200 text-sm mt-1">
                Add vendor details, delivery address, PO number, and itemized pricing in seconds.
              </p>
            </div>
            <Link
              href="/purchase-order/new"
              className="inline-flex items-center gap-2 bg-white text-teal-900 font-bold px-5 py-2.5 rounded-xl text-sm shrink-0"
            >
              <span>Create Purchase Order</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <GuideReferences
            citations={[
              {
                label: "Indian Contract Act & Commercial Purchase Orders",
                url: "https://legislative.gov.in/",
                source: "Ministry of Law and Justice, India",
              },
              {
                label: "GST Tax Invoice & ITC Verification",
                url: "https://www.gst.gov.in/",
                source: "Goods and Services Tax Network (GSTN)",
              },
            ]}
            relatedGuides={[
              { title: "Delivery Challan vs Tax Invoice", href: "/guides/delivery-challan-vs-tax-invoice" },
              { title: "Proforma Invoice vs Tax Invoice vs Quotation", href: "/guides/proforma-vs-tax-invoice" },
              { title: "Invoicing & Billing Glossary", href: "/guides/invoicing-billing-glossary" },
            ]}
          />
        </article>
      </div>
    </div>
  );
}
