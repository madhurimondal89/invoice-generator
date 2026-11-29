import type { RouteSeoData } from "./seo";

export interface FaqItem {
  q: string;
  a: string;
}

export interface ToolContentSpec {
  h1: string;
  intro: string;
  fields: string[];
  audience: string;
  faqs: FaqItem[];
}

export const TOOL_SPECS: Record<string, ToolContentSpec> = {
  "/invoice/new": {
    h1: "Free Standard Invoice Generator",
    intro:
      "Create and download clean, watermark-free standard invoices in seconds. Customize your brand logo, accent color, line-item taxes, discounts, shipping charges, and instant UPI QR payment links directly in your browser without creating an account.",
    fields: [
      "Business logo, name, address, GSTIN/Tax ID, and contact details",
      "Client billing & shipping addresses",
      "Itemized products or services with quantity, unit price, discount, and tax rate",
      "Multi-currency support (INR, USD, EUR, GBP, BDT, AED, and 160+ currencies)",
      "Dynamic NPCI UPI QR code for instant zero-fee bank settlement",
    ],
    audience: "Freelancers, consultants, agencies, contractors, and small businesses billing domestic or international clients.",
    faqs: [
      {
        q: "Is the standard invoice generator completely free?",
        a: "Yes. You can create, preview, and download unlimited vector PDF invoices without subscriptions, sign-ups, or watermarks.",
      },
      {
        q: "Can I add my own company logo and signature?",
        a: "Yes. Upload your PNG/JPG/SVG logo, choose a custom theme color, and add payment instructions or authorized signatory notes.",
      },
      {
        q: "Are my invoice details stored on your servers?",
        a: "No. In guest mode, all invoice data is processed locally in your browser so your client and financial records stay private.",
      },
    ],
  },
  "/tax-invoice/new": {
    h1: "Free Indian GST Tax Invoice Generator",
    intro:
      "Generate GST-compliant tax invoices formatted for Indian businesses under CGST, SGST, and IGST rules. Add supplier and buyer 15-digit GSTINs, Place of Supply state codes, HSN/SAC codes, and dynamic UPI QR codes for immediate payment.",
    fields: [
      "15-digit Supplier & Recipient GSTIN fields",
      "Place of Supply and State Code selection",
      "HSN (goods) and SAC (services) classification columns",
      "Automatic CGST + SGST (intra-state) or IGST (inter-state) split",
      "Scannable UPI QR payment code matching the exact invoice total",
    ],
    audience: "GST-registered businesses, Indian SaaS companies, agencies, traders, and freelancers crossing the GST threshold.",
    faqs: [
      {
        q: "How do I choose between CGST/SGST and IGST?",
        a: "Use CGST + SGST (split 50/50) when the supplier and buyer are in the same state, and IGST when billing across different Indian states.",
      },
      {
        q: "Does this generator support HSN and SAC codes?",
        a: "Yes. You can enter HSN codes for physical goods and SAC codes for services directly on each line item.",
      },
      {
        q: "Can I export a print-ready A4 GST invoice PDF?",
        a: "Yes. Click Download PDF to export a crisp, vector-quality A4 tax invoice ready for accounting and client filing.",
      },
    ],
  },
  "/proforma-invoice/new": {
    h1: "Free Proforma Invoice Generator",
    intro:
      "Draft professional proforma invoices to share preliminary cost breakdowns, advance payment terms, and shipment details with buyers before issuing a final GST tax invoice or dispatching goods.",
    fields: [
      "Proforma invoice number, issue date, and validity period",
      "Estimated item quantities, unit prices, and projected taxes",
      "Advance deposit or milestone payment instructions",
      "International currency and export shipping notes",
    ],
    audience: "Exporters, importers, agencies, and B2B vendors requesting advance confirmation before fulfillment.",
    faqs: [
      {
        q: "Is a proforma invoice a legal tax demand?",
        a: "No. A proforma invoice is a preliminary good-faith bill issued before supply; a formal Tax Invoice is issued once goods or services are delivered.",
      },
      {
        q: "Can I include a UPI QR code on a proforma invoice?",
        a: "Yes. Adding a UPI ID lets domestic clients pay an advance deposit immediately upon approving the proforma.",
      },
      {
        q: "Does Invoice Genius add any watermark to proforma PDFs?",
        a: "Never. Every exported proforma PDF is 100% watermark-free and ready for client presentation.",
      },
    ],
  },
  "/quote/new": {
    h1: "Free Price Quotation Maker Online",
    intro:
      "Create clear, persuasive price quotations and project proposals for prospective clients. Present itemized deliverables, tax estimates, validity deadlines, and terms of work in a clean PDF layout.",
    fields: [
      "Quotation number, date, and expiration/validity date",
      "Itemized scope of work, rates, and optional discounts",
      "Estimated GST or sales tax totals",
      "Acceptance notes and payment schedule terms",
    ],
    audience: "Web developers, designers, contractors, agencies, and service providers pitching new projects.",
    faqs: [
      {
        q: "What is the difference between a quotation and an invoice?",
        a: "A quotation offers a fixed price before work begins, while an invoice requests payment after milestones or delivery are completed.",
      },
      {
        q: "Can I set an expiration date on my price quote?",
        a: "Yes. Use the due/validity date field to specify how long your quoted pricing remains valid.",
      },
      {
        q: "Can I quote international clients in USD or EUR?",
        a: "Yes. Switch between 160+ world currencies including USD, EUR, GBP, INR, and AED.",
      },
    ],
  },
  "/estimate/new": {
    h1: "Free Project Cost Estimate Maker",
    intro:
      "Build itemized project cost estimates separating labor, materials, and applicable taxes. Help clients budget accurately before signing off on construction, software, or consulting work.",
    fields: [
      "Estimate ID, issue date, and project reference",
      "Material, hourly labor, and milestone line items",
      "Subtotal, tax percentage, and total projected budget",
      "Scope assumptions and revision terms",
    ],
    audience: "Contractors, freelancers, interior designers, and engineering teams preparing budget proposals.",
    faqs: [
      {
        q: "When should I send a cost estimate instead of a fixed quote?",
        a: "Send an estimate when final material quantities or hours may vary slightly during execution.",
      },
      {
        q: "Can I download the cost estimate as a PDF?",
        a: "Yes. Export a clean, formatted PDF immediately with zero sign-up required.",
      },
      {
        q: "Can I customize colors to match my company brand?",
        a: "Yes. Pick from preset or custom hex theme colors and upload your business logo.",
      },
    ],
  },
  "/receipt/new": {
    h1: "Free Payment Receipt Maker Online",
    intro:
      "Issue official payment acknowledgment receipts immediately after receiving funds via UPI, bank transfer, card, or cash. Give customers clean proof of payment with transaction reference numbers.",
    fields: [
      "Receipt number, payment date, and invoice reference",
      "Payer and payee business contact details",
      "Payment method (UPI, NEFT/IMPS, Card, Cash) and transaction ID",
      "Amount received and remaining balance (if partial)",
    ],
    audience: "Retailers, tutors, landlords, freelancers, and service businesses confirming client payments.",
    faqs: [
      {
        q: "When should I issue a payment receipt?",
        a: "Issue a payment receipt right after receiving full or partial payment to provide official proof of settlement.",
      },
      {
        q: "Can I include a UPI or bank transaction reference ID?",
        a: "Yes. Add the UTR, UPI reference, or check number in the notes or document reference fields.",
      },
      {
        q: "Is there any limit on how many receipts I can generate?",
        a: "No. You can generate and download unlimited receipts for free.",
      },
    ],
  },
  "/sales-receipt/new": {
    h1: "Free Sales Receipt Maker Online",
    intro:
      "Generate itemized point-of-sale and retail sales receipts in seconds. Record SKU/item descriptions, quantities, tax breakdowns, and paid-in-full totals for walk-in or online buyers.",
    fields: [
      "Sales receipt number and date of purchase",
      "Store/seller name, address, and GSTIN",
      "Itemized goods sold, unit prices, and tax totals",
      "Payment method confirmation",
    ],
    audience: "Retail shops, D2C sellers, pop-up stores, and local merchants issuing instant buyer receipts.",
    faqs: [
      {
        q: "What is the difference between an invoice and a sales receipt?",
        a: "An invoice requests payment to be made later, whereas a sales receipt confirms goods were paid for at the time of purchase.",
      },
      {
        q: "Can I print sales receipts on standard A4 paper?",
        a: "Yes. All exported PDFs are formatted for crisp printing and digital sharing via WhatsApp or email.",
      },
      {
        q: "Does it calculate GST on retail items automatically?",
        a: "Yes. Enter the tax rate per item or overall to see exact tax and grand totals.",
      },
    ],
  },
  "/cash-receipt/new": {
    h1: "Free Cash Voucher & Receipt Maker",
    intro:
      "Create printable cash payment vouchers and acknowledgment slips for petty cash disbursements, vendor payouts, or in-person cash collections with clear recipient and authorization details.",
    fields: [
      "Voucher/receipt number and transaction date",
      "Paid-to / received-from party details",
      "Purpose of cash payment and itemized amounts",
      "Prepared-by and receiver signature notes",
    ],
    audience: "Office administrators, accountants, small businesses, and field teams tracking cash transactions.",
    faqs: [
      {
        q: "Why use a structured cash receipt instead of handwritten slips?",
        a: "Printed cash vouchers provide clean audit trails, accurate arithmetic, and legible records for bookkeeping.",
      },
      {
        q: "Can I add a signature or authorization line?",
        a: "Yes. Use the notes and terms section to include authorized signatory and receiver acknowledgment lines.",
      },
      {
        q: "Do I need an account to print cash vouchers?",
        a: "No sign-up is needed—open the tool, fill in the details, and export your PDF immediately.",
      },
    ],
  },
  "/purchase-order/new": {
    h1: "Free Purchase Order (PO) Generator",
    intro:
      "Draft formal procurement purchase orders to authorize vendor supply, lock in agreed unit prices, specify delivery addresses, and establish clear net payment terms.",
    fields: [
      "PO number, order date, and expected delivery date",
      "Buyer billing/shipping address and vendor details",
      "Ordered SKUs, quantities, agreed unit rates, and tax",
      "Shipping instructions and net payment terms",
    ],
    audience: "Procurement managers, startups, retail buyers, and operations teams ordering inventory or services.",
    faqs: [
      {
        q: "Who issues a Purchase Order?",
        a: "The buyer issues a Purchase Order to a vendor or supplier to formally authorize a purchase at agreed terms.",
      },
      {
        q: "What details should every PO include?",
        a: "Include a unique PO number, item descriptions, quantities, unit prices, delivery address, and payment terms.",
      },
      {
        q: "Can I customize currency and tax rates on my PO?",
        a: "Yes. Select from 160+ currencies and configure item-level taxes and discounts.",
      },
    ],
  },
  "/credit-note/new": {
    h1: "Free Credit Note Generator Online",
    intro:
      "Issue GST-compliant credit notes for returned goods, post-sale discounts, billing overcharges, or cancelled services. Reference the original invoice number and adjust tax liabilities cleanly.",
    fields: [
      "Credit note number, issue date, and original invoice reference",
      "Supplier and buyer GSTIN/contact details",
      "Returned or adjusted line items with tax reversal",
      "Reason for credit note and adjustment summary",
    ],
    audience: "Businesses, accountants, and SaaS vendors recording refunds, returns, or invoice corrections.",
    faqs: [
      {
        q: "When should a business issue a Credit Note?",
        a: "Issue a credit note when goods are returned, an invoice was overbilled, or a post-invoice discount is granted.",
      },
      {
        q: "Should a credit note reference the original invoice?",
        a: "Yes. Always include the original invoice number and date for clean accounting and GST reconciliation.",
      },
      {
        q: "Is the credit note PDF watermark-free?",
        a: "Yes. All documents exported from Invoice Genius are 100% watermark-free.",
      },
    ],
  },
  "/credit-memo/new": {
    h1: "Free Credit Memo Maker Online",
    intro:
      "Generate professional accounting credit memos to document customer refunds, damaged-goods allowances, or invoice balance reductions cleanly for both buyer and seller ledgers.",
    fields: [
      "Credit memo number, date, and original invoice reference",
      "Customer and vendor details",
      "Credited line items, tax adjustments, and net credit amount",
      "Refund or balance-application notes",
    ],
    audience: "Bookkeepers, B2B suppliers, agencies, and e-commerce teams reconciling customer accounts.",
    faqs: [
      {
        q: "Is a Credit Memo the same as a Credit Note?",
        a: "Yes. Both terms describe an official document reducing the amount a buyer owes against a previously issued invoice.",
      },
      {
        q: "Can I apply multi-currency rates to a credit memo?",
        a: "Yes. Select the exact currency used on the original invoice.",
      },
      {
        q: "Can I download and email the credit memo right away?",
        a: "Yes. Download the vector PDF instantly and attach it to your customer email or WhatsApp.",
      },
    ],
  },
  "/delivery-note/new": {
    h1: "Free Delivery Note & Challan Maker",
    intro:
      "Create official delivery notes and Indian delivery challans to accompany dispatched goods. List item quantities, package counts, transport/vehicle details, and receiver signature blocks.",
    fields: [
      "Delivery note / challan number and dispatch date",
      "Consignor and consignee addresses",
      "Itemized quantities shipped (without needing pricing if internal transfer)",
      "Vehicle number, transporter, and receiver acknowledgment notes",
    ],
    audience: "Warehouses, wholesalers, manufacturers, and logistics teams dispatching physical goods.",
    faqs: [
      {
        q: "What is the purpose of a Delivery Note or Challan?",
        a: "It accompanies physical shipments to verify delivered quantities and capture receiver sign-off upon arrival.",
      },
      {
        q: "Can I include vehicle and transporter details?",
        a: "Yes. Enter transport mode, vehicle number, and LR/AWB reference in the document details or notes.",
      },
      {
        q: "Is it free to print unlimited delivery challans?",
        a: "Yes. Generate and print as many delivery notes as your business needs at zero cost.",
      },
    ],
  },
};

