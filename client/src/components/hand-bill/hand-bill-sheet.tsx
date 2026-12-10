import React from "react";
import { HandBillConfig, formatSerialNumber } from "./hand-bill-types";

interface HandBillSheetProps {
  config: HandBillConfig;
  pageIndex?: number;
  compact?: boolean;
  mini?: boolean;
}

export const HandBillSheet: React.FC<HandBillSheetProps> = ({
  config,
  pageIndex = 0,
  compact = false,
  mini = false,
}) => {
  const serialNo = formatSerialNumber(config, pageIndex);
  const rows = Array.from({ length: Math.max(4, Math.min(24, config.rowCount || 12)) });
  const termsLines = (config.termsText || "")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  const primary = config.primaryColor || "#c80028";
  const accent = config.accentColor || "#f472b6";

  // Helper for light tint from hex
  const hexToRgba = (hex: string, alpha: number) => {
    const clean = hex.replace("#", "").trim();
    if (clean.length !== 6) return `rgba(0,0,0,${alpha})`;
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

  const padClass = mini ? "p-2.5 text-[8.5px]" : compact ? "p-4 text-[10px]" : "p-6 sm:p-8 text-xs";
  const rowHeightClass = mini ? "h-3.5" : compact ? "h-5" : "h-7";

  const renderLogo = (sizeClass = "w-14 h-14") => {
    if (config.logoDataUrl) {
      return (
        <img
          src={config.logoDataUrl}
          alt={config.companyName}
          className={`${sizeClass} object-contain rounded-full border bg-white p-0.5`}
          style={{ borderColor: primary }}
        />
      );
    }
    return (
      <div
        className={`${sizeClass} rounded-full border-2 flex items-center justify-center font-bold text-xs tracking-wider uppercase bg-white shrink-0`}
        style={{ borderColor: primary, color: primary }}
      >
        {(config.companyName || "CO")
          .split(" ")
          .slice(0, 2)
          .map((w) => w[0])
          .join("")}
      </div>
    );
  };

  const renderTermsAndSignature = (borderColor?: string) => (
    <div className="mt-3 flex justify-between items-end gap-4">
      <div className="flex-1 min-w-0">
        {config.showTerms && (
          <div>
            <div className="font-bold text-[11px] mb-1">Terms &amp; Conditions :</div>
            {termsLines.length > 0 ? (
              <ul className="list-disc pl-4 space-y-0.5 text-[10px] text-gray-700">
                {termsLines.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            ) : (
              <div className="space-y-1.5 pt-1">
                <div className="border-b border-dotted border-gray-400 w-48" />
                <div className="border-b border-dotted border-gray-400 w-40" />
              </div>
            )}
          </div>
        )}
      </div>
      <div className="text-right shrink-0 pt-6">
        <div
          className="w-36 border-t pt-1 text-center font-semibold text-[11px]"
          style={{ borderColor: borderColor || "#374151" }}
        >
          {config.signatureLabel || "Signature"}
        </div>
      </div>
    </div>
  );

  // 1. CRIMSON WAVE (Matches Image 1)
  if (config.templateId === "crimson-wave") {
    const borderCol = hexToRgba(primary, 0.45);
    return (
      <div
        className="bg-white text-gray-900 relative flex flex-col justify-between overflow-hidden select-none"
        style={{ minHeight: compact ? "520px" : mini ? "360px" : "760px" }}
      >
        {/* Top Curved Wave */}
        <div className="relative w-full">
          <svg
            viewBox="0 0 800 72"
            preserveAspectRatio="none"
            className="w-full h-12 sm:h-14 block"
          >
            <path d="M0,0 L800,0 L800,52 Q420,10 0,34 Z" fill="#e5e7eb" />
            <path d="M0,0 L800,0 L800,38 Q380,2 0,24 Z" fill={primary} />
          </svg>
        </div>

        <div className={`${padClass} pt-1 flex-1 flex flex-col justify-between`}>
          <div>
            {/* Centered Company Header */}
            <div className="text-center mb-4">
              {config.logoDataUrl && (
                <div className="flex justify-center mb-1.5">{renderLogo("w-12 h-12")}</div>
              )}
              <div
                className="text-xl sm:text-2xl font-bold tracking-tight"
                style={{ color: primary }}
              >
                {config.companyName || "Company Name"}
              </div>
              {config.slogan && (
                <div className="text-[11px] font-medium text-gray-600">{config.slogan}</div>
              )}
              <div className="text-[10px] text-gray-700 mt-1 leading-snug">
                {[config.addressLine1, config.addressLine2].filter(Boolean).join(", ")}
              </div>
              {config.phone && <div className="text-[10px] text-gray-700">{config.phone}</div>}
              {config.emailOrWebsite && (
                <div className="text-[10px] text-gray-700">{config.emailOrWebsite}</div>
              )}
            </div>

            {/* Rounded Customer + Invoice Meta Box */}
            <div
              className="rounded-xl border overflow-hidden mb-3"
              style={{ borderColor: borderCol }}
            >
              <div className="grid grid-cols-12 border-b" style={{ borderColor: borderCol }}>
                <div
                  className="col-span-7 px-3 py-1.5 border-r font-medium"
                  style={{ borderColor: borderCol }}
                >
                  Name :
                </div>
                <div className="col-span-5 px-3 py-1.5 text-center font-bold tracking-wide">
                  {config.documentTitle || "INVOICE"}
                </div>
              </div>
              <div className="grid grid-cols-12 border-b" style={{ borderColor: borderCol }}>
                <div
                  className="col-span-7 px-3 py-1.5 border-r font-medium"
                  style={{ borderColor: borderCol }}
                >
                  Address :
                </div>
                <div className="col-span-5 px-3 py-1.5 font-medium flex justify-between">
                  <span>Invoice No. :</span>
                  {serialNo && <span className="font-mono font-bold">{serialNo}</span>}
                </div>
              </div>
              <div className="grid grid-cols-12">
                <div
                  className="col-span-7 px-3 py-1.5 border-r font-medium"
                  style={{ borderColor: borderCol }}
                >
                  Phone Number :
                </div>
                <div className="col-span-5 px-3 py-1.5 font-medium">Invoice Date :</div>
              </div>
            </div>

            {/* Main Blank Table */}
            <div
              className="rounded-xl border overflow-hidden"
              style={{ borderColor: borderCol }}
            >
              <table className="w-full border-collapse table-fixed">
                <thead>
                  <tr
                    className="border-b text-center font-semibold"
                    style={{
                      borderColor: borderCol,
                      backgroundColor: hexToRgba(accent, 0.08),
                    }}
                  >
                    <th
                      className="w-12 py-1.5 px-1 border-r font-semibold"
                      style={{ borderColor: borderCol }}
                    >
                      Sl.No.
                    </th>
                    <th
                      className="py-1.5 px-2 border-r font-semibold"
                      style={{ borderColor: borderCol }}
                    >
                      Description
                    </th>
                    <th
                      className="w-14 py-1.5 px-1 border-r font-semibold"
                      style={{ borderColor: borderCol }}
                    >
                      Qty.
                    </th>
                    <th
                      className="w-20 py-1.5 px-1 border-r font-semibold"
                      style={{ borderColor: borderCol }}
                    >
                      Rate
                    </th>
                    <th className="w-24 py-1.5 px-1 font-semibold">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((_, idx) => (
                    <tr key={idx} className={rowHeightClass}>
                      <td className="border-r" style={{ borderColor: borderCol }} />
                      <td className="border-r" style={{ borderColor: borderCol }} />
                      <td className="border-r" style={{ borderColor: borderCol }} />
                      <td className="border-r" style={{ borderColor: borderCol }} />
                      <td />
                    </tr>
                  ))}
                  {/* Total Row */}
                  <tr className="border-t" style={{ borderColor: borderCol }}>
                    <td
                      colSpan={3}
                      className="border-r py-1.5 px-2"
                      style={{ borderColor: borderCol }}
                    />
                    <td
                      className="border-r py-1.5 px-2 text-right font-semibold"
                      style={{ borderColor: borderCol }}
                    >
                      Total
                    </td>
                    <td className="py-1.5 px-2" />
                  </tr>
                  {config.showWordsRow && (
                    <tr className="border-t" style={{ borderColor: borderCol }}>
                      <td colSpan={5} className="py-2 px-3 font-medium">
                        {config.wordsLabel || "Rupees in words :"}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {renderTermsAndSignature(primary)}
        </div>

        {/* Bottom Solid Bar */}
        <div className="h-3.5 w-full" style={{ backgroundColor: primary }} />
      </div>
    );
  }

  // 2. ROYAL GOLD EMBLEM (Matches Image 2)
  if (config.templateId === "royal-gold") {
    const borderCol = hexToRgba(primary, 0.55);
    return (
      <div
        className="bg-white text-gray-900 relative flex flex-col justify-between overflow-hidden select-none"
        style={{ minHeight: compact ? "520px" : mini ? "360px" : "760px" }}
      >
        {/* Top-Right Curved Gold & Red Corner Wave */}
        <svg
          viewBox="0 0 800 120"
          preserveAspectRatio="none"
          className="w-full h-16 sm:h-20 block"
        >
          <defs>
            <linearGradient id="goldTopGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#f3f4f6" />
              <stop offset="65%" stopColor="#e5e7eb" />
              <stop offset="100%" stopColor={primary} />
            </linearGradient>
          </defs>
          <path d="M0,0 L800,0 L800,115 Q740,25 560,0 Z" fill={primary} />
          <path d="M560,0 Q730,28 800,115 L800,108 Q735,20 580,0 Z" fill={accent} />
        </svg>

        <div className={`${padClass} -mt-12 flex-1 flex flex-col justify-between`}>
          <div>
            {/* Left Logo + Company Info */}
            <div className="flex items-start gap-4 mb-4">
              <div className="shrink-0 mt-1">{renderLogo("w-16 h-16")}</div>
              <div className="min-w-0">
                <div
                  className="text-xl sm:text-2xl font-bold tracking-tight"
                  style={{ color: accent }}
                >
                  {config.companyName || "Company Name"}
                </div>
                {config.slogan && (
                  <div className="text-[11px] font-medium text-gray-700">{config.slogan}</div>
                )}
                <div className="text-[10px] text-gray-600 mt-1 leading-snug">
                  {config.addressLine1 && <div>{config.addressLine1}</div>}
                  {config.addressLine2 && <div>{config.addressLine2}</div>}
                  {config.phone && <div>{config.phone}</div>}
                  {config.emailOrWebsite && <div>{config.emailOrWebsite}</div>}
                </div>
              </div>
            </div>

            {/* Invoice No | INVOICE | Invoice Date */}
            <div className="grid grid-cols-3 items-center mb-3 text-[11px] font-medium">
              <div className="flex items-center gap-1">
                <span>Invoice No. :</span>
                {serialNo && <span className="font-mono font-bold">{serialNo}</span>}
              </div>
              <div className="text-center font-extrabold text-sm tracking-wider">
                {config.documentTitle || "INVOICE"}
              </div>
              <div className="text-right pr-10">Invoice Date :</div>
            </div>

            {/* Dotted Handwriting Lines */}
            <div className="space-y-2.5 mb-4 text-[11px]">
              <div className="flex items-end gap-2">
                <span className="font-medium shrink-0">Name</span>
                <div className="flex-1 border-b border-dotted border-gray-500" />
              </div>
              <div className="flex items-end gap-2">
                <span className="font-medium shrink-0">Address</span>
                <div className="flex-1 border-b border-dotted border-gray-500" />
              </div>
              <div className="flex items-end gap-2">
                <div className="flex-1 border-b border-dotted border-gray-500" />
                <span className="font-medium shrink-0">Phone Number</span>
                <div className="w-44 border-b border-dotted border-gray-500" />
              </div>
            </div>

            {/* Gold-Bordered Open Table */}
            <table
              className="w-full border-collapse table-fixed border-t border-b"
              style={{ borderColor: borderCol }}
            >
              <thead>
                <tr className="border-b text-center font-semibold" style={{ borderColor: borderCol }}>
                  <th className="w-12 py-1.5 border-r font-semibold" style={{ borderColor: borderCol }}>
                    Sl.No.
                  </th>
                  <th className="py-1.5 border-r font-semibold" style={{ borderColor: borderCol }}>
                    Description
                  </th>
                  <th className="w-14 py-1.5 border-r font-semibold" style={{ borderColor: borderCol }}>
                    Qty.
                  </th>
                  <th className="w-20 py-1.5 border-r font-semibold" style={{ borderColor: borderCol }}>
                    Rate
                  </th>
                  <th className="w-24 py-1.5 font-semibold">Amount</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((_, idx) => (
                  <tr key={idx} className={rowHeightClass}>
                    <td className="border-r" style={{ borderColor: borderCol }} />
                    <td className="border-r" style={{ borderColor: borderCol }} />
                    <td className="border-r" style={{ borderColor: borderCol }} />
                    <td className="border-r" style={{ borderColor: borderCol }} />
                    <td />
                  </tr>
                ))}
                <tr className="border-t" style={{ borderColor: borderCol }}>
                  <td colSpan={3} className="border-r py-1.5" style={{ borderColor: borderCol }} />
                  <td
                    className="border-r py-1.5 px-2 text-right font-semibold"
                    style={{ borderColor: borderCol }}
                  >
                    Total
                  </td>
                  <td className="py-1.5" />
                </tr>
              </tbody>
            </table>

            {config.showWordsRow && (
              <div
                className="py-2 border-b text-[11px] font-medium"
                style={{ borderColor: borderCol }}
              >
                {config.wordsLabel || "Rupees in words :"}
              </div>
            )}
          </div>

          {renderTermsAndSignature(primary)}
        </div>

        {/* Bottom Gold Bar */}
        <div className="h-3.5 w-full" style={{ backgroundColor: primary }} />
      </div>
    );
  }

  // 3. CLASSIC CASH MEMO (Grid + Cash/Card/Check checkboxes)
  if (config.templateId === "classic-cash-memo") {
    return (
      <div
        className={`${padClass} bg-white text-gray-900 flex flex-col justify-between select-none`}
        style={{ minHeight: compact ? "520px" : mini ? "360px" : "760px" }}
      >
        <div className="border-2 p-4 flex-1 flex flex-col justify-between" style={{ borderColor: primary }}>
          <div>
            <div className="flex items-start justify-between border-b-2 pb-3 mb-3" style={{ borderColor: primary }}>
              <div className="flex items-center gap-3">
                {config.logoDataUrl && renderLogo("w-12 h-12")}
                <div>
                  <div className="text-lg font-extrabold uppercase tracking-wide" style={{ color: primary }}>
                    {config.companyName || "Company Name"}
                  </div>
                  {config.slogan && <div className="text-[10px] text-gray-600">{config.slogan}</div>}
                  <div className="text-[10px] text-gray-700">
                    {[config.addressLine1, config.addressLine2].filter(Boolean).join(", ")}
                  </div>
                  {config.phone && <div className="text-[10px] text-gray-700">{config.phone}</div>}
                </div>
              </div>
              <div className="text-right">
                <div className="text-base font-black uppercase tracking-wider" style={{ color: primary }}>
                  {config.documentTitle || "SALES RECEIPT"}
                </div>
                <div className="text-[11px] mt-1">
                  No.: {serialNo ? <span className="font-mono font-bold">{serialNo}</span> : "___________"}
                </div>
                <div className="text-[11px] mt-0.5">Date: ___________</div>
              </div>
            </div>

            <div className="mb-3 space-y-1.5 text-[11px]">
              <div className="flex items-end gap-2">
                <span className="font-semibold">Customer Name:</span>
                <div className="flex-1 border-b border-gray-500" />
              </div>
              <div className="flex items-end gap-2">
                <span className="font-semibold">Address / Phone:</span>
                <div className="flex-1 border-b border-gray-500" />
              </div>
            </div>

            <table className="w-full border-collapse border table-fixed" style={{ borderColor: primary }}>
              <thead>
                <tr className="border-b bg-gray-100 text-center font-bold" style={{ borderColor: primary }}>
                  <th className="w-14 py-1.5 border-r" style={{ borderColor: primary }}>Qty.</th>
                  <th className="py-1.5 border-r" style={{ borderColor: primary }}>Description</th>
                  <th className="w-20 py-1.5 border-r" style={{ borderColor: primary }}>Price</th>
                  <th className="w-24 py-1.5">Amount</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((_, idx) => (
                  <tr key={idx} className={`${rowHeightClass} border-b`} style={{ borderColor: hexToRgba(primary, 0.35) }}>
                    <td className="border-r" style={{ borderColor: primary }} />
                    <td className="border-r" style={{ borderColor: primary }} />
                    <td className="border-r" style={{ borderColor: primary }} />
                    <td />
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="grid grid-cols-12 mt-3 gap-4 items-start">
              <div className="col-span-7 text-[10px] space-y-1">
                <div className="font-bold">Sale Made with :</div>
                <div className="flex items-center gap-2">[ &nbsp; ] Cash</div>
                <div className="flex items-center gap-2">[ &nbsp; ] Credit / Debit Card</div>
                <div className="flex items-center gap-2">[ &nbsp; ] UPI / Online</div>
                <div className="flex items-center gap-2">[ &nbsp; ] Check, No. ______________</div>
              </div>
              <div className="col-span-5">
                <table className="w-full border-collapse border text-[11px]" style={{ borderColor: primary }}>
                  <tbody>
                    <tr className="border-b" style={{ borderColor: primary }}>
                      <td className="px-2 py-1 font-semibold border-r" style={{ borderColor: primary }}>Subtotal</td>
                      <td className="w-24 px-2 py-1" />
                    </tr>
                    <tr className="border-b" style={{ borderColor: primary }}>
                      <td className="px-2 py-1 font-semibold border-r" style={{ borderColor: primary }}>Tax</td>
                      <td className="px-2 py-1" />
                    </tr>
                    <tr>
                      <td className="px-2 py-1.5 font-bold border-r" style={{ borderColor: primary }}>Total</td>
                      <td className="px-2 py-1.5" />
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {renderTermsAndSignature(primary)}
        </div>
      </div>
    );
  }

  // 4. WARM CREAM LEDGER (Matches cream/tan INVOICE pad)
  if (config.templateId === "warm-cream-ledger") {
    const creamBg = hexToRgba(accent, 0.35);
    return (
      <div
        className={`${padClass} bg-white text-gray-900 flex flex-col justify-between select-none`}
        style={{ minHeight: compact ? "520px" : mini ? "360px" : "760px" }}
      >
        <div>
          {/* Cream Header Block */}
          <div className="p-4 rounded-sm mb-3 flex justify-between items-start" style={{ backgroundColor: creamBg }}>
            <div>
              <div className="text-lg font-extrabold" style={{ color: primary }}>
                {config.companyName || "Company Name"}
              </div>
              {config.slogan && <div className="text-[10px] font-medium text-gray-700">{config.slogan}</div>}
              <div className="text-[10px] text-gray-700 mt-1 space-y-0.5">
                {config.addressLine1 && <div>{config.addressLine1}</div>}
                {config.addressLine2 && <div>{config.addressLine2}</div>}
                {config.phone && <div>{config.phone}</div>}
                {config.emailOrWebsite && <div>{config.emailOrWebsite}</div>}
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-serif font-bold tracking-wide" style={{ color: primary }}>
                {config.documentTitle || "INVOICE"}
              </div>
              {config.logoDataUrl && <div className="mt-2 flex justify-end">{renderLogo("w-11 h-11")}</div>}
            </div>
          </div>

          {/* Invoice No & Date Strip */}
          <div className="flex justify-end gap-8 text-[11px] font-medium border-b-2 pb-1.5 mb-3" style={{ borderColor: primary }}>
            <div>
              Invoice No.: {serialNo ? <span className="font-mono font-bold">{serialNo}</span> : "____________"}
            </div>
            <div>Date: ____________</div>
          </div>

          {/* BILL TO */}
          <div className="mb-3 text-[11px] space-y-1.5">
            <div className="font-bold uppercase tracking-wider text-[10px]">BILL TO :</div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-end gap-1.5">
                <span>Name:</span>
                <div className="flex-1 border-b border-gray-400" />
              </div>
              <div className="flex items-end gap-1.5">
                <span>Phone:</span>
                <div className="flex-1 border-b border-gray-400" />
              </div>
            </div>
            <div className="flex items-end gap-1.5">
              <span>Address:</span>
              <div className="flex-1 border-b border-gray-400" />
            </div>
          </div>

          {/* Grid Table */}
          <table className="w-full border-collapse border table-fixed" style={{ borderColor: primary }}>
            <thead>
              <tr className="border-b text-center font-bold" style={{ borderColor: primary, backgroundColor: creamBg }}>
                <th className="w-14 py-1.5 border-r" style={{ borderColor: primary }}>QTY</th>
                <th className="py-1.5 border-r" style={{ borderColor: primary }}>DESCRIPTION</th>
                <th className="w-20 py-1.5 border-r" style={{ borderColor: primary }}>PRICE</th>
                <th className="w-24 py-1.5">TOTAL</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((_, idx) => (
                <tr key={idx} className={`${rowHeightClass} border-b`} style={{ borderColor: hexToRgba(primary, 0.3) }}>
                  <td className="border-r" style={{ borderColor: primary }} />
                  <td className="border-r" style={{ borderColor: primary }} />
                  <td className="border-r" style={{ borderColor: primary }} />
                  <td />
                </tr>
              ))}
            </tbody>
          </table>

          {/* Bottom Split: Special Notes + Totals */}
          <div className="grid grid-cols-12 mt-3 gap-3">
            <div className="col-span-7 border p-2" style={{ borderColor: primary }}>
              <div className="font-bold text-[10px] uppercase mb-1">Special Notes / Terms:</div>
              {termsLines.map((l, i) => (
                <div key={i} className="text-[10px] text-gray-700">• {l}</div>
              ))}
            </div>
            <div className="col-span-5 border" style={{ borderColor: primary, backgroundColor: creamBg }}>
              <div className="flex justify-between px-2 py-1 border-b text-[10px] font-semibold" style={{ borderColor: primary }}>
                <span>SUBTOTAL:</span>
                <span />
              </div>
              <div className="flex justify-between px-2 py-1 border-b text-[10px] font-semibold" style={{ borderColor: primary }}>
                <span>TAX:</span>
                <span />
              </div>
              <div className="flex justify-between px-2 py-1 border-b text-[10px] font-semibold" style={{ borderColor: primary }}>
                <span>DISCOUNT:</span>
                <span />
              </div>
              <div className="flex justify-between px-2 py-1.5 text-[11px] font-extrabold" style={{ borderColor: primary }}>
                <span>GRAND TOTAL:</span>
                <span />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 flex justify-between items-end text-[11px]">
          {config.showWordsRow ? (
            <div className="flex-1 mr-6 border-b border-dotted border-gray-500 pb-0.5 font-medium">
              {config.wordsLabel || "Amount in words :"}
            </div>
          ) : (
            <div />
          )}
          <div className="w-36 border-t pt-1 text-center font-semibold" style={{ borderColor: primary }}>
            {config.signatureLabel || "Signature"}
          </div>
        </div>
      </div>
    );
  }

  // 5. CORPORATE BLUE WAVE
  if (config.templateId === "corporate-blue-wave") {
    return (
      <div
        className="bg-white text-gray-900 flex flex-col justify-between overflow-hidden select-none"
        style={{ minHeight: compact ? "520px" : mini ? "360px" : "760px" }}
      >
        <div>
          <div className="px-6 py-4 text-white flex justify-between items-center" style={{ backgroundColor: primary }}>
            <div className="flex items-center gap-3">
              {config.logoDataUrl && renderLogo("w-12 h-12")}
              <div>
                <div className="text-xl font-bold tracking-tight">{config.companyName || "Company Name"}</div>
                {config.slogan && <div className="text-[11px] opacity-90">{config.slogan}</div>}
              </div>
            </div>
            <div className="text-right">
              <div className="text-lg font-extrabold tracking-widest uppercase">
                {config.documentTitle || "INVOICE"}
              </div>
              {serialNo && <div className="text-xs font-mono opacity-95">No: {serialNo}</div>}
            </div>
          </div>
          <div className="px-6 py-1.5 text-[10px] text-gray-700 flex flex-wrap justify-between border-b" style={{ backgroundColor: hexToRgba(accent, 0.18), borderColor: hexToRgba(primary, 0.25) }}>
            <span>{[config.addressLine1, config.addressLine2].filter(Boolean).join(", ")}</span>
            <span>{[config.phone, config.emailOrWebsite].filter(Boolean).join(" | ")}</span>
          </div>

          <div className={padClass}>
            <div className="grid grid-cols-12 gap-3 mb-3 text-[11px]">
              <div className="col-span-8 border rounded-md p-2.5 space-y-1.5" style={{ borderColor: hexToRgba(primary, 0.35) }}>
                <div><span className="font-semibold">Customer Name :</span></div>
                <div><span className="font-semibold">Address :</span></div>
                <div><span className="font-semibold">Phone :</span></div>
              </div>
              <div className="col-span-4 border rounded-md p-2.5 space-y-1.5" style={{ borderColor: hexToRgba(primary, 0.35) }}>
                <div>
                  <span className="font-semibold">Bill No. :</span>{" "}
                  {serialNo && <span className="font-mono font-bold">{serialNo}</span>}
                </div>
                <div><span className="font-semibold">Date :</span></div>
                <div><span className="font-semibold">Ref :</span></div>
              </div>
            </div>

            <table className="w-full border-collapse border table-fixed" style={{ borderColor: hexToRgba(primary, 0.4) }}>
              <thead>
                <tr className="text-white text-center font-semibold" style={{ backgroundColor: primary }}>
                  <th className="w-12 py-1.5 border-r border-white/30">Sl.</th>
                  <th className="py-1.5 border-r border-white/30">Description</th>
                  <th className="w-14 py-1.5 border-r border-white/30">Qty</th>
                  <th className="w-20 py-1.5 border-r border-white/30">Rate</th>
                  <th className="w-24 py-1.5">Amount</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((_, idx) => (
                  <tr key={idx} className={`${rowHeightClass} border-b`} style={{ borderColor: hexToRgba(primary, 0.2) }}>
                    <td className="border-r" style={{ borderColor: hexToRgba(primary, 0.25) }} />
                    <td className="border-r" style={{ borderColor: hexToRgba(primary, 0.25) }} />
                    <td className="border-r" style={{ borderColor: hexToRgba(primary, 0.25) }} />
                    <td className="border-r" style={{ borderColor: hexToRgba(primary, 0.25) }} />
                    <td />
                  </tr>
                ))}
                <tr className="border-t-2 font-bold" style={{ borderColor: primary }}>
                  <td colSpan={3} className="border-r py-1.5 px-2" style={{ borderColor: hexToRgba(primary, 0.25) }}>
                    {config.showWordsRow ? config.wordsLabel || "Amount in words :" : ""}
                  </td>
                  <td className="border-r py-1.5 px-2 text-right" style={{ borderColor: hexToRgba(primary, 0.25) }}>
                    Total
                  </td>
                  <td className="py-1.5 px-2" />
                </tr>
              </tbody>
            </table>
            {renderTermsAndSignature(primary)}
          </div>
        </div>
        <div className="h-2.5 w-full" style={{ backgroundColor: primary }} />
      </div>
    );
  }

  // 6. MINIMAL STUDIO PAD
  if (config.templateId === "minimal-studio") {
    return (
      <div
        className={`${padClass} bg-white text-gray-900 flex flex-col justify-between select-none`}
        style={{ minHeight: compact ? "520px" : mini ? "360px" : "760px" }}
      >
        <div>
          <div className="flex justify-between items-start mb-5">
            <div>
              <div className="text-3xl font-serif font-bold tracking-tight" style={{ color: primary }}>
                {config.documentTitle || "Invoice"}
              </div>
              <div className="text-[11px] text-gray-600 mt-2 space-y-1">
                <div>Invoice No : {serialNo ? <span className="font-mono font-bold text-gray-900">{serialNo}</span> : "______________"}</div>
                <div>Date : ______________</div>
              </div>
            </div>
            <div className="text-right text-[10px] text-gray-700 space-y-0.5">
              {config.logoDataUrl && <div className="flex justify-end mb-1">{renderLogo("w-10 h-10")}</div>}
              <div className="text-sm font-bold text-gray-900">{config.companyName || "Company Name"}</div>
              {config.slogan && <div className="text-gray-500">{config.slogan}</div>}
              {config.addressLine1 && <div>{config.addressLine1}</div>}
              {config.addressLine2 && <div>{config.addressLine2}</div>}
              {config.phone && <div>{config.phone}</div>}
            </div>
          </div>

          <div className="border-t border-b py-2.5 mb-4 text-[11px] space-y-2" style={{ borderColor: accent }}>
            <div className="font-bold text-[10px] uppercase tracking-wider text-gray-500">Billing Information</div>
            <div className="grid grid-cols-2 gap-4">
              <div className="border-b border-gray-300 pb-1">Name :</div>
              <div className="border-b border-gray-300 pb-1">Phone :</div>
            </div>
            <div className="border-b border-gray-300 pb-1">Address :</div>
          </div>

          <table className="w-full border-collapse table-fixed">
            <thead>
              <tr className="border-b-2 text-[10px] uppercase tracking-wider text-gray-600" style={{ borderColor: primary }}>
                <th className="py-2 text-left">Description</th>
                <th className="w-16 py-2 text-center">Quantity</th>
                <th className="w-20 py-2 text-right">Rate</th>
                <th className="w-24 py-2 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((_, idx) => (
                <tr key={idx} className={`${rowHeightClass} border-b border-gray-200`}>
                  <td />
                  <td />
                  <td />
                  <td />
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex justify-between items-start mt-4">
            <div className="w-1/2 pr-4">
              {config.showWordsRow && (
                <div className="text-[11px] font-medium border-b border-gray-300 pb-2 mb-2">
                  {config.wordsLabel || "Amount in words :"}
                </div>
              )}
            </div>
            <div className="w-48 text-[11px] space-y-1.5">
              <div className="flex justify-between border-b border-gray-200 pb-1"><span>Sub Total</span><span /></div>
              <div className="flex justify-between border-b border-gray-200 pb-1"><span>Discount</span><span /></div>
              <div className="flex justify-between border-b border-gray-200 pb-1"><span>Tax</span><span /></div>
              <div className="flex justify-between font-bold text-xs pt-1" style={{ color: primary }}><span>TOTAL</span><span /></div>
            </div>
          </div>
        </div>

        {renderTermsAndSignature(primary)}
      </div>
    );
  }

  // 7. BOUTIQUE SCRIPT RECEIPT
  if (config.templateId === "boutique-script") {
    return (
      <div
        className={`${padClass} bg-white text-gray-900 flex flex-col justify-between select-none`}
        style={{ minHeight: compact ? "520px" : mini ? "360px" : "760px" }}
      >
        <div>
          <div className="text-center mb-4">
            {config.logoDataUrl && <div className="flex justify-center mb-1.5">{renderLogo("w-12 h-12")}</div>}
            <div className="text-3xl font-serif italic font-bold" style={{ color: primary }}>
              {config.documentTitle || "Receipt"}
            </div>
            <div className="text-xs font-semibold mt-1">{config.companyName || "Company Name"}</div>
            <div className="text-[10px] text-gray-600">
              {[config.addressLine1, config.phone].filter(Boolean).join(" • ")}
            </div>
          </div>

          <div className="space-y-2 mb-4 text-[11px]">
            <div className="flex items-end gap-2">
              <span className="font-semibold">Client's Name :</span>
              <div className="flex-1 border-b border-dotted border-gray-500" />
            </div>
            <div className="flex items-end justify-between gap-4">
              <div className="flex-1 flex items-end gap-2">
                <span className="font-semibold">Date :</span>
                <div className="flex-1 border-b border-dotted border-gray-500" />
              </div>
              <div className="w-40 flex items-end gap-2">
                <span className="font-semibold">No. :</span>
                <div className="flex-1 border-b border-dotted border-gray-500 font-mono font-bold text-right">
                  {serialNo}
                </div>
              </div>
            </div>
          </div>

          <table className="w-full border-collapse border table-fixed" style={{ borderColor: primary }}>
            <thead>
              <tr className="border-b text-center font-semibold bg-gray-50" style={{ borderColor: primary }}>
                <th className="py-1.5 border-r" style={{ borderColor: primary }}>Product Description</th>
                <th className="w-16 py-1.5 border-r" style={{ borderColor: primary }}>Quantity</th>
                <th className="w-20 py-1.5 border-r" style={{ borderColor: primary }}>Price Each</th>
                <th className="w-24 py-1.5">Total</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((_, idx) => (
                <tr key={idx} className={`${rowHeightClass} border-b`} style={{ borderColor: hexToRgba(primary, 0.35) }}>
                  <td className="border-r" style={{ borderColor: primary }} />
                  <td className="border-r" style={{ borderColor: primary }} />
                  <td className="border-r" style={{ borderColor: primary }} />
                  <td />
                </tr>
              ))}
            </tbody>
          </table>

          <div className="grid grid-cols-12 mt-3 gap-4 items-center">
            <div className="col-span-6 text-[10px]">
              <div className="font-bold mb-1">Payment Method</div>
              <div className="flex gap-3">
                <span>[ ] Cash</span>
                <span>[ ] Card</span>
                <span>[ ] UPI</span>
              </div>
            </div>
            <div className="col-span-6 border" style={{ borderColor: primary }}>
              <div className="flex justify-between px-2 py-1 border-b text-[10px]" style={{ borderColor: primary }}><span>Sub Total</span><span /></div>
              <div className="flex justify-between px-2 py-1 border-b text-[10px]" style={{ borderColor: primary }}><span>Tax</span><span /></div>
              <div className="flex justify-between px-2 py-1 font-bold text-[11px]"><span>Total</span><span /></div>
            </div>
          </div>
        </div>

        <div className="mt-4 flex justify-between items-end">
          <div className="text-2xl font-serif italic" style={{ color: primary }}>
            Thank you!
          </div>
          <div className="w-36 border-t pt-1 text-center text-[11px] font-medium" style={{ borderColor: primary }}>
            {config.signatureLabel || "Signature"}
          </div>
        </div>
      </div>
    );
  }

  // 8. VINTAGE HERITAGE LEDGER
  if (config.templateId === "vintage-heritage") {
    return (
      <div
        className={`${padClass} text-gray-900 flex flex-col justify-between select-none`}
        style={{ minHeight: compact ? "520px" : mini ? "360px" : "760px", backgroundColor: "#fcfaf2" }}
      >
        <div className="border-4 border-double p-4 flex-1 flex flex-col justify-between" style={{ borderColor: primary }}>
          <div>
            <div className="text-center border-b-2 pb-3 mb-3" style={{ borderColor: primary }}>
              <div className="text-[10px] uppercase tracking-widest text-gray-600 mb-0.5">
                {config.documentTitle || "CASH MEMO"}
              </div>
              <div className="text-xl font-serif font-bold tracking-wide" style={{ color: primary }}>
                {config.companyName || "Company Name"}
              </div>
              {config.slogan && <div className="text-[10px] italic text-gray-700">{config.slogan}</div>}
              <div className="text-[10px] text-gray-700 mt-1">
                {[config.addressLine1, config.addressLine2, config.phone].filter(Boolean).join(" • ")}
              </div>
            </div>

            <div className="flex justify-between text-[11px] font-serif mb-3">
              <div>No. {serialNo ? <span className="font-mono font-bold">{serialNo}</span> : "________"}</div>
              <div>Date: ____ / ____ / 20____</div>
            </div>

            <div className="space-y-2 mb-3 text-[11px] font-serif">
              <div className="flex items-end gap-2">
                <span>M/s</span>
                <div className="flex-1 border-b border-dotted border-gray-600" />
              </div>
              <div className="flex items-end gap-2">
                <span>Address</span>
                <div className="flex-1 border-b border-dotted border-gray-600" />
              </div>
            </div>

            <table className="w-full border-collapse border table-fixed font-serif" style={{ borderColor: primary }}>
              <thead>
                <tr className="border-b text-center font-bold" style={{ borderColor: primary, backgroundColor: hexToRgba(accent, 0.14) }}>
                  <th className="w-14 py-1.5 border-r" style={{ borderColor: primary }}>Qty.</th>
                  <th className="py-1.5 border-r" style={{ borderColor: primary }}>Particulars</th>
                  <th className="w-20 py-1.5 border-r" style={{ borderColor: primary }}>Rate</th>
                  <th className="w-24 py-1.5">Amount</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((_, idx) => (
                  <tr key={idx} className={`${rowHeightClass} border-b`} style={{ borderColor: hexToRgba(primary, 0.25) }}>
                    <td className="border-r" style={{ borderColor: primary }} />
                    <td className="border-r" style={{ borderColor: primary }} />
                    <td className="border-r" style={{ borderColor: primary }} />
                    <td />
                  </tr>
                ))}
                <tr className="border-t-2 font-bold" style={{ borderColor: primary }}>
                  <td colSpan={2} className="border-r px-2 py-1.5 text-[10px]" style={{ borderColor: primary }}>
                    {config.showWordsRow ? config.wordsLabel || "Rupees in words :" : ""}
                  </td>
                  <td className="border-r px-2 py-1.5 text-right" style={{ borderColor: primary }}>TOTAL</td>
                  <td className="px-2 py-1.5" />
                </tr>
              </tbody>
            </table>
          </div>

          {renderTermsAndSignature(primary)}
        </div>
      </div>
    );
  }

  // 9. HARDWARE & STORE PAD
  if (config.templateId === "hardware-store") {
    return (
      <div
        className={`${padClass} bg-white text-gray-900 flex flex-col justify-between select-none`}
        style={{ minHeight: compact ? "520px" : mini ? "360px" : "760px" }}
      >
        <div className="border-2 flex-1 flex flex-col justify-between" style={{ borderColor: primary }}>
          <div>
            <div className="text-white text-center py-3 px-4" style={{ backgroundColor: primary }}>
              <div className="text-xl font-black uppercase tracking-wider">
                {config.companyName || "Company Name"}
              </div>
              {config.slogan && <div className="text-[10px] opacity-90">{config.slogan}</div>}
              <div className="text-[10px] opacity-90 mt-0.5">
                {[config.addressLine1, config.phone].filter(Boolean).join(" | ")}
              </div>
            </div>

            <div className="px-3 py-2 border-b flex justify-between items-center text-[11px] font-bold bg-gray-50" style={{ borderColor: primary }}>
              <span>{config.documentTitle || "BILL / MEMO"}</span>
              <span>No.: {serialNo || "________"} &nbsp;|&nbsp; Date: ____/____/____</span>
            </div>

            <div className="px-3 py-2 border-b text-[11px] space-y-1.5" style={{ borderColor: primary }}>
              <div className="flex items-end gap-2"><span>Customer:</span><div className="flex-1 border-b border-gray-400" /></div>
              <div className="flex items-end gap-2"><span>Phone:</span><div className="flex-1 border-b border-gray-400" /></div>
            </div>

            <table className="w-full border-collapse table-fixed">
              <thead>
                <tr className="border-b text-center font-bold text-[10px]" style={{ borderColor: primary, backgroundColor: hexToRgba(accent, 0.15) }}>
                  <th className="w-10 py-1.5 border-r" style={{ borderColor: primary }}>Sl.</th>
                  <th className="w-14 py-1.5 border-r" style={{ borderColor: primary }}>Qty</th>
                  <th className="py-1.5 border-r" style={{ borderColor: primary }}>Description</th>
                  <th className="w-20 py-1.5 border-r" style={{ borderColor: primary }}>Rate</th>
                  <th className="w-24 py-1.5">Amount</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((_, idx) => (
                  <tr key={idx} className={`${rowHeightClass} border-b`} style={{ borderColor: hexToRgba(primary, 0.3) }}>
                    <td className="border-r" style={{ borderColor: primary }} />
                    <td className="border-r" style={{ borderColor: primary }} />
                    <td className="border-r" style={{ borderColor: primary }} />
                    <td className="border-r" style={{ borderColor: primary }} />
                    <td />
                  </tr>
                ))}
                <tr className="border-t-2 font-bold" style={{ borderColor: primary }}>
                  <td colSpan={3} className="border-r px-2 py-1.5 text-[10px]" style={{ borderColor: primary }}>
                    {config.showWordsRow ? config.wordsLabel : ""}
                  </td>
                  <td className="border-r px-2 py-1.5 text-right" style={{ borderColor: primary }}>TOTAL</td>
                  <td className="px-2 py-1.5" />
                </tr>
              </tbody>
            </table>
          </div>

          <div className="p-3">{renderTermsAndSignature(primary)}</div>
        </div>
      </div>
    );
  }

  // 10. EMERALD ECO BILL BOOK
  if (config.templateId === "emerald-eco") {
    return (
      <div
        className="bg-white text-gray-900 flex flex-col justify-between overflow-hidden select-none"
        style={{ minHeight: compact ? "520px" : mini ? "360px" : "760px" }}
      >
        <div className="h-3 w-full" style={{ backgroundColor: primary }} />
        <div className={`${padClass} flex-1 flex flex-col justify-between`}>
          <div>
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                {config.logoDataUrl && renderLogo("w-12 h-12")}
                <div>
                  <div className="text-xl font-bold" style={{ color: primary }}>
                    {config.companyName || "Company Name"}
                  </div>
                  {config.slogan && <div className="text-[10px] text-gray-600">{config.slogan}</div>}
                  <div className="text-[10px] text-gray-600 mt-0.5">
                    {[config.addressLine1, config.addressLine2].filter(Boolean).join(", ")}
                  </div>
                  {config.phone && <div className="text-[10px] text-gray-600">{config.phone}</div>}
                </div>
              </div>
              <div className="text-right">
                <span
                  className="inline-block px-3 py-1 rounded-full text-white text-[11px] font-bold tracking-wide"
                  style={{ backgroundColor: primary }}
                >
                  {config.documentTitle || "CASH BILL"}
                </span>
                <div className="text-[10px] mt-1.5 font-medium">
                  No.: {serialNo || "________"}
                </div>
                <div className="text-[10px]">Date: ____/____/____</div>
              </div>
            </div>

            <div
              className="rounded-lg border p-2.5 mb-3 text-[11px] space-y-1.5"
              style={{ borderColor: hexToRgba(primary, 0.4), backgroundColor: hexToRgba(accent, 0.08) }}
            >
              <div className="flex gap-2"><span>Name :</span><div className="flex-1 border-b border-dotted border-gray-400" /></div>
              <div className="flex gap-2"><span>Address :</span><div className="flex-1 border-b border-dotted border-gray-400" /></div>
              <div className="flex gap-2"><span>Mobile :</span><div className="flex-1 border-b border-dotted border-gray-400" /></div>
            </div>

            <div className="rounded-lg border overflow-hidden" style={{ borderColor: hexToRgba(primary, 0.45) }}>
              <table className="w-full border-collapse table-fixed">
                <thead>
                  <tr className="text-center font-semibold" style={{ backgroundColor: hexToRgba(accent, 0.25), color: primary }}>
                    <th className="w-12 py-1.5 border-r" style={{ borderColor: hexToRgba(primary, 0.3) }}>Sl.No.</th>
                    <th className="py-1.5 border-r" style={{ borderColor: hexToRgba(primary, 0.3) }}>Description</th>
                    <th className="w-14 py-1.5 border-r" style={{ borderColor: hexToRgba(primary, 0.3) }}>Qty</th>
                    <th className="w-20 py-1.5 border-r" style={{ borderColor: hexToRgba(primary, 0.3) }}>Rate</th>
                    <th className="w-24 py-1.5">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((_, idx) => (
                    <tr key={idx} className={`${rowHeightClass} border-t`} style={{ borderColor: hexToRgba(primary, 0.2) }}>
                      <td className="border-r" style={{ borderColor: hexToRgba(primary, 0.3) }} />
                      <td className="border-r" style={{ borderColor: hexToRgba(primary, 0.3) }} />
                      <td className="border-r" style={{ borderColor: hexToRgba(primary, 0.3) }} />
                      <td className="border-r" style={{ borderColor: hexToRgba(primary, 0.3) }} />
                      <td />
                    </tr>
                  ))}
                  <tr className="border-t font-bold" style={{ borderColor: primary }}>
                    <td colSpan={3} className="border-r px-2 py-1.5 text-[10px]" style={{ borderColor: hexToRgba(primary, 0.3) }}>
                      {config.showWordsRow ? config.wordsLabel : ""}
                    </td>
                    <td className="border-r px-2 py-1.5 text-right" style={{ borderColor: hexToRgba(primary, 0.3) }}>Total</td>
                    <td className="px-2 py-1.5" />
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {renderTermsAndSignature(primary)}
        </div>
        <div className="h-2.5 w-full" style={{ backgroundColor: primary }} />
      </div>
    );
  }

  // 11. COMPACT DATE-BOX MEMO (DAY | MONTH | YEAR boxes)
  if (config.templateId === "compact-date-box") {
    return (
      <div
        className={`${padClass} bg-white text-gray-900 flex flex-col justify-between select-none`}
        style={{ minHeight: compact ? "520px" : mini ? "360px" : "760px" }}
      >
        <div>
          <div className="flex items-center justify-between border-b-2 pb-3 mb-3" style={{ borderColor: primary }}>
            <div className="flex items-center gap-3">
              {renderLogo("w-12 h-12")}
              <div>
                <div className="text-lg font-black uppercase" style={{ color: primary }}>
                  {config.companyName || "Company Name"}
                </div>
                {config.slogan && <div className="text-[10px] italic text-gray-600">{config.slogan}</div>}
                <div className="text-[10px] text-gray-700">
                  {[config.addressLine1, config.phone].filter(Boolean).join(" | ")}
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="px-3 py-1 rounded bg-gray-900 text-white font-bold text-xs inline-block mb-1" style={{ backgroundColor: primary }}>
                {config.documentTitle || "INVOICE"}
              </div>
              <div className="text-[10px] font-mono">No: {serialNo || "________"}</div>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-2 mb-3 items-stretch">
            <div className="col-span-7 border rounded-lg p-2 text-[10px] space-y-1.5" style={{ borderColor: primary }}>
              <div>M/s :</div>
              <div className="border-b border-dotted border-gray-400 pt-2" />
            </div>
            <div className="col-span-5 border rounded-lg overflow-hidden text-center text-[9px]" style={{ borderColor: primary }}>
              <div className="grid grid-cols-3 border-b font-bold bg-gray-100" style={{ borderColor: primary }}>
                <div className="py-1 border-r" style={{ borderColor: primary }}>DAY</div>
                <div className="py-1 border-r" style={{ borderColor: primary }}>MONTH</div>
                <div className="py-1">YEAR</div>
              </div>
              <div className="grid grid-cols-3 h-7">
                <div className="border-r" style={{ borderColor: primary }} />
                <div className="border-r" style={{ borderColor: primary }} />
                <div />
              </div>
            </div>
          </div>

          <div className="border rounded-lg overflow-hidden" style={{ borderColor: primary }}>
            <table className="w-full border-collapse table-fixed">
              <thead>
                <tr className="border-b text-center font-bold bg-gray-100" style={{ borderColor: primary }}>
                  <th className="w-12 py-1.5 border-r" style={{ borderColor: primary }}>Qty</th>
                  <th className="py-1.5 border-r" style={{ borderColor: primary }}>Description</th>
                  <th className="w-20 py-1.5 border-r" style={{ borderColor: primary }}>Rate</th>
                  <th className="w-24 py-1.5">Amount</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((_, idx) => (
                  <tr key={idx} className={`${rowHeightClass} border-b`} style={{ borderColor: hexToRgba(primary, 0.3) }}>
                    <td className="border-r" style={{ borderColor: primary }} />
                    <td className="border-r" style={{ borderColor: primary }} />
                    <td className="border-r" style={{ borderColor: primary }} />
                    <td />
                  </tr>
                ))}
                <tr className="border-t-2 font-bold" style={{ borderColor: primary }}>
                  <td colSpan={2} className="border-r px-2 py-1.5 text-[10px]" style={{ borderColor: primary }}>
                    {config.showWordsRow ? config.wordsLabel : ""}
                  </td>
                  <td className="border-r px-2 py-1.5 text-right" style={{ borderColor: primary }}>TOTAL</td>
                  <td className="px-2 py-1.5" />
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-4 flex justify-between items-end text-[10px]">
          <div className="w-40 border-t pt-1 text-center" style={{ borderColor: primary }}>
            Customer's Signature
          </div>
          <div className="w-40 border-t pt-1 text-center font-semibold" style={{ borderColor: primary }}>
            For {config.companyName || "Company"}
          </div>
        </div>
      </div>
    );
  }

  // 12. RED ACCENT MODERN
  if (config.templateId === "red-accent-modern") {
    return (
      <div
        className={`${padClass} bg-white text-gray-900 flex flex-col justify-between select-none`}
        style={{ minHeight: compact ? "520px" : mini ? "360px" : "760px" }}
      >
        <div>
          <div className="h-1.5 w-full mb-4" style={{ backgroundColor: primary }} />
          <div className="flex justify-between items-start mb-5">
            <div>
              {config.logoDataUrl && <div className="mb-1.5">{renderLogo("w-10 h-10")}</div>}
              <div className="text-3xl font-bold" style={{ color: primary }}>
                {config.documentTitle || "Invoice"}
              </div>
              <div className="text-[10px] text-gray-600 mt-2 space-y-0.5">
                <div>Invoice No.: {serialNo || "__________"}</div>
                <div>Invoice Date: __________</div>
              </div>
            </div>
            <div className="text-right text-[10px] text-gray-700 space-y-0.5">
              <div className="text-sm font-bold text-gray-900">{config.companyName || "Company Name"}</div>
              {config.slogan && <div>{config.slogan}</div>}
              {config.addressLine1 && <div>{config.addressLine1}</div>}
              {config.addressLine2 && <div>{config.addressLine2}</div>}
              {config.phone && <div>{config.phone}</div>}
              {config.emailOrWebsite && <div>{config.emailOrWebsite}</div>}
            </div>
          </div>

          <div className="border-t border-b py-2 mb-4 text-[11px] space-y-1.5" style={{ borderColor: hexToRgba(primary, 0.35) }}>
            <div><span className="font-semibold">Bill To :</span></div>
            <div><span className="font-semibold">Address / Phone :</span></div>
          </div>

          <table className="w-full border-collapse table-fixed">
            <thead>
              <tr className="border-b-2 text-[10px] font-bold" style={{ borderColor: primary }}>
                <th className="py-1.5 text-left">Item Name</th>
                <th className="w-16 py-1.5 text-center">Quantity</th>
                <th className="w-20 py-1.5 text-right">Per Price</th>
                <th className="w-24 py-1.5 text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((_, idx) => (
                <tr key={idx} className={`${rowHeightClass} border-b border-gray-200`}>
                  <td /><td /><td /><td />
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex justify-end mt-3">
            <div className="w-48 text-[11px] space-y-1">
              <div className="flex justify-between"><span>Sub Total</span><span className="w-20 border-b border-gray-300" /></div>
              <div className="flex justify-between"><span>Discount</span><span className="w-20 border-b border-gray-300" /></div>
              <div className="flex justify-between"><span>Tax</span><span className="w-20 border-b border-gray-300" /></div>
              <div className="flex justify-between font-bold text-xs pt-1" style={{ color: primary }}>
                <span>Total</span><span className="w-20 border-b-2" style={{ borderColor: primary }} />
              </div>
            </div>
          </div>
        </div>

        <div>
          {renderTermsAndSignature(primary)}
          <div className="h-1.5 w-full mt-3" style={{ backgroundColor: primary }} />
        </div>
      </div>
    );
  }

  // 13. TEAL & SLATE PRO
  if (config.templateId === "teal-slate-pro") {
    return (
      <div
        className={`${padClass} bg-white text-gray-900 flex flex-col justify-between select-none`}
        style={{ minHeight: compact ? "520px" : mini ? "360px" : "760px" }}
      >
        <div>
          <div className="rounded-lg p-4 text-white mb-4 flex justify-between items-center" style={{ backgroundColor: primary }}>
            <div className="flex items-center gap-3">
              {config.logoDataUrl && renderLogo("w-12 h-12")}
              <div>
                <div className="text-xl font-bold">{config.companyName || "Company Name"}</div>
                {config.slogan && <div className="text-[10px] opacity-90">{config.slogan}</div>}
                <div className="text-[10px] opacity-90 mt-0.5">
                  {[config.addressLine1, config.phone].filter(Boolean).join(" • ")}
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-base font-extrabold uppercase tracking-wider">
                {config.documentTitle || "HAND BILL"}
              </div>
              <div className="text-[10px] mt-1">No.: {serialNo || "________"}</div>
              <div className="text-[10px]">Date: ____/____/____</div>
            </div>
          </div>

          <div className="border rounded-md p-2.5 mb-3 text-[11px] space-y-1.5" style={{ borderColor: hexToRgba(primary, 0.35) }}>
            <div className="grid grid-cols-2 gap-4">
              <div><span className="font-semibold">Name :</span></div>
              <div><span className="font-semibold">Phone :</span></div>
            </div>
            <div><span className="font-semibold">Address :</span></div>
          </div>

          <table className="w-full border-collapse border table-fixed" style={{ borderColor: hexToRgba(primary, 0.4) }}>
            <thead>
              <tr className="border-b text-center font-bold" style={{ borderColor: primary, backgroundColor: hexToRgba(accent, 0.2) }}>
                <th className="w-12 py-1.5 border-r" style={{ borderColor: hexToRgba(primary, 0.3) }}>Sl.</th>
                <th className="py-1.5 border-r" style={{ borderColor: hexToRgba(primary, 0.3) }}>Description</th>
                <th className="w-14 py-1.5 border-r" style={{ borderColor: hexToRgba(primary, 0.3) }}>Qty</th>
                <th className="w-20 py-1.5 border-r" style={{ borderColor: hexToRgba(primary, 0.3) }}>Rate</th>
                <th className="w-24 py-1.5">Amount</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((_, idx) => (
                <tr key={idx} className={`${rowHeightClass} border-b`} style={{ borderColor: hexToRgba(primary, 0.2) }}>
                  <td className="border-r" style={{ borderColor: hexToRgba(primary, 0.3) }} />
                  <td className="border-r" style={{ borderColor: hexToRgba(primary, 0.3) }} />
                  <td className="border-r" style={{ borderColor: hexToRgba(primary, 0.3) }} />
                  <td className="border-r" style={{ borderColor: hexToRgba(primary, 0.3) }} />
                  <td />
                </tr>
              ))}
              <tr className="border-t-2 font-bold" style={{ borderColor: primary }}>
                <td colSpan={3} className="border-r px-2 py-1.5 text-[10px]" style={{ borderColor: hexToRgba(primary, 0.3) }}>
                  {config.showWordsRow ? config.wordsLabel : ""}
                </td>
                <td className="border-r px-2 py-1.5 text-right" style={{ borderColor: hexToRgba(primary, 0.3) }}>Total</td>
                <td className="px-2 py-1.5" />
              </tr>
            </tbody>
          </table>
        </div>

        {renderTermsAndSignature(primary)}
      </div>
    );
  }

  // 14. MONOCHROME PRINT-SAVER (Default fallback)
  return (
    <div
      className={`${padClass} bg-white text-black flex flex-col justify-between select-none`}
      style={{ minHeight: compact ? "520px" : mini ? "360px" : "760px" }}
    >
      <div className="border border-black p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="text-center border-b border-black pb-2.5 mb-3">
            <div className="text-[10px] font-bold uppercase tracking-widest">
              {config.documentTitle || "CASH MEMO"}
            </div>
            <div className="text-xl font-bold mt-0.5">{config.companyName || "Company Name"}</div>
            {config.slogan && <div className="text-[10px]">{config.slogan}</div>}
            <div className="text-[10px] mt-0.5">
              {[config.addressLine1, config.addressLine2, config.phone].filter(Boolean).join(" | ")}
            </div>
          </div>

          <div className="flex justify-between text-[11px] mb-2.5">
            <div>No.: {serialNo || "__________"}</div>
            <div>Date: ____ / ____ / ____</div>
          </div>

          <div className="space-y-1.5 mb-3 text-[11px]">
            <div className="flex gap-2"><span>Name :</span><div className="flex-1 border-b border-dotted border-black" /></div>
            <div className="flex gap-2"><span>Address / Phone :</span><div className="flex-1 border-b border-dotted border-black" /></div>
          </div>

          <table className="w-full border-collapse border border-black table-fixed">
            <thead>
              <tr className="border-b border-black text-center font-bold">
                <th className="w-12 py-1.5 border-r border-black">Sl.</th>
                <th className="py-1.5 border-r border-black">Description</th>
                <th className="w-14 py-1.5 border-r border-black">Qty</th>
                <th className="w-20 py-1.5 border-r border-black">Rate</th>
                <th className="w-24 py-1.5">Amount</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((_, idx) => (
                <tr key={idx} className={`${rowHeightClass} border-b border-gray-300`}>
                  <td className="border-r border-black" />
                  <td className="border-r border-black" />
                  <td className="border-r border-black" />
                  <td className="border-r border-black" />
                  <td />
                </tr>
              ))}
              <tr className="border-t border-black font-bold">
                <td colSpan={3} className="border-r border-black px-2 py-1.5 text-[10px]">
                  {config.showWordsRow ? config.wordsLabel : ""}
                </td>
                <td className="border-r border-black px-2 py-1.5 text-right">Total</td>
                <td className="px-2 py-1.5" />
              </tr>
            </tbody>
          </table>
        </div>

        {renderTermsAndSignature("#000000")}
      </div>
    </div>
  );
};
