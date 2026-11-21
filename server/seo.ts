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
      "Review the privacy practices, data handling, GDPR, and cookie policies for Invoice Genius.",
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
    title: "Invoicing Guides, GST Compliance & Financial Resources | Invoice Genius",
    description:
      "Practical, in-depth guides for freelancers and business owners on Indian GST rules, HSN codes, UPI QR payments, and invoicing best practices.",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Guides", url: `${BASE_URL}/guides` },
    ],
  },
  "/guides/gst-invoice-format": {
    title: "Indian GST Invoice Rules, Formats & HSN Guide | Invoice Genius",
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
    title: "How to Add Dynamic UPI QR Code to Invoices (0% Fees) | Invoice Genius",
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
    title: "Proforma Invoice vs Tax Invoice vs Quotation: Differences | Invoice Genius",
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
    title: "Freelance Invoicing Guide: Templates, Payment Terms & Tips | Invoice Genius",
    description:
      "Essential invoicing guide for Indian and global freelancers. Learn how to draft payment terms, prevent late payments, and bill international clients.",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Guides", url: `${BASE_URL}/guides` },
      { name: "Freelance Invoicing", url: `${BASE_URL}/guides/freelance-invoice-guide` },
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
    "url": `${BASE_URL}/`,
    "logo": `${BASE_URL}/favicon.svg`,
  });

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
          "priceCurrency": "USD",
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
            "name": "Is Invoice Genius completely free to use?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, Invoice Genius is 100% free with no hidden subscriptions, credit card requirements, or watermark branding on generated PDFs.",
            },
          },
          {
            "@type": "Question",
            "name": "How does the UPI QR Code payment feature work on invoices?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You can enter your UPI ID (VPA) in the invoice form. Invoice Genius dynamically generates a scannable UPI QR code on the invoice PDF. Clients can scan it with PhonePe, Google Pay, or Paytm to transfer payments directly to your bank account with 0% transaction fees.",
            },
          },
          {
            "@type": "Question",
            "name": "Can I generate GST-compliant tax invoices?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, Invoice Genius provides dedicated GST tax invoice layouts that support seller/buyer GSTINs, state codes, HSN/SAC codes, and itemized CGST, SGST, and IGST breakdowns.",
            },
          },
          {
            "@type": "Question",
            "name": "What document formats can I generate with Invoice Genius?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You can create Standard Invoices, GST Tax Invoices, Proforma Invoices, Quotations/Estimates, Payment Receipts, Cash Vouchers, Purchase Orders, and Credit Notes.",
            },
          },
          {
            "@type": "Question",
            "name": "Do I need to sign up or create an account to download invoices?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. You can generate and download invoices immediately in guest mode without creating an account. An optional login is available if you want to store and track invoices online.",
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

  // 4. Article Schema for Guides
  if (seo.isArticle) {
    graph.push({
      "@type": "Article",
      "@id": `${seo.canonical}#article`,
      "headline": seo.title.split(" | ")[0],
      "description": seo.description,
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
        "logo": `${BASE_URL}/favicon.svg`,
      },
      "datePublished": "2026-10-01",
      "dateModified": "2026-11-22",
    });
  }

  // 5. Special Pages
  if (cleanPath === "/about") {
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
    });
  }

  const schema = {
    "@context": "https://schema.org",
    "@graph": graph,
  };

  return `<script type="application/ld+json">\n${JSON.stringify(schema, null, 2)}\n</script>`;
}

