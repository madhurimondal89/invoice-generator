import { generateSubpageFallback, GUIDE_FAQS, TOOL_SPECS } from "./seoContent";

export interface RouteSeoData {
  title: string;
  description: string;
  canonical: string;
  isNotFound?: boolean;
  breadcrumbs?: Array<{ name: string; url: string }>;
  isArticle?: boolean;
}

const BASE_URL = "https://invoicegenius.in";

const routesSeoMap: Record<
  string,
  {
    title: string;
    description: string;
    breadcrumbs?: Array<{ name: string; url: string }>;
    isArticle?: boolean;
  }
> = {
  "/": {
    title: "Invoice Genius - Free GST Invoice & Receipt Generator",
    description:
      "Create 100% free GST invoices, quotes, receipts, and purchase orders in seconds. Includes instant UPI QR codes, multi-currency support, and vector PDF export.",
    breadcrumbs: [{ name: "Home", url: `${BASE_URL}/` }],
  },
  "/templates": {
    title: "Curated Invoice Templates Gallery | Invoice Genius",
    description:
      "Browse 13+ professional invoice templates for SaaS, freelancers, agencies, consulting, healthcare, and retail. 100% customizable and free.",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Templates", url: `${BASE_URL}/templates` },
    ],
  },
  "/invoice/new": {
    title: "Free Standard Invoice Generator Online | Invoice Genius",
    description:
      "Create professional standard invoices with custom branding, line items, multi-currency support, dynamic UPI QR codes, and instant PDF download.",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Tools", url: `${BASE_URL}/templates` },
      { name: "Standard Invoice", url: `${BASE_URL}/invoice/new` },
    ],
  },
  "/tax-invoice/new": {
    title: "Free GST Tax Invoice Generator Online | Invoice Genius",
    description:
      "Generate Indian GST-compliant invoices with GSTIN, HSN/SAC codes, state codes, CGST, SGST, IGST calculations, and vector PDF export.",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Tools", url: `${BASE_URL}/templates` },
      { name: "GST Tax Invoice", url: `${BASE_URL}/tax-invoice/new` },
    ],
  },
  "/proforma-invoice/new": {
    title: "Free Proforma Invoice Generator Online | Invoice Genius",
    description:
      "Create professional proforma invoices for domestic and international client agreements with estimated pricing and payment terms.",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Tools", url: `${BASE_URL}/templates` },
      { name: "Proforma Invoice", url: `${BASE_URL}/proforma-invoice/new` },
    ],
  },
  "/quote/new": {
    title: "Free Price Quote & Estimate Maker | Invoice Genius",
    description:
      "Generate clean price quotations and project cost estimates with itemized services, tax rates, validity periods, and PDF download.",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Tools", url: `${BASE_URL}/templates` },
      { name: "Quote Maker", url: `${BASE_URL}/quote/new` },
    ],
  },
  "/estimate/new": {
    title: "Free Cost Estimate Maker Online | Invoice Genius",
    description:
      "Generate detailed project cost estimates, commercial bids, and quotes with itemized labor, materials, and terms.",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Tools", url: `${BASE_URL}/templates` },
      { name: "Cost Estimate", url: `${BASE_URL}/estimate/new` },
    ],
  },
  "/receipt/new": {
    title: "Free Payment Receipt Maker Online | Invoice Genius",
    description:
      "Generate official payment acknowledgment receipts with transaction IDs, payment methods, and instant WhatsApp or PDF sharing.",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Tools", url: `${BASE_URL}/templates` },
      { name: "Payment Receipt", url: `${BASE_URL}/receipt/new` },
    ],
  },
  "/sales-receipt/new": {
    title: "Free Sales Receipt Maker Online | Invoice Genius",
    description:
      "Create clean itemized sales receipts for point-of-sale transactions, retail purchases, and customer order fulfillment.",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Tools", url: `${BASE_URL}/templates` },
      { name: "Sales Receipt", url: `${BASE_URL}/sales-receipt/new` },
    ],
  },
  "/cash-receipt/new": {
    title: "Free Cash Voucher & Payment Receipt Maker | Invoice Genius",
    description:
      "Issue printable cash vouchers and payment acknowledgment slips with recipient details and authorization signatures.",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Tools", url: `${BASE_URL}/templates` },
      { name: "Cash Receipt", url: `${BASE_URL}/cash-receipt/new` },
    ],
  },
  "/purchase-order/new": {
    title: "Free Purchase Order Generator Online | Invoice Genius",
    description:
      "Draft official procurement purchase orders with vendor contacts, shipping terms, delivery schedules, and payment terms.",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Tools", url: `${BASE_URL}/templates` },
      { name: "Purchase Order", url: `${BASE_URL}/purchase-order/new` },
    ],
  },
  "/credit-note/new": {
    title: "Free Credit Note & Memo Generator | Invoice Genius",
    description:
      "Issue accounting credit notes and credit memos for sales returns, invoice discounts, pricing adjustments, and corrections.",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Tools", url: `${BASE_URL}/templates` },
      { name: "Credit Note", url: `${BASE_URL}/credit-note/new` },
    ],
  },
  "/credit-memo/new": {
    title: "Free Credit Memo Maker Online | Invoice Genius",
    description:
      "Create accounting credit memos for product returns, price adjustments, and account balance reconciliations.",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Tools", url: `${BASE_URL}/templates` },
      { name: "Credit Memo", url: `${BASE_URL}/credit-memo/new` },
    ],
  },
  "/delivery-note/new": {
    title: "Free Delivery Note & Delivery Challan Maker | Invoice Genius",
    description:
      "Create and print official delivery notes and dispatch challans with itemized packages, receiver signatures, and vehicle details.",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Tools", url: `${BASE_URL}/templates` },
      { name: "Delivery Note", url: `${BASE_URL}/delivery-note/new` },
    ],
  },
  "/hand-bill/new": {
    title: "Hand Bill & Bill Book Maker | Printable Pad | Invoice Genius",
    description:
      "Design your company header, choose from 14 printable hand bill & cash memo templates, and print blank A4, A5, or A6 bill books to fill out by hand.",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Tools", url: `${BASE_URL}/templates` },
      { name: "Hand Bill Maker", url: `${BASE_URL}/hand-bill/new` },
    ],
  },
  "/about": {
    title: "About Invoice Genius - Free Billing & Invoicing Platform",
    description:
      "Learn about Invoice Genius, our mission to provide free, watermark-free invoicing tools with UPI payments for freelancers and businesses.",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "About Us", url: `${BASE_URL}/about` },
    ],
  },
  "/contact": {
    title: "Contact & Support | Invoice Genius",
    description:
      "Get in touch with the Invoice Genius team for customer support, feature requests, feedback, or business inquiries.",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Contact", url: `${BASE_URL}/contact` },
    ],
  },
  "/privacy": {
    title: "Privacy Policy | Invoice Genius",
    description:
      "Read the Invoice Genius Privacy Policy. Learn how client-side invoice generation keeps your billing, tax, and UPI data private in your browser.",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Privacy Policy", url: `${BASE_URL}/privacy` },
    ],
  },
  "/terms": {
    title: "Terms of Service | Invoice Genius",
    description:
      "Read the terms of service and acceptable use conditions for using Invoice Genius billing and invoice generators.",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Terms of Service", url: `${BASE_URL}/terms` },
    ],
  },
  "/invoices": {
    title: "My Invoices & Documents Dashboard | Invoice Genius",
    description:
      "Manage, preview, and export your saved invoices, quotations, receipts, and purchase orders.",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "My Invoices", url: `${BASE_URL}/invoices` },
    ],
  },
  "/guides": {
    title: "Invoicing & GST Compliance Guides | Invoice Genius",
    description:
      "Practical, in-depth guides for freelancers and business owners on Indian GST rules, HSN codes, UPI QR payments, and invoicing best practices.",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Guides", url: `${BASE_URL}/guides` },
    ],
  },
  "/guides/gst-invoice-format": {
    title: "Indian GST Invoice Format & Rules | Invoice Genius",
    description:
      "Complete guide to Indian GST invoice formats, mandatory GSTIN fields, HSN/SAC codes, CGST, SGST, IGST tax calculation rules, and free generator.",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Guides", url: `${BASE_URL}/guides` },
      { name: "GST Invoice Guide", url: `${BASE_URL}/guides/gst-invoice-format` },
    ],
    isArticle: true,
  },
  "/guides/upi-qr-code-invoice": {
    title: "How to Add UPI QR Codes to Invoices | Invoice Genius",
    description:
      "Learn how to add scannable GPay, PhonePe, and Paytm UPI QR codes directly onto your PDF invoices for instant bank settlement with zero transaction fees.",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Guides", url: `${BASE_URL}/guides` },
      { name: "UPI QR Invoicing", url: `${BASE_URL}/guides/upi-qr-code-invoice` },
    ],
    isArticle: true,
  },
  "/guides/proforma-vs-tax-invoice": {
    title: "Proforma vs Tax Invoice vs Quotation | Invoice Genius",
    description:
      "Comprehensive comparison matrix between Proforma Invoices, Tax Invoices, and Quotations. Learn when to issue each document legally.",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Guides", url: `${BASE_URL}/guides` },
      { name: "Proforma vs Tax Invoice", url: `${BASE_URL}/guides/proforma-vs-tax-invoice` },
    ],
    isArticle: true,
  },
  "/guides/freelance-invoice-guide": {
    title: "Freelance Invoicing Guide & Templates | Invoice Genius",
    description:
      "Essential invoicing guide for Indian and global freelancers. Learn how to draft payment terms, prevent late payments, and bill international clients.",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Guides", url: `${BASE_URL}/guides` },
      { name: "Freelance Invoicing", url: `${BASE_URL}/guides/freelance-invoice-guide` },
    ],
    isArticle: true,
  },
  "/guides/hand-bill-book-guide": {
    title: "Hand Bill & Bill Book Printing Guide: A4, A5 & A6 Cash Memo Templates | Invoice Genius",
    description:
      "Learn how to design, customize, and print blank hand bills and sequential bill books (A4, A5 2-Up, 3-Up, A6 4-Up) for retail shops and small businesses.",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Guides", url: `${BASE_URL}/guides` },
      { name: "Hand Bill & Bill Book Guide", url: `${BASE_URL}/guides/hand-bill-book-guide` },
    ],
    isArticle: true,
  },
  "/guides/invoice-genius-vs-zoho-vyapar": {
    title: "Invoice Genius vs Zoho Invoice vs Vyapar (2026 Comparison) | Invoice Genius",
    description:
      "Honest side-by-side comparison of Invoice Genius, Zoho Invoice, and Vyapar for Indian freelancers and small businesses: pricing, UPI QR, guest mode, and hand bills.",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Guides", url: `${BASE_URL}/guides` },
      { name: "Invoice Genius vs Zoho vs Vyapar", url: `${BASE_URL}/guides/invoice-genius-vs-zoho-vyapar` },
    ],
    isArticle: true,
  },
  "/guides/gst-rate-hsn-code-guide": {
    title: "GST Rate Chart & Common HSN / SAC Codes (2026 India) | Invoice Genius",
    description:
      "Quick reference guide to Indian GST tax slabs (0%, 5%, 12%, 18%, 28%) and common HSN & SAC codes for IT services, freelancing, retail, and construction.",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Guides", url: `${BASE_URL}/guides` },
      { name: "GST Rate & HSN/SAC Guide", url: `${BASE_URL}/guides/gst-rate-hsn-code-guide` },
    ],
    isArticle: true,
  },
  "/guides/invoicing-billing-glossary": {
    title: "Invoicing, GST & Billing Glossary (Key Terms Explained) | Invoice Genius",
    description:
      "Plain-English glossary of invoicing, GST, UPI QR, proforma, credit note, HSN/SAC, and accounting terms for freelancers and small business owners.",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Guides", url: `${BASE_URL}/guides` },
      { name: "Invoicing & Billing Glossary", url: `${BASE_URL}/guides/invoicing-billing-glossary` },
    ],
    isArticle: true,
  },
  "/guides/rent-receipt-cash-voucher-guide": {
    title: "Rent Receipt, Cash Voucher & Payment Receipt Format Guide | Invoice Genius",
    description:
      "Learn the mandatory fields for Indian HRA rent receipts, cash vouchers, and formal payment receipts—plus generate free watermark-free PDFs online.",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Guides", url: `${BASE_URL}/guides` },
      { name: "Rent Receipt & Cash Voucher Guide", url: `${BASE_URL}/guides/rent-receipt-cash-voucher-guide` },
    ],
    isArticle: true,
  },
  "/guides/export-invoice-lut-guide": {
    title: "Export of Services Invoice under LUT (0% IGST India) | Invoice Genius",
    description:
      "How Indian freelancers, SaaS founders, and agencies bill US, UK, and EU clients at 0% GST using Form GST RFD-11 (LUT), FIRC, and multi-currency PDFs.",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Guides", url: `${BASE_URL}/guides` },
      { name: "Export Invoice under LUT", url: `${BASE_URL}/guides/export-invoice-lut-guide` },
    ],
    isArticle: true,
  },
  "/guides/delivery-challan-vs-tax-invoice": {
    title: "Delivery Challan vs Tax Invoice (CGST Rule 55 Guide) | Invoice Genius",
    description:
      "When to issue a Delivery Challan instead of a GST Tax Invoice under CGST Rule 55—job work, branch stock transfers, and goods on approval.",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Guides", url: `${BASE_URL}/guides` },
      { name: "Delivery Challan vs Tax Invoice", url: `${BASE_URL}/guides/delivery-challan-vs-tax-invoice` },
    ],
    isArticle: true,
  },
  "/guides/purchase-order-vs-invoice": {
    title: "Purchase Order (PO) vs Invoice: Complete B2B Guide | Invoice Genius",
    description:
      "Understand the difference between a Purchase Order (issued by the buyer) and a Commercial Invoice (issued by the seller), plus how 3-way matching works.",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Guides", url: `${BASE_URL}/guides` },
      { name: "Purchase Order vs Invoice", url: `${BASE_URL}/guides/purchase-order-vs-invoice` },
    ],
    isArticle: true,
  },
};

