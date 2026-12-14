import { Link } from "wouter";
import { useSEO } from "@/hooks/useSEO";
import { GuideReferences } from "@/components/guide-references";
import { BookOpen, Calendar, Clock } from "lucide-react";

const GLOSSARY_TERMS = [
  { term: "Accounts Payable (AP)", def: "Money a business owes to its vendors or suppliers for goods and services purchased on credit." },
  { term: "Accounts Receivable (AR)", def: "Outstanding money owed to your business by customers for issued invoices." },
  { term: "Cash Memo / Hand Bill", def: "A paper or printable counter receipt used in cash sales, often pre-printed with company header and filled out by hand." },
  { term: "CGST (Central GST)", def: "Central component of Goods and Services Tax levied on intra-state (same-state) supplies in India, equal to half the total GST rate." },
  { term: "Credit Note (Credit Memo)", def: "An accounting document issued by a seller to reduce or cancel the amount owed on a previously issued invoice due to returns or overbilling." },
  { term: "Delivery Challan (Delivery Note)", def: "A dispatch document accompanying physical goods during transit when a tax invoice is not issued at the time of movement (CGST Rule 55)." },
  { term: "Due Date (Net 7 / Net 15 / Net 30)", def: "The calendar deadline by which the buyer must pay the invoice. 'Net 15' means payment is due within 15 days of the issue date." },
  { term: "E-Invoice (IRN)", def: "Electronic invoice authenticated by the GST Invoice Registration Portal (IRP) with a unique Invoice Reference Number (IRN) and QR code for eligible B2B taxpayers." },
  { term: "Estimate / Quotation", def: "A non-binding price proposal shared with a prospect before work begins or an order is confirmed." },
  { term: "FIRC / e-BRC", def: "Foreign Inward Remittance Certificate or Electronic Bank Realisation Certificate proving foreign currency export proceeds were received in India." },
  { term: "GSTIN", def: "15-digit Goods and Services Tax Identification Number assigned to every GST-registered business in India, containing the 2-digit state code and 10-digit PAN." },
  { term: "HSN Code", def: "Harmonized System of Nomenclature — a 4 to 8 digit international product classification code mandatory on Indian GST invoices for goods." },
  { term: "IGST (Integrated GST)", def: "Single integrated GST levied on inter-state supplies (between two different Indian states) and imports/exports." },
  { term: "Input Tax Credit (ITC)", def: "Credit a GST-registered buyer can claim for the GST paid on business purchases, offsetting their output GST liability." },
  { term: "LUT (Letter of Undertaking)", def: "Form GST RFD-11 filed by exporters allowing zero-rated export of services or goods without paying IGST upfront." },
  { term: "NPCI UPI QR", def: "Standardized scannable QR code format defined by the National Payments Corporation of India allowing instant 0%-fee bank transfers via GPay, PhonePe, or Paytm." },
  { term: "Place of Supply", def: "The destination state or country of a transaction under GST law, determining whether CGST+SGST or IGST applies." },
  { term: "Proforma Invoice", def: "A preliminary bill sent before shipment or service delivery showing estimated costs; it does not create an accounting or tax liability." },
  { term: "Purchase Order (PO)", def: "A formal commercial order issued by a buyer to a seller specifying item quantities, agreed prices, and delivery terms." },
  { term: "Reverse Charge Mechanism (RCM)", def: "A GST rule where the recipient of goods or services, rather than the supplier, is liable to pay the tax directly to the government." },
  { term: "SAC Code", def: "Services Accounting Code — a 6-digit code starting with 99 used to classify services on Indian GST invoices (e.g., 998314 for IT consulting)." },
  { term: "SGST (State GST)", def: "State component of GST levied on intra-state supplies, equal to the CGST portion." },
  { term: "TDS (Tax Deducted at Source)", def: "Income tax deducted by corporate Indian clients (commonly 10% under Section 194J for professionals) before paying a vendor invoice." },
  { term: "Tax Invoice", def: "The legally binding commercial bill issued by a GST-registered supplier to collect payment and enable the buyer to claim Input Tax Credit." },
];

export default function InvoicingBillingGlossary() {
  useSEO({
    title: "Invoicing, GST & Billing Glossary (Key Terms Explained) | Invoice Genius",
    description:
      "Plain-English glossary of invoicing, GST, UPI QR, proforma, credit note, HSN/SAC, and accounting terms for freelancers and small business owners.",
    canonical: "https://invoicegenius.in/guides/invoicing-billing-glossary",
  });

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span>/</span>
          <Link href="/guides" className="hover:text-blue-600">Guides</Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold">Invoicing &amp; Billing Glossary</span>
        </nav>

        <div className="space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Billing &amp; Tax Dictionary</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Invoicing, GST &amp; Business Billing Glossary (A–Z)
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

        <article className="space-y-8 text-slate-700 leading-relaxed">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {GLOSSARY_TERMS.map((item) => (
              <div key={item.term} className="bg-white rounded-xl border border-slate-200 p-5 space-y-1.5">
                <h2 className="text-base font-bold text-slate-900">{item.term}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{item.def}</p>
              </div>
            ))}
          </div>

          <GuideReferences
            citations={[
              {
                label: "Central Goods and Services Tax (CGST) Act Definitions",
                url: "https://cbic-gst.gov.in/",
                source: "CBIC Government of India",
              },
              {
                label: "Income Tax India — TDS Provisions",
                url: "https://www.incometax.gov.in/",
                source: "Income Tax Department",
              },
            ]}
            relatedGuides={[
              { title: "Indian GST Invoice Rules & Format Guide", href: "/guides/gst-invoice-format" },
              { title: "Proforma Invoice vs Tax Invoice vs Quotation", href: "/guides/proforma-vs-tax-invoice" },
              { title: "GST Rate & HSN/SAC Quick Reference", href: "/guides/gst-rate-hsn-code-guide" },
            ]}
          />
        </article>
      </div>
    </div>
  );
}