function generateSubpageFallback(seo: RouteSeoData): string {
  const cleanHeading = seo.title.split(" | ")[0];
  return `<header style="padding: 1.5rem 2rem; border-bottom: 1px solid #e2e8f0; display: flex; justify-content: space-between; align-items: center; max-width: 1200px; margin: 0 auto;">
        <div style="display: flex; align-items: center; gap: 0.75rem;">
          <img src="/favicon.svg" alt="Invoice Genius Logo" width="36" height="36" />
          <span style="font-size: 1.25rem; font-weight: 700; color: #1e293b;">Invoice Genius</span>
        </div>
        <nav style="display: flex; gap: 1.25rem; flex-wrap: wrap;" aria-label="Main Navigation">
          <a href="/templates" style="color: #475569; text-decoration: none; font-weight: 500;">Templates</a>
          <a href="/invoice/new" style="color: #2563eb; text-decoration: none; font-weight: 600;">Create Invoice</a>
          <a href="/tax-invoice/new" style="color: #475569; text-decoration: none; font-weight: 500;">GST Invoice</a>
          <a href="/guides" style="color: #475569; text-decoration: none; font-weight: 500;">Guides</a>
          <a href="/about" style="color: #475569; text-decoration: none; font-weight: 500;">About</a>
        </nav>
      </header>

      <main style="max-width: 900px; margin: 2.5rem auto; padding: 0 1.5rem; font-family: system-ui, -apple-system, sans-serif; color: #1e293b; line-height: 1.6;">
        <h1 style="font-size: 2.25rem; font-weight: 800; color: #0f172a; margin-bottom: 1rem; line-height: 1.25;">
          ${cleanHeading}
        </h1>
        <p style="font-size: 1.1rem; color: #475569; max-width: 750px; margin-bottom: 2rem;">
          ${seo.description}
        </p>
        <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
          <a href="/invoice/new" style="background: #2563eb; color: #ffffff; padding: 0.75rem 1.75rem; border-radius: 0.5rem; text-decoration: none; font-weight: 600;">Create Free Invoice Now</a>
          <a href="/templates" style="border: 1px solid #cbd5e1; color: #334155; padding: 0.75rem 1.75rem; border-radius: 0.5rem; text-decoration: none; font-weight: 500;">Explore Templates</a>
        </div>
      </main>

      <footer style="border-top: 1px solid #e2e8f0; padding: 2rem; text-align: center; font-size: 0.9rem; color: #64748b; max-width: 1200px; margin: 2rem auto 0;">
        <div style="display: flex; justify-content: center; gap: 1.5rem; margin-bottom: 0.75rem; flex-wrap: wrap;">
          <a href="/templates" style="color: #475569; text-decoration: none;">Templates</a>
          <a href="/about" style="color: #475569; text-decoration: none;">About</a>
          <a href="/contact" style="color: #475569; text-decoration: none;">Contact</a>
          <a href="/privacy" style="color: #475569; text-decoration: none;">Privacy Policy</a>
          <a href="/terms" style="color: #475569; text-decoration: none;">Terms of Service</a>
        </div>
        <p style="margin: 0;">&copy; 2026 Invoice Genius.</p>
      </footer>`;
}

export function injectSeo(html: string, rawPath: string): { html: string; status: number } {
  const cleanPath = rawPath.split("?")[0].replace(/\/$/, "") || "/";
  const seo = getRouteSeo(rawPath);

  let updated = html;

  updated = updated.replace(/<title>.*?<\/title>/i, `<title>${seo.title}</title>`);
  updated = updated.replace(/<meta\s+name="title"\s+content=".*?"\s*\/?>/i, `<meta name="title" content="${seo.title}" />`);
  updated = updated.replace(/<meta\s+name="description"\s+content=".*?"\s*\/?>/i, `<meta name="description" content="${seo.description}" />`);
  updated = updated.replace(/<link\s+rel="canonical"\s+href=".*?"\s*\/?>/i, `<link rel="canonical" href="${seo.canonical}" />`);
  updated = updated.replace(/<meta\s+property="og:title"\s+content=".*?"\s*\/?>/i, `<meta property="og:title" content="${seo.title}" />`);
  updated = updated.replace(/<meta\s+property="og:description"\s+content=".*?"\s*\/?>/i, `<meta property="og:description" content="${seo.description}" />`);
  updated = updated.replace(/<meta\s+property="og:url"\s+content=".*?"\s*\/?>/i, `<meta property="og:url" content="${seo.canonical}" />`);
  updated = updated.replace(/<meta\s+name="twitter:title"\s+content=".*?"\s*\/?>/i, `<meta name="twitter:title" content="${seo.title}" />`);
  updated = updated.replace(/<meta\s+name="twitter:description"\s+content=".*?"\s*\/?>/i, `<meta name="twitter:description" content="${seo.description}" />`);
  updated = updated.replace(/<meta\s+name="twitter:url"\s+content=".*?"\s*\/?>/i, `<meta name="twitter:url" content="${seo.canonical}" />`);

  // Replace any existing JSON-LD schema with route-specific schema
  const newSchema = generateRouteSchema(cleanPath, seo);
  if (/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i.test(updated)) {
    updated = updated.replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i, newSchema);
  } else {
    updated = updated.replace("</head>", `${newSchema}\n  </head>`);
  }

  // If subpage, replace the pre-rendered homepage fallback inside <div id="root">
  if (cleanPath !== "/" && cleanPath !== "") {
    const subpageHtml = generateSubpageFallback(seo);
    updated = updated.replace(/<div id="root">[\s\S]*?<\/div>\s*<script type="module"/i, `<div id="root">\n${subpageHtml}\n    </div>\n    <script type="module"`);
  }

  return {
    html: updated,
    status: seo.isNotFound ? 404 : 200,
  };
}
