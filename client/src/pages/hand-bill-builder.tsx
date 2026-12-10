import { useState, useEffect, useRef } from "react";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import { useSEO } from "@/hooks/useSEO";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Printer,
  Download,
  RotateCcw,
  Upload,
  Trash2,
  Sparkles,
  BookOpen,
  Palette,
  LayoutTemplate,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
} from "lucide-react";
import {
  HAND_BILL_TEMPLATES,
  DEFAULT_HAND_BILL_CONFIG,
  HandBillConfig,
  HandBillTemplateMeta,
} from "@/components/hand-bill/hand-bill-types";
import { HandBillSheet } from "@/components/hand-bill/hand-bill-sheet";

const STORAGE_KEY = "invoicegenius_hand_bill_config_v1";

const HAND_BILL_FAQS = [
  {
    question: "What is a Hand Bill or Bill Book Maker?",
    answer:
      "A Hand Bill or Bill Book Maker lets shopkeepers, wholesalers, and service businesses design their company header, slogan, logo, and terms on a blank invoice or cash memo template, then print or download it as a PDF so customer details, items, and totals can be filled out by hand.",
  },
  {
    question: "What paper sizes smaller than A4 are supported?",
    answer:
      "You can print in A4 Full Page (1 per sheet), A5 Single (direct A5 paper), A5 2-Up (2 bills side-by-side on A4 Landscape), 3-Up Strip (3 narrow bills on A4 Landscape), or A6 4-Up Pocket Pad (4 small bills in a 2x2 grid on A4).",
  },
  {
    question: "Can I print sequential bill numbers like a real bill book?",
    answer:
      "Yes. Open the Bill Book Print tab and enable Auto-Serial Numbering. Set your prefix (for example HB-), starting number, and total pages (up to 50), and each printed bill will automatically receive the next sequential number.",
  },
  {
    question: "Is the Hand Bill Maker free without watermarks?",
    answer:
      "Yes. All 14 hand bill templates, logo upload, color customization, direct browser printing, and multi-page PDF exports are 100% free with zero watermarks and no signup required.",
  },
];

