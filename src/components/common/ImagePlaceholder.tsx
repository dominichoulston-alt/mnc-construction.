// ─────────────────────────────────────────────────────────────────────────────
//  ImagePlaceholder — shown when a project image hasn't been uploaded yet.
//  Shows the expected filename so it's clear what to upload.
// ─────────────────────────────────────────────────────────────────────────────

interface ImagePlaceholderProps {
  filename: string;
  label?:   string;
  className?: string;
}

export function ImagePlaceholder({ filename, label = "Project photo", className = "" }: ImagePlaceholderProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center bg-neutral-50 border border-dashed border-neutral-200 rounded-xl ${className}`}
      aria-hidden="true"
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-3"
        style={{ backgroundColor: "rgba(42,157,143,0.1)" }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="3" width="14" height="8" rx="2" stroke="#2A9D8F" strokeWidth="1.5" fill="none"/>
          <rect x="5" y="5" width="10" height="4" rx="1" fill="rgba(42,157,143,0.15)"/>
          <line x1="10" y1="11" x2="10" y2="15" stroke="#2A9D8F" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M8 15 Q8 19 12 19 Q16 19 16 15" stroke="#2A9D8F" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
        </svg>
      </div>
      <p className="text-xs font-semibold text-neutral-400 mb-1">{label}</p>
      <p className="text-[10px] text-neutral-300 font-mono text-center px-4 leading-relaxed">
        {filename}
      </p>
    </div>
  );
}