export function getRouteSeo(rawPath: string): RouteSeoData {
  const cleanPath = rawPath.split("?")[0].replace(/\/$/, "") || "/";

  if (routesSeoMap[cleanPath]) {
    return {
      title: routesSeoMap[cleanPath].title,
      description: routesSeoMap[cleanPath].description,
      canonical: `${BASE_URL}${cleanPath === "/" ? "/" : cleanPath}`,
      breadcrumbs: routesSeoMap[cleanPath].breadcrumbs,
      isArticle: routesSeoMap[cleanPath].isArticle,
      isNotFound: false,
    };
  }

  const dynamicPattern = /^\/(invoice|tax-invoice|proforma-invoice|quote|estimate|receipt|sales-receipt|cash-receipt|purchase-order|credit-note|credit-memo|delivery-note)\/([a-zA-Z0-9_-]+)$/;
  const match = cleanPath.match(dynamicPattern);
  if (match) {
    const docType = match[1].replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    return {
      title: `Edit ${docType} | Invoice Genius`,
      description: `Edit, preview, and download your ${docType} document with Invoice Genius.`,
      canonical: `${BASE_URL}${cleanPath}`,
      breadcrumbs: [
        { name: "Home", url: `${BASE_URL}/` },
        { name: "Tools", url: `${BASE_URL}/templates` },
        { name: docType, url: `${BASE_URL}${cleanPath}` },
      ],
      isNotFound: false,
    };
  }

  return {
    title: "Page Not Found | Invoice Genius",
    description: "The page you are looking for does not exist on Invoice Genius.",
    canonical: `${BASE_URL}/404`,
    isNotFound: true,
  };
}