export default function HandBillBuilder() {
  useSEO({
    title: "Hand Bill & Bill Book Maker | Free Printable Blank Invoice Pad | Invoice Genius",
    description:
      "Design your company header, choose from 14 printable hand bill & cash memo templates, and print blank A4, A5, or A6 bill books to fill out by hand.",
    canonical: "https://invoicegenius.in/hand-bill/new",
  });

  useEffect(() => {
    const schemaData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "SoftwareApplication",
          name: "Invoice Genius Hand Bill & Bill Book Maker",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          url: "https://invoicegenius.in/hand-bill/new",
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
          },
          description:
            "Free online Hand Bill and Bill Book designer with 14 printable templates, A4/A5/A6 layouts, and sequential serial numbering for handwritten billing.",
        },
        {
          "@type": "FAQPage",
          mainEntity: HAND_BILL_FAQS.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        },
      ],
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "hand-bill-jsonld";
    script.textContent = JSON.stringify(schemaData);
    document.head.appendChild(script);
    return () => {
      script.remove();
    };
  }, []);

  const { toast } = useToast();
  const [config, setConfig] = useState<HandBillConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_HAND_BILL_CONFIG, ...JSON.parse(saved) };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_HAND_BILL_CONFIG;
  });

  const [previewPage, setPreviewPage] = useState(0);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const printAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // ignore storage errors
    }
  }, [config]);

  const totalSheets = config.enableSerialNumbering
    ? Math.max(1, Math.min(50, config.bookPageCount || 1))
    : 1;

  const safePreviewPage = Math.min(previewPage, totalSheets - 1);

  const updateField = <K extends keyof HandBillConfig>(key: K, value: HandBillConfig[K]) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  const handleSelectTemplate = (tpl: HandBillTemplateMeta) => {
    setConfig((prev) => ({
      ...prev,
      templateId: tpl.id,
      primaryColor: tpl.defaultPrimary,
      accentColor: tpl.defaultAccent,
      documentTitle: tpl.defaultTitle,
      wordsLabel: tpl.defaultWordsLabel,
    }));
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      toast({
        title: "Logo too large",
        description: "Please choose an image smaller than 2MB.",
        variant: "destructive",
      });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      updateField("logoDataUrl", String(reader.result || ""));
    };
    reader.readAsDataURL(file);
  };

  const handleReset = () => {
    setConfig(DEFAULT_HAND_BILL_CONFIG);
    setPreviewPage(0);
    toast({
      title: "Reset complete",
      description: "Hand bill settings restored to defaults.",
    });
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = async () => {
    if (!printAreaRef.current) return;
    setIsGeneratingPdf(true);
    try {
      const sheetNodes = printAreaRef.current.querySelectorAll<HTMLElement>("[data-hb-print-page]");
      if (sheetNodes.length === 0) return;

      const isLandscape =
        config.pageLayout === "a5-two-up" || config.pageLayout === "a4-three-up";
      const pdfFormat = config.pageLayout === "a5-single" ? "a5" : "a4";
      const pdf = new jsPDF({
        orientation: isLandscape ? "landscape" : "portrait",
        unit: "mm",
        format: pdfFormat,
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      for (let i = 0; i < sheetNodes.length; i++) {
        const node = sheetNodes[i];
        const canvas = await html2canvas(node, {
          scale: 2,
          useCORS: true,
          backgroundColor: "#ffffff",
        });
        const imgData = canvas.toDataURL("image/png");
        if (i > 0) pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, 0, pageWidth, pageHeight);
      }

      const safeName = (config.companyName || "hand-bill")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      pdf.save(`${safeName || "hand-bill"}-book.pdf`);

      toast({
        title: "PDF Downloaded",
        description: `Generated ${sheetNodes.length} printable page${sheetNodes.length > 1 ? "s" : ""}.`,
      });
    } catch (err) {
      console.error("Hand Bill PDF error:", err);
      toast({
        title: "PDF export failed",
        description: "Try using the Print button and choosing 'Save as PDF'.",
        variant: "destructive",
      });
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  // Build pages array for print/PDF
  const perSheetMap: Record<HandBillConfig["pageLayout"], number> = {
    "a4-single": 1,
    "a5-single": 1,
    "a5-two-up": 2,
    "a4-three-up": 3,
    "a6-four-up": 4,
  };
  const perSheet = perSheetMap[config.pageLayout] || 1;
  const printSheetGroups: number[][] = [];
  for (let i = 0; i < totalSheets; i += perSheet) {
    const group: number[] = [];
    for (let slot = 0; slot < perSheet; slot++) {
      if (i + slot < totalSheets) {
        group.push(i + slot);
      } else if (!config.enableSerialNumbering && perSheet > 1) {
        // When serial numbering is off, fill the sheet with identical blank copies
        group.push(i);
      }
    }
    printSheetGroups.push(group);
  }

  return (
    <div className="min-h-screen bg-gray-50/70">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Top Banner */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 no-print">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-2">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Printable Hand Bill &amp; Bill Book Maker</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
              Hand Bill Designer
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              Pick a template, customize your company header, and print blank bill pages to fill out by hand.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleReset} className="gap-1.5">
              <RotateCcw className="h-4 w-4" />
              Reset
            </Button>
            <Button variant="outline" size="sm" onClick={handlePrint} className="gap-1.5">
              <Printer className="h-4 w-4" />
              Print {totalSheets > 1 ? `(${printSheetGroups.length} sheets)` : ""}
            </Button>
            <Button
              size="sm"
              onClick={handleDownloadPDF}
              disabled={isGeneratingPdf}
              className="gap-1.5 bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Download className="h-4 w-4" />
              {isGeneratingPdf ? "Generating PDF..." : "Download PDF"}
            </Button>
          </div>
        </div>

        {/* Main Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Editor Panel */}
          <div className="lg:col-span-5 space-y-4 no-print">
            <Card className="border-gray-200 shadow-sm">
              <Tabs defaultValue="templates" className="w-full">
                <CardHeader className="pb-3 border-b border-gray-100">
                  <TabsList className="grid grid-cols-3 w-full">
                    <TabsTrigger value="templates" className="gap-1.5 text-xs">
                      <LayoutTemplate className="h-3.5 w-3.5" />
                      Templates (14)
                    </TabsTrigger>
                    <TabsTrigger value="header" className="gap-1.5 text-xs">
                      <Palette className="h-3.5 w-3.5" />
                      Header &amp; Style
                    </TabsTrigger>
                    <TabsTrigger value="book" className="gap-1.5 text-xs">
                      <BookOpen className="h-3.5 w-3.5" />
                      Bill Book Print
                    </TabsTrigger>
                  </TabsList>
                </CardHeader>

                <CardContent className="pt-4">
                  {/* TAB 1: 14 TEMPLATES */}
                  <TabsContent value="templates" className="mt-0">
                    <div className="text-xs text-gray-500 mb-3">
                      Select any template below, then switch to <strong>Header &amp; Style</strong> to enter your business details.
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[640px] overflow-y-auto pr-1">
                      {HAND_BILL_TEMPLATES.map((tpl) => {
                        const isSelected = config.templateId === tpl.id;
                        return (
                          <button
                            key={tpl.id}
                            type="button"
                            onClick={() => handleSelectTemplate(tpl)}
                            className={`text-left p-3 rounded-xl border transition-all ${
                              isSelected
                                ? "border-blue-600 bg-blue-50/50 ring-2 ring-blue-600/20"
                                : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50/60"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 mb-1.5">
                              <div className="flex items-center gap-1.5">
                                <span
                                  className="w-3.5 h-3.5 rounded-full border border-black/10 shrink-0"
                                  style={{ backgroundColor: tpl.defaultPrimary }}
                                />
                                <span
                                  className="w-3 h-3 rounded-full border border-black/10 shrink-0"
                                  style={{ backgroundColor: tpl.defaultAccent }}
                                />
                              </div>
                              <Badge variant={isSelected ? "default" : "secondary"} className="text-[10px] px-1.5 py-0">
                                {tpl.badge}
                              </Badge>
                            </div>
                            <div className="font-semibold text-sm text-gray-900">{tpl.name}</div>
                            <div className="text-[11px] text-gray-500 mt-0.5 leading-snug">
                              {tpl.subtitle}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </TabsContent>

                  {/* TAB 2: HEADER & STYLE */}
                  <TabsContent value="header" className="mt-0 space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="col-span-2">
                        <Label className="text-xs">Company / Shop Name</Label>
                        <Input
                          value={config.companyName}
                          onChange={(e) => updateField("companyName", e.target.value)}
                          placeholder="e.g. Maa Tara Enterprise"
                        />
                      </div>
                      <div className="col-span-2">
                        <Label className="text-xs">Slogan / Tagline (optional)</Label>
                        <Input
                          value={config.slogan}
                          onChange={(e) => updateField("slogan", e.target.value)}
                          placeholder="e.g. All Kinds of Hardware & Electricals"
                        />
                      </div>
                      <div className="col-span-2">
                        <Label className="text-xs">Address Line 1</Label>
                        <Input
                          value={config.addressLine1}
                          onChange={(e) => updateField("addressLine1", e.target.value)}
                          placeholder="Street, Market, Area"
                        />
                      </div>
                      <div className="col-span-2">
                        <Label className="text-xs">Address Line 2</Label>
                        <Input
                          value={config.addressLine2}
                          onChange={(e) => updateField("addressLine2", e.target.value)}
                          placeholder="City, State, PIN"
                        />
                      </div>
                      <div>
                        <Label className="text-xs">Phone / Mobile</Label>
                        <Input
                          value={config.phone}
                          onChange={(e) => updateField("phone", e.target.value)}
                          placeholder="+91 98765 43210"
                        />
                      </div>
                      <div>
                        <Label className="text-xs">Email / Website</Label>
                        <Input
                          value={config.emailOrWebsite}
                          onChange={(e) => updateField("emailOrWebsite", e.target.value)}
                          placeholder="shop@email.com"
                        />
                      </div>
                    </div>

                    {/* Logo Upload */}
                    <div className="pt-2 border-t border-gray-100">
                      <Label className="text-xs block mb-1.5">Company Logo (optional)</Label>
                      <div className="flex items-center gap-3">
                        <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-gray-300 bg-white hover:bg-gray-50 text-xs font-medium">
                          <Upload className="h-3.5 w-3.5" />
                          <span>{config.logoDataUrl ? "Change Logo" : "Upload Logo"}</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleLogoUpload}
                            className="hidden"
                          />
                        </label>
                        {config.logoDataUrl && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => updateField("logoDataUrl", "")}
                            className="text-red-600 hover:text-red-700 h-8 px-2 text-xs gap-1"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Remove
                          </Button>
                        )}
                      </div>
                    </div>

                    {/* Title, Colors & Rows */}
                    <div className="pt-2 border-t border-gray-100 grid grid-cols-2 gap-3">
                      <div>
                        <Label className="text-xs">Document Title</Label>
                        <Input
                          value={config.documentTitle}
                          onChange={(e) => updateField("documentTitle", e.target.value)}
                          placeholder="INVOICE / CASH MEMO"
                        />
                      </div>
                      <div>
                        <Label className="text-xs">Blank Table Rows ({config.rowCount})</Label>
                        <Input
                          type="number"
                          min={4}
                          max={24}
                          value={config.rowCount}
                          onChange={(e) =>
                            updateField("rowCount", Math.max(4, Math.min(24, Number(e.target.value) || 12)))
                          }
                        />
                      </div>
                      <div>
                        <Label className="text-xs">Primary Color</Label>
                        <div className="flex items-center gap-2 mt-1">
                          <input
                            type="color"
                            value={config.primaryColor}
                            onChange={(e) => updateField("primaryColor", e.target.value)}
                            className="w-9 h-9 rounded border cursor-pointer"
                          />
                          <Input
                            value={config.primaryColor}
                            onChange={(e) => updateField("primaryColor", e.target.value)}
                            className="font-mono text-xs"
                          />
                        </div>
                      </div>
                      <div>
                        <Label className="text-xs">Accent Color</Label>
                        <div className="flex items-center gap-2 mt-1">
                          <input
                            type="color"
                            value={config.accentColor}
                            onChange={(e) => updateField("accentColor", e.target.value)}
                            className="w-9 h-9 rounded border cursor-pointer"
                          />
                          <Input
                            value={config.accentColor}
                            onChange={(e) => updateField("accentColor", e.target.value)}
                            className="font-mono text-xs"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Words & Terms */}
                    <div className="pt-2 border-t border-gray-100 space-y-3">
                      <div className="flex items-center justify-between">
                        <Label className="text-xs">Show "Amount in Words" row</Label>
                        <Switch
                          checked={config.showWordsRow}
                          onCheckedChange={(v) => updateField("showWordsRow", v)}
                        />
                      </div>
                      {config.showWordsRow && (
                        <div>
                          <Label className="text-xs">Words Row Label</Label>
                          <Input
                            value={config.wordsLabel}
                            onChange={(e) => updateField("wordsLabel", e.target.value)}
                            placeholder="Rupees in words :"
                          />
                        </div>
                      )}

                      <div className="flex items-center justify-between">
                        <Label className="text-xs">Show Terms &amp; Conditions</Label>
                        <Switch
                          checked={config.showTerms}
                          onCheckedChange={(v) => updateField("showTerms", v)}
                        />
                      </div>
                      {config.showTerms && (
                        <div>
                          <Label className="text-xs">Terms &amp; Conditions (one per line)</Label>
                          <Textarea
                            rows={3}
                            value={config.termsText}
                            onChange={(e) => updateField("termsText", e.target.value)}
                            placeholder="Goods once sold will not be taken back."
                          />
                        </div>
                      )}

                      <div>
                        <Label className="text-xs">Signature Label</Label>
                        <Input
                          value={config.signatureLabel}
                          onChange={(e) => updateField("signatureLabel", e.target.value)}
                          placeholder="Signature"
                        />
                      </div>
                    </div>
                  </TabsContent>

                  {/* TAB 3: BILL BOOK PRINT */}
                  <TabsContent value="book" className="mt-0 space-y-4">
                    <div>
                      <Label className="text-xs font-semibold block mb-2">Paper Layout</Label>
                      <div className="grid grid-cols-2 gap-2.5">
                        {[
                          {
                            id: "a4-single" as const,
                            title: "A4 Full Page",
                            desc: "1 large hand bill per A4 sheet",
                          },
                          {
                            id: "a5-single" as const,
                            title: "A5 Single",
                            desc: "1 medium bill on A5 paper",
                          },
                          {
                            id: "a5-two-up" as const,
                            title: "A5 2-Up (Side by Side)",
                            desc: "2 bills on 1 A4 Landscape sheet",
                          },
                          {
                            id: "a4-three-up" as const,
                            title: "3-Up Strip (A4)",
                            desc: "3 narrow bills side-by-side on A4",
                          },
                          {
                            id: "a6-four-up" as const,
                            title: "A6 4-Up (Pocket Pad)",
                            desc: "4 pocket bills (2×2) on 1 A4 sheet",
                          },
                        ].map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => updateField("pageLayout", opt.id)}
                            className={`p-3 rounded-lg border text-left transition-all ${
                              config.pageLayout === opt.id
                                ? "border-blue-600 bg-blue-50/60 ring-2 ring-blue-600/20"
                                : "border-gray-200 hover:bg-gray-50"
                            }`}
                          >
                            <div className="font-semibold text-xs text-gray-900">{opt.title}</div>
                            <div className="text-[11px] text-gray-500 mt-0.5">{opt.desc}</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-gray-100 space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <Label className="text-xs font-semibold">Auto-Serial Numbering (Bill Book)</Label>
                          <p className="text-[11px] text-gray-500">
                            Automatically increment Invoice/Bill No. across printed pages.
                          </p>
                        </div>
                        <Switch
                          checked={config.enableSerialNumbering}
                          onCheckedChange={(v) => {
                            updateField("enableSerialNumbering", v);
                            setPreviewPage(0);
                          }}
                        />
                      </div>

                      {config.enableSerialNumbering && (
                        <div className="grid grid-cols-2 gap-3 pt-1">
                          <div>
                            <Label className="text-xs">Prefix</Label>
                            <Input
                              value={config.serialPrefix}
                              onChange={(e) => updateField("serialPrefix", e.target.value)}
                              placeholder="HB-"
                            />
                          </div>
                          <div>
                            <Label className="text-xs">Start Number</Label>
                            <Input
                              type="number"
                              min={1}
                              value={config.serialStart}
                              onChange={(e) =>
                                updateField("serialStart", Math.max(1, Number(e.target.value) || 1))
                              }
                            />
                          </div>
                          <div>
                            <Label className="text-xs">Zero Padding (digits)</Label>
                            <Input
                              type="number"
                              min={1}
                              max={6}
                              value={config.serialPadding}
                              onChange={(e) =>
                                updateField("serialPadding", Math.max(1, Math.min(6, Number(e.target.value) || 3)))
                              }
                            />
                          </div>
                          <div>
                            <Label className="text-xs">Total Bills to Print (max 50)</Label>
                            <Input
                              type="number"
                              min={1}
                              max={50}
                              value={config.bookPageCount}
                              onChange={(e) => {
                                updateField("bookPageCount", Math.max(1, Math.min(50, Number(e.target.value) || 1)));
                                setPreviewPage(0);
                              }}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </TabsContent>
                </CardContent>
              </Tabs>
            </Card>
          </div>

          {/* Right Live Preview Panel */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between mb-3 no-print">
              <div className="text-xs font-medium text-gray-600">
                Live Print Preview (
                {config.pageLayout === "a5-two-up"
                  ? "A5 2-Up Landscape"
                  : config.pageLayout === "a5-single"
                  ? "A5 Portrait"
                  : config.pageLayout === "a4-three-up"
                  ? "3-Up Strip A4 Landscape"
                  : config.pageLayout === "a6-four-up"
                  ? "A6 4-Up A4 Portrait"
                  : "A4 Portrait"}
                )
              </div>
              {totalSheets > 1 && (
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-7 px-2"
                    disabled={safePreviewPage <= 0}
                    onClick={() => setPreviewPage((p) => Math.max(0, p - 1))}
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </Button>
                  <span className="text-xs font-medium">
                    Bill {safePreviewPage + 1} of {totalSheets}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-7 px-2"
                    disabled={safePreviewPage >= totalSheets - 1}
                    onClick={() => setPreviewPage((p) => Math.min(totalSheets - 1, p + 1))}
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </Button>
                </div>
              )}
            </div>

            {/* Interactive Single-Bill Preview on Screen */}
            <div className="no-print bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
              <HandBillSheet config={config} pageIndex={safePreviewPage} />
            </div>

            {/* Print & PDF Export Container (Hidden on screen, visible in print & captured for PDF) */}
            <div ref={printAreaRef} className="hand-bill-print-container">
              {printSheetGroups.map((group, sheetIdx) => (
                <div
                  key={sheetIdx}
                  data-hb-print-page={sheetIdx}
                  className={`bg-white ${
                    config.pageLayout === "a5-two-up"
                      ? "hand-bill-2up flex flex-row gap-4 p-2"
                      : config.pageLayout === "a4-three-up"
                      ? "hand-bill-3up flex flex-row gap-3 p-2"
                      : config.pageLayout === "a6-four-up"
                      ? "hand-bill-4up flex flex-wrap p-2"
                      : "w-full"
                  }`}
                  style={{
                    pageBreakAfter: sheetIdx < printSheetGroups.length - 1 ? "always" : "auto",
                    breakAfter: sheetIdx < printSheetGroups.length - 1 ? "page" : "auto",
                  }}
                >
                  {group.map((billIdx, slotIdx) => (
                    <div
                      key={`${sheetIdx}-${slotIdx}`}
                      className={
                        config.pageLayout === "a5-two-up"
                          ? "w-1/2 border-r last:border-r-0 border-dashed border-gray-300 pr-2 last:pr-0"
                          : config.pageLayout === "a4-three-up"
                          ? "w-1/3 border-r last:border-r-0 border-dashed border-gray-300 pr-2 last:pr-0"
                          : config.pageLayout === "a6-four-up"
                          ? "w-1/2 p-1.5 border border-dashed border-gray-300"
                          : "w-full"
                      }
                    >
                      <HandBillSheet
                        config={config}
                        pageIndex={billIdx}
                        compact={config.pageLayout === "a5-two-up" || config.pageLayout === "a5-single"}
                        mini={config.pageLayout === "a6-four-up" || config.pageLayout === "a4-three-up"}
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* SEO / AEO / GEO Knowledge & FAQ Section */}
        <section className="mt-12 bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm no-print">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-2 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-2">
              <HelpCircle className="h-4 w-4" />
              <span>About Printable Hand Bills &amp; Cash Memos</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">
              Design Your Own Printable Bill Book in Minutes
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              Traditional shops, hardware stores, boutiques, and local service providers often prefer
              handwritten paper bills for quick counter checkout. With Invoice Genius Hand Bill Maker,
              you only customize your business header, logo, theme color, and terms once—leaving the
              customer details, item rows, total, and signature blank for handwriting. Print single A4
              sheets or compact A5/A6 multi-up bill books with automatic serial numbers.
            </p>

            <Accordion type="single" collapsible className="w-full border-t border-gray-100">
              {HAND_BILL_FAQS.map((faq, idx) => (
                <AccordionItem key={idx} value={`hb-faq-${idx}`}>
                  <AccordionTrigger className="text-left text-sm font-semibold text-gray-900 hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-gray-600 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </div>
    </div>
  );
}