export const GUIDE_FAQS: Record<string, FaqItem[]> = {
  "/guides/gst-invoice-format": [
    {
      q: "What are the mandatory fields on an Indian GST Tax Invoice?",
      a: "A valid GST invoice must include supplier name, address, 15-digit GSTIN, unique sequential invoice number, date, buyer details, HSN/SAC codes, taxable value, CGST/SGST or IGST breakdown, and authorized signature.",
    },
    {
      q: "When should I charge CGST + SGST vs IGST?",
      a: "Charge CGST + SGST (half each) for intra-state sales within the same state, and IGST for inter-state sales across different states or exports.",
    },
    {
      q: "Are HSN codes mandatory on GST invoices?",
      a: "Yes. Businesses with turnover up to ₹5 crore must use 4-digit HSN codes for B2B invoices, while businesses above ₹5 crore must use 6-digit HSN codes.",
    },
  ],
  "/guides/upi-qr-code-invoice": [
    {
      q: "Do UPI QR codes on PDF invoices work across GPay, PhonePe, and Paytm?",
      a: "Yes. Standard NPCI UPI deep-link QR codes (upi://pay?pa=...) are universally scannable by Google Pay, PhonePe, Paytm, BHIM, and all Indian banking apps.",
    },
    {
      q: "Are there any payment gateway fees when clients pay via UPI QR?",
      a: "No. Standard bank-to-bank UPI transfers from customers carry 0% MDR or gateway commission, settling funds directly into your linked bank account.",
    },
    {
      q: "Can the UPI QR code lock in the exact invoice amount?",
      a: "Yes. Invoice Genius encodes the exact grand total (`am`) and invoice reference (`tn`) into the QR code so clients do not mistype the amount.",
    },
  ],
  "/guides/proforma-vs-tax-invoice": [
    {
      q: "Can a buyer claim GST Input Tax Credit (ITC) using a Proforma Invoice?",
      a: "No. Input Tax Credit can only be claimed against a valid GST Tax Invoice, never against a Proforma Invoice or Quotation.",
    },
    {
      q: "When should I send a Quotation vs a Proforma Invoice?",
      a: "Send a Quotation when pitching or negotiating scope. Send a Proforma Invoice once the buyer commits and needs a formal pre-shipment or advance-deposit document.",
    },
    {
      q: "Does a Proforma Invoice need a sequential GST invoice number?",
      a: "No. Keep proforma numbering separate (e.g., PI-001) so your statutory sequential Tax Invoice series (e.g., INV-2026-001) stays audit-clean.",
    },
  ],
  "/guides/freelance-invoice-guide": [
    {
      q: "What payment terms work best for freelancers to avoid late payments?",
      a: "Use specific terms like 'Net 7' or 'Net 15' with a clear calendar due date, and request a 30%–50% upfront deposit before starting larger projects.",
    },
    {
      q: "Should Indian freelancers charge GST to international clients?",
      a: "Exports of services from India are generally zero-rated under GST when backed by a Letter of Undertaking (LUT) and foreign inward remittance (FIRC/e-BRC).",
    },
    {
      q: "How should freelancers handle 10% TDS deductions by Indian clients?",
      a: "Indian corporate clients often deduct 10% TDS under Section 194J on fees above ₹30,000/year. Invoice the full gross amount and track Form 26AS/AIS credits.",
    },
  ],
};

