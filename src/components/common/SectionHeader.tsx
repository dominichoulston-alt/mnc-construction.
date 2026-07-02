// ─────────────────────────────────────────────────────────────────────────────
//  SectionHeader — reusable heading block with eyebrow + teal rule
//  Used at the top of every homepage section and page.
// ─────────────────────────────────────────────────────────────────────────────

interface SectionHeaderProps {
  eyebrow?:   string;
  headline:   string;
  subhead?:   string;
  align?:     "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  headline,
  subhead,
  align     = "left",
  className = "",
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <div className={`${isCenter ? "text-center" : ""} ${className}`}>
      {eyebrow && (
        <p className="eyebrow mb-3">{eyebrow}</p>
      )}
      <h2
        className="font-display font-bold text-neutral-900 tracking-tight mb-3"
        style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", lineHeight: 1.15 }}
      >
        {headline}
      </h2>
      {/* Teal rule — left-aligned or centered */}
      <span
        aria-hidden="true"
        className={`block w-10 h-[3px] rounded-full mb-4 ${isCenter ? "mx-auto" : ""}`}
        style={{ backgroundColor: "#2A9D8F" }}
      />
      {subhead && (
        <p
          className={`text-neutral-600 leading-relaxed ${isCenter ? "mx-auto" : ""}`}
          style={{ fontSize: "1.0625rem", maxWidth: "560px" }}
        >
          {subhead}
        </p>
      )}
    </div>
  );
}
