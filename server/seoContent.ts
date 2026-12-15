import type { RouteSeoData } from "./seo";

export interface FaqItem {
  q: string;
  a: string;
}

export interface HowToStepSpec {
  name: string;
  text: string;
}

export interface ToolExampleSpec {
  title: string;
  scenario: string;
  breakdown: string;
}

export interface ToolContentSpec {
  h1: string;
  intro: string;
  fields: string[];
  steps: HowToStepSpec[];
  example: ToolExampleSpec;
  tips: string[];
  audience: string;
  faqs: FaqItem[];
}

export const TOOL_SPECS: Record<string, ToolContentSpec> = {
  "/invoice/new": {
    h1: "Free Standard Invoice Generator",
    intro:
      "Create and download clean, watermark-free standard invoices in seconds. Customize your brand logo, accent color, line-item taxes, discounts, shipping charges, and instant UPI QR payment links directly in your browser without creating an account or paying monthly fees.",
    fields: [
      "Business logo, legal name, address, GSTIN/Tax ID, and contact details",
      "Client billing and shipping addresses with optional tax registration number",
      "Itemized products or services with quantity, unit price, discount, and tax rate",
      "Multi-currency support (INR, USD, EUR, GBP, BDT, AED, and 160+ currencies)",
      "Dynamic NPCI UPI QR code for instant zero-fee bank settlement",
    ],
    steps: [
      {
        name: "Enter Seller & Client Details",
        text: "Add your business name, logo, address, and contact email on the left, then enter your client's billing name and address.",
      },
      {
        name: "Set Invoice Number & Due Date",
        text: "Assign a unique sequential invoice number (such as INV-2026-042), issue date, currency, and clear Net 7 or Net 15 payment due date.",
      },
      {
        name: "Add Line Items, Discounts & Taxes",
        text: "List each deliverable or product with quantity and unit rate. Applicable subtotals, discounts, and tax percentages calculate automatically.",
      },
      {
        name: "Attach UPI QR & Download Vector PDF",
        text: "Enter your UPI ID or bank transfer details in the payment section, preview the layout, and click Download PDF for an instant watermark-free A4 file.",
      },
    ],
    example: {
      title: "Sample Freelance Web Development Invoice",
      scenario:
        "A freelance developer in Bengaluru bills a SaaS startup for a 3-week frontend sprint under Net 7 payment terms.",
      breakdown:
        "Invoice #INV-2026-018 | Item 1: React Dashboard UI (40 hrs @ ₹1,500/hr = ₹60,000) | Item 2: API Integration & Testing (Fixed = ₹20,000) | Subtotal: ₹80,000 | Discount: ₹0 | Total Due: ₹80,000 with embedded NPCI UPI QR code.",
    },
    tips: [
      "Always use a sequential invoice numbering system per financial year to keep bookkeeping audit-ready.",
      "Replace vague wording like 'Due upon receipt' with an exact calendar due date (Net 7 or Net 15) to speed up payouts.",
      "Break work into clear itemized deliverables rather than one lump-sum line item so finance teams approve faster.",
    ],
    audience:
      "Freelancers, consultants, agencies, contractors, and small businesses billing domestic or international clients.",
    faqs: [
      {
        q: "Is the standard invoice generator completely free?",
        a: "Yes. You can create, preview, and download unlimited vector PDF invoices without subscriptions, sign-ups, or watermarks.",
      },
      {
        q: "Can I add my own company logo and signature?",
        a: "Yes. Upload your PNG, JPG, or SVG logo, choose a custom theme color, and add payment instructions or authorized signatory notes.",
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
      "Generate GST-compliant tax invoices formatted for Indian businesses under CGST, SGST, and IGST rules. Add supplier and buyer 15-digit GSTINs, Place of Supply state codes, HSN/SAC codes, and dynamic UPI QR codes for immediate zero-fee bank settlement.",
    fields: [
      "15-digit Supplier and Recipient GSTIN validation fields",
      "Place of Supply and 2-digit Indian State Code selection (e.g., 27 MH, 29 KA, 19 WB)",
      "HSN (physical goods) and SAC (services) classification columns",
      "Automatic CGST + SGST (intra-state 50/50 split) or IGST (inter-state) calculation",
      "Scannable NPCI UPI QR payment code matching the exact grand total",
    ],
    steps: [
      {
        name: "Add Supplier & Buyer GSTIN Details",
        text: "Enter your legal business name, registered address, 15-digit GSTIN, and the buyer's billing details and GSTIN for B2B Input Tax Credit.",
      },
      {
        name: "Select Place of Supply & Tax Type",
        text: "Choose the destination state code. Use CGST + SGST for intra-state supply within the same state, or IGST for inter-state supply.",
      },
      {
        name: "Enter Line Items with HSN or SAC Codes",
        text: "Add goods or services with their 4-digit/6-digit HSN or SAC code, taxable rate, quantity, and applicable GST slab (5%, 12%, 18%, or 28%).",
      },
      {
        name: "Add UPI ID & Export A4 Tax Invoice PDF",
        text: "Include your UPI ID for instant scanning, verify the CGST/SGST or IGST tax summary, and export a print-ready vector PDF.",
      },
    ],
    example: {
      title: "Sample Intra-State vs. Inter-State GST Calculation",
      scenario:
        "An agency registered in Maharashtra (State Code 27) bills ₹50,000 for IT consulting services (SAC 998313) at an 18% GST slab.",
      breakdown:
        "If the client is in Mumbai (Maharashtra, 27): Taxable Value ₹50,000 + 9% CGST (₹4,500) + 9% SGST (₹4,500) = ₹59,000 Total. If the client is in Bengaluru (Karnataka, 29): Taxable Value ₹50,000 + 18% IGST (₹9,000) = ₹59,000 Total.",
    },
    tips: [
      "Double-check the buyer's 15-digit GSTIN before sending—any typo blocks their Input Tax Credit (ITC) claim in GSTR-2B.",
      "Businesses with turnover up to ₹5 crore must display 4-digit HSN codes on B2B invoices; above ₹5 crore requires 6 digits.",
      "Keep your Tax Invoice serial numbers strictly sequential per financial year (April 1 to March 31) without gaps.",
    ],
    audience:
      "GST-registered businesses, Indian SaaS companies, agencies, traders, and freelancers crossing the GST threshold.",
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
      "Draft professional proforma invoices to share preliminary cost breakdowns, advance payment terms, and shipment details with buyers before issuing a final GST tax invoice or dispatching goods. Ideal for securing upfront deposits without triggering premature GST liability.",
    fields: [
      "Proforma invoice number (PI-series), issue date, and validity period",
      "Estimated item quantities, unit prices, discounts, and projected taxes",
      "Advance deposit or milestone payment instructions with UPI QR support",
      "International currency, Incoterms, and export shipping notes",
    ],
    steps: [
      {
        name: "Set Proforma Number & Validity",
        text: "Use a dedicated prefix like PI-2026-01 so proforma bills stay separate from your statutory GST Tax Invoice series, and set a validity date.",
      },
      {
        name: "Fill Seller, Buyer & Shipping Details",
        text: "Enter your business contact details, client address, and expected port or delivery destination for domestic or export orders.",
      },
      {
        name: "Itemize Goods, Services & Projected Taxes",
        text: "List agreed unit prices, quantities, freight/packaging charges, and estimated GST or customs duties for buyer approval.",
      },
      {
        name: "Specify Advance Deposit & Download PDF",
        text: "Note the required advance percentage (e.g., 50% upfront) in payment terms, add your UPI ID or SWIFT bank details, and export your PDF.",
      },
    ],
    example: {
      title: "Sample B2B Advance Deposit Proforma Invoice",
      scenario:
        "A packaging supplier receives a confirmed order for 5,000 custom corrugated boxes and needs a 40% advance before production begins.",
      breakdown:
        "Proforma #PI-2026-09 | 5,000 Custom Boxes @ ₹24/unit = ₹1,20,000 | Freight: ₹5,000 | Projected 18% GST: ₹22,500 | Total Estimated Value: ₹1,47,500 | Advance Payable Now (40%): ₹59,000.",
    },
    tips: [
      "Never report a Proforma Invoice in GSTR-1 returns—only the final Tax Invoice issued upon supply creates a GST tax liability.",
      "Clearly label the document 'PROFORMA INVOICE' so the buyer's accounting team knows it cannot be used to claim Input Tax Credit.",
      "If the buyer modifies quantities before shipping, simply issue an updated Proforma Invoice without needing a Credit Note.",
    ],
    audience:
      "Exporters, importers, manufacturers, agencies, and B2B vendors requesting advance confirmation before fulfillment.",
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
      "Create clear, persuasive price quotations and project proposals for prospective clients. Present itemized deliverables, tax estimates, validity deadlines, and terms of work in a crisp PDF layout that helps you close deals faster.",
    fields: [
      "Quotation number (QT-series), issue date, and expiration/validity date",
      "Itemized scope of work, rates, and optional volume discounts",
      "Estimated GST or sales tax totals and currency selection",
      "Scope boundaries, revision limits, and payment schedule terms",
    ],
    steps: [
      {
        name: "Enter Company & Prospect Details",
        text: "Upload your brand logo and enter your contact details alongside the prospective client's company name and email.",
      },
      {
        name: "Define Quote Number & Expiry Date",
        text: "Assign a quotation ID (e.g., QT-2026-14) and set a clear expiration date (such as 15 or 30 days) to encourage timely sign-off.",
      },
      {
        name: "Break Down Deliverables & Pricing",
        text: "List each phase, milestone, or product clearly with unit prices, quantities, and optional discounts so there are no scope surprises.",
      },
      {
        name: "Add Acceptance Terms & Export PDF",
        text: "Include payment schedule terms (e.g., 50% deposit on approval, 50% on delivery) and download a clean vector PDF to send to your prospect.",
      },
    ],
    example: {
      title: "Sample Website Redesign Price Quotation",
      scenario:
        "A digital studio pitches a corporate website redesign and SEO setup to a mid-sized healthcare clinic.",
      breakdown:
        "Quote #QT-2026-07 (Valid 15 Days) | UI/UX Design (8 Pages): ₹35,000 | Frontend & CMS Development: ₹45,000 | Technical SEO & Schema Setup: ₹15,000 | Subtotal: ₹95,000 | Est. 18% GST: ₹17,100 | Total Bid: ₹1,12,100.",
    },
    tips: [
      "Always include an explicit expiration date so vendor price hikes or currency fluctuations do not lock you into outdated rates.",
      "List what is excluded (e.g., third-party hosting, paid stock photography) in the Notes section to prevent scope creep.",
      "Offer two clear payment milestones in your quotation terms so the client knows what is required upon approval.",
    ],
    audience:
      "Web developers, designers, contractors, agencies, and service providers pitching new projects.",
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
      "Build itemized project cost estimates separating labor, materials, equipment, and applicable taxes. Help clients budget accurately before signing off on construction, software engineering, renovation, or consulting engagements.",
    fields: [
      "Estimate ID, issue date, and project reference title",
      "Material, hourly labor, subcontractor, and milestone line items",
      "Subtotal, discount, tax percentage, and total projected budget",
      "Scope assumptions, contingency notes, and revision terms",
    ],
    steps: [
      {
        name: "Add Contractor & Client Information",
        text: "Enter your business name, phone, and address along with the client's name and project site or billing address.",
      },
      {
        name: "Set Estimate Number & Validity Window",
        text: "Assign an estimate reference (e.g., EST-2026-03) and date so both parties can track budget revisions easily.",
      },
      {
        name: "Separate Labor, Materials & Taxes",
        text: "Add distinct line items for materials, labor hours, and third-party fees so the client sees a transparent cost breakdown.",
      },
      {
        name: "State Assumptions & Download PDF",
        text: "Note any variance allowances (e.g., +/- 10% based on final site measurements) in the Terms box and download your PDF.",
      },
    ],
    example: {
      title: "Sample Office Interior Electrical Cost Estimate",
      scenario:
        "An electrical contractor prepares a preliminary budget estimate for wiring a 1,800 sq ft coworking office.",
      breakdown:
        "Estimate #EST-2026-11 | Copper Cabling & Conduits: ₹42,000 | LED Panels & Fixtures (30 units @ ₹1,200): ₹36,000 | Installation Labor (4 technicians x 5 days): ₹28,000 | Subtotal: ₹1,06,000 | Est. 18% GST: ₹19,080 | Projected Total: ₹1,25,080.",
    },
    tips: [
      "Use an Estimate rather than a fixed Quotation when material prices or actual labor hours could fluctuate during execution.",
      "Clearly state in the notes whether the estimate excludes permits, municipal fees, or unforeseen structural repairs.",
      "Keep all estimate versions numbered sequentially (EST-01, EST-01-R1) so both parties reference the latest approved budget.",
    ],
    audience:
      "Contractors, freelancers, interior designers, builders, and engineering teams preparing budget proposals.",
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
      "Issue official payment acknowledgment receipts immediately after receiving funds via UPI, NEFT/IMPS, bank transfer, card, or cash. Give customers clean proof of settlement with transaction reference numbers and zero watermarks.",
    fields: [
      "Receipt number, payment date, and original invoice reference",
      "Payer and payee business contact details",
      "Payment method (UPI, NEFT/IMPS, Card, Cash) and UTR/transaction ID",
      "Amount received, itemized breakdown, and remaining balance if partial",
    ],
    steps: [
      {
        name: "Enter Payee & Payer Details",
        text: "Fill in your business name and address as the receiver, followed by the customer's name and contact email.",
      },
      {
        name: "Record Receipt Number & Payment Date",
        text: "Assign a receipt ID (e.g., RCPT-2026-088) and the exact date the funds settled in your account.",
      },
      {
        name: "List Settled Invoice & Payment Reference",
        text: "Enter the invoice or service paid for, amount received, and the UTR, UPI reference number, or check number in the Notes section.",
      },
      {
        name: "Download & Share Receipt PDF",
        text: "Export the formatted vector PDF and send it instantly via WhatsApp or email as official payment confirmation.",
      },
    ],
    example: {
      title: "Sample Freelance Retainer Payment Receipt",
      scenario:
        "A marketing consultant receives ₹35,000 via UPI against Invoice #INV-2026-031 and issues an acknowledgment receipt.",
      breakdown:
        "Receipt #RCPT-2026-31 | Settled Against: Monthly SEO Retainer (INV-2026-031) | Amount Received: ₹35,000 | Payment Mode: UPI (Ref: 432918475612) | Balance Due: ₹0 (Paid in Full).",
    },
    tips: [
      "Always record the exact UTR or UPI transaction reference ID on the receipt for effortless bank reconciliation at tax time.",
      "If the client made a partial payment (such as a 50% deposit), clearly state the remaining balance due in the Notes field.",
      "Send payment receipts promptly—it builds client trust and prevents duplicate follow-up reminders.",
    ],
    audience:
      "Retailers, tutors, landlords, freelancers, and service businesses confirming client payments.",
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
      "Generate itemized point-of-sale and retail sales receipts in seconds. Record SKU or product descriptions, quantities, tax breakdowns, discounts, and paid-in-full totals for walk-in shoppers or online D2C buyers.",
    fields: [
      "Sales receipt number and exact date of purchase",
      "Store or seller name, address, phone, and GSTIN",
      "Itemized goods sold, unit prices, discounts, and tax totals",
      "Paid-in-full confirmation and payment method details",
    ],
    steps: [
      {
        name: "Add Store & Customer Details",
        text: "Enter your shop or brand name, GSTIN (if applicable), and the buyer's name or phone number.",
      },
      {
        name: "Set Sales Receipt Number & Date",
        text: "Assign a sequential sales receipt number (e.g., SR-2026-105) matching the purchase date.",
      },
      {
        name: "Add Sold Items, Discounts & Tax",
        text: "List every product sold with quantity, unit price, any promotional discount, and applicable GST rate.",
      },
      {
        name: "Confirm Payment Mode & Export PDF",
        text: "Note whether the customer paid via UPI, Card, or Cash, then download or print the clean A4 sales receipt.",
      },
    ],
    example: {
      title: "Sample Electronics Retail Sales Receipt",
      scenario:
        "A local computer store sells a mechanical keyboard and USB-C hub to a walk-in customer paid via UPI.",
      breakdown:
        "Sales Receipt #SR-2026-412 | Mechanical Keyboard (1 x ₹4,200) + USB-C Hub (1 x ₹1,800) | Subtotal: ₹6,000 | Included 18% GST | Total Paid via UPI: ₹6,000 | Status: Paid in Full.",
    },
    tips: [
      "Unlike an invoice (which requests future payment), a sales receipt confirms both delivery of goods and immediate payment.",
      "Include your return or warranty window (e.g., '7-day replacement on sealed accessories') in the Terms section.",
      "Keep digital PDF copies organized by month for fast GST and inventory reconciliation.",
    ],
    audience:
      "Retail shops, D2C sellers, pop-up stores, electronics dealers, and local merchants issuing instant buyer receipts.",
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
      "Create printable cash payment vouchers and acknowledgment slips for petty cash disbursements, vendor payouts, reimbursements, or in-person cash collections with clear recipient and authorization details.",
    fields: [
      "Voucher or cash receipt number and transaction date",
      "Paid-to or received-from party name and contact details",
      "Purpose of cash transaction and itemized amounts",
      "Prepared-by and receiver signature authorization notes",
    ],
    steps: [
      {
        name: "Enter Organization & Recipient Details",
        text: "Enter your company name as issuer and the name of the employee, vendor, or customer involved in the cash handover.",
      },
      {
        name: "Assign Voucher Number & Date",
        text: "Give the voucher a sequential number (e.g., CV-2026-019) and the exact date cash changed hands.",
      },
      {
        name: "Itemize Cash Purpose & Amounts",
        text: "Record each expense or cash collection clearly (e.g., Office Courier Charges, Petty Cash Advance) with exact rupee amounts.",
      },
      {
        name: "Print PDF & Collect Signatures",
        text: "Include 'Approved By' and 'Received By' lines in the Notes field, export the PDF, and file signed copies for your audit trail.",
      },
    ],
    example: {
      title: "Sample Petty Cash Disbursement Voucher",
      scenario:
        "An office administrator disburses ₹2,450 in petty cash to a staff member for courier postage and printer paper.",
      breakdown:
        "Cash Voucher #CV-2026-052 | Item 1: Express Courier Dispatch (₹1,150) | Item 2: A4 Printing Paper 5 Reams (₹1,300) | Total Cash Disbursed: ₹2,450 | Mode: Petty Cash | Signed by Recipient & Accounts.",
    },
    tips: [
      "Under Indian Income Tax Section 40A(3), cash business payments above ₹10,000 per day to a single person may be disallowed—use UPI or bank transfer for larger amounts.",
      "Always attach third-party bills or toll slips to the printed cash voucher for clean accounting.",
      "Number cash vouchers sequentially so auditors can verify no petty cash slips are missing.",
    ],
    audience:
      "Office administrators, accountants, small businesses, and field teams tracking cash transactions.",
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
      "Draft formal procurement purchase orders to authorize vendor supply, lock in agreed unit prices, specify warehouse delivery addresses, and establish clear net payment terms before goods are shipped.",
    fields: [
      "PO number, order date, and expected delivery deadline",
      "Buyer billing/shipping address and supplier contact details",
      "Ordered SKUs, quantities, agreed unit rates, and applicable GST",
      "Shipping instructions, inspection terms, and net payment schedule",
    ],
    steps: [
      {
        name: "Enter Buyer & Vendor Details",
        text: "Add your company name, GSTIN, and warehouse shipping address, along with the supplier's legal name and contact details.",
      },
      {
        name: "Assign PO Number & Delivery Date",
        text: "Set a unique Purchase Order number (e.g., PO-2026-204) and the required delivery deadline.",
      },
      {
        name: "Specify SKUs, Quantities & Agreed Prices",
        text: "List every ordered item with exact SKU/part codes, quantities, and the previously negotiated unit price and tax slab.",
      },
      {
        name: "Add Delivery Terms & Send PO PDF",
        text: "Include freight terms (FOB/CIF) and Net 30 payment terms, then export the PDF and instruct the vendor to quote the PO number on their invoice.",
      },
    ],
    example: {
      title: "Sample Office Equipment Purchase Order",
      scenario:
        "A growing software company issues a PO to an IT hardware vendor for 5 laptops and 5 external monitors.",
      breakdown:
        "PO #PO-2026-089 | 5x Business Laptops @ ₹62,000 = ₹3,10,000 | 5x 27-inch 4K Monitors @ ₹24,000 = ₹1,20,000 | Subtotal: ₹4,30,000 | Est. 18% GST: ₹77,400 | Total PO Value: ₹5,07,400 | Terms: Net 15 after delivery.",
    },
    tips: [
      "Always instruct suppliers to reference your PO number on their final Tax Invoice so accounts payable can run 3-way matching (PO + Delivery Note + Invoice).",
      "State the exact delivery address and receiving contact person to avoid warehouse misrouting.",
      "Lock in unit prices and freight responsibilities explicitly on the PO to prevent surprise invoice surcharges.",
    ],
    audience:
      "Procurement managers, startups, retail buyers, and operations teams ordering inventory or services.",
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
      "Issue GST-compliant credit notes for returned goods, post-sale discounts, billing overcharges, or cancelled services. Reference the original invoice number and adjust tax liabilities cleanly in your accounting ledger and GST returns.",
    fields: [
      "Credit note number, issue date, and original Tax Invoice reference",
      "Supplier and buyer 15-digit GSTIN and contact details",
      "Returned or adjusted line items with exact GST tax reversal",
      "Reason for credit note (sales return, rate difference, or discount)",
    ],
    steps: [
      {
        name: "Enter Supplier & Customer GST Details",
        text: "Fill in your business name, GSTIN, and the customer's billing details matching the original invoice.",
      },
      {
        name: "Reference Original Invoice & Credit Note ID",
        text: "Assign a sequential credit note number (e.g., CN-2026-011) and cite the original invoice number and date in the Notes/Reference field.",
      },
      {
        name: "List Credited Items & Tax Reversal",
        text: "Enter the returned quantities or price reduction amount along with the exact CGST/SGST or IGST percentage from the original bill.",
      },
      {
        name: "State Reason & Download Credit Note PDF",
        text: "Clearly mention why the credit note is issued (e.g., Damaged Goods Return), download the PDF, and share it for GSTR-1/2B reconciliation.",
      },
    ],
    example: {
      title: "Sample GST Sales Return Credit Note",
      scenario:
        "A wholesaler billed 20 units @ ₹1,000 + 18% GST on Invoice #INV-2026-102, and the buyer returns 4 defective units.",
      breakdown:
        "Credit Note #CN-2026-004 (Ref: INV-2026-102) | Returned Item: 4 Units @ ₹1,000 = ₹4,000 | Reversed 18% IGST: ₹720 | Total Credit Issued: ₹4,720.",
    },
    tips: [
      "Under Section 34 of the CGST Act, always link a GST Credit Note to the original Tax Invoice number and date.",
      "Never delete or overwrite a finalized Tax Invoice after issuing it—always issue a Credit Note to reverse the amount legally.",
      "Report GST Credit Notes in your GSTR-1 return within the statutory deadline (November 30 following the financial year).",
    ],
    audience:
      "Businesses, accountants, wholesalers, and SaaS vendors recording refunds, returns, or invoice corrections.",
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
      "Generate professional accounting credit memos to document customer refunds, damaged-goods allowances, SaaS subscription downgrades, or invoice balance reductions cleanly for both buyer and seller accounts receivable ledgers.",
    fields: [
      "Credit memo number, issue date, and original invoice reference",
      "Customer and vendor billing details",
      "Credited line items, tax adjustments, and net credit amount",
      "Refund payout or future-invoice balance-application notes",
    ],
    steps: [
      {
        name: "Enter Vendor & Customer Details",
        text: "Provide your business name and contact details along with the customer's billing name and account reference.",
      },
      {
        name: "Add Credit Memo ID & Original Invoice",
        text: "Assign a sequential memo number (e.g., CM-2026-015) and reference the original invoice being adjusted.",
      },
      {
        name: "Itemize Adjustments & Taxes",
        text: "List the credited items, prorated subscription days, or pricing allowance with matching currency and tax percentages.",
      },
      {
        name: "Clarify Credit Application & Export PDF",
        text: "Specify whether the credit is refunded to the client's bank/card or applied toward their next invoice, then download the PDF.",
      },
    ],
    example: {
      title: "Sample SaaS Prorated Downgrade Credit Memo",
      scenario:
        "A B2B SaaS company downgrades a client's annual plan mid-cycle and issues a credit memo for the unused seat balance.",
      breakdown:
        "Credit Memo #CM-2026-019 (Ref: INV-2026-077) | Unused Enterprise Seats (5 seats x 6 months prorated): $600.00 | Net Credit Applied to Account: $600.00.",
    },
    tips: [
      "Always match the exact currency used on the original invoice so foreign-exchange accounting stays balanced.",
      "State clearly in the Notes whether the credit memo reduces an unpaid open invoice or triggers a cash/bank refund.",
      "Send the credit memo PDF immediately to the client's accounts payable email to close open ledger disputes.",
    ],
    audience:
      "Bookkeepers, B2B suppliers, SaaS companies, agencies, and e-commerce teams reconciling customer accounts.",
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
      "Create official delivery notes and Indian GST delivery challans to accompany dispatched goods. List item quantities, package counts, transport/vehicle details, and receiver signature blocks for verified proof of delivery.",
    fields: [
      "Delivery note or challan number and dispatch date",
      "Consignor (sender) and consignee (receiver) addresses",
      "Itemized quantities shipped and unit descriptions",
      "Vehicle number, transporter/LR details, and receiver acknowledgment notes",
    ],
    steps: [
      {
        name: "Enter Consignor & Consignee Addresses",
        text: "Add your warehouse dispatch address and the recipient's delivery site address and contact phone number.",
      },
      {
        name: "Assign Challan Number & Dispatch Date",
        text: "Set a sequential delivery note number (e.g., DN-2026-308) and the exact date the shipment leaves your facility.",
      },
      {
        name: "List Shipped Items & Transport Info",
        text: "Enter each item description, carton count, and quantity shipped, plus vehicle registration and LR/AWB tracking number in the Notes.",
      },
      {
        name: "Print Dispatch Challan & Capture Sign-Off",
        text: "Export the PDF, print two copies (one for the transporter and one for the receiver), and collect the recipient's stamp and signature.",
      },
    ],
    example: {
      title: "Sample Warehouse Dispatch Delivery Challan",
      scenario:
        "A distributor in Pune dispatches 120 cartons of bottled beverages to a retail chain warehouse in Nashik.",
      breakdown:
        "Delivery Challan #DN-2026-144 | Item 1: 120 Cartons (24 units/carton) | Transport: MH-12-PQ-4821 (SafeRoad Logistics, LR #SR-9921) | Receiver Sign-Off Block Included.",
    },
    tips: [
      "Under Rule 55 of CGST Rules, a Delivery Challan is mandatory when moving goods for job work, branch transfers, or situations where a tax invoice is not issued at dispatch.",
      "Always print a duplicate copy so your driver brings back a signed and stamped Proof of Delivery (POD) for billing.",
      "Cross-reference the original Purchase Order number on the delivery note so the buyer's warehouse team checks stock quickly.",
    ],
    audience:
      "Warehouses, wholesalers, manufacturers, distributors, and logistics teams dispatching physical goods.",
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
  "/hand-bill/new": {
    h1: "Free Hand Bill & Bill Book Maker",
    intro:
      "Design your company header once and print blank, ready-to-write hand bills and sequential cash memo books. Choose from 14 printable templates, customize colors and logo, and export A4, A5, or A6 multi-up sheets.",
    fields: [
      "Company or shop name, slogan, logo, and address",
      "Phone, mobile, email, or website in the header",
      "Document title (INVOICE, CASH MEMO, BILL, SALES RECEIPT)",
      "Blank ruled table rows, Rupees/Amount in words, Terms & Signature",
    ],
    steps: [
      {
        name: "Select a Hand Bill Template",
        text: "Pick from 14 printable designs including Crimson Wave, Royal Gold, Classic Cash Memo, Warm Cream Ledger, and Monochrome Print-Saver.",
      },
      {
        name: "Customize Your Header & Branding",
        text: "Enter your shop name, slogan, address, phone number, optional logo, theme colors, and Terms & Conditions.",
      },
      {
        name: "Choose Paper Size & Serial Numbering",
        text: "Select A4 Full Page, A5 Single, A5 2-Up, 3-Up Strip, or A6 4-Up Pocket Pad, and optionally enable sequential bill numbers.",
      },
      {
        name: "Print or Download PDF",
        text: "Print directly or download a crisp multi-page PDF to fill out customer items and amounts by hand.",
      },
    ],
    example: {
      title: "Sample Retail Shop Cash Memo Book",
      scenario:
        "A hardware store prints 20 sequential A5 2-Up hand bills (HB-001 to HB-020) on 10 A4 sheets for counter sales.",
      breakdown:
        "Template: Crimson Wave | Header: Store Name, Address, Phone | Body: Blank Customer, Sl.No., Description, Qty, Rate, Amount, Total & Rupees in Words.",
    },
    tips: [
      "Use A5 2-Up or A6 4-Up to save paper when printing counter cash memo pads on standard A4 sheets.",
      "Choose Monochrome Print-Saver if you are printing in bulk on a black-and-white laser printer.",
      "Enable Auto-Serial Numbering to print a numbered bill book ready for stapling or binding.",
    ],
    audience:
      "Retail shops, hardware stores, boutiques, pharmacies, repair shops, and local service providers.",
    faqs: [
      {
        q: "What is a Hand Bill or Bill Book Maker?",
        a: "It lets you pre-print your business header and blank ruled table so you can write customer details, items, and totals by hand.",
      },
      {
        q: "What paper sizes smaller than A4 are supported?",
        a: "A5 Single, A5 2-Up (2 per A4 sheet), 3-Up Strip (3 per A4 sheet), and A6 4-Up Pocket Pad (4 per A4 sheet).",
      },
      {
        q: "Can I print sequential bill numbers?",
        a: "Yes. Enable Auto-Serial Numbering in the Bill Book Print tab to number up to 50 pages sequentially.",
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
      a: "Yes. Invoice Genius encodes the exact grand total (am) and invoice reference (tn) into the QR code so clients do not mistype the amount.",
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
          <a href="https://usainvoice.invoicegenius.in/" style="color: #475569; text-decoration: none;">US Invoice Generator</a>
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
          <p style="color: #2563eb; font-weight: 600; font-size: 0.9rem; margin-bottom: 0.25rem;">Indian GST Compliance Guide</p>
          <p style="color: #64748b; font-size: 0.85rem; margin: 0 0 1rem;">By <a href="/about" style="color: #2563eb;">Invoice Genius Editorial Team</a> &middot; Updated 15 Dec 2026</p>
          <h1 style="font-size: 2.15rem; font-weight: 800; color: #0f172a; margin: 0 0 1rem;">Indian GST Invoice Rules, Formats &amp; HSN/SAC Guide</h1>
          <figure style="margin: 1.5rem 0;">
            <img src="/images/gst-invoice-format-sample.svg" alt="Sample Indian GST Tax Invoice format showing GSTIN, HSN code, CGST, SGST, and dynamic UPI QR code" width="600" height="420" style="max-width: 100%; height: auto; border: 1px solid #e2e8f0; border-radius: 0.5rem;" />
          </figure>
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
          <p style="color: #475569; line-height: 1.7;">Under CBIC notification guidelines, businesses with aggregate annual turnover up to ₹5 crore in the preceding financial year must mention at least 4-digit HSN codes on all B2B tax invoices (optional for B2C). Businesses exceeding ₹5 crore annual turnover must display 6-digit HSN codes on both B2B and B2C invoices.</p>

          <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 2rem;">4. Common GST Invoicing Mistakes That Block Buyer ITC</h2>
          <ul style="color: #334155; line-height: 1.75;">
            <li><strong>Missing or Incorrect Place of Supply:</strong> Charging CGST+SGST instead of IGST on inter-state transactions causes GSTR-1 and GSTR-2B mismatches.</li>
            <li><strong>Duplicate or Non-Sequential Numbers:</strong> Every financial year (April 1 to March 31) requires a fresh, unbroken serial sequence without gaps or duplicates.</li>
            <li><strong>Issuing a Proforma as a Tax Invoice:</strong> Never report proforma invoices in GSTR-1; only finalized Tax Invoices create GST output liability.</li>
            <li><strong>Omitting Reverse Charge (RCM) Indicator:</strong> Specify clearly whether tax is payable on reverse charge basis when applicable under Section 9(3) or 9(4).</li>
          </ul>

          <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 2rem;">5. Time Limit &amp; Number of Copies for GST Invoices</h2>
          <p style="color: #475569; line-height: 1.7;">For supply of goods, issue the tax invoice before or at the time of removal/delivery of goods—prepared in triplicate (Original for Recipient, Duplicate for Transporter, Triplicate for Supplier). For supply of services, issue the invoice within 30 days from the date of supply (45 days for banking and NBFC institutions)—prepared in duplicate (Original for Recipient, Duplicate for Supplier).</p>

          <p style="color: #64748b; font-size: 0.9rem; margin-top: 1.5rem;">References: <a href="https://cbic-gst.gov.in/" target="_blank" rel="noopener noreferrer" style="color: #2563eb;">CBIC CGST Rules (Rule 46)</a> &middot; <a href="https://www.gst.gov.in/" target="_blank" rel="noopener noreferrer" style="color: #2563eb;">GSTN Portal</a></p>
          <p style="color: #64748b; font-size: 0.9rem;">Related: <a href="/guides/gst-rate-hsn-code-guide" style="color: #2563eb;">HSN/SAC Code Reference</a> &middot; <a href="/guides/proforma-vs-tax-invoice" style="color: #2563eb;">Proforma vs Tax Invoice</a></p>
          <p style="margin-top: 1.5rem;"><a href="/tax-invoice/new" style="display: inline-block; background: #2563eb; color: #ffffff; padding: 0.75rem 1.25rem; border-radius: 0.5rem; text-decoration: none; font-weight: 600;">Create a GST Tax Invoice Free &rarr;</a></p>
          ${renderFaqSection(GUIDE_FAQS["/guides/gst-invoice-format"])}
        </article>`;
  }

  if (cleanPath === "/guides/upi-qr-code-invoice") {
    return `<article>
          <p style="color: #2563eb; font-weight: 600; font-size: 0.9rem; margin-bottom: 0.25rem;">Instant Payment Automation</p>
          <p style="color: #64748b; font-size: 0.85rem; margin: 0 0 1rem;">By <a href="/about" style="color: #2563eb;">Invoice Genius Editorial Team</a> &middot; Updated 15 Dec 2026</p>
          <h1 style="font-size: 2.15rem; font-weight: 800; color: #0f172a; margin: 0 0 1rem;">How to Add Dynamic UPI QR Codes to PDF Invoices (0% Fees)</h1>
          <figure style="margin: 1.5rem 0;">
            <img src="/images/upi-qr-invoice-sample.svg" alt="Dynamic NPCI UPI QR code on PDF invoice pre-filling exact amount for PhonePe, Google Pay, and Paytm" width="600" height="420" style="max-width: 100%; height: auto; border: 1px solid #e2e8f0; border-radius: 0.5rem;" />
          </figure>
          <p style="font-size: 1.05rem; color: #475569; line-height: 1.7; margin-bottom: 1.5rem;">Waiting weeks for manual NEFT transfers or losing 2%–3% to payment gateway commissions hurts cash flow. Embedding a dynamic NPCI-standard UPI QR code directly inside your PDF invoice lets clients scan and pay from Google Pay, PhonePe, Paytm, or BHIM in under 10 seconds with zero gateway fees.</p>

          <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 2rem;">1. Static vs. Dynamic UPI QR Codes</h2>
          <p style="color: #475569; line-height: 1.7;">A static QR code only holds your UPI ID, forcing the client to type the invoice amount manually—leading to typos, short payments, and delayed reconciliation. A <strong>dynamic UPI QR code</strong> embeds the exact invoice amount, payee name, currency, and invoice reference into the QR payload so mistakes are impossible and bank statement matching is automatic.</p>

          <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 2rem;">2. How NPCI UPI Deep-Link Encoding Works</h2>
          <p style="color: #475569; line-height: 1.7;">Every UPI QR code follows the standardized URI format defined by NPCI:</p>
          <pre style="background: #f1f5f9; padding: 1rem; border-radius: 0.5rem; overflow-x: auto; font-size: 0.9rem; color: #0f172a;">upi://pay?pa=yourname@okaxis&amp;pn=BusinessName&amp;am=15000.00&amp;cu=INR&amp;tn=INV-2026-042</pre>
          <ul style="color: #334155; line-height: 1.75;">
            <li><strong>pa:</strong> Your Virtual Payment Address (UPI ID).</li>
            <li><strong>pn:</strong> Registered Payee / Business Name displayed in the client's UPI app.</li>
            <li><strong>am:</strong> Exact invoice grand total locked for payment.</li>
            <li><strong>cu:</strong> Currency code (INR).</li>
            <li><strong>tn:</strong> Transaction note containing your Invoice Number for instant reconciliation.</li>
          </ul>

          <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 2rem;">3. Step-by-Step Setup in Invoice Genius</h2>
          <p style="color: #475569; line-height: 1.7;">Open the <a href="/invoice/new" style="color: #2563eb;">Free Invoice Generator</a>, enter your line items and taxes, type your UPI ID (such as <code>yourstudio@okicici</code> or <code>merchant@ybl</code>) in the Payment Settings panel, and download your vector PDF. Your scannable QR code updates live whenever line items or discounts change.</p>

          <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 2rem;">4. UPI Transaction Limits &amp; Best Practices</h2>
          <p style="color: #475569; line-height: 1.7;">Standard NPCI peer-to-merchant and peer-to-peer UPI limits allow up to ₹1,00,000 per transaction for general invoices (and higher limits up to ₹5,00,000 for verified tax, healthcare, and education categories). For B2B invoices above ₹1,00,000, keep your NEFT/RTGS/IMPS bank account details alongside the UPI QR block so enterprise finance teams can settle seamlessly.</p>

          <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 2rem;">5. Why Direct UPI Beats Payment Gateway Links</h2>
          <p style="color: #475569; line-height: 1.7;">Traditional payment gateways charge 2% plus 18% GST on every card or netbanking checkout and hold funds for T+2 days. With a direct UPI QR on your PDF invoice, ₹50,000 billed equals ₹50,000 settled in your bank account within seconds—saving thousands of rupees annually for freelancers, agencies, and local businesses.</p>
          <p style="color: #64748b; font-size: 0.9rem; margin-top: 1.5rem;">References: <a href="https://www.npci.org.in/what-we-do/upi/product-overview" target="_blank" rel="noopener noreferrer" style="color: #2563eb;">NPCI UPI Specifications</a> &middot; <a href="https://www.rbi.org.in/" target="_blank" rel="noopener noreferrer" style="color: #2563eb;">Reserve Bank of India (RBI)</a></p>
          <p style="color: #64748b; font-size: 0.9rem;">Related: <a href="/guides/gst-invoice-format" style="color: #2563eb;">GST Invoice Rules</a> &middot; <a href="/guides/freelance-invoice-guide" style="color: #2563eb;">Freelance Invoicing Guide</a></p>
          ${renderFaqSection(GUIDE_FAQS["/guides/upi-qr-code-invoice"])}
        </article>`;
  }

  if (cleanPath === "/guides/proforma-vs-tax-invoice") {
    return `<article>
          <p style="color: #2563eb; font-weight: 600; font-size: 0.9rem; margin-bottom: 0.25rem;">Document Classification Guide</p>
          <p style="color: #64748b; font-size: 0.85rem; margin: 0 0 1rem;">By <a href="/about" style="color: #2563eb;">Invoice Genius Editorial Team</a> &middot; Updated 15 Dec 2026</p>
          <h1 style="font-size: 2.15rem; font-weight: 800; color: #0f172a; margin: 0 0 1rem;">Proforma Invoice vs. Tax Invoice vs. Quotation: Key Differences</h1>
          <figure style="margin: 1.5rem 0;">
            <img src="/images/proforma-invoice-sample.svg" alt="Proforma Invoice template showing preliminary estimate before shipment" width="600" height="420" style="max-width: 100%; height: auto; border: 1px solid #e2e8f0; border-radius: 0.5rem;" />
          </figure>
          <p style="font-size: 1.05rem; color: #475569; line-height: 1.7; margin-bottom: 1.5rem;">Sending a Tax Invoice too early creates unwanted GST liabilities before payment arrives, while sending a Quotation when a buyer needs import/advance paperwork slows down onboarding. Understanding the legal and accounting differences protects your cash flow and keeps your books audit-ready.</p>

          <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 2rem;">1. Side-by-Side Comparison Matrix</h2>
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
              <tr>
                <td style="padding: 0.75rem; border: 1px solid #cbd5e1;"><strong>Numbering Series</strong></td>
                <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Separate (e.g., QT-2026-01)</td>
                <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Separate (e.g., PI-2026-01)</td>
                <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Strict sequential GST series</td>
              </tr>
            </tbody>
          </table>

          <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 2rem;">2. When to Issue Each Document in Real Workflows</h2>
          <ul style="color: #334155; line-height: 1.75;">
            <li><strong>Step 1 — Price Quotation:</strong> Send a <a href="/quote/new" style="color: #2563eb;">Quotation</a> when a prospect requests pricing for a project, custom order, or retainer. Include scope limits and a clear validity date (e.g., valid for 15 days).</li>
            <li><strong>Step 2 — Proforma Invoice:</strong> Once the buyer accepts the quote and you need a 30%–50% advance deposit, bank letter of credit, or customs valuation before shipping, issue a <a href="/proforma-invoice/new" style="color: #2563eb;">Proforma Invoice</a>. Because it is not a statutory tax demand, cancelling or revising it requires no Credit Note.</li>
            <li><strong>Step 3 — Final Tax Invoice:</strong> Upon completing the milestone or dispatching the goods, issue a sequential <a href="/tax-invoice/new" style="color: #2563eb;">GST Tax Invoice</a>. If a price adjustment or return occurs afterward, adjust it using an official <a href="/credit-note/new" style="color: #2563eb;">Credit Note</a> rather than deleting the tax invoice.</li>
          </ul>

          <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 2rem;">3. Common Audit Pitfalls to Avoid</h2>
          <p style="color: #475569; line-height: 1.7;">Never label a Proforma Invoice as "Tax Invoice" or include it in GSTR-1 filings—doing so creates immediate tax liability even if the buyer cancels the order. Always keep distinct prefixes (<code>QT-</code>, <code>PI-</code>, <code>INV-</code>) so your accountant and GST auditor can trace every transaction cleanly from proposal to final settlement.</p>
          <p style="color: #64748b; font-size: 0.9rem; margin-top: 1.5rem;">References: <a href="https://cbic-gst.gov.in/" target="_blank" rel="noopener noreferrer" style="color: #2563eb;">CBIC GST Section 31</a> &middot; <a href="https://www.gst.gov.in/" target="_blank" rel="noopener noreferrer" style="color: #2563eb;">GSTN Portal</a></p>
          <p style="color: #64748b; font-size: 0.9rem;">Related: <a href="/guides/gst-invoice-format" style="color: #2563eb;">GST Invoice Rules</a> &middot; <a href="/guides/invoice-genius-vs-zoho-vyapar" style="color: #2563eb;">Software Comparison</a></p>
          ${renderFaqSection(GUIDE_FAQS["/guides/proforma-vs-tax-invoice"])}
        </article>`;
  }

  if (cleanPath === "/guides/freelance-invoice-guide") {
    return `<article>
          <p style="color: #2563eb; font-weight: 600; font-size: 0.9rem; margin-bottom: 0.25rem;">Freelancer Billing Playbook</p>
          <p style="color: #64748b; font-size: 0.85rem; margin: 0 0 1rem;">By <a href="/about" style="color: #2563eb;">Invoice Genius Editorial Team</a> &middot; Updated 15 Dec 2026</p>
          <h1 style="font-size: 2.15rem; font-weight: 800; color: #0f172a; margin: 0 0 1rem;">Freelance Invoicing Guide: Templates, Payment Terms &amp; Tips</h1>
          <p style="font-size: 1.05rem; color: #475569; line-height: 1.7; margin-bottom: 1.5rem;">Clear, professional invoicing is the fastest way for independent developers, designers, writers, marketers, and consultants to get paid on time without awkward follow-ups. Here is everything Indian and global freelancers need on every invoice.</p>

          <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 2rem;">1. Essential Elements of a High-Converting Freelance Invoice</h2>
          <ul style="color: #334155; line-height: 1.75;">
            <li><strong>Clear Header &amp; Tax Identifiers:</strong> Full legal name or studio name, PAN (for Indian corporate clients), GSTIN (if registered above ₹20 lakh turnover), email, and address.</li>
            <li><strong>Itemized Deliverables:</strong> Break work into concrete milestones or hourly logs (e.g., "UI Design Sprint — 20 hrs @ ₹2,000/hr") rather than vague one-line descriptions.</li>
            <li><strong>Specific Calendar Due Date:</strong> Replace vague "Due upon receipt" wording with a concrete calendar date (e.g., Net 7 or Net 15) so accounts payable teams schedule your payout immediately.</li>
            <li><strong>Frictionless Payment Links:</strong> Include a scannable dynamic UPI QR code for Indian clients, or SWIFT / Wise / ACH / IBAN bank details for international USD, EUR, or GBP transfers.</li>
          </ul>

          <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 2rem;">2. Handling TDS (Section 194J) for Indian Corporate Clients</h2>
          <p style="color: #475569; line-height: 1.7;">When billing Indian companies for technical or professional services exceeding ₹30,000 in a financial year, clients typically deduct 10% TDS under Section 194J (or 2% under Section 194C for certain contract work). Always invoice the full 100% gross amount—do not subtract TDS from your invoice subtotal. Once paid, verify the deducted TDS reflects under your PAN in Form 26AS and AIS so you can claim credit when filing your ITR.</p>

          <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 2rem;">3. Billing International Clients &amp; Zero-Rated Exports</h2>
          <p style="color: #475569; line-height: 1.7;">When invoicing clients in the US, UK, Europe, or UAE, switch your invoice currency to USD, GBP, EUR, or AED, include your SWIFT/BIC and intermediary bank details, and note "Export of Services under LUT — Zero-Rated Supply" if you are GST-registered. Retain your Foreign Inward Remittance Certificate (FIRC) or e-BRC from your bank or payment partner for compliance.</p>

          <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 2rem;">4. Preventing Late Payments with Milestone Billing</h2>
          <p style="color: #475569; line-height: 1.7;">Never wait until final delivery to send your first invoice on multi-week engagements. Use a 40% upfront deposit (via <a href="/proforma-invoice/new" style="color: #2563eb;">Proforma Invoice</a>), 30% midpoint milestone, and 30% final delivery schedule, and state a clear late-fee or pause-work clause in your invoice Terms section.</p>

          <p style="margin-top: 1.5rem;"><a href="/invoice/new" style="display: inline-block; background: #2563eb; color: #ffffff; padding: 0.75rem 1.25rem; border-radius: 0.5rem; text-decoration: none; font-weight: 600;">Generate Your Freelance Invoice Free &rarr;</a></p>
          <p style="color: #64748b; font-size: 0.9rem; margin-top: 1.5rem;">References: <a href="https://www.incometax.gov.in/" target="_blank" rel="noopener noreferrer" style="color: #2563eb;">Income Tax TDS Section 194J</a> &middot; <a href="https://www.gst.gov.in/" target="_blank" rel="noopener noreferrer" style="color: #2563eb;">GSTN Export under LUT</a></p>
          <p style="color: #64748b; font-size: 0.9rem;">Related: <a href="/guides/upi-qr-code-invoice" style="color: #2563eb;">UPI QR Guide</a> &middot; <a href="/guides/gst-rate-hsn-code-guide" style="color: #2563eb;">SAC Codes for Freelancers</a></p>
          ${renderFaqSection(GUIDE_FAQS["/guides/freelance-invoice-guide"])}
        </article>`;
  }

  if (cleanPath === "/guides/hand-bill-book-guide") {
    return `<article>
          <p style="color: #e11d48; font-weight: 600; font-size: 0.9rem; margin-bottom: 0.25rem;">Retail &amp; Counter Billing Guide</p>
          <p style="color: #64748b; font-size: 0.85rem; margin: 0 0 1rem;">By <a href="/about" style="color: #2563eb;">Invoice Genius Editorial Team</a> &middot; Updated 14 Dec 2026</p>
          <h1 style="font-size: 2.15rem; font-weight: 800; color: #0f172a; margin: 0 0 1rem;">How to Design &amp; Print Blank Hand Bills and Sequential Bill Books</h1>
          <p style="font-size: 1.05rem; color: #475569; line-height: 1.7; margin-bottom: 1.5rem;">Design your company header once and print blank hand bills (Cash Memos) in A4, A5 Single, A5 2-Up, 3-Up Strip, or A6 4-Up layouts—complete with optional sequential bill numbers—ready to fill out by hand.</p>
          <figure style="margin: 1.5rem 0;">
            <img src="/images/hand-bill-crimson-wave-sample.svg" alt="Crimson Wave printable hand bill book template with blank item rows for handwriting" width="600" height="420" style="max-width: 100%; height: auto; border: 1px solid #e2e8f0; border-radius: 0.5rem;" />
          </figure>
          <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 1.5rem;">Supported Paper Sizes &amp; Serial Numbering</h2>
          <p style="color: #475569; line-height: 1.7;">Choose from 14 printable templates including Crimson Wave, Royal Gold Emblem, Classic Cash Memo, Warm Cream Ledger, and Monochrome Print-Saver. Enable Auto-Serial Numbering to generate sequential bill books (up to 50 pages) in A4 Full Page, A5 Single, A5 2-Up, 3-Up Strip, or A6 4-Up Pocket Pad formats.</p>
          <p style="color: #64748b; font-size: 0.9rem; margin-top: 1.5rem;">References: <a href="https://www.iso.org/standard/36631.html" target="_blank" rel="noopener noreferrer" style="color: #2563eb;">ISO 216 Paper Sizes</a> &middot; <a href="https://www.gst.gov.in/" target="_blank" rel="noopener noreferrer" style="color: #2563eb;">GSTN India</a></p>
          <p style="margin-top: 1.5rem;"><a href="/hand-bill/new" style="display: inline-block; background: #2563eb; color: #ffffff; padding: 0.75rem 1.25rem; border-radius: 0.5rem; text-decoration: none; font-weight: 600;">Open Hand Bill Maker &rarr;</a></p>
        </article>`;
  }

  if (cleanPath === "/guides/invoice-genius-vs-zoho-vyapar") {
    return `<article>
          <p style="color: #4f46e5; font-weight: 600; font-size: 0.9rem; margin-bottom: 0.25rem;">2026 Software Comparison</p>
          <p style="color: #64748b; font-size: 0.85rem; margin: 0 0 1rem;">By <a href="/about" style="color: #2563eb;">Invoice Genius Editorial Team</a> &middot; Updated 14 Dec 2026</p>
          <h1 style="font-size: 2.15rem; font-weight: 800; color: #0f172a; margin: 0 0 1rem;">Invoice Genius vs Zoho Invoice vs Vyapar: Which Free Billing Tool Fits You in 2026?</h1>
          <p style="font-size: 1.05rem; color: #475569; line-height: 1.7; margin-bottom: 1.5rem;"><strong>Quick Answer:</strong> Choose Invoice Genius if you want instant, zero-signup, 100% free PDF invoices, GST tax bills with dynamic NPCI UPI QR codes, or printable blank hand bills without watermarks. Choose Zoho Invoice for full CRM/timesheets, and Vyapar if you need desktop barcode inventory and GSTR filing.</p>
          <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 1.5rem;">1. Pricing &amp; Guest Access</h2>
          <p style="color: #475569; line-height: 1.7;">Invoice Genius works 100% free forever in guest mode without creating an account or hitting yearly invoice caps. Zoho Invoice requires account registration and caps free accounts at 500 invoices per year. Vyapar is a paid desktop/mobile subscription for full features.</p>
          <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 1.5rem;">2. UPI QR Payments &amp; Hand Bill Printing</h2>
          <p style="color: #475569; line-height: 1.7;">Invoice Genius embeds a dynamic NPCI UPI QR code directly on every PDF so clients pay via Google Pay, PhonePe, or Paytm at 0% gateway fees. It also includes a dedicated 14-template Hand Bill &amp; Bill Book Maker for A4, A5, and A6 counter pads—something neither Zoho Invoice nor Vyapar offers.</p>
          <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 1.5rem;">3. Multi-Currency &amp; GST Compliance</h2>
          <p style="color: #475569; line-height: 1.7;">Support for 160+ global currencies (INR, USD, EUR, GBP, BDT, AED) plus full Indian CGST, SGST, IGST, and HSN/SAC fields makes Invoice Genius ideal for both domestic Indian businesses and international freelancers.</p>
          <p style="color: #64748b; font-size: 0.9rem; margin-top: 1.5rem;">References: <a href="https://www.npci.org.in/what-we-do/upi/product-overview" target="_blank" rel="noopener noreferrer" style="color: #2563eb;">NPCI UPI Standards</a> &middot; <a href="https://cbic-gst.gov.in/" target="_blank" rel="noopener noreferrer" style="color: #2563eb;">CBIC GST Rules</a></p>
          <p style="color: #64748b; font-size: 0.9rem;">Related: <a href="/guides/gst-invoice-format" style="color: #2563eb;">GST Invoice Rules</a> &middot; <a href="/guides/gst-rate-hsn-code-guide" style="color: #2563eb;">HSN/SAC Code Chart</a> &middot; <a href="/guides/hand-bill-book-guide" style="color: #2563eb;">Hand Bill Guide</a></p>
          <p style="margin-top: 1.5rem;"><a href="/invoice/new" style="display: inline-block; background: #2563eb; color: #ffffff; padding: 0.75rem 1.25rem; border-radius: 0.5rem; text-decoration: none; font-weight: 600;">Open Invoice Builder Free &rarr;</a></p>
        </article>`;
  }

  if (cleanPath === "/guides/gst-rate-hsn-code-guide") {
    return `<article>
          <p style="color: #4f46e5; font-weight: 600; font-size: 0.9rem; margin-bottom: 0.25rem;">GST Reference Handbook</p>
          <p style="color: #64748b; font-size: 0.85rem; margin: 0 0 1rem;">By <a href="/about" style="color: #2563eb;">Invoice Genius Editorial Team</a> &middot; Updated 14 Dec 2026</p>
          <h1 style="font-size: 2.15rem; font-weight: 800; color: #0f172a; margin: 0 0 1rem;">Indian GST Rate Slabs &amp; Common HSN / SAC Codes Quick Reference (2026)</h1>
          <p style="font-size: 1.05rem; color: #475569; line-height: 1.7; margin-bottom: 1.5rem;">HSN (Harmonized System of Nomenclature) classifies physical goods, while SAC (Services Accounting Code) classifies services under Indian GST. Businesses with turnover up to ₹5 crore must show 4-digit HSN/SAC on B2B invoices; those above ₹5 crore must show 6 digits.</p>
          <figure style="margin: 1.5rem 0;">
            <img src="/images/gst-invoice-format-sample.svg" alt="Sample Indian GST Tax Invoice format showing GSTIN, HSN code, CGST, SGST, and dynamic UPI QR code" width="600" height="420" style="max-width: 100%; height: auto; border: 1px solid #e2e8f0; border-radius: 0.5rem;" />
          </figure>
          <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 1.5rem;">Common SAC Codes for Services &amp; Freelancers</h2>
          <ul style="color: #334155; line-height: 1.75;">
            <li><strong>998314:</strong> IT Design, Software Development &amp; Consulting — 18% GST</li>
            <li><strong>998313:</strong> IT Support &amp; Infrastructure Management — 18% GST</li>
            <li><strong>998361:</strong> Advertising, Digital Marketing &amp; SEO Services — 18% GST</li>
            <li><strong>998391:</strong> Graphic Design, UI/UX &amp; Creative Design — 18% GST</li>
            <li><strong>998221:</strong> Accounting, Auditing &amp; Bookkeeping — 18% GST</li>
            <li><strong>995411:</strong> Construction &amp; Civil Works Contracting — 12% / 18% GST</li>
          </ul>
          <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 1.5rem;">Common HSN Codes for Retail &amp; Hardware Goods</h2>
          <ul style="color: #334155; line-height: 1.75;">
            <li><strong>8471:</strong> Laptops, Desktops &amp; Computer Hardware — 18% GST</li>
            <li><strong>8517:</strong> Smartphones &amp; Telecom Equipment — 18% GST</li>
            <li><strong>6109 / 6205:</strong> Apparel &amp; Readymade Garments — 5% / 12% GST</li>
            <li><strong>7318:</strong> Hardware: Screws, Bolts, Nuts &amp; Fasteners — 18% GST</li>
            <li><strong>4901:</strong> Printed Books &amp; Educational Material — 0% (Exempt)</li>
          </ul>
          <p style="color: #64748b; font-size: 0.9rem; margin-top: 1.5rem;">References: <a href="https://services.gst.gov.in/services/searchhsnsac" target="_blank" rel="noopener noreferrer" style="color: #2563eb;">GSTN HSN/SAC Lookup</a> &middot; <a href="https://cbic-gst.gov.in/" target="_blank" rel="noopener noreferrer" style="color: #2563eb;">CBIC GST Tariffs</a></p>
          <p style="color: #64748b; font-size: 0.9rem;">Related: <a href="/guides/gst-invoice-format" style="color: #2563eb;">GST Invoice Rules</a> &middot; <a href="/guides/invoicing-billing-glossary" style="color: #2563eb;">Billing Glossary</a></p>
          <p style="margin-top: 1.5rem;"><a href="/tax-invoice/new" style="display: inline-block; background: #2563eb; color: #ffffff; padding: 0.75rem 1.25rem; border-radius: 0.5rem; text-decoration: none; font-weight: 600;">Create GST Tax Invoice &rarr;</a></p>
        </article>`;
  }

  if (cleanPath === "/guides/invoicing-billing-glossary") {
    return `<article>
          <p style="color: #059669; font-weight: 600; font-size: 0.9rem; margin-bottom: 0.25rem;">Billing &amp; Tax Dictionary</p>
          <p style="color: #64748b; font-size: 0.85rem; margin: 0 0 1rem;">By <a href="/about" style="color: #2563eb;">Invoice Genius Editorial Team</a> &middot; Updated 14 Dec 2026</p>
          <h1 style="font-size: 2.15rem; font-weight: 800; color: #0f172a; margin: 0 0 1rem;">Invoicing, GST &amp; Business Billing Glossary (A–Z)</h1>
          <p style="font-size: 1.05rem; color: #475569; line-height: 1.7; margin-bottom: 1.5rem;">Plain-English definitions of 24 essential invoicing, GST, UPI QR, and accounting terms used by freelancers, agencies, and Indian businesses.</p>
          <ul style="color: #334155; line-height: 1.75;">
            <li><strong>Accounts Payable (AP) / Accounts Receivable (AR):</strong> Money owed to suppliers vs. money owed to your business by customers.</li>
            <li><strong>Cash Memo / Hand Bill:</strong> A printable counter receipt with pre-printed company header and blank rows for handwriting.</li>
            <li><strong>CGST &amp; SGST:</strong> Central and State GST split equally on intra-state supplies in India.</li>
            <li><strong>IGST:</strong> Integrated GST charged on inter-state supplies and imports.</li>
            <li><strong>Credit Note:</strong> Accounting document issued to reduce or cancel a previously issued invoice.</li>
            <li><strong>Delivery Challan:</strong> Dispatch document accompanying goods in transit under CGST Rule 55.</li>
            <li><strong>GSTIN:</strong> 15-digit Goods and Services Tax Identification Number containing state code and PAN.</li>
            <li><strong>HSN / SAC Code:</strong> Standardized classification codes for goods (HSN) and services (SAC).</li>
            <li><strong>Input Tax Credit (ITC):</strong> Credit claimed by a GST-registered buyer for tax paid on business purchases.</li>
            <li><strong>LUT (Letter of Undertaking):</strong> Form GST RFD-11 allowing zero-rated exports without paying IGST upfront.</li>
            <li><strong>NPCI UPI QR:</strong> Scannable QR code format enabling instant 0%-fee payments via GPay, PhonePe, or Paytm.</li>
            <li><strong>Proforma Invoice:</strong> Preliminary bill sent before shipment or service delivery with no immediate tax liability.</li>
            <li><strong>TDS (Section 194J):</strong> Income tax deducted at source (typically 10%) by corporate Indian clients on professional fees.</li>
          </ul>
          <p style="color: #64748b; font-size: 0.9rem; margin-top: 1.5rem;">References: <a href="https://cbic-gst.gov.in/" target="_blank" rel="noopener noreferrer" style="color: #2563eb;">CBIC CGST Act</a> &middot; <a href="https://www.incometax.gov.in/" target="_blank" rel="noopener noreferrer" style="color: #2563eb;">Income Tax India</a></p>
          <p style="margin-top: 1.5rem;"><a href="/templates" style="display: inline-block; background: #2563eb; color: #ffffff; padding: 0.75rem 1.25rem; border-radius: 0.5rem; text-decoration: none; font-weight: 600;">Browse All Templates &rarr;</a></p>
        </article>`;
  }

  if (cleanPath === "/guides/rent-receipt-cash-voucher-guide") {
    return `<article>
          <p style="color: #0284c7; font-weight: 600; font-size: 0.9rem; margin-bottom: 0.25rem;">Receipts &amp; Vouchers</p>
          <p style="color: #64748b; font-size: 0.85rem; margin: 0 0 1rem;">By <a href="/about" style="color: #2563eb;">Invoice Genius Editorial Team</a> &middot; Updated 14 Dec 2026</p>
          <h1 style="font-size: 2.15rem; font-weight: 800; color: #0f172a; margin: 0 0 1rem;">Payment Receipt, Rent Receipt &amp; Cash Voucher Format Guide (2026)</h1>
          <p style="font-size: 1.05rem; color: #475569; line-height: 1.7; margin-bottom: 1.5rem;">An invoice requests payment before money is received, whereas a receipt or cash voucher is formal proof of payment issued after settlement via cash, UPI, card, or bank transfer.</p>
          <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 1.5rem;">Mandatory Fields for Indian HRA Rent &amp; Cash Receipts</h2>
          <ul style="color: #334155; line-height: 1.75;">
            <li>Unique Receipt Number and exact Date of Payment</li>
            <li>Payer (Tenant/Customer) and Payee (Landlord/Business) Name &amp; Address</li>
            <li>Exact Amount Received in figures and in words</li>
            <li>Payment Mode (UPI, Bank Transfer, Cash, Cheque) and Transaction Reference</li>
            <li>Landlord PAN (required under Income Tax Section 10(13A) HRA rules when annual rent exceeds ₹1,00,000)</li>
            <li>Authorized Signature and revenue stamp where applicable for cash receipts above ₹5,000</li>
          </ul>
          <p style="color: #64748b; font-size: 0.9rem; margin-top: 1.5rem;">References: <a href="https://www.incometax.gov.in/" target="_blank" rel="noopener noreferrer" style="color: #2563eb;">Income Tax HRA Rules</a> &middot; <a href="https://legislative.gov.in/" target="_blank" rel="noopener noreferrer" style="color: #2563eb;">Indian Stamp Act</a></p>
          <p style="color: #64748b; font-size: 0.9rem;">Related: <a href="/guides/hand-bill-book-guide" style="color: #2563eb;">Hand Bill Guide</a> &middot; <a href="/guides/upi-qr-code-invoice" style="color: #2563eb;">UPI QR Guide</a></p>
          <p style="margin-top: 1.5rem;"><a href="/receipt/new" style="display: inline-block; background: #2563eb; color: #ffffff; padding: 0.75rem 1.25rem; border-radius: 0.5rem; text-decoration: none; font-weight: 600;">Create Payment Receipt &rarr;</a></p>
        </article>`;
  }

  if (cleanPath === "/guides/export-invoice-lut-guide") {
    return `<article>
          <p style="color: #2563eb; font-weight: 600; font-size: 0.9rem; margin-bottom: 0.25rem;">International Export Billing</p>
          <p style="color: #64748b; font-size: 0.85rem; margin: 0 0 1rem;">By <a href="/about" style="color: #2563eb;">Invoice Genius Editorial Team</a> &middot; Updated 15 Dec 2026</p>
          <h1 style="font-size: 2.15rem; font-weight: 800; color: #0f172a; margin: 0 0 1rem;">Export of Services Invoice under LUT (0% IGST Guide for India)</h1>
          <p style="font-size: 1.05rem; color: #475569; line-height: 1.7; margin-bottom: 1.5rem;">Under Section 16 of the IGST Act, exporting software, design, or consulting services from India to overseas clients is a Zero-Rated Supply. By filing Form GST RFD-11 (LUT) on the GST portal once per financial year, you can invoice foreign clients in USD, EUR, or GBP at 0% IGST.</p>
          <ul style="color: #334155; line-height: 1.75;">
            <li>Declaration: SUPPLY MEANT FOR EXPORT UNDER BOND OR LETTER OF UNDERTAKING WITHOUT PAYMENT OF INTEGRATED TAX (plus LUT ARN)</li>
            <li>Supplier 15-digit GSTIN, Foreign Client Address, Country, and Place of Supply Outside India (Code 96)</li>
            <li>SAC Code (e.g., 998314), Foreign Currency amount, and SWIFT/IBAN/Wise details</li>
          </ul>
          <p style="color: #64748b; font-size: 0.9rem; margin-top: 1.5rem;">References: <a href="https://www.gst.gov.in/" target="_blank" rel="noopener noreferrer" style="color: #2563eb;">GSTN Form RFD-11</a> &middot; <a href="https://cbic-gst.gov.in/" target="_blank" rel="noopener noreferrer" style="color: #2563eb;">CBIC IGST Section 16</a></p>
          <p style="color: #64748b; font-size: 0.9rem;">Related: <a href="/guides/freelance-invoice-guide" style="color: #2563eb;">Freelance Invoicing Guide</a> &middot; <a href="/guides/gst-invoice-format" style="color: #2563eb;">GST Invoice Rules</a></p>
          <p style="margin-top: 1.5rem;"><a href="/invoice/new" style="display: inline-block; background: #2563eb; color: #ffffff; padding: 0.75rem 1.25rem; border-radius: 0.5rem; text-decoration: none; font-weight: 600;">Create Export Invoice Free &rarr;</a></p>
        </article>`;
  }

  if (cleanPath === "/guides/delivery-challan-vs-tax-invoice") {
    return `<article>
          <p style="color: #d97706; font-weight: 600; font-size: 0.9rem; margin-bottom: 0.25rem;">Logistics &amp; Dispatch Compliance</p>
          <p style="color: #64748b; font-size: 0.85rem; margin: 0 0 1rem;">By <a href="/about" style="color: #2563eb;">Invoice Genius Editorial Team</a> &middot; Updated 15 Dec 2026</p>
          <h1 style="font-size: 2.15rem; font-weight: 800; color: #0f172a; margin: 0 0 1rem;">Delivery Challan vs Tax Invoice: When to Issue Each Under CGST Rule 55</h1>
          <p style="font-size: 1.05rem; color: #475569; line-height: 1.7; margin-bottom: 1.5rem;">Issue a GST Tax Invoice when selling goods outright. Issue a Delivery Challan under CGST Rule 55 when transporting goods without an immediate sale—such as job work, branch stock transfers under the same PAN, or goods sent on approval.</p>
          <p style="color: #64748b; font-size: 0.9rem; margin-top: 1.5rem;">References: <a href="https://cbic-gst.gov.in/" target="_blank" rel="noopener noreferrer" style="color: #2563eb;">CBIC CGST Rule 55</a> &middot; <a href="https://ewaybillgst.gov.in/" target="_blank" rel="noopener noreferrer" style="color: #2563eb;">E-Way Bill Portal</a></p>
          <p style="color: #64748b; font-size: 0.9rem;">Related: <a href="/guides/gst-invoice-format" style="color: #2563eb;">GST Invoice Rules</a> &middot; <a href="/guides/purchase-order-vs-invoice" style="color: #2563eb;">PO vs Invoice</a></p>
          <p style="margin-top: 1.5rem;"><a href="/delivery-note/new" style="display: inline-block; background: #2563eb; color: #ffffff; padding: 0.75rem 1.25rem; border-radius: 0.5rem; text-decoration: none; font-weight: 600;">Create Delivery Note Free &rarr;</a></p>
        </article>`;
  }

  if (cleanPath === "/guides/purchase-order-vs-invoice") {
    return `<article>
          <p style="color: #0f766e; font-weight: 600; font-size: 0.9rem; margin-bottom: 0.25rem;">B2B Procurement Workflow</p>
          <p style="color: #64748b; font-size: 0.85rem; margin: 0 0 1rem;">By <a href="/about" style="color: #2563eb;">Invoice Genius Editorial Team</a> &middot; Updated 15 Dec 2026</p>
          <h1 style="font-size: 2.15rem; font-weight: 800; color: #0f172a; margin: 0 0 1rem;">Purchase Order (PO) vs Invoice: How B2B Procurement &amp; 3-Way Matching Work</h1>
          <p style="font-size: 1.05rem; color: #475569; line-height: 1.7; margin-bottom: 1.5rem;">A Purchase Order (PO) is issued by the buyer before delivery to authorize an order at agreed prices. An Invoice is issued by the seller upon or after delivery to request payment and record tax.</p>
          <p style="color: #64748b; font-size: 0.9rem; margin-top: 1.5rem;">References: <a href="https://legislative.gov.in/" target="_blank" rel="noopener noreferrer" style="color: #2563eb;">Indian Contract Act</a> &middot; <a href="https://www.gst.gov.in/" target="_blank" rel="noopener noreferrer" style="color: #2563eb;">GSTN Portal</a></p>
          <p style="color: #64748b; font-size: 0.9rem;">Related: <a href="/guides/delivery-challan-vs-tax-invoice" style="color: #2563eb;">Delivery Challan vs Tax Invoice</a> &middot; <a href="/guides/proforma-vs-tax-invoice" style="color: #2563eb;">Proforma vs Tax Invoice</a></p>
          <p style="margin-top: 1.5rem;"><a href="/purchase-order/new" style="display: inline-block; background: #2563eb; color: #ffffff; padding: 0.75rem 1.25rem; border-radius: 0.5rem; text-decoration: none; font-weight: 600;">Create Purchase Order Free &rarr;</a></p>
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
        <p style="font-size: 1.05rem; color: #475569; line-height: 1.7; margin-bottom: 1.5rem;">Practical, step-by-step billing handbooks built for freelancers, agencies, startups, and Indian small businesses. Learn how to issue audit-ready GST tax invoices, automate zero-fee UPI QR collections, choose between quotations and proforma invoices, and protect your freelance cash flow.</p>

        <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 1.5rem; margin-bottom: 1rem;">Featured Invoicing &amp; Tax Compliance Handbooks</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.25rem; margin-bottom: 2.5rem;">
          <article style="border: 1px solid #e2e8f0; border-radius: 0.5rem; padding: 1.25rem; background: #f8fafc;">
            <h3 style="margin-top: 0; font-size: 1.15rem;"><a href="/guides/gst-invoice-format" style="color: #2563eb; text-decoration: none;">Indian GST Invoice Rules &amp; HSN/SAC Guide</a></h3>
            <p style="color: #475569; margin: 0 0 0.75rem; font-size: 0.95rem; line-height: 1.6;">Complete breakdown of Rule 46 mandatory GSTIN fields, Place of Supply state codes, intra-state CGST + SGST vs. inter-state IGST calculation rules, and 4-digit/6-digit HSN/SAC requirements by annual turnover.</p>
            <p style="margin: 0; font-size: 0.9rem; color: #64748b;">Recommended tool: <a href="/tax-invoice/new" style="color: #2563eb;">GST Tax Invoice Generator</a></p>
          </article>
          <article style="border: 1px solid #e2e8f0; border-radius: 0.5rem; padding: 1.25rem; background: #f8fafc;">
            <h3 style="margin-top: 0; font-size: 1.15rem;"><a href="/guides/upi-qr-code-invoice" style="color: #2563eb; text-decoration: none;">How to Add Dynamic UPI QR Codes to PDF Invoices</a></h3>
            <p style="color: #475569; margin: 0 0 0.75rem; font-size: 0.95rem; line-height: 1.6;">Learn how NPCI UPI deep-link QR codes lock in the exact invoice amount and invoice reference number so clients pay in seconds via Google Pay, PhonePe, Paytm, or BHIM with 0% payment gateway fees.</p>
            <p style="margin: 0; font-size: 0.9rem; color: #64748b;">Recommended tool: <a href="/invoice/new" style="color: #2563eb;">Free Invoice Generator</a></p>
          </article>
          <article style="border: 1px solid #e2e8f0; border-radius: 0.5rem; padding: 1.25rem; background: #f8fafc;">
            <h3 style="margin-top: 0; font-size: 1.15rem;"><a href="/guides/proforma-vs-tax-invoice" style="color: #2563eb; text-decoration: none;">Proforma Invoice vs. Tax Invoice vs. Quotation</a></h3>
            <p style="color: #475569; margin: 0 0 0.75rem; font-size: 0.95rem; line-height: 1.6;">Understand the legal, accounting, and GST Input Tax Credit (ITC) differences between a pre-project quotation, an advance-payment proforma invoice, and a statutory tax invoice.</p>
            <p style="margin: 0; font-size: 0.9rem; color: #64748b;">Recommended tool: <a href="/proforma-invoice/new" style="color: #2563eb;">Proforma Invoice Maker</a></p>
          </article>
          <article style="border: 1px solid #e2e8f0; border-radius: 0.5rem; padding: 1.25rem; background: #f8fafc;">
            <h3 style="margin-top: 0; font-size: 1.15rem;"><a href="/guides/freelance-invoice-guide" style="color: #2563eb; text-decoration: none;">Freelance Invoicing Guide &amp; Payment Terms</a></h3>
            <p style="color: #475569; margin: 0 0 0.75rem; font-size: 0.95rem; line-height: 1.6;">Draft enforceable Net-7 and Net-15 payment terms, bill milestone deposits, handle 10% TDS under Section 194J for Indian corporate clients, and invoice international clients in USD, EUR, or GBP.</p>
            <p style="margin: 0; font-size: 0.9rem; color: #64748b;">Recommended tool: <a href="/templates" style="color: #2563eb;">Freelancer Templates</a></p>
          </article>
          <article style="border: 1px solid #e2e8f0; border-radius: 0.5rem; padding: 1.25rem; background: #f8fafc;">
            <h3 style="margin-top: 0; font-size: 1.15rem;"><a href="/guides/hand-bill-book-guide" style="color: #2563eb; text-decoration: none;">Printable Hand Bill &amp; Sequential Bill Book Guide</a></h3>
            <p style="color: #475569; margin: 0 0 0.75rem; font-size: 0.95rem; line-height: 1.6;">Design your company header once and print blank cash memos in A4, A5 2-Up, 3-Up, or A6 4-Up layouts with optional auto-serial numbering.</p>
            <p style="margin: 0; font-size: 0.9rem; color: #64748b;">Recommended tool: <a href="/hand-bill/new" style="color: #2563eb;">Hand Bill Maker</a></p>
          </article>
          <article style="border: 1px solid #e2e8f0; border-radius: 0.5rem; padding: 1.25rem; background: #f8fafc;">
            <h3 style="margin-top: 0; font-size: 1.15rem;"><a href="/guides/invoice-genius-vs-zoho-vyapar" style="color: #2563eb; text-decoration: none;">Invoice Genius vs Zoho Invoice vs Vyapar (2026)</a></h3>
            <p style="color: #475569; margin: 0 0 0.75rem; font-size: 0.95rem; line-height: 1.6;">Side-by-side comparison of pricing, guest access, dynamic UPI QR codes, GST compliance, and printable hand bill books.</p>
            <p style="margin: 0; font-size: 0.9rem; color: #64748b;">Recommended tool: <a href="/invoice/new" style="color: #2563eb;">Free Invoice Builder</a></p>
          </article>
          <article style="border: 1px solid #e2e8f0; border-radius: 0.5rem; padding: 1.25rem; background: #f8fafc;">
            <h3 style="margin-top: 0; font-size: 1.15rem;"><a href="/guides/gst-rate-hsn-code-guide" style="color: #2563eb; text-decoration: none;">Indian GST Rate Slabs &amp; HSN / SAC Code Reference</a></h3>
            <p style="color: #475569; margin: 0 0 0.75rem; font-size: 0.95rem; line-height: 1.6;">Quick lookup table of standard GST slabs (0%, 5%, 12%, 18%, 28%) and common HSN/SAC codes for IT, freelancing, and retail.</p>
            <p style="margin: 0; font-size: 0.9rem; color: #64748b;">Recommended tool: <a href="/tax-invoice/new" style="color: #2563eb;">GST Tax Invoice Maker</a></p>
          </article>
          <article style="border: 1px solid #e2e8f0; border-radius: 0.5rem; padding: 1.25rem; background: #f8fafc;">
            <h3 style="margin-top: 0; font-size: 1.15rem;"><a href="/guides/invoicing-billing-glossary" style="color: #2563eb; text-decoration: none;">Invoicing, GST &amp; Business Billing Glossary (A–Z)</a></h3>
            <p style="color: #475569; margin: 0 0 0.75rem; font-size: 0.95rem; line-height: 1.6;">Plain-English definitions of GSTIN, HSN, SAC, ITC, LUT, RCM, TDS 194J, Proforma Invoice, Credit Note, and Cash Memo.</p>
            <p style="margin: 0; font-size: 0.9rem; color: #64748b;">Recommended tool: <a href="/templates" style="color: #2563eb;">Template Gallery</a></p>
          </article>
          <article style="border: 1px solid #e2e8f0; border-radius: 0.5rem; padding: 1.25rem; background: #f8fafc;">
            <h3 style="margin-top: 0; font-size: 1.15rem;"><a href="/guides/rent-receipt-cash-voucher-guide" style="color: #2563eb; text-decoration: none;">Payment Receipt, Rent Receipt &amp; Cash Voucher Guide</a></h3>
            <p style="color: #475569; margin: 0 0 0.75rem; font-size: 0.95rem; line-height: 1.6;">Mandatory fields for HRA rent receipts (with landlord PAN rules), cash vouchers, and formal payment receipts.</p>
            <p style="margin: 0; font-size: 0.9rem; color: #64748b;">Recommended tool: <a href="/receipt/new" style="color: #2563eb;">Receipt Generator</a></p>
          </article>
          <article style="border: 1px solid #e2e8f0; border-radius: 0.5rem; padding: 1.25rem; background: #f8fafc;">
            <h3 style="margin-top: 0; font-size: 1.15rem;"><a href="/guides/export-invoice-lut-guide" style="color: #2563eb; text-decoration: none;">Export of Services Invoice under LUT (0% IGST)</a></h3>
            <p style="color: #475569; margin: 0 0 0.75rem; font-size: 0.95rem; line-height: 1.6;">How Indian freelancers and agencies invoice US, UK, and EU clients at 0% GST with Form GST RFD-11 (LUT) and FIRC.</p>
            <p style="margin: 0; font-size: 0.9rem; color: #64748b;">Recommended tool: <a href="/invoice/new" style="color: #2563eb;">Export Invoice Builder</a></p>
          </article>
          <article style="border: 1px solid #e2e8f0; border-radius: 0.5rem; padding: 1.25rem; background: #f8fafc;">
            <h3 style="margin-top: 0; font-size: 1.15rem;"><a href="/guides/delivery-challan-vs-tax-invoice" style="color: #2563eb; text-decoration: none;">Delivery Challan vs Tax Invoice (CGST Rule 55)</a></h3>
            <p style="color: #475569; margin: 0 0 0.75rem; font-size: 0.95rem; line-height: 1.6;">When to issue a Delivery Challan instead of a Tax Invoice for job work, branch transfers, and goods on approval.</p>
            <p style="margin: 0; font-size: 0.9rem; color: #64748b;">Recommended tool: <a href="/delivery-note/new" style="color: #2563eb;">Delivery Note Maker</a></p>
          </article>
          <article style="border: 1px solid #e2e8f0; border-radius: 0.5rem; padding: 1.25rem; background: #f8fafc;">
            <h3 style="margin-top: 0; font-size: 1.15rem;"><a href="/guides/purchase-order-vs-invoice" style="color: #2563eb; text-decoration: none;">Purchase Order (PO) vs Commercial Invoice</a></h3>
            <p style="color: #475569; margin: 0 0 0.75rem; font-size: 0.95rem; line-height: 1.6;">How buyer-issued Purchase Orders and seller-issued Invoices work together in B2B procurement.</p>
            <p style="margin: 0; font-size: 0.9rem; color: #64748b;">Recommended tool: <a href="/purchase-order/new" style="color: #2563eb;">Purchase Order Maker</a></p>
          </article>
        </div>

        <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 2rem;">Quick Reference: Which Business Document Should You Issue?</h2>
        <p style="color: #475569; line-height: 1.7;">Using the right billing document at each stage of a transaction prevents accounting rework and keeps your GST returns accurate:</p>
        <table style="width: 100%; border-collapse: collapse; margin: 1rem 0 2rem; font-size: 0.95rem;">
          <thead>
            <tr style="background: #f1f5f9; text-align: left;">
              <th style="padding: 0.75rem; border: 1px solid #cbd5e1;">Business Stage</th>
              <th style="padding: 0.75rem; border: 1px solid #cbd5e1;">Document to Send</th>
              <th style="padding: 0.75rem; border: 1px solid #cbd5e1;">Key Purpose</th>
              <th style="padding: 0.75rem; border: 1px solid #cbd5e1;">Free Tool</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Client asks for project pricing</td>
              <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Quotation / Cost Estimate</td>
              <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Lock scope, rates, and validity window</td>
              <td style="padding: 0.75rem; border: 1px solid #cbd5e1;"><a href="/quote/new" style="color: #2563eb;">Quote Maker</a></td>
            </tr>
            <tr>
              <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Ordering from a supplier</td>
              <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Purchase Order (PO)</td>
              <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Authorize vendor quantities &amp; agreed cost</td>
              <td style="padding: 0.75rem; border: 1px solid #cbd5e1;"><a href="/purchase-order/new" style="color: #2563eb;">PO Generator</a></td>
            </tr>
            <tr>
              <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Requesting advance deposit</td>
              <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Proforma Invoice</td>
              <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Pre-supply bill with zero GST liability</td>
              <td style="padding: 0.75rem; border: 1px solid #cbd5e1;"><a href="/proforma-invoice/new" style="color: #2563eb;">Proforma Maker</a></td>
            </tr>
            <tr>
              <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Dispatching physical goods</td>
              <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Delivery Note / Challan</td>
              <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Verify quantities &amp; capture sign-off</td>
              <td style="padding: 0.75rem; border: 1px solid #cbd5e1;"><a href="/delivery-note/new" style="color: #2563eb;">Delivery Challan</a></td>
            </tr>
            <tr>
              <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Completing taxable supply</td>
              <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">GST Tax Invoice</td>
              <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Final bill enabling buyer ITC claims</td>
              <td style="padding: 0.75rem; border: 1px solid #cbd5e1;"><a href="/tax-invoice/new" style="color: #2563eb;">GST Invoice</a></td>
            </tr>
            <tr>
              <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Confirming received funds</td>
              <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Payment Receipt</td>
              <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Official settlement proof with UTR/ID</td>
              <td style="padding: 0.75rem; border: 1px solid #cbd5e1;"><a href="/receipt/new" style="color: #2563eb;">Receipt Maker</a></td>
            </tr>
            <tr>
              <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Processing returns or discounts</td>
              <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Credit Note / Memo</td>
              <td style="padding: 0.75rem; border: 1px solid #cbd5e1;">Reverse billed amount &amp; GST liability</td>
              <td style="padding: 0.75rem; border: 1px solid #cbd5e1;"><a href="/credit-note/new" style="color: #2563eb;">Credit Note</a></td>
            </tr>
          </tbody>
        </table>

        <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 2rem;">5 Best Practices for Faster Invoice Payments</h2>
        <ul style="color: #334155; line-height: 1.75;">
          <li><strong>Embed a Scannable UPI QR Code:</strong> Removing friction at payment time cuts average settlement delays from weeks to minutes for domestic Indian clients.</li>
          <li><strong>Always Verify Buyer GSTIN Before Exporting:</strong> A single typo in a 15-digit GSTIN prevents your B2B customer from claiming Input Tax Credit and stalls payment approval.</li>
          <li><strong>Use Specific Net Terms:</strong> State an exact calendar due date (such as Net 7 or Net 15) alongside your bank account and UPI details.</li>
          <li><strong>Send Crisp, Watermark-Free Vector PDFs:</strong> Professional formatting builds immediate client confidence and avoids text blurriness when accounting teams print or archive your invoice.</li>
          <li><strong>Keep Clean Sequential Numbering:</strong> Maintain distinct, unbroken serial numbers per financial year across Tax Invoices, Quotes, Proformas, and Credit Notes.</li>
        </ul>

        <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 2rem;">Common Indian GST State Codes &amp; Popular SAC/HSN Codes</h2>
        <p style="color: #475569; line-height: 1.7;">Every Indian 15-digit GSTIN starts with the 2-digit state code, which also determines Place of Supply and whether CGST+SGST or IGST applies. Frequently used state codes include <strong>07 (Delhi)</strong>, <strong>19 (West Bengal)</strong>, <strong>24 (Gujarat)</strong>, <strong>27 (Maharashtra)</strong>, <strong>29 (Karnataka)</strong>, <strong>33 (Tamil Nadu)</strong>, and <strong>36 (Telangana)</strong>. For service providers and freelancers, popular SAC codes include <strong>998314</strong> (IT design &amp; software development), <strong>998313</strong> (IT consulting &amp; support), <strong>998361</strong> (advertising &amp; digital marketing), and <strong>998399</strong> (professional &amp; creative design services).</p>

        <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 2rem;">Pre-Send Invoice Audit Checklist for Freelancers &amp; Agencies</h2>
        <p style="color: #475569; line-height: 1.7;">Before clicking Send on any client invoice, confirm these six essentials: (1) unique sequential invoice number matching the current financial year, (2) accurate client legal name, billing address, and 15-digit GSTIN for B2B ITC eligibility, (3) itemized scope descriptions with unit prices, quantities, and exact tax slab rates, (4) explicit payment due date (such as Net 7 or Net 15) alongside late-payment terms, (5) scannable dynamic UPI QR code or international SWIFT/ACH banking details, and (6) clean, watermark-free A4 vector PDF formatting.</p>

        ${renderFaqSection([
          {
            q: "Are all invoicing guides and templates on Invoice Genius free?",
            a: "Yes. Every compliance guide, industry template, and PDF document generator on Invoice Genius is 100% free with zero subscriptions or watermarks.",
          },
          {
            q: "Do these guides apply to both Indian GST businesses and international freelancers?",
            a: "Yes. We cover Indian CGST/SGST/IGST, HSN/SAC codes, TDS Section 194J, and NPCI UPI QR billing alongside international multi-currency USD, EUR, and GBP invoicing workflows.",
          },
          {
            q: "Can I create a compliant GST invoice directly after reading a guide?",
            a: "Yes. Every guide links directly to our browser-based generators where you can add your GSTIN, HSN codes, and UPI ID and download a print-ready A4 PDF in seconds.",
          },
        ])}`;
  } else if (cleanPath === "/templates") {
    const templates = [
      { name: "GST Tax Invoice Template", href: "/tax-invoice/new", desc: "Built for Indian GST-registered sellers with 15-digit GSTIN, Place of Supply state codes, HSN/SAC codes, and automated CGST/SGST/IGST columns." },
      { name: "Freelancer & Independent Contractor", href: "/invoice/new", desc: "Clean milestone and hourly billing layout with Net-7/15 payment terms, PAN details, and embedded dynamic UPI QR code." },
      { name: "SaaS & Software Agency", href: "/invoice/new", desc: "Modern recurring software subscription, retainer, and sprint-billing template with multi-currency USD/EUR/INR formatting." },
      { name: "Consulting & Advisory", href: "/invoice/new", desc: "Executive billing layout designed for strategy, legal, financial, and management consultants billing enterprise retainers." },
      { name: "Healthcare & Clinic Billing", href: "/receipt/new", desc: "Structured medical consultation and diagnostic receipt format with itemized procedures and instant settlement confirmation." },
      { name: "Education & Coaching Institute", href: "/receipt/new", desc: "Tuition fee receipt and course enrollment invoice layout with student/batch reference and UPI QR payment support." },
      { name: "Retail & E-Commerce Sales Receipt", href: "/sales-receipt/new", desc: "Itemized point-of-sale receipt template for physical goods, D2C storefronts, and walk-in retail transactions." },
      { name: "Project Quotation & Commercial Bid", href: "/quote/new", desc: "Pre-project cost proposal with scope boundaries, validity expiration date, and itemized deliverables." },
      { name: "Cost Estimate (Labor & Materials)", href: "/estimate/new", desc: "Detailed project budget separating material costs, hourly labor, and projected taxes for contractors and builders." },
      { name: "Proforma Export Invoice", href: "/proforma-invoice/new", desc: "Preliminary good-faith invoice for advance deposits, letters of credit, and international trade shipments." },
      { name: "Purchase Order (Procurement)", href: "/purchase-order/new", desc: "Official vendor procurement order specifying SKUs, agreed unit rates, shipping warehouse, and net payment terms." },
      { name: "Delivery Note & Dispatch Challan", href: "/delivery-note/new", desc: "Warehouse dispatch challan featuring carton counts, vehicle/LR details, and recipient proof-of-delivery signature block." },
      { name: "Credit Note / Credit Memo", href: "/credit-note/new", desc: "Accounting and GST adjustment note for sales returns, post-invoice discounts, and overcharge corrections." },
    ];
    mainHtml = `<h1 style="font-size: 2.15rem; font-weight: 800; color: #0f172a; margin-bottom: 1rem;">Curated Invoice Templates Gallery</h1>
        <p style="font-size: 1.05rem; color: #475569; line-height: 1.7; margin-bottom: 1.5rem;">Browse 13+ industry-tested billing templates designed for Indian and international businesses. Every template is 100% customizable with your own logo, brand colors, multi-currency formatting, and dynamic UPI QR codes, and exports as a crisp vector PDF with zero watermarks.</p>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.25rem; margin-bottom: 2rem;">
          ${templates
            .map(
              (t) => `<article style="border: 1px solid #e2e8f0; border-radius: 0.5rem; padding: 1.25rem; background: #f8fafc;">
            <h2 style="margin-top: 0; font-size: 1.15rem;"><a href="${t.href}" style="color: #2563eb; text-decoration: none;">${t.name}</a></h2>
            <p style="color: #475569; margin: 0; font-size: 0.95rem; line-height: 1.6;">${t.desc}</p>
          </article>`,
            )
            .join("\n          ")}
        </div>
        <h2 style="font-size: 1.45rem; color: #0f172a; margin-top: 2rem;">How to Customize Any Template in 60 Seconds</h2>
        <p style="color: #475569; line-height: 1.7;">Click any industry template above to open it directly in the interactive editor. Upload your company logo, pick a header accent color that matches your brand identity, select your currency (INR, USD, EUR, GBP, AED, or 160+ others), and enter your UPI ID to embed a scannable payment QR code. When ready, export an A4 print-ready vector PDF or share via WhatsApp and email with one click.</p>
        ${renderFaqSection([
          {
            q: "Are all 13+ industry templates free without watermarks?",
            a: "Yes. Every template in our gallery is 100% free for commercial and personal use with zero watermarks on exported PDFs.",
          },
          {
            q: "Can I change colors, fonts, and currency on a template?",
            a: "Yes. Every template supports custom logo uploads, full hex color customization, and 160+ international currencies.",
          },
        ])}`;
  } else if (cleanPath === "/about") {
    mainHtml = `<h1 style="font-size: 2.15rem; font-weight: 800; color: #0f172a; margin-bottom: 1rem;">About Invoice Genius</h1>
        <p style="font-size: 1.05rem; color: #475569; line-height: 1.7; margin-bottom: 1.5rem;">Invoice Genius is a free, privacy-first online billing and Indian GST invoicing platform built for freelancers, startups, agencies, consultants, and small businesses across India and worldwide.</p>
        <h2 style="font-size: 1.45rem; color: #0f172a;">1. Our Mission: Accessible, Watermark-Free Billing</h2>
        <p style="color: #475569; line-height: 1.7;">Independent professionals and small business owners shouldn't have to pay recurring monthly software subscriptions or accept intrusive third-party watermarks just to send a clean PDF invoice. Invoice Genius provides 12+ dedicated document generators—including Standard Invoices, Indian GST Tax Invoices, Price Quotations, Cost Estimates, Proforma Invoices, Payment Receipts, Cash Vouchers, Purchase Orders, Credit Notes, Credit Memos, and Delivery Challans—completely free of charge.</p>
        <h2 style="font-size: 1.45rem; color: #0f172a;">2. Built for Speed, Privacy &amp; Instant UPI Payments</h2>
        <p style="color: #475569; line-height: 1.7;">In guest mode, your company details, client names, line items, and financial figures are processed locally inside your browser without requiring sign-up. You can embed a dynamic NPCI-standard UPI QR code directly on every PDF so domestic clients pay via Google Pay, PhonePe, or Paytm with 0% gateway fees, or switch effortlessly between 160+ global currencies for international client billing.</p>
        <h2 style="font-size: 1.45rem; color: #0f172a;">3. Editorial Standards &amp; Compliance Resources</h2>
        <p style="color: #475569; line-height: 1.7;">Alongside our generators, our <a href="/guides" style="color: #2563eb;">Invoicing &amp; GST Compliance Guides</a> break down CGST/SGST/IGST rules, HSN/SAC digit requirements, TDS Section 194J, and international export billing best practices so businesses stay audit-ready.</p>
        <h2 style="font-size: 1.45rem; color: #0f172a;">4. Who Uses Invoice Genius?</h2>
        <p style="color: #475569; line-height: 1.7;">From solo software developers, designers, and tutors to D2C retail merchants, wholesalers, and growing B2B agencies, thousands of professionals rely on Invoice Genius every month to generate crisp, A4-formatted PDF bills, quotations, and payment receipts without account lock-in or hidden branding watermarks. Whether you bill once a week or fifty times a day, our tools keep your workflow fast, compliant, and completely free.</p>
        <p style="margin-top: 1.5rem;"><a href="/invoice/new" style="display: inline-block; background: #2563eb; color: #ffffff; padding: 0.75rem 1.25rem; border-radius: 0.5rem; text-decoration: none; font-weight: 600;">Start Creating Free Invoices &rarr;</a></p>`;
  } else if (cleanPath === "/contact") {
    mainHtml = `<h1 style="font-size: 2.15rem; font-weight: 800; color: #0f172a; margin-bottom: 1rem;">Contact &amp; Support</h1>
        <p style="font-size: 1.05rem; color: #475569; line-height: 1.7; margin-bottom: 1.5rem;">Have a question about Indian GST invoice templates, HSN/SAC fields, dynamic UPI QR codes, multi-currency formatting, feature requests, or bug reports? Reach out directly to the Invoice Genius support team—we read every message.</p>
        <div style="border: 1px solid #e2e8f0; border-radius: 0.5rem; padding: 1.5rem; background: #f8fafc; margin-bottom: 1.5rem;">
          <h2 style="margin-top: 0; font-size: 1.25rem; color: #0f172a;">Direct Support Channels</h2>
          <p style="color: #475569; margin-bottom: 0.5rem;"><strong>Support Email:</strong> support@invoicegenius.in</p>
          <p style="color: #475569; margin-bottom: 0.5rem;"><strong>Typical Response Time:</strong> Within 24–48 business hours (Monday to Saturday, IST).</p>
          <p style="color: #475569; margin: 0;">You can submit a support ticket, template suggestion, partnership proposal, or data deletion request directly via the interactive contact form on this page or by emailing us.</p>
        </div>
        <h2 style="font-size: 1.35rem; color: #0f172a;">Common Topics We Can Help With</h2>
        <ul style="color: #334155; line-height: 1.75;">
          <li><strong>Template &amp; Feature Requests:</strong> Need a new industry template, custom tax field, or regional currency format? Let us know which fields your workflow needs.</li>
          <li><strong>PDF Export &amp; Browser Troubleshooting:</strong> If a logo upload or print layout behaves unexpectedly on mobile or desktop, share your browser version and steps to reproduce.</li>
          <li><strong>Privacy &amp; Data Requests:</strong> Questions about guest-mode local storage or removing optionally saved account documents are handled promptly.</li>
        </ul>
        <h2 style="font-size: 1.35rem; color: #0f172a;">Helpful Self-Service Guides</h2>
        <ul style="color: #334155; line-height: 1.75;">
          <li>Looking for GST compliance rules? Read our <a href="/guides/gst-invoice-format" style="color: #2563eb;">Indian GST Invoice Rules &amp; HSN Guide</a>.</li>
          <li>Need help setting up instant UPI payments? Check our <a href="/guides/upi-qr-code-invoice" style="color: #2563eb;">Dynamic UPI QR Invoice Guide</a>.</li>
          <li>Want to learn how guest mode protects your data? Review our <a href="/privacy" style="color: #2563eb;">Privacy Policy</a>.</li>
        </ul>
        <h2 style="font-size: 1.35rem; color: #0f172a;">Business Partnerships &amp; Feedback</h2>
        <p style="color: #475569; line-height: 1.7;">Accountants, CA firms, startup incubators, and freelance communities looking to recommend or integrate our free billing tools are welcome to reach out via email. We continuously refine our document templates based on real feedback from Indian GST taxpayers and global independent contractors. Every suggestion helps make Invoice Genius faster, clearer, and more reliable for small businesses everywhere—please include screenshots or sample field requirements when requesting new layouts.</p>`;
  } else if (cleanPath === "/privacy") {
    mainHtml = `<h1 style="font-size: 2.15rem; font-weight: 800; color: #0f172a; margin-bottom: 1rem;">Privacy Policy</h1>
        <p style="font-size: 1.05rem; color: #475569; line-height: 1.7; margin-bottom: 1.5rem;">Your financial privacy matters. This Privacy Policy explains how Invoice Genius (https://invoicegenius.in) collects, processes, and protects information when you create invoices, quotes, receipts, and business documents on our platform.</p>
        <h2 style="font-size: 1.35rem; color: #0f172a;">1. Client-Side Guest Mode &amp; Local Browser Processing</h2>
        <p style="color: #475569; line-height: 1.7;">Invoice Genius is engineered with a privacy-first architecture. When you use any generator in guest mode without signing in, your company name, logo, client billing addresses, line-item rates, tax numbers, and UPI IDs are processed directly inside your browser and stored only in your device's local storage. None of your guest-mode invoice records are uploaded to our servers.</p>
        <h2 style="font-size: 1.35rem; color: #0f172a;">2. Optional Account Storage &amp; Contact Inquiries</h2>
        <p style="color: #475569; line-height: 1.7;">If you explicitly choose to sign in to save documents across devices or submit an inquiry through our <a href="/contact" style="color: #2563eb;">Contact page</a>, we store only the information necessary to provide your saved document dashboard or reply to your support message.</p>
        <h2 style="font-size: 1.35rem; color: #0f172a;">3. Zero Data Selling, Cookies &amp; Security</h2>
        <p style="color: #475569; line-height: 1.7;">We never sell, rent, or trade user billing data, client lists, or financial metrics to advertisers or third-party brokers. All traffic to invoicegenius.in is encrypted via HTTPS with HSTS protection. You may clear your browser storage at any time or request deletion of stored records by emailing support@invoicegenius.in.</p>
        <h2 style="font-size: 1.35rem; color: #0f172a;">4. Policy Updates &amp; Contact Information</h2>
        <p style="color: #475569; line-height: 1.7;">We may update this Privacy Policy periodically as new features or compliance standards are introduced. Any material changes are reflected by updating the revision date on this page. If you have privacy questions under Indian DPDP Act guidelines or GDPR, or wish to verify how local browser storage handles your billing drafts, write to support@invoicegenius.in at any time and our team will respond promptly.</p>`;
  } else if (cleanPath === "/terms") {
    mainHtml = `<h1 style="font-size: 2.15rem; font-weight: 800; color: #0f172a; margin-bottom: 1rem;">Terms of Service</h1>
        <p style="font-size: 1.05rem; color: #475569; line-height: 1.7; margin-bottom: 1.5rem;">By accessing and using Invoice Genius (https://invoicegenius.in), you agree to the following Terms of Service governing our free online billing, quotation, proforma, receipt, purchase order, and vector PDF generation tools.</p>
        <h2 style="font-size: 1.35rem; color: #0f172a;">1. Permitted Commercial &amp; Personal Use</h2>
        <p style="color: #475569; line-height: 1.7;">Invoice Genius grants freelancers, agencies, startups, and businesses a free license to use our online templates and PDF generators for legitimate invoicing, quotations, proforma bills, payment receipts, delivery challans, and accounting documentation. You agree not to use the platform for fraudulent billing, tax evasion, impersonation, or unlawful activity.</p>
        <h2 style="font-size: 1.35rem; color: #0f172a;">2. Tax Calculation &amp; Statutory Compliance Responsibility</h2>
        <p style="color: #475569; line-height: 1.7;">While our generators assist with Indian GST (CGST, SGST, IGST), HSN/SAC code formatting, discounts, and multi-currency arithmetic, Invoice Genius does not provide formal tax, legal, or accounting advice. Users are solely responsible for verifying tax slabs, GSTIN accuracy, statutory thresholds, and GSTR filings with a qualified Chartered Accountant or tax advisor.</p>
        <h2 style="font-size: 1.35rem; color: #0f172a;">3. Intellectual Property &amp; Ownership of Generated Documents</h2>
        <p style="color: #475569; line-height: 1.7;">You retain 100% ownership of all business details, uploaded logos, client records, and exported PDF documents you create on Invoice Genius. Platform software code, UI components, and brand assets remain the intellectual property of Invoice Genius.</p>
        <h2 style="font-size: 1.35rem; color: #0f172a;">4. Service Availability &amp; Limitation of Liability</h2>
        <p style="color: #475569; line-height: 1.7;">Core billing tools are provided free of charge on an "as-is" and "as-available" basis without warranty of uninterrupted uptime. To the maximum extent permitted by law, Invoice Genius is not liable for indirect or consequential damages arising from billing errors or browser data loss. Questions may be sent to support@invoicegenius.in.</p>
        <h2 style="font-size: 1.35rem; color: #0f172a;">5. Governing Law &amp; Changes to Terms</h2>
        <p style="color: #475569; line-height: 1.7;">These Terms of Service are governed by the applicable laws of India. Continued use of invoicegenius.in following updates to these terms constitutes acceptance of the revised terms.</p>`;
  } else if (TOOL_SPECS[cleanPath]) {
    const spec = TOOL_SPECS[cleanPath];
    mainHtml = `<h1 style="font-size: 2.15rem; font-weight: 800; color: #0f172a; margin-bottom: 1rem;">${spec.h1}</h1>
        <p style="font-size: 1.05rem; color: #475569; line-height: 1.7; margin-bottom: 1.5rem;">${spec.intro}</p>

        <h2 style="font-size: 1.4rem; color: #0f172a; margin-top: 1.75rem;">How to Use This Generator (Step-by-Step)</h2>
        <ol style="color: #334155; line-height: 1.75; padding-left: 1.25rem;">
          ${spec.steps.map((s) => `<li style="margin-bottom: 0.5rem;"><strong>${s.name}:</strong> ${s.text}</li>`).join("\n          ")}
        </ol>

        <h2 style="font-size: 1.4rem; color: #0f172a; margin-top: 1.75rem;">${spec.example.title}</h2>
        <div style="border: 1px solid #e2e8f0; border-radius: 0.5rem; padding: 1.25rem; background: #f8fafc; margin-bottom: 1.5rem;">
          <p style="color: #334155; margin: 0 0 0.5rem; line-height: 1.6;"><strong>Scenario:</strong> ${spec.example.scenario}</p>
          <p style="color: #475569; margin: 0; line-height: 1.6; font-size: 0.95rem;"><strong>Breakdown:</strong> ${spec.example.breakdown}</p>
        </div>

        <h2 style="font-size: 1.4rem; color: #0f172a;">Key Fields Included</h2>
        <ul style="color: #334155; line-height: 1.75;">
          ${spec.fields.map((f) => `<li>${f}</li>`).join("\n          ")}
        </ul>

        <h2 style="font-size: 1.4rem; color: #0f172a; margin-top: 1.75rem;">Compliance &amp; Formatting Best Practices</h2>
        <ul style="color: #334155; line-height: 1.75;">
          ${spec.tips.map((t) => `<li>${t}</li>`).join("\n          ")}
        </ul>

        <h2 style="font-size: 1.4rem; color: #0f172a; margin-top: 1.75rem;">Who This Tool Is Built For</h2>
        <p style="color: #475569; line-height: 1.7;">${spec.audience}</p>
        <p style="margin-top: 1.25rem; color: #475569;">Related tools &amp; guides: <a href="/tax-invoice/new" style="color: #2563eb;">GST Tax Invoice</a> &middot; <a href="/quote/new" style="color: #2563eb;">Price Quote</a> &middot; <a href="/receipt/new" style="color: #2563eb;">Payment Receipt</a> &middot; <a href="/templates" style="color: #2563eb;">All Templates</a> &middot; <a href="/guides" style="color: #2563eb;">Invoicing Guides</a></p>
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