function renderHeader(): string {
  return `<header style="padding: 1.5rem 2rem; border-bottom: 1px solid #e2e8f0; display: flex; justify-content: space-between; align-items: center; max-width: 1200px; margin: 0 auto; flex-wrap: wrap; gap: 1rem;">
        <div style="display: flex; align-items: center; gap: 0.75rem;">
          <img src="/favicon.svg" alt="Invoice Genius Logo" width="32" height="32" />
          <a href="/" style="font-size: 1.25rem; font-weight: 700; color: #0f172a; text-decoration: none;">Invoice Genius</a>
        </div>
        <nav aria-label="Main Navigation" style="display: flex; gap: 1.25rem; flex-wrap: wrap; font-size: 0.95rem;">
          <a href="/templates" style="color: #475569; text-decoration: none;">Templates</a>
          <a href="/tax-invoice/new" style="color: #475569; text-decoration: none;">GST Invoice</a>
          <a href="/quote/new" style="color: #475569; text-decoration: none;">Quotes</a>
          <a href="/guides" style="color: #475569; text-decoration: none;">Guides</a>
          <a href="/about" style="color: #475569; text-decoration: none;">About</a>
          <a href="/contact" style="color: #475569; text-decoration: none;">Contact</a>
        </nav>
      </header>`;
}

