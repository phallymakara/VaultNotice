export interface FileAppLogoProps {
  type: "PDF" | "DOC" | "XLS"
  className?: string
}

/**
 * Authentic Microsoft Word 365 app icon
 */
export function WordAppLogo({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <div className={`${className} shrink-0 select-none flex items-center justify-center`} title="Microsoft Word Document">
      <svg viewBox="0 0 32 32" fill="none" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        {/* Rear document page with fold */}
        <rect x="7" y="3" width="20" height="26" rx="4" fill="#185ABD" />
        <path d="M19 3H23C25.2091 3 27 4.79086 27 7V25C27 27.2091 25.2091 29 23 29H19V3Z" fill="#2B7CD3" />
        {/* Front branding tile */}
        <rect x="3" y="7" width="18" height="18" rx="3.5" fill="#104A9E" />
        {/* Letter W */}
        <path
          d="M6.8 11.2H8.6L9.9 16.5L11.2 11.2H12.8L14.1 16.5L15.4 11.2H17.2L15.3 20.8H13.5L12 15.5L10.5 20.8H8.7L6.8 11.2Z"
          fill="white"
        />
      </svg>
    </div>
  )
}

/**
 * Authentic Adobe Acrobat PDF app icon
 */
export function PdfAppLogo({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <div className={`${className} shrink-0 select-none flex items-center justify-center`} title="Adobe Acrobat PDF">
      <svg viewBox="0 0 32 32" fill="none" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        {/* Rounded red container */}
        <rect width="32" height="32" rx="6" fill="#E5252A" />
        {/* Official Acrobat ribbon / tri-curve symbol */}
        <path
          d="M22.8 17.8C22.1 16.9 20.3 16.4 18 16.7C16.8 16.1 15.6 15.2 14.7 13.9C15.1 12.3 15.3 10.7 14.7 9.8C14.2 9 13.3 8.7 12.6 9.1C11.7 9.6 11.5 11.1 12 12.8C12.4 14.1 13.2 15.6 14.1 16.9C13.2 19.3 12 21.6 10.7 22.8C9.9 23.5 8.7 24.1 8.8 24.9C8.9 25.4 9.4 25.7 10 25.7C11.4 25.7 13.3 23.6 14.9 20.9C16.8 20.1 19.1 19.6 21.1 19.5C22 20.3 22.9 20.7 23.6 20.7C24.3 20.7 24.7 20.3 24.8 19.8C25 19 24 18.2 22.8 17.8ZM13.3 10.5C13.6 10.3 13.9 10.7 13.8 11.8C13.7 12.6 13.4 13.5 13.1 14.1C12.7 13 12.7 11.4 13.3 10.5ZM10.5 24.3C10.2 24.3 10.1 23.8 10.5 23.1C11.3 21.9 12.2 20.4 13 19.1C12.1 21.4 11.1 23.6 10.5 24.3ZM19.7 18.3C18.6 18.3 17.4 18.6 16.2 19C17.1 17.7 17.8 16.5 18.4 15.5C19.7 15.3 20.7 15.6 21.2 16.1C21.7 16.6 21.5 17.6 19.7 18.3Z"
          fill="white"
        />
      </svg>
    </div>
  )
}

/**
 * Authentic Microsoft Excel 365 app icon
 */
export function ExcelAppLogo({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <div className={`${className} shrink-0 select-none flex items-center justify-center`} title="Microsoft Excel Spreadsheet">
      <svg viewBox="0 0 32 32" fill="none" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        {/* Rear document page with fold */}
        <rect x="7" y="3" width="20" height="26" rx="4" fill="#107C41" />
        <path d="M19 3H23C25.2091 3 27 4.79086 27 7V25C27 27.2091 25.2091 29 23 29H19V3Z" fill="#189954" />
        {/* Front branding tile */}
        <rect x="3" y="7" width="18" height="18" rx="3.5" fill="#0E5C2F" />
        {/* Letter X */}
        <path
          d="M7.7 11.2H9.8L12 15L14.2 11.2H16.3L13.2 15.9L16.5 20.8H14.4L12 16.8L9.6 20.8H7.5L10.8 15.9L7.7 11.2Z"
          fill="white"
        />
      </svg>
    </div>
  )
}

/**
 * Dynamic FileAppLogo helper
 */
export function FileAppLogo({ type, className = "w-7 h-7" }: FileAppLogoProps) {
  if (type === "PDF") return <PdfAppLogo className={className} />
  if (type === "XLS") return <ExcelAppLogo className={className} />
  return <WordAppLogo className={className} />
}
