import { lazy, Suspense } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import Landing from "@/pages/landing";

const Home = lazy(() => import("@/pages/home"));
const InvoiceBuilder = lazy(() => import("@/pages/invoice-builder"));
const QuoteBuilder = lazy(() => import("@/pages/quote-builder"));
const CreditNoteBuilder = lazy(() => import("@/pages/credit-note-builder"));
const PurchaseOrderBuilder = lazy(() => import("@/pages/purchase-order-builder"));
const DeliveryNoteBuilder = lazy(() => import("@/pages/invoice-builder"));
const HandBillBuilder = lazy(() => import("@/pages/hand-bill-builder"));
const Templates = lazy(() => import("@/pages/templates"));
const Invoices = lazy(() => import("@/pages/invoices"));
const About = lazy(() => import("@/pages/about"));
const Contact = lazy(() => import("@/pages/contact"));
const PrivacyPolicy = lazy(() => import("@/pages/privacy"));
const TermsOfService = lazy(() => import("@/pages/terms"));
const GuidesHub = lazy(() => import("@/pages/guides/index"));
const GstInvoiceGuide = lazy(() => import("@/pages/guides/gst-invoice-rules"));
const UpiQrInvoiceGuide = lazy(() => import("@/pages/guides/upi-qr-invoice-guide"));
const ProformaVsTaxInvoiceGuide = lazy(() => import("@/pages/guides/proforma-vs-tax-invoice"));
const FreelanceInvoiceGuide = lazy(() => import("@/pages/guides/freelance-invoice-guide"));
const HandBillBookGuide = lazy(() => import("@/pages/guides/hand-bill-book-guide"));
const InvoiceGeniusVsZohoVyapar = lazy(() => import("@/pages/guides/invoice-genius-vs-zoho-vyapar"));
const GstRateHsnCodeGuide = lazy(() => import("@/pages/guides/gst-rate-hsn-code-guide"));
const InvoicingBillingGlossary = lazy(() => import("@/pages/guides/invoicing-billing-glossary"));
const RentReceiptCashVoucherGuide = lazy(() => import("@/pages/guides/rent-receipt-cash-voucher-guide"));
const ExportInvoiceLutGuide = lazy(() => import("@/pages/guides/export-invoice-lut-guide"));
const DeliveryChallanVsTaxInvoice = lazy(() => import("@/pages/guides/delivery-challan-vs-tax-invoice"));
const PurchaseOrderVsInvoice = lazy(() => import("@/pages/guides/purchase-order-vs-invoice"));
const NotFound = lazy(() => import("@/pages/not-found"));

import Navigation from "@/components/navigation";
import FloatingActionButton from "@/components/floating-action-button";
import Footer from "@/components/layout/footer";

function Router() {
  const { isAuthenticated, isLoading, user } = useAuth();
  const isUserAuthenticated = isAuthenticated || (user && user.id === 'dev-user');

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-24 w-24 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <Suspense fallback={
          <div className="min-h-[50vh] flex items-center justify-center">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
          </div>
        }>
          <Switch>
            {/* Home / Landing */}
            <Route path="/" component={isUserAuthenticated ? Home : Landing} />

            {/* Public & Instant Builders (Accessible to all guests & logged-in users) */}
            <Route path="/invoice/new" component={() => <InvoiceBuilder documentType="invoice" />} />
            <Route path="/invoice/:id" component={InvoiceBuilder} />

            <Route path="/tax-invoice/new" component={() => <InvoiceBuilder documentType="tax_invoice" />} />
            <Route path="/tax-invoice/:id" component={InvoiceBuilder} />

            <Route path="/proforma-invoice/new" component={() => <InvoiceBuilder documentType="proforma_invoice" />} />
            <Route path="/proforma-invoice/:id" component={InvoiceBuilder} />

            <Route path="/receipt/new" component={() => <InvoiceBuilder documentType="receipt" />} />
            <Route path="/receipt/:id" component={InvoiceBuilder} />

            <Route path="/sales-receipt/new" component={() => <InvoiceBuilder documentType="sales_receipt" />} />
            <Route path="/sales-receipt/:id" component={InvoiceBuilder} />

            <Route path="/cash-receipt/new" component={() => <InvoiceBuilder documentType="cash_receipt" />} />
            <Route path="/cash-receipt/:id" component={InvoiceBuilder} />

            <Route path="/quote/new" component={QuoteBuilder} />
            <Route path="/quote/:id" component={QuoteBuilder} />

            <Route path="/estimate/new" component={() => <InvoiceBuilder documentType="estimate" />} />
            <Route path="/estimate/:id" component={InvoiceBuilder} />

            <Route path="/credit-note/new" component={CreditNoteBuilder} />
            <Route path="/credit-note/:id" component={CreditNoteBuilder} />

            <Route path="/credit-memo/new" component={() => <InvoiceBuilder documentType="credit_memo" />} />
            <Route path="/credit-memo/:id" component={InvoiceBuilder} />

            <Route path="/purchase-order/new" component={PurchaseOrderBuilder} />
            <Route path="/purchase-order/:id" component={PurchaseOrderBuilder} />

            <Route path="/delivery-note/new" component={() => <InvoiceBuilder documentType="delivery_note" />} />
            <Route path="/delivery-note/:id" component={InvoiceBuilder} />

            {/* Hand Bill / Bill Book Maker */}
            <Route path="/hand-bill/new" component={HandBillBuilder} />

            {/* Templates Gallery */}
            <Route path="/templates" component={Templates} />

            {/* User Saved Documents Dashboard */}
            <Route path="/invoices" component={Invoices} />

            {/* AdSense & Legal Pages */}
            <Route path="/about" component={About} />
            <Route path="/contact" component={Contact} />
            <Route path="/privacy" component={PrivacyPolicy} />
            <Route path="/terms" component={TermsOfService} />

            {/* Invoicing Guides & AEO Knowledge Base */}
            <Route path="/guides" component={GuidesHub} />
            <Route path="/guides/gst-invoice-format" component={GstInvoiceGuide} />
            <Route path="/guides/upi-qr-code-invoice" component={UpiQrInvoiceGuide} />
            <Route path="/guides/proforma-vs-tax-invoice" component={ProformaVsTaxInvoiceGuide} />
            <Route path="/guides/freelance-invoice-guide" component={FreelanceInvoiceGuide} />
            <Route path="/guides/hand-bill-book-guide" component={HandBillBookGuide} />
            <Route path="/guides/invoice-genius-vs-zoho-vyapar" component={InvoiceGeniusVsZohoVyapar} />
            <Route path="/guides/gst-rate-hsn-code-guide" component={GstRateHsnCodeGuide} />
            <Route path="/guides/invoicing-billing-glossary" component={InvoicingBillingGlossary} />
            <Route path="/guides/rent-receipt-cash-voucher-guide" component={RentReceiptCashVoucherGuide} />
            <Route path="/guides/export-invoice-lut-guide" component={ExportInvoiceLutGuide} />
            <Route path="/guides/delivery-challan-vs-tax-invoice" component={DeliveryChallanVsTaxInvoice} />
            <Route path="/guides/purchase-order-vs-invoice" component={PurchaseOrderVsInvoice} />

            <Route component={NotFound} />
          </Switch>
        </Suspense>
      </main>
      <FloatingActionButton />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