function renderFooter(): string {
  return `<footer style="border-top: 1px solid #e2e8f0; padding: 2rem; text-align: center; font-size: 0.9rem; color: #64748b; max-width: 1200px; margin: 0 auto;">
        <div style="display: flex; justify-content: center; gap: 1.5rem; margin-bottom: 0.75rem; flex-wrap: wrap;">
          <a href="/" style="color: #475569; text-decoration: none;">Home</a>
          <a href="/templates" style="color: #475569; text-decoration: none;">Templates</a>
          <a href="/guides" style="color: #475569; text-decoration: none;">Guides</a>
          <a href="/about" style="color: #475569; text-decoration: none;">About</a>
          <a href="/contact" style="color: #475569; text-decoration: none;">Contact</a>
          <a href="/privacy" style="color: #475569; text-decoration: none;">Privacy Policy</a>
          <a href="/terms" style="color: #475569; text-decoration: none;">Terms of Service</a>
        </div>
        <p style="margin: 0;">&copy; 2026 Invoice Genius. Free Online Invoicing &amp; GST Billing Tools.</p>
      </footer>`;
}

function renderFaqSection(faqs: FaqItem[]): string {
  return `<section style="margin-top: 2.5rem; background: #f8fafc; border-radius: 0.75rem; padding: 1.5rem; border: 1px solid #e2e8f0;">
          <h2 style="font-size: 1.4rem; font-weight: 700; margin-top: 0; margin-bottom: 1rem; color: #0f172a;">Frequently Asked Questions</h2>
          ${faqs
            .map(
              (f) => `<article style="margin-bottom: 1rem;">
            <h3 style="font-size: 1.05rem; margin: 0 0 0.25rem; color: #1e293b;">${f.q}</h3>
            <p style="color: #475569; margin: 0; font-size: 0.95rem; line-height: 1.6;">${f.a}</p>
          </article>`,
            )
            .join("\n          ")}
        </section>`;
}

