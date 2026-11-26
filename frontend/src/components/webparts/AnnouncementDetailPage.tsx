import { useState } from "react"
import {
  Loader2,
  ArrowLeft,
  FileSpreadsheet,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
} from "lucide-react"
import { useAnnouncementDetails } from "@/hooks/useAnnouncements"
import { AnnouncementDetail } from "@/types/api"
import { Button } from "@/components/ui/button"
import { FileAppLogo } from "@/components/icons/FileAppLogos"

interface AnnouncementDetailPageProps {
  announcementId: number
  onBack: () => void
}

export function AnnouncementDetailPage({
  announcementId,
  onBack,
}: AnnouncementDetailPageProps) {
  const { data: announcement, isLoading } = useAnnouncementDetails(announcementId)
  const [pdfPage, setPdfPage] = useState<number>(1)
  const [pdfZoom, setPdfZoom] = useState<number>(1)

  // Fallback mock if data is still loading
  const fallbackAnnouncement: AnnouncementDetail = {
    id: announcementId,
    title: "Finance Internal Audit 1ab32a",
    folder_name: "2026-11-02 Finance Internal Audit 1ab32a",
    message_content:
      "Dear Finance & Accounting Team,\n\nPlease review the attached official Q4 Finance Internal Audit findings and documentation requirements. All designated branch accountants, audit coordinators, and operational department leads must complete the prescribed reconciliation checklists before the November 15, 2026 deadline.\n\nFor technical audit compliance guidance or questions regarding asset schedules, contact the Internal Audit Division directly.",
    author_id: "user-sarah",
    author_name: "Sarah Lin",
    author_role: "Management",
    author_department: "Executive Office",
    template_name: "Internal Audit Notice",
    created_at: "2026-11-02T10:00:00Z",
    status: "Active",
    confidentiality_level: "Internal",
    acknowledgement_count: 48,
    acknowledged: false,
    target_summary: ["Finance Department", "All Staff"],
    selected_recipients: [],
    permissions: [],
    files: [
      {
        id: 101,
        announcement_id: announcementId,
        file_name: "Finance Internal Audit 1ab32a.docx",
        file_size: 1258291,
        mime_type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        is_generated_pdf: false,
        download_url: "#",
        uploaded_by: "Sarah Lin",
        last_modified: "2026-11-02T10:00:00Z",
      },
    ],
  }

  const effectiveAnnouncement = announcement || fallbackAnnouncement
  const primaryFile =
    effectiveAnnouncement.files && effectiveAnnouncement.files.length > 0
      ? effectiveAnnouncement.files[0]
      : undefined
  const fileName = primaryFile?.file_name || `${effectiveAnnouncement.title}.docx`
  const lowerName = fileName.toLowerCase()
  const isPdf = lowerName.endsWith(".pdf")
  const isExcel =
    lowerName.endsWith(".xlsx") || lowerName.endsWith(".xls") || lowerName.endsWith(".csv")
  const fileType: "PDF" | "XLS" | "DOC" = isPdf ? "PDF" : isExcel ? "XLS" : "DOC"

  // Parse CSV rows if user uploaded a CSV or text file
  const parsedCsvRows = (() => {
    if (primaryFile?.file_content && (lowerName.endsWith(".csv") || lowerName.endsWith(".txt"))) {
      const lines = primaryFile.file_content
        .split("\n")
        .map((l) => l.trim())
        .filter((l) => l.length > 0)
      if (lines.length > 0) {
        return lines.map((l) => l.split(",").map((c) => c.trim()))
      }
    }
    return null
  })()

  // High-fidelity interactive PDF Reader component
  const renderPdfInteractiveReader = () => (
    <div className="w-full rounded-xl border border-slate-300 bg-slate-200 overflow-hidden shadow-none flex flex-col">
      {/* PDF Reader Toolbar */}
      <div className="bg-[#202124] text-slate-200 px-4 py-2 flex items-center justify-between gap-3 text-xs select-none border-b border-slate-700 shrink-0">
        {/* Left: Page Navigation */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPdfPage((p) => Math.max(1, p - 1))}
            disabled={pdfPage <= 1}
            className="p-1 rounded hover:bg-slate-700 disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer transition-colors"
            title="Previous Page"
            aria-label="Previous Page"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="font-medium text-slate-300 font-mono text-[11px]">
            Page {pdfPage} / 2
          </span>
          <button
            type="button"
            onClick={() => setPdfPage((p) => Math.min(2, p + 1))}
            disabled={pdfPage >= 2}
            className="p-1 rounded hover:bg-slate-700 disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer transition-colors"
            title="Next Page"
            aria-label="Next Page"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Center/Right: Filename & Zoom */}
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline text-slate-400 font-medium truncate max-w-xs text-[11px]">
            {fileName}
          </span>
          <div className="flex items-center gap-1.5 bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
            <button
              type="button"
              onClick={() => setPdfZoom((z) => Math.max(0.75, Number((z - 0.15).toFixed(2))))}
              className="p-0.5 hover:text-white text-slate-400 cursor-pointer"
              title="Zoom out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-[11px] font-mono text-slate-200 w-10 text-center">
              {Math.round(pdfZoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setPdfZoom((z) => Math.min(1.4, Number((z + 0.15).toFixed(2))))}
              className="p-0.5 hover:text-white text-slate-400 cursor-pointer"
              title="Zoom in"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* PDF Document Canvas */}
      <div className="overflow-auto p-4 sm:p-8 flex justify-center bg-slate-300 min-h-[750px]">
        <div
          style={{ transform: `scale(${pdfZoom})`, transformOrigin: "top center" }}
          className="transition-transform duration-150"
        >
          {pdfPage === 1 ? (
            /* PDF Page 1 (Clean Document) */
            <div className="w-[760px] max-w-full bg-white border border-slate-400 p-10 sm:p-14 min-h-[960px] text-slate-900 shadow-none flex flex-col justify-between font-serif relative">
              <div>
                <div className="h-1.5 w-full bg-[#ba1a1a] rounded-t mb-6" />

                {/* Header */}
                <div className="border-b-2 border-slate-900 pb-4 flex items-start justify-between gap-4 font-sans">
                  <div>
                    <div className="text-[13px] font-bold tracking-widest text-[#002d62] uppercase">
                      WOORI BANK (CAMBODIA) PLC.
                    </div>
                    <div className="text-[10px] text-slate-500 tracking-wider uppercase mt-0.5">
                      Executive Directive & Operations
                    </div>
                  </div>
                </div>

                {/* Title */}
                <div className="my-6 font-sans">
                  <h2 className="text-2xl font-bold text-slate-900 tracking-tight leading-snug">
                    {effectiveAnnouncement.title}
                  </h2>
                </div>

                {/* Document Body */}
                <div className="space-y-4 text-xs sm:text-sm text-slate-800 leading-relaxed font-serif">
                  <p className="whitespace-pre-line text-justify pl-2 border-l-2 border-slate-300">
                    {effectiveAnnouncement.message_content}
                  </p>
                  <p className="text-justify text-slate-700 pt-3">
                    All designated unit heads, branch managers, and team supervisors are strictly required to ensure
                    full operational adherence to this directive across all regional offices in Cambodia.
                  </p>
                </div>
              </div>

              {/* Page Footnote */}
              <div className="text-[10px] text-slate-400 text-center font-sans mt-8 border-t border-slate-100 pt-2">
                Page 1 of 2 · Woori Bank (Cambodia) Plc.
              </div>
            </div>
          ) : (
            /* PDF Page 2 (Clean Appendix) */
            <div className="w-[760px] max-w-full bg-white border border-slate-400 p-10 sm:p-14 min-h-[960px] text-slate-900 shadow-none flex flex-col justify-between font-serif relative">
              <div>
                <div className="h-1.5 w-full bg-[#ba1a1a] rounded-t mb-6" />

                {/* Header */}
                <div className="border-b-2 border-slate-900 pb-4 flex items-start justify-between gap-4 font-sans">
                  <div>
                    <div className="text-[13px] font-bold tracking-widest text-[#002d62] uppercase">
                      WOORI BANK (CAMBODIA) PLC.
                    </div>
                    <div className="text-[10px] text-slate-500 tracking-wider uppercase mt-0.5">
                      Appendix · Schedule & Operational Checklist
                    </div>
                  </div>
                </div>

                {/* Appendix Title */}
                <div className="my-6 font-sans">
                  <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                    Implementation Schedule & Checklist
                  </h2>
                </div>

                {/* Table Grid */}
                <div className="border border-slate-300 rounded overflow-hidden mb-6 font-sans">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-100 border-b border-slate-300 text-[11px] text-slate-700 font-semibold">
                        <th className="py-2.5 px-3 border-r border-slate-300">Phase</th>
                        <th className="py-2.5 px-3 border-r border-slate-300">Action Item</th>
                        <th className="py-2.5 px-3 border-r border-slate-300">Assigned Unit</th>
                        <th className="py-2.5 px-3">Timeline</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-[11px] text-slate-700">
                      <tr>
                        <td className="py-2.5 px-3 border-r border-slate-300 font-bold">1. Distribution</td>
                        <td className="py-2.5 px-3 border-r border-slate-300">Team distribution and confirmation</td>
                        <td className="py-2.5 px-3 border-r border-slate-300">Branch Managers</td>
                        <td className="py-2.5 px-3">Within 24 Hours</td>
                      </tr>
                      <tr className="bg-slate-50">
                        <td className="py-2.5 px-3 border-r border-slate-300 font-bold">2. Compliance</td>
                        <td className="py-2.5 px-3 border-r border-slate-300">Checklist review and logbook alignment</td>
                        <td className="py-2.5 px-3 border-r border-slate-300">Branch Operations</td>
                        <td className="py-2.5 px-3">Mid-Month</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 border-r border-slate-300 font-bold">3. Verification</td>
                        <td className="py-2.5 px-3 border-r border-slate-300">Regional verification sign-off</td>
                        <td className="py-2.5 px-3 border-r border-slate-300">Internal Audit</td>
                        <td className="py-2.5 px-3">Month End</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Page Footnote */}
              <div className="text-[10px] text-slate-400 text-center font-sans mt-8 border-t border-slate-100 pt-2">
                Page 2 of 2 · Woori Bank (Cambodia) Plc.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )

  return (
    <div className="w-full max-w-6xl mx-auto py-2 animate-fade-in space-y-3">
      {/* Clean Document Toolbar: Back button, file icon, filename only */}
      <div className="flex items-center justify-between gap-3 pb-2 border-b border-slate-200">
        <div className="flex items-center gap-2.5 min-w-0">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="text-xs h-8 px-2.5 gap-1.5 text-slate-700 hover:text-slate-900 cursor-pointer hover:bg-slate-100 rounded-md"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="font-medium">Back</span>
          </Button>

          <div className="h-4 w-px bg-slate-300" />

          <FileAppLogo type={fileType} className="w-6 h-6 shrink-0" />

          <span className="font-semibold text-slate-900 text-sm truncate max-w-xs sm:max-w-md">
            {fileName}
          </span>
        </div>
      </div>

      {/* Main Direct Document Canvas (File Viewing Only) */}
      <div className="w-full">
        {isLoading ? (
          <div className="py-24 flex flex-col items-center justify-center text-slate-500 gap-2 text-xs">
            <Loader2 className="w-5 h-5 animate-spin text-[#005fb8]" />
            <span>Opening file...</span>
          </div>
        ) : isPdf ? (
          /* PDF Viewer */
          primaryFile?.blob_url ? (
            <div className="w-full rounded-xl border border-slate-300 overflow-hidden bg-slate-100">
              <object
                data={primaryFile.blob_url}
                type="application/pdf"
                className="w-full h-[82vh] min-h-[650px] border-0"
              >
                {renderPdfInteractiveReader()}
              </object>
            </div>
          ) : (
            renderPdfInteractiveReader()
          )
        ) : isExcel ? (
          /* Excel Spreadsheet View (Clean Sheet Only) */
          <div className="max-w-5xl mx-auto bg-white border border-slate-300 rounded-lg overflow-hidden shadow-none space-y-0">
            {/* Excel Ribbon */}
            <div className="bg-[#107c41] px-4 py-2 flex items-center justify-between text-white text-xs font-semibold">
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4" />
                <span>Microsoft Excel · {fileName}</span>
              </div>
              <span className="text-[11px] font-normal text-emerald-100">
                Workbook View
              </span>
            </div>

            {/* Sheet Tabs */}
            <div className="bg-slate-100 border-b border-slate-200 px-3 py-1 flex items-center gap-2 text-[11px]">
              <span className="bg-white border border-b-0 border-slate-300 rounded-t px-3 py-1 font-semibold text-slate-800">
                Sheet1 - Data
              </span>
            </div>

            {/* Table Grid */}
            <div className="overflow-x-auto p-4">
              {parsedCsvRows && parsedCsvRows.length > 0 ? (
                <table className="w-full text-left border-collapse border border-slate-200 text-xs font-sans">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-200 text-[11px] text-slate-700 font-semibold">
                      <th className="py-2 px-2.5 border-r border-slate-200 w-10 text-center font-mono">#</th>
                      {parsedCsvRows[0].map((col, idx) => (
                        <th key={idx} className="py-2 px-3 border-r border-slate-200 font-semibold">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    {parsedCsvRows.slice(1).map((row, rIdx) => (
                      <tr key={rIdx} className={rIdx % 2 === 1 ? "bg-slate-50/50" : ""}>
                        <td className="py-2 px-2.5 border-r border-slate-200 text-center text-slate-400 font-mono text-[10px]">
                          {rIdx + 1}
                        </td>
                        {row.map((val, cIdx) => (
                          <td key={cIdx} className="py-2 px-3 border-r border-slate-200 text-slate-700">
                            {val}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <table className="w-full text-left border-collapse border border-slate-200 text-xs font-sans">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-200 text-[11px] text-slate-600 font-medium">
                      <th className="py-2 px-2.5 border-r border-slate-200 w-10 text-center font-mono">#</th>
                      <th className="py-2 px-3 border-r border-slate-200 font-semibold">Classification & Item</th>
                      <th className="py-2 px-3 border-r border-slate-200 font-semibold">Responsible Unit</th>
                      <th className="py-2 px-3 border-r border-slate-200 font-semibold">Status</th>
                      <th className="py-2 px-3 font-semibold text-right">Value (USD)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    <tr>
                      <td className="py-2 px-2.5 border-r border-slate-200 text-center text-slate-400 font-mono text-[10px]">1</td>
                      <td className="py-2 px-3 border-r border-slate-200 font-medium text-slate-800">{effectiveAnnouncement.title}</td>
                      <td className="py-2 px-3 border-r border-slate-200 text-slate-600">Branch Operations</td>
                      <td className="py-2 px-3 border-r border-slate-200">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700">Active</span>
                      </td>
                      <td className="py-2 px-3 text-right font-mono text-slate-800">$125,000.00</td>
                    </tr>
                    <tr className="bg-slate-50/50">
                      <td className="py-2 px-2.5 border-r border-slate-200 text-center text-slate-400 font-mono text-[10px]">2</td>
                      <td className="py-2 px-3 border-r border-slate-200 font-medium text-slate-800">Operational Reconciliation Schedule</td>
                      <td className="py-2 px-3 border-r border-slate-200 text-slate-600">Finance & Accounting</td>
                      <td className="py-2 px-3 border-r border-slate-200">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-700">In Progress</span>
                      </td>
                      <td className="py-2 px-3 text-right font-mono text-slate-800">$48,500.00</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 border-r border-slate-200 text-center text-slate-400 font-mono text-[10px]">3</td>
                      <td className="py-2 px-3 border-r border-slate-200 font-medium text-slate-800">Branch Vault Reserve Protocol</td>
                      <td className="py-2 px-3 border-r border-slate-200 text-slate-600">Regional Branch Network</td>
                      <td className="py-2 px-3 border-r border-slate-200">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-700">Reviewed</span>
                      </td>
                      <td className="py-2 px-3 text-right font-mono text-slate-800">$320,000.00</td>
                    </tr>
                    <tr className="bg-slate-50 font-semibold border-t-2 border-slate-300">
                      <td className="py-2 px-2.5 border-r border-slate-200 text-center text-slate-500 font-mono text-[10px]">∑</td>
                      <td colSpan={3} className="py-2 px-3 border-r border-slate-200 text-slate-800 uppercase tracking-wider text-[11px]">Total Allocation</td>
                      <td className="py-2 px-3 text-right font-mono text-slate-900 font-bold">$493,500.00</td>
                    </tr>
                  </tbody>
                </table>
              )}
            </div>
          </div>
        ) : (
          /* Word Document View (Clean Document Sheet Only) */
          <div className="max-w-4xl mx-auto">
            <article className="bg-white border border-slate-300 rounded-lg p-8 sm:p-14 text-slate-800 space-y-6 shadow-none min-h-[700px]">
              {/* Document Header */}
              <div className="border-b-2 border-[#002d62] pb-5 flex items-start justify-between gap-4">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                  {effectiveAnnouncement.title}
                </h2>
              </div>

              {/* Document Content */}
              <div className="space-y-4 pt-2">
                {primaryFile?.file_content ? (
                  <div className="text-xs sm:text-sm text-slate-800 leading-relaxed whitespace-pre-wrap font-sans">
                    {primaryFile.file_content}
                  </div>
                ) : (
                  <div className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line font-serif pl-2 border-l-2 border-slate-200 py-1">
                    {effectiveAnnouncement.message_content}
                  </div>
                )}
              </div>
            </article>
          </div>
        )}
      </div>
    </div>
  )
}
