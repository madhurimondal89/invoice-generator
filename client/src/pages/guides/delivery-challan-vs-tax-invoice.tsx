import { Link } from "wouter";
import { useSEO } from "@/hooks/useSEO";
import { GuideReferences } from "@/components/guide-references";
import { Truck, ArrowRight, CheckCircle2, Calendar, Clock } from "lucide-react";

export default function DeliveryChallanVsTaxInvoice() {
  useSEO({
    title: "Delivery Challan vs Tax Invoice (CGST Rule 55 Guide) | Invoice Genius",
    description:
      "When to issue a Delivery Challan instead of a GST Tax Invoice under CGST Rule 55—job work, branch stock transfers, and goods on approval.",
    canonical: "https://invoicegenius.in/guides/delivery-challan-vs-tax-invoice",
  });

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span>/</span>
          <Link href="/guides" className="hover:text-blue-600">Guides</Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold">Delivery Challan vs Tax Invoice</span>
        </nav>

        <div className="space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold">
            <Truck className="w-3.5 h-3.5" />
            <span>Logistics &amp; Dispatch Compliance</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Delivery Challan vs Tax Invoice: When to Issue Each Under CGST Rule 55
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
          <section className="bg-amber-50 border-l-4 border-amber-600 p-5 rounded-r-xl not-prose">
            <h2 className="text-base font-bold text-slate-900 mb-1.5">Quick Answer</h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Issue a <strong>GST Tax Invoice</strong> when selling goods outright to a buyer. Issue a{" "}
              <strong>Delivery Challan (Delivery Note)</strong> under CGST Rule 55 when transporting goods without
              an immediate sale—such as job work, stock transfers between branches under the same PAN, goods sent
              on approval, or partial liquid-gas deliveries.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-slate-900">Mandatory Details on a Delivery Challan</h2>
            <ul className="space-y-2 list-none pl-0">
              {[
                "Date and serially numbered Delivery Challan number (max 16 characters)",
                "Consignor and Consignee Name, Address, and GSTIN (if registered)",
                "HSN Code, Quantity, Taxable Value, and Tax Rate (if applicable for E-Way Bill)",
                "Vehicle number, Transporter / LR reference, and Receiver Proof-of-Delivery (POD) signature",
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
              <h3 className="text-xl font-bold">Print a Delivery Note / Challan Free</h3>
              <p className="text-slate-300 text-sm mt-1">
                Includes consignee shipping address, item counts, and receiver signature block.
              </p>
            </div>
            <Link
              href="/delivery-note/new"
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-bold px-5 py-2.5 rounded-xl text-sm shrink-0"
            >
              <span>Create Delivery Note</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <GuideReferences
            citations={[
              {
                label: "CGST Rule 55 — Transportation of Goods Without Issue of Invoice",
                url: "https://cbic-gst.gov.in/",
                source: "Central Board of Indirect Taxes & Customs",
              },
              {
                label: "E-Way Bill & Challan Portal",
                url: "https://ewaybillgst.gov.in/",
                source: "NIC / GSTN India",
              },
            ]}
            relatedGuides={[
              { title: "Indian GST Invoice Rules & Format Guide", href: "/guides/gst-invoice-format" },
              { title: "Purchase Order vs Invoice Workflow", href: "/guides/purchase-order-vs-invoice" },
              { title: "Proforma Invoice vs Tax Invoice vs Quotation", href: "/guides/proforma-vs-tax-invoice" },
            ]}
          />
        </article>
      </div>
    </div>
  );
}