function renderGuideHtml(cleanPath: string): string | null {
  if (cleanPath === "/guides/gst-invoice-format") {
    return `<article>
          <p style="color: #2563eb; font-weight: 600; font-size: 0.9rem; margin-bottom: 0.5rem;">Indian GST Compliance Guide</p>
          <h1 style="font-size: 2.15rem; font-weight: 800; color: #0f172a; margin: 0 0 1rem;">Indian GST Invoice Rules, Formats &amp; HSN/SAC Guide</h1>
          <p style="font-size: 1.05rem; color: #475569; line-height: 1.7; margin-bottom: 1.5rem;">Under the Goods and Services Tax (GST) Act in India, every registered taxpayer supplying taxable goods or services must issue a compliant Tax Invoice. Issuing an incomplete invoice can delay client payments and block your buyer from claiming Input Tax Credit (ITC).</p>

          <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 2rem;">1. Mandatory Fields on an Indian GST Tax Invoice</h2>
          <p style="color: #475569; line-height: 1.7;">Rule 46 of the CGST Rules specifies the essential fields that must appear on every B2B and B2C tax invoice:</p>
          <ul style="color: #334155; line-height: 1.75;">
            <li><strong>Supplier Details:</strong> Legal business name, registered address, and 15-digit GSTIN.</li>
            <li><strong>Unique Invoice Number:</strong> Consecutive serial number (max 16 characters, unique per financial year).</li>
            <li><strong>Date of Issue &amp; Place of Supply:</strong> Exact invoice date, destination state name, and 2-digit State Code (e.g., 27 for Maharashtra, 19 for West Bengal, 29 for Karnataka).</li>
            <li><strong>Recipient Details:</strong> Buyer name, billing/shipping address, and buyer GSTIN (mandatory for B2B ITC claims).</li>
            <li><strong>HSN / SAC Codes:</strong> Harmonized System of Nomenclature (HSN) for physical goods and Services Accounting Code (SAC) for services.</li>
            <li><strong>Taxable Value &amp; GST Split:</strong> Itemized quantity, rate, discount, taxable base, and separate CGST, SGST, or IGST amounts.</li>
          </ul>

          <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 2rem;">2. CGST + SGST vs. IGST: Which Tax Should You Charge?</h2>
          <p style="color: #475569; line-height: 1.7;">Choosing the right tax head depends strictly on your business location versus the Place of Supply:</p>
          <table style="width: 100%; border-collapse: collapse; margin: 1rem 0; font-size: 0.95rem;">
            <thead>
              <tr style="background: #f1f5f9; text-align: left;">
                <th style="padding: 0.75rem; border: 1px solid #cbd5e1;">Transaction Type</th>
                <th style="padding: 0.75rem; border: 1px solid #cbd5e1;">Place of Supply</th>
                <th style="padding: 0.75rem; border: 1px solid #cbd5e1;">Tax Applied (Example: 18% Slab)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Intra-State Supply</td>
                <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Supplier &amp; Buyer in same state</td>
                <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">9% CGST + 9% SGST</td>
              </tr>
              <tr>
                <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Inter-State Supply</td>
                <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Supplier &amp; Buyer in different states</td>
                <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">18% IGST</td>
              </tr>
              <tr>
                <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Export of Services</td>
                <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Client outside India (with LUT)</td>
                <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">0% Zero-Rated Supply</td>
              </tr>
            </tbody>
          </table>

          <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 2rem;">3. HSN Code Digit Requirements by Turnover</h2>
          <p style="color: #475569; line-height: 1.7;">Businesses with aggregate annual turnover up to ₹5 crore must mention at least 4-digit HSN codes on B2B invoices. Businesses exceeding ₹5 crore turnover must display 6-digit HSN codes on both B2B and B2C invoices.</p>
          <p style="margin-top: 1.5rem;"><a href="/tax-invoice/new" style="display: inline-block; background: #2563eb; color: #ffffff; padding: 0.75rem 1.25rem; border-radius: 0.5rem; text-decoration: none; font-weight: 600;">Create a GST Tax Invoice Free &rarr;</a></p>
          ${renderFaqSection(GUIDE_FAQS["/guides/gst-invoice-format"])}
        </article>`;
  }

  if (cleanPath === "/guides/upi-qr-code-invoice") {
    return `<article>
          <p style="color: #2563eb; font-weight: 600; font-size: 0.9rem; margin-bottom: 0.5rem;">Instant Payment Automation</p>
          <h1 style="font-size: 2.15rem; font-weight: 800; color: #0f172a; margin: 0 0 1rem;">How to Add Dynamic UPI QR Codes to PDF Invoices (0% Fees)</h1>
          <p style="font-size: 1.05rem; color: #475569; line-height: 1.7; margin-bottom: 1.5rem;">Waiting weeks for manual NEFT transfers or losing 2%–3% to payment gateway commissions hurts cash flow. Embedding a dynamic NPCI-standard UPI QR code directly inside your PDF invoice lets clients scan and pay from Google Pay, PhonePe, Paytm, or BHIM in under 10 seconds with zero gateway fees.</p>

          <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 2rem;">1. Static vs. Dynamic UPI QR Codes</h2>
          <p style="color: #475569; line-height: 1.7;">A static QR code only holds your UPI ID, forcing the client to type the invoice amount manually. A <strong>dynamic UPI QR code</strong> embeds the exact invoice amount, payee name, and invoice number into the QR payload so mistakes are impossible and reconciliation is automatic.</p>

          <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 2rem;">2. How NPCI UPI Deep-Link Encoding Works</h2>
          <p style="color: #475569; line-height: 1.7;">Every UPI QR code follows the standardized URI format defined by NPCI:</p>
          <pre style="background: #f1f5f9; padding: 1rem; border-radius: 0.5rem; overflow-x: auto; font-size: 0.9rem; color: #0f172a;">upi://pay?pa=yourname@okaxis&amp;pn=BusinessName&amp;am=15000.00&amp;cu=INR&amp;tn=INV-2026-042</pre>
          <ul style="color: #334155; line-height: 1.75;">
            <li><strong>pa:</strong> Your Virtual Payment Address (UPI ID).</li>
            <li><strong>pn:</strong> Registered Payee / Business Name.</li>
            <li><strong>am:</strong> Exact invoice grand total locked for payment.</li>
            <li><strong>tn:</strong> Transaction note containing your Invoice Number.</li>
          </ul>

          <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 2rem;">3. Step-by-Step Setup in Invoice Genius</h2>
          <p style="color: #475569; line-height: 1.7;">Open the <a href="/invoice/new" style="color: #2563eb;">Free Invoice Generator</a>, enter your line items, type your UPI ID in the Payment Settings panel, and download your vector PDF. Your scannable QR code updates live as totals change.</p>
          ${renderFaqSection(GUIDE_FAQS["/guides/upi-qr-code-invoice"])}
        </article>`;
  }

  if (cleanPath === "/guides/proforma-vs-tax-invoice") {
    return `<article>
          <p style="color: #2563eb; font-weight: 600; font-size: 0.9rem; margin-bottom: 0.5rem;">Document Classification Guide</p>
          <h1 style="font-size: 2.15rem; font-weight: 800; color: #0f172a; margin: 0 0 1rem;">Proforma Invoice vs. Tax Invoice vs. Quotation: Key Differences</h1>
          <p style="font-size: 1.05rem; color: #475569; line-height: 1.7; margin-bottom: 1.5rem;">Sending a Tax Invoice too early creates unwanted GST liabilities before payment arrives, while sending a Quotation when a buyer needs import/advance paperwork slows down onboarding. Understanding the legal and accounting differences protects your cash flow.</p>

          <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 2rem;">Side-by-Side Comparison Matrix</h2>
          <table style="width: 100%; border-collapse: collapse; margin: 1rem 0; font-size: 0.95rem;">
            <thead>
              <tr style="background: #f1f5f9; text-align: left;">
                <th style="padding: 0.75rem; border: 1px solid #cbd5e1;">Attribute</th>
                <th style="padding: 0.75rem; border: 1px solid #cbd5e1;">Quotation</th>
                <th style="padding: 0.75rem; border: 1px solid #cbd5e1;">Proforma Invoice</th>
                <th style="padding: 0.75rem; border: 1px solid #cbd5e1;">Tax Invoice</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="padding: 0.75rem; border: 1px solid #cbd5e1;"><strong>When Issued</strong></td>
                <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Before deal approval (pitch stage)</td>
                <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">After order confirmation, before delivery</td>
                <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Upon supply/delivery of goods or services</td>
              </tr>
              <tr>
                <td style="padding: 0.75rem; border: 1px solid #cbd5e1;"><strong>Accounting Entry</strong></td>
                <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">No ledger entry</td>
                <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">No revenue or tax entry</td>
                <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Mandatory revenue &amp; GST liability entry</td>
              </tr>
              <tr>
                <td style="padding: 0.75rem; border: 1px solid #cbd5e1;"><strong>GST Input Credit (ITC)</strong></td>
                <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Not valid</td>
                <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Not valid</td>
                <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Valid for buyer ITC claim</td>
              </tr>
            </tbody>
          </table>

          <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 2rem;">Which Document Generator Should You Use?</h2>
          <p style="color: #475569; line-height: 1.7;">Use our <a href="/quote/new" style="color: #2563eb;">Quote Maker</a> for initial proposals, our <a href="/proforma-invoice/new" style="color: #2563eb;">Proforma Invoice Generator</a> for advance deposits or customs clearance, and our <a href="/tax-invoice/new" style="color: #2563eb;">GST Tax Invoice Generator</a> for final billing.</p>
          ${renderFaqSection(GUIDE_FAQS["/guides/proforma-vs-tax-invoice"])}
        </article>`;
  }

  if (cleanPath === "/guides/freelance-invoice-guide") {
    return `<article>
          <p style="color: #2563eb; font-weight: 600; font-size: 0.9rem; margin-bottom: 0.5rem;">Freelancer Billing Playbook</p>
          <h1 style="font-size: 2.15rem; font-weight: 800; color: #0f172a; margin: 0 0 1rem;">Freelance Invoicing Guide: Templates, Payment Terms &amp; Tips</h1>
          <p style="font-size: 1.05rem; color: #475569; line-height: 1.7; margin-bottom: 1.5rem;">Clear, professional invoicing is the fastest way for independent developers, designers, writers, and consultants to get paid on time without awkward follow-ups. Here is everything Indian and global freelancers need on every invoice.</p>

          <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 2rem;">1. Essential Elements of a Freelance Invoice</h2>
          <ul style="color: #334155; line-height: 1.75;">
            <li><strong>Clear Header &amp; Contact Details:</strong> Full name or studio name, PAN (for Indian clients), email, and address.</li>
            <li><strong>Itemized Deliverables:</strong> Break work into concrete milestones or hourly logs rather than vague one-line descriptions.</li>
            <li><strong>Specific Due Date:</strong> Replace vague "Due upon receipt" wording with a concrete calendar date (e.g., Net 7 or Net 15).</li>
            <li><strong>Frictionless Payment Links:</strong> Include an instant UPI QR code for Indian clients, or SWIFT/WISE/ACH bank details for international USD/EUR transfers.</li>
          </ul>

          <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 2rem;">2. Handling TDS (Section 194J) &amp; International Exports</h2>
          <p style="color: #475569; line-height: 1.7;">When billing Indian companies for professional services exceeding ₹30,000 in a financial year, clients typically deduct 10% TDS under Section 194J—always invoice the full 100% amount and reconcile TDS via Form 26AS. For international clients outside India, bill in USD/EUR/GBP and retain FIRC/e-BRC remittance proofs for zero-rated GST export compliance.</p>

          <p style="margin-top: 1.5rem;"><a href="/invoice/new" style="display: inline-block; background: #2563eb; color: #ffffff; padding: 0.75rem 1.25rem; border-radius: 0.5rem; text-decoration: none; font-weight: 600;">Generate Your Freelance Invoice Free &rarr;</a></p>
          ${renderFaqSection(GUIDE_FAQS["/guides/freelance-invoice-guide"])}
        </article>`;
  }

  return null;
}