function generateRouteSchema(cleanPath: string, seo: RouteSeoData): string {
  const graph: any[] = [];

  // 1. Organization (Present on all pages)
  graph.push({
    "@type": "Organization",
    "@id": `${BASE_URL}/#organization`,
    "name": "Invoice Genius",
    "alternateName": "InvoiceGenius.in",
    "disambiguatingDescription": "Free web-based GST invoice, hand bill, and UPI QR billing generator for Indian freelancers and small businesses, operated at invoicegenius.in",
    "url": `${BASE_URL}/`,
    "logo": `${BASE_URL}/og-image.png`,
    "sameAs": ["https://github.com/madhurimondal89/invoice-generator"],
  });

  // 1b. WebSite + SearchAction (Homepage)
  if (cleanPath === "/" || cleanPath === "") {
    graph.push({
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      "name": "Invoice Genius",
      "alternateName": "InvoiceGenius.in",
      "url": `${BASE_URL}/`,
      "potentialAction": {
        "@type": "SearchAction",
        "target": `${BASE_URL}/templates?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    });
  }

  // 2. Breadcrumbs
  if (seo.breadcrumbs && seo.breadcrumbs.length > 1) {
    graph.push({
      "@type": "BreadcrumbList",
      "itemListElement": seo.breadcrumbs.map((crumb, idx) => ({
        "@type": "ListItem",
        "position": idx + 1,
        "name": crumb.name,
        "item": crumb.url,
      })),
    });
  }

  // 3. Homepage-only Schema: WebApplication, FAQPage, HowTo
  if (cleanPath === "/" || cleanPath === "") {
    graph.push(
      {
        "@type": "WebApplication",
        "@id": `${BASE_URL}/#webapp`,
        "name": "Invoice Genius",
        "url": `${BASE_URL}/`,
        "applicationCategory": "BusinessApplication",
        "operatingSystem": "All",
        "browserRequirements": "Requires JavaScript. Requires HTML5.",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "INR",
          "availability": "https://schema.org/InStock",
        },
        "description": "Free online professional invoice and business document generator with instant vector PDF export, dynamic UPI QR code payments, GST calculation, and customizable industry templates.",
        "featureList": [
          "Dynamic UPI QR Code Generation (PhonePe, Google Pay, Paytm)",
          "Watermark-Free High Resolution Vector PDF Export",
          "GST & Multi-Tier Tax Calculations (CGST, SGST, IGST, VAT)",
          "1-Click WhatsApp & Email Share",
          "Multi-Currency Support (INR ₹, USD $, EUR €, GBP £, BDT ৳)",
          "Curated Pro Templates for SaaS, Freelancers, Healthcare & Education",
          "Full Color Picker for Header & Footer Brand Customization",
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${BASE_URL}/#faq`,
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Is Invoice Genius really 100% free to use?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, absolutely. There are no trial periods, hidden subscription fees, or limits on the number of invoices you can create. Generated PDF documents are completely clean and free of watermarks or forced platform logos.",
            },
          },
          {
            "@type": "Question",
            "name": "How does the UPI QR Code payment feature work?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "When creating an invoice, you can simply type in your Virtual Payment Address (e.g., yourname@okhdfcbank or phone@paytm). Our system dynamically encodes this into an NPCI-compliant payment QR code embedded on the bill. Clients can scan it with Google Pay, PhonePe, Paytm, or BHIM to send money directly to your bank account with zero payment gateway processing fees.",
            },
          },
          {
            "@type": "Question",
            "name": "Can I create GST-compliant tax invoices with HSN/SAC codes?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Invoice Genius includes a specialized GST Invoice format that supports supplier GSTIN, recipient GSTIN, state code, place of supply, HSN/SAC classification, and calculates split CGST, SGST, or IGST tax breakdowns automatically.",
            },
          },
          {
            "@type": "Question",
            "name": "What other documents besides invoices can I generate?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "In addition to standard and tax invoices, you can generate Price Quotations / Estimates, Payment Receipts, Cash Vouchers, Purchase Orders (PO), Credit Notes / Memos, and Printable Hand Bills.",
            },
          },
          {
            "@type": "Question",
            "name": "Do I have to register an account to download my bills?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No registration is required. You can jump directly into the builder, customize your bill, and click Download PDF or Print. Creating a free account is entirely optional and allows you to save drafts and document history in your personal dashboard.",
            },
          },
          {
            "@type": "Question",
            "name": "Which currencies and custom branding options are available?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We support Indian Rupee (INR ₹), US Dollar (USD $), Euro (EUR €), British Pound (GBP £), Bangladeshi Taka (BDT ৳), UAE Dirham (AED), and other major currencies. You can also customize the header banner color and footer/accent color using our built-in palette and custom hex color pickers.",
            },
          },
        ],
      },
      {
        "@type": "HowTo",
        "@id": `${BASE_URL}/#howto`,
        "name": "How to Create and Download a Professional Invoice in 60 Seconds",
        "description": "Step-by-step guide to generating a professional, watermark-free invoice with UPI QR code using Invoice Genius.",
        "step": [
          {
            "@type": "HowToStep",
            "position": 1,
            "name": "Choose a Document Type or Template",
            "text": "Select from Standard Invoice, GST Invoice, Quote, Receipt, or choose one of our 13+ curated industry templates.",
          },
          {
            "@type": "HowToStep",
            "position": 2,
            "name": "Enter Company and Client Details",
            "text": "Fill in your business name, address, contact email, and client billing information.",
          },
          {
            "@type": "HowToStep",
            "position": 3,
            "name": "Add Line Items and Tax Rates",
            "text": "Add services or products, specify rates, quantities, and applicable GST or sales tax percentages.",
          },
          {
            "@type": "HowToStep",
            "position": 4,
            "name": "Add UPI ID and Download Vector PDF",
            "text": "Enter your UPI ID to generate a scannable payment QR code, then click Download PDF for an instant print-ready document.",
          },
        ],
      }
    );
  }

  // 4. Article & FAQPage Schema for Guides
  if (seo.isArticle) {
    graph.push({
      "@type": "Article",
      "@id": `${seo.canonical}#article`,
      "headline": seo.title.split(" | ")[0],
      "description": seo.description,
      "image": `${BASE_URL}/og-image.png`,
      "mainEntityOfPage": seo.canonical,
      "author": {
        "@type": "Organization",
        "name": "Invoice Genius Editorial Team",
        "url": `${BASE_URL}/about`,
      },
      "publisher": {
        "@type": "Organization",
        "name": "Invoice Genius",
        "url": `${BASE_URL}/`,
        "logo": `${BASE_URL}/og-image.png`,
      },
      "datePublished": "2026-10-01",
      "dateModified": "2026-12-14",
    });
    const guideFaqs = GUIDE_FAQS[cleanPath];
    if (guideFaqs && guideFaqs.length > 0) {
      graph.push({
        "@type": "FAQPage",
        "@id": `${seo.canonical}#faq`,
        "mainEntity": guideFaqs.map((item) => ({
          "@type": "Question",
          "name": item.q,
          "acceptedAnswer": { "@type": "Answer", "text": item.a },
        })),
      });
    }
  }

  // 5. Tool Pages: WebApplication + FAQPage + HowTo
  const toolSpec = TOOL_SPECS[cleanPath];
  if (toolSpec) {
    graph.push(
      {
        "@type": "WebApplication",
        "@id": `${seo.canonical}#webapp`,
        "name": toolSpec.h1,
        "url": seo.canonical,
        "applicationCategory": "BusinessApplication",
        "operatingSystem": "All",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "INR",
          "availability": "https://schema.org/InStock",
        },
        "description": seo.description,
        "featureList": toolSpec.fields,
      },
      {
        "@type": "FAQPage",
        "@id": `${seo.canonical}#faq`,
        "mainEntity": toolSpec.faqs.map((item) => ({
          "@type": "Question",
          "name": item.q,
          "acceptedAnswer": { "@type": "Answer", "text": item.a },
        })),
      },
      {
        "@type": "HowTo",
        "@id": `${seo.canonical}#howto`,
        "name": `How to Use the ${toolSpec.h1}`,
        "description": toolSpec.intro,
        "step": toolSpec.steps.map((s, idx) => ({
          "@type": "HowToStep",
          "position": idx + 1,
          "name": s.name,
          "text": s.text,
        })),
      },
    );
  }

  // 6. Special Pages
  if (cleanPath === "/templates") {
    graph.push({
      "@type": "CollectionPage",
      "@id": `${BASE_URL}/templates#webpage`,
      "url": `${BASE_URL}/templates`,
      "name": seo.title,
      "description": seo.description,
      "mainEntity": {
        "@type": "ItemList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "GST Tax Invoice Template", "url": `${BASE_URL}/tax-invoice/new` },
          { "@type": "ListItem", "position": 2, "name": "Standard Freelancer Invoice Template", "url": `${BASE_URL}/invoice/new` },
          { "@type": "ListItem", "position": 3, "name": "Price Quotation Template", "url": `${BASE_URL}/quote/new` },
          { "@type": "ListItem", "position": 4, "name": "Proforma Invoice Template", "url": `${BASE_URL}/proforma-invoice/new` },
          { "@type": "ListItem", "position": 5, "name": "Payment Receipt Template", "url": `${BASE_URL}/receipt/new` },
          { "@type": "ListItem", "position": 6, "name": "Purchase Order Template", "url": `${BASE_URL}/purchase-order/new` },
          { "@type": "ListItem", "position": 7, "name": "Delivery Note & Challan Template", "url": `${BASE_URL}/delivery-note/new` },
          { "@type": "ListItem", "position": 8, "name": "Credit Note Template", "url": `${BASE_URL}/credit-note/new` },
        ],
      },
    });
  } else if (cleanPath === "/about") {
    graph.push({
      "@type": "AboutPage",
      "@id": `${BASE_URL}/about#webpage`,
      "url": `${BASE_URL}/about`,
      "name": seo.title,
      "description": seo.description,
    });
  } else if (cleanPath === "/contact") {
    graph.push({
      "@type": "ContactPage",
      "@id": `${BASE_URL}/contact#webpage`,
      "url": `${BASE_URL}/contact`,
      "name": seo.title,
      "description": seo.description,
      "mainEntity": {
        "@type": "Organization",
        "name": "Invoice Genius",
        "contactPoint": {
          "@type": "ContactPoint",
          "contactType": "customer support",
          "email": "support@invoicegenius.in",
          "availableLanguage": ["English", "Hindi", "Bengali"],
        },
      },
    });
  } else if (cleanPath === "/privacy" || cleanPath === "/terms") {
    graph.push({
      "@type": "WebPage",
      "@id": `${seo.canonical}#webpage`,
      "url": seo.canonical,
      "name": seo.title,
      "description": seo.description,
    });
  }

  const schema = {
    "@context": "https://schema.org",
    "@graph": graph,
  };

  return `<script type="application/ld+json">\n${JSON.stringify(schema, null, 2)}\n</script>`;
}

