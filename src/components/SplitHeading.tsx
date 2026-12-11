import type { CSSProperties } from "react";

interface SplitHeadingProps {
  text: string;
  accent?: { text: string; className?: string };
  className?: string;
  as?: "h2" | "h3";
}

export default function SplitHeading({
  text,
  accent,
  className = "",
  as = "h2",
}: SplitHeadingProps) {
  const words = text.trim().split(/\s+/);
  const accentWords = accent ? accent.text.trim().split(/\s+/) : [];
  const Tag = as;

  return (
    <Tag className={`split ${className}`}>
      {words.map((w, idx) => (
        <span key={`w-${idx}`} style={{ "--i": idx } as CSSProperties} className="mr-[0.26em]">
          {w}
        </span>
      ))}
      {accent &&
        accentWords.map((w, idx) => (
          <span
            key={`a-${idx}`}
            style={{ "--i": words.length + idx } as CSSProperties}
            className={`mr-[0.26em] ${accent.className || ""}`}
          >
            {w}
          </span>
        ))}
    </Tag>
  );
}
