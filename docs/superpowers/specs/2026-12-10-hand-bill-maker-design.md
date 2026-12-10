# Hand Bill / Bill Book Maker — Design Spec

## Intent & Why
Many small businesses, shops, and service providers still issue handwritten paper bills from printed bill books (cash memos / hand bills). Today, `InvoiceGenius` only supports digital line-item invoices where every item and amount is typed before printing. This feature adds a dedicated **Hand Bill / Bill Book Maker** (`/hand-bill/new`) where users choose from 14 printable bill book templates, customize only the **header, footer/terms, and print settings**, and print or export a clean **blank-body** bill ready to be filled out by hand.

## Goals
- Provide **14 distinct, print-ready Hand Bill templates** inspired by traditional Indian/Bangladeshi bill books, hardware/store pads, boutique receipts, and modern minimalist pads.
- Keep the **editor focused strictly on the header, terms, and print options** (no line-item entry, no tax/total calculation).
- Support **theme color customization** (with sensible template defaults), **logo upload**, **custom document title** (`INVOICE`, `CASH MEMO`, `BILL`, `SALES RECEIPT`, etc.), **row count** (e.g. 8–20 blank rows), and **currency/words label** (`Rupees in words :`, `Amount in words :`, `Taka in words :`, or hidden).
- Support **print & PDF export** for:
  - **A4 Single** (1 full-page hand bill per sheet)
  - **A5 2-Up on A4** (2 identical or sequentially numbered A5 hand bills side-by-side or stacked on one A4 sheet)
  - **Optional Auto-Serial Numbering** (e.g., start at `001`, generate `N` pages for printing a physical bill book).

## Non-Goals / Anti-Goals
- Do not add digital line-item inputs, tax calculators, or payment QR generators to this builder.
- Do not clutter the existing `InvoiceBuilder` (`/invoice/new`) with blank-mode toggles.

## Approaches Considered
1. **Dedicated Hand Bill Builder (`/hand-bill/new`) — Selected:** Keeps `InvoiceBuilder` untouched and gives users a fast, distraction-free template picker + header customizer + live A4/A5 print preview.
2. **Mode inside `InvoiceBuilder`:** Rejected because `InvoiceBuilder` has many digital-only fields (client, line items, tax, shipping, payment details) that would need to be hidden.
3. **Static templates in `/templates` only:** Rejected because users couldn't customize their company header, logo, colors, or serial numbering.

## Architecture & Key Decisions (Builder Calls)
- **Route & Navigation:** Add `/hand-bill/new` in `client/src/App.tsx` and a **Hand Bill** link in `client/src/components/navigation.tsx` (plus a card/link on `/templates` and `/home` if appropriate).
- **Data Persistence:** Save the user's header/template preferences in `localStorage` so returning users don't have to re-type their company header.
- **Template Engine:** Create `client/src/components/hand-bill/hand-bill-templates.tsx` containing a unified `HandBillTemplateConfig` registry (14 templates) and a clean SVG/HTML+Tailwind renderer (`HandBillSheet`) that renders crisp vector borders, curved waves, dotted/ruled handwriting lines, and print-exact `@media print` sizing.
- **PDF & Print:** Use native browser `window.print()` with dedicated `@page` / `.print-only` CSS for razor-sharp vector printing (especially for multi-page serial-numbered bill books), plus `html2canvas` + `jsPDF` for one-click **Download PDF**.

## What's Left to the Builder
- Exact CSS/SVG geometry for each of the 14 templates, responsive mobile/desktop split-pane layout (left: Template Picker + Header Form; right: Live Preview), and verification via TypeScript check + production build + visual browser inspection.