export function injectSeo(html: string, rawPath: string): { html: string; status: number } {
  const cleanPath = rawPath.split("?")[0].replace(/\/$/, "") || "/";
  const seo = getRouteSeo(rawPath);

  let updated = html;

  updated = updated.replace(/<title>.*?<\/title>/i, `<title>${seo.title}</title>`);
  updated = updated.replace(/<meta\s+name="title"\s+content=".*?"\s*\/?>/i, `<meta name="title" content="${seo.title}" />`);
  updated = updated.replace(/<meta\s+name="description"\s+content=".*?"\s*\/?>/i, `<meta name="description" content="${seo.description}" />`);
  updated = updated.replace(/<link\s+rel="canonical"\s+href=".*?"\s*\/?>/i, `<link rel="canonical" href="${seo.canonical}" />`);
  if (cleanPath === "/" || cleanPath === "") {
    const hreflangTags = [
      `  <link rel="alternate" hreflang="en-IN" href="${BASE_URL}/" />`,
      `  <link rel="alternate" hreflang="en-US" href="https://usainvoice.invoicegenius.in/" />`,
      `  <link rel="alternate" hreflang="x-default" href="${BASE_URL}/" />`,
    ].join("\n");
    updated = updated.replace("</head>", `${hreflangTags}\n  </head>`);
  }
  updated = updated.replace(/<meta\s+property="og:title"\s+content=".*?"\s*\/?>/i, `<meta property="og:title" content="${seo.title}" />`);
  updated = updated.replace(/<meta\s+property="og:description"\s+content=".*?"\s*\/?>/i, `<meta property="og:description" content="${seo.description}" />`);
  updated = updated.replace(/<meta\s+property="og:url"\s+content=".*?"\s*\/?>/i, `<meta property="og:url" content="${seo.canonical}" />`);
  updated = updated.replace(/<meta\s+name="twitter:title"\s+content=".*?"\s*\/?>/i, `<meta name="twitter:title" content="${seo.title}" />`);
  updated = updated.replace(/<meta\s+name="twitter:description"\s+content=".*?"\s*\/?>/i, `<meta name="twitter:description" content="${seo.description}" />`);
  updated = updated.replace(/<meta\s+name="twitter:url"\s+content=".*?"\s*\/?>/i, `<meta name="twitter:url" content="${seo.canonical}" />`);

  if (seo.isNotFound) {
    if (/<meta\s+name="robots"\s+content=".*?"\s*\/?>/i.test(updated)) {
      updated = updated.replace(/<meta\s+name="robots"\s+content=".*?"\s*\/?>/i, `<meta name="robots" content="noindex, follow" />`);
    } else {
      updated = updated.replace("</head>", `  <meta name="robots" content="noindex, follow" />\n  </head>`);
    }
  }

  // Replace any existing JSON-LD schema with route-specific schema
  const newSchema = generateRouteSchema(cleanPath, seo);
  if (/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i.test(updated)) {
    updated = updated.replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i, newSchema);
  } else {
    updated = updated.replace("</head>", `${newSchema}\n  </head>`);
  }

  // Replace homepage fallback inside <div id="root"> in both dev (before <script type="module") and prod (before </body>)
  if (cleanPath !== "/" && cleanPath !== "") {
    const subpageHtml = generateSubpageFallback(cleanPath, seo);
    updated = updated.replace(
      /<div id="root">[\s\S]*<\/div>(\s*(?=<script type="module"|<\/body>))/i,
      `<div id="root">\n${subpageHtml}\n    </div>$1`,
    );
  }

  return {
    html: updated,
    status: seo.isNotFound ? 404 : 200,
  };
}