export function generateSubpageFallback(cleanPath: string, seo: RouteSeoData): string {
  const header = renderHeader();
  const footer = renderFooter();
  let mainHtml = "";

  // 1. Individual Guides
  const guideHtml = renderGuideHtml(cleanPath);
  if (guideHtml) {
    mainHtml = guideHtml;
  } else if (cleanPath === "/guides") {
    mainHtml = `<h1 style="font-size: 2.15rem; font-weight: 800; color: #0f172a; margin-bottom: 1rem;">Invoicing &amp; GST Compliance Guides</h1>
        <p style="font-size: 1.05rem; color: #475569; line-height: 1.7; margin-bottom: 2rem;">Practical, step-by-step billing handbooks for freelancers, startups, and Indian businesses covering GST formatting, UPI QR settlements, proforma invoices, and international client billing.</p>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.25rem;">
          <article style="border: 1px solid #e2e8f0; border-radius: 0.5rem; padding: 1.25rem; background: #f8fafc;">
            <h2 style="margin-top: 0; font-size: 1.2rem;"><a href="/guides/gst-invoice-format" style="color: #2563eb; text-decoration: none;">Indian GST Invoice Rules &amp; HSN Guide</a></h2>
            <p style="color: #475569; margin: 0; font-size: 0.95rem;">Complete breakdown of mandatory GSTIN fields, CGST/SGST vs IGST rules, and HSN/SAC codes.</p>
          </article>
          <article style="border: 1px solid #e2e8f0; border-radius: 0.5rem; padding: 1.25rem; background: #f8fafc;">
            <h2 style="margin-top: 0; font-size: 1.2rem;"><a href="/guides/upi-qr-code-invoice" style="color: #2563eb; text-decoration: none;">How to Add UPI QR Codes to Invoices</a></h2>
            <p style="color: #475569; margin: 0; font-size: 0.95rem;">Embed dynamic NPCI UPI QR codes on PDF invoices for zero-fee instant bank settlement.</p>
          </article>
          <article style="border: 1px solid #e2e8f0; border-radius: 0.5rem; padding: 1.25rem; background: #f8fafc;">
            <h2 style="margin-top: 0; font-size: 1.2rem;"><a href="/guides/proforma-vs-tax-invoice" style="color: #2563eb; text-decoration: none;">Proforma vs Tax Invoice vs Quotation</a></h2>
            <p style="color: #475569; margin: 0; font-size: 0.95rem;">Comparison matrix explaining when to issue quotes, proformas, and final tax invoices.</p>
          </article>
          <article style="border: 1px solid #e2e8f0; border-radius: 0.5rem; padding: 1.25rem; background: #f8fafc;">
            <h2 style="margin-top: 0; font-size: 1.2rem;"><a href="/guides/freelance-invoice-guide" style="color: #2563eb; text-decoration: none;">Freelance Invoicing Guide &amp; Payment Terms</a></h2>
            <p style="color: #475569; margin: 0; font-size: 0.95rem;">Draft Net-7/15 terms, handle TDS Section 194J, and bill international clients cleanly.</p>
          </article>
        </div>`;
  } else if (cleanPath === "/templates") {
    const templates = [
      { name: "GST Tax Invoice Template", href: "/tax-invoice/new", desc: "Built for Indian GST-registered sellers with GSTIN, HSN/SAC, and CGST/SGST/IGST columns." },
      { name: "Freelancer & Independent Contractor", href: "/invoice/new", desc: "Clean milestone and hourly billing template with Net payment terms and UPI QR." },
      { name: "SaaS & Software Agency", href: "/invoice/new", desc: "Modern recurring software subscription and retainer invoice layout." },
      { name: "Consulting & Advisory", href: "/invoice/new", desc: "Executive billing layout for strategy, legal, and management consultants." },
      { name: "Retail & E-Commerce Sales Receipt", href: "/sales-receipt/new", desc: "Itemized point-of-sale receipt template for physical goods and D2C orders." },
      { name: "Project Quotation & Commercial Bid", href: "/quote/new", desc: "Pre-project cost proposal with validity date and itemized deliverables." },
      { name: "Proforma Export Invoice", href: "/proforma-invoice/new", desc: "Preliminary invoice for advance deposits and international trade shipments." },
      { name: "Purchase Order (Procurement)", href: "/purchase-order/new", desc: "Official vendor procurement order with delivery schedule and net terms." },
      { name: "Delivery Note & Dispatch Challan", href: "/delivery-note/new", desc: "Warehouse dispatch challan with item quantities and receiver signature." },
      { name: "Credit Note / Credit Memo", href: "/credit-note/new", desc: "Accounting adjustment note for returns, discounts, and billing corrections." },
    ];
    mainHtml = `<h1 style="font-size: 2.15rem; font-weight: 800; color: #0f172a; margin-bottom: 1rem;">Curated Invoice Templates Gallery</h1>
        <p style="font-size: 1.05rem; color: #475569; line-height: 1.7; margin-bottom: 2rem;">Browse 13+ industry-tested billing templates designed for Indian and international businesses. Every template exports as a crisp vector PDF with zero watermarks.</p>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.25rem;">
          ${templates
            .map(
              (t) => `<article style="border: 1px solid #e2e8f0; border-radius: 0.5rem; padding: 1.25rem; background: #f8fafc;">
            <h2 style="margin-top: 0; font-size: 1.15rem;"><a href="${t.href}" style="color: #2563eb; text-decoration: none;">${t.name}</a></h2>
            <p style="color: #475569; margin: 0; font-size: 0.95rem;">${t.desc}</p>
          </article>`,
            )
            .join("\n          ")}
        </div>`;
  } else if (cleanPath === "/about") {
    mainHtml = `<h1 style="font-size: 2.15rem; font-weight: 800; color: #0f172a; margin-bottom: 1rem;">About Invoice Genius</h1>
        <p style="font-size: 1.05rem; color: #475569; line-height: 1.7; margin-bottom: 1.5rem;">Invoice Genius is a free, privacy-first online billing and GST invoicing platform built for freelancers, startups, agencies, and small businesses across India and worldwide.</p>
        <h2 style="font-size: 1.45rem; color: #0f172a;">Our Mission: Accessible, Watermark-Free Billing</h2>
        <p style="color: #475569; line-height: 1.7;">Small business owners shouldn't have to pay monthly subscriptions or accept intrusive watermarks just to send a clean PDF invoice. Invoice Genius provides 12+ document generators—including GST Tax Invoices, Quotes, Receipts, Purchase Orders, Credit Notes, and Delivery Challans—at zero cost.</p>
        <h2 style="font-size: 1.45rem; color: #0f172a;">Built for Speed &amp; Privacy</h2>
        <p style="color: #475569; line-height: 1.7;">Documents are rendered client-side in your browser with instant vector PDF export and dynamic NPCI UPI QR code generation so your client and financial records stay under your control.</p>`;
  } else if (cleanPath === "/contact") {
    mainHtml = `<h1 style="font-size: 2.15rem; font-weight: 800; color: #0f172a; margin-bottom: 1rem;">Contact &amp; Support</h1>
        <p style="font-size: 1.05rem; color: #475569; line-height: 1.7; margin-bottom: 1.5rem;">Have a question about GST templates, UPI QR codes, feature requests, or bug reports? Reach out to the Invoice Genius support team.</p>
        <div style="border: 1px solid #e2e8f0; border-radius: 0.5rem; padding: 1.5rem; background: #f8fafc;">
          <h2 style="margin-top: 0; font-size: 1.25rem; color: #0f172a;">Support Channels</h2>
          <p style="color: #475569; margin-bottom: 0.5rem;"><strong>Email:</strong> support@invoicegenius.in</p>
          <p style="color: #475569; margin-bottom: 0.5rem;"><strong>Response Time:</strong> Typically within 24–48 business hours.</p>
          <p style="color: #475569; margin: 0;">You can also submit an inquiry directly through the interactive contact form on this page.</p>
        </div>`;
  } else if (cleanPath === "/privacy") {
    mainHtml = `<h1 style="font-size: 2.15rem; font-weight: 800; color: #0f172a; margin-bottom: 1rem;">Privacy Policy</h1>
        <p style="font-size: 1.05rem; color: #475569; line-height: 1.7; margin-bottom: 1.5rem;">Your financial privacy matters. This Privacy Policy explains how Invoice Genius handles data when you create invoices, quotes, and receipts on invoicegenius.in.</p>
        <h2 style="font-size: 1.35rem; color: #0f172a;">1. Client-Side Guest Mode &amp; Local Processing</h2>
        <p style="color: #475569; line-height: 1.7;">When you use Invoice Genius without signing in, your company details, client names, line items, and UPI IDs remain in your browser's local storage and are never uploaded or sold to third parties.</p>
        <h2 style="font-size: 1.35rem; color: #0f172a;">2. Optional Account Storage &amp; Contact Inquiries</h2>
        <p style="color: #475569; line-height: 1.7;">If you choose to save documents to an authenticated dashboard or submit a support message via our contact form, we store only the necessary fields to deliver that service.</p>
        <h2 style="font-size: 1.35rem; color: #0f172a;">3. Zero Data Selling &amp; User Control</h2>
        <p style="color: #475569; line-height: 1.7;">We never sell, rent, or trade user billing data. You may clear browser storage or request deletion of stored records at any time by contacting support@invoicegenius.in.</p>`;
  } else if (cleanPath === "/terms") {
    mainHtml = `<h1 style="font-size: 2.15rem; font-weight: 800; color: #0f172a; margin-bottom: 1rem;">Terms of Service</h1>
        <p style="font-size: 1.05rem; color: #475569; line-height: 1.7; margin-bottom: 1.5rem;">By accessing and using Invoice Genius (https://invoicegenius.in), you agree to the following Terms of Service.</p>
        <h2 style="font-size: 1.35rem; color: #0f172a;">1. Permitted Use</h2>
        <p style="color: #475569; line-height: 1.7;">Invoice Genius provides free online templates and PDF generators for legitimate business invoicing, quotations, receipts, and accounting documentation. You may not use the platform for fraudulent billing or unlawful activity.</p>
        <h2 style="font-size: 1.35rem; color: #0f172a;">2. Accuracy &amp; Tax Compliance Responsibility</h2>
        <p style="color: #475569; line-height: 1.7;">While our tools assist with GST, CGST/SGST, IGST, and multi-currency calculations, users are responsible for verifying tax rates, HSN/SAC codes, and statutory filings with a qualified accountant.</p>
        <h2 style="font-size: 1.35rem; color: #0f172a;">3. Service Availability</h2>
        <p style="color: #475569; line-height: 1.7;">The core billing tools are provided free of charge on an "as-is" basis without warranty of uninterrupted uptime.</p>`;
  } else if (TOOL_SPECS[cleanPath]) {
    const spec = TOOL_SPECS[cleanPath];
    mainHtml = `<h1 style="font-size: 2.15rem; font-weight: 800; color: #0f172a; margin-bottom: 1rem;">${spec.h1}</h1>
        <p style="font-size: 1.05rem; color: #475569; line-height: 1.7; margin-bottom: 1.5rem;">${spec.intro}</p>
        <h2 style="font-size: 1.35rem; color: #0f172a;">Key Fields Included</h2>
        <ul style="color: #334155; line-height: 1.75;">
          ${spec.fields.map((f) => `<li>${f}</li>`).join("\n          ")}
        </ul>
        <h2 style="font-size: 1.35rem; color: #0f172a;">Who This Tool Is Built For</h2>
        <p style="color: #475569; line-height: 1.7;">${spec.audience}</p>
        <p style="margin-top: 1.25rem; color: #475569;">Related tools: <a href="/tax-invoice/new" style="color: #2563eb;">GST Tax Invoice</a> &middot; <a href="/quote/new" style="color: #2563eb;">Price Quote</a> &middot; <a href="/receipt/new" style="color: #2563eb;">Payment Receipt</a> &middot; <a href="/templates" style="color: #2563eb;">All Templates</a></p>
        ${renderFaqSection(spec.faqs)}`;
  } else if (seo.isNotFound) {
    mainHtml = `<h1 style="font-size: 2.15rem; font-weight: 800; color: #0f172a; margin-bottom: 1rem;">404 — Page Not Found</h1>
        <p style="font-size: 1.05rem; color: #475569; line-height: 1.7; margin-bottom: 1.5rem;">The page you requested does not exist or may have moved. Choose one of our free invoicing tools below:</p>
        <p><a href="/" style="color: #2563eb; font-weight: 600;">Go to Homepage</a> &middot; <a href="/templates" style="color: #2563eb; font-weight: 600;">Browse Templates</a> &middot; <a href="/guides" style="color: #2563eb; font-weight: 600;">Read Invoicing Guides</a></p>`;
  } else {
    mainHtml = `<h1 style="font-size: 2.15rem; font-weight: 800; color: #0f172a; margin-bottom: 1rem;">${seo.title.split(" | ")[0]}</h1>
        <p style="font-size: 1.05rem; color: #475569; line-height: 1.7; margin-bottom: 1.5rem;">${seo.description}</p>
        <p><a href="/templates" style="color: #2563eb; font-weight: 600;">Browse All Templates</a> &middot; <a href="/invoice/new" style="color: #2563eb; font-weight: 600;">Create Free Invoice</a></p>`;
  }

  return `${header}
      <main style="max-width: 1000px; margin: 0 auto; padding: 2.5rem 2rem; font-family: system-ui, -apple-system, sans-serif; color: #1e293b;">
        ${mainHtml}
      </main>
      ${footer}`;
}
