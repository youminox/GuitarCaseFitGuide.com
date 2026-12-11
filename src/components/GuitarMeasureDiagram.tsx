"use client";

import { useState } from "react";

const POINTS = [
  {
    id: "overall",
    badge: "Point 1",
    title: "Overall Length (Strap Button to Headstock Tip)",
    rule: "Measure straight from the bottom strap pin (including locking strap buttons) to the farthest tip of the headstock. Allow +0.50\" to +1.0\" inside hardshells.",
    trap: "Jazzmasters (41.25\") and 12-string acoustics fail standard 40\" molded cavities here.",
  },
  {
    id: "lower",
    badge: "Point 2",
    title: "Lower Bout Width (Widest Body Span)",
    rule: "Place a rigid straightedge at the widest lower curve of the body. For molded EPS cavities, target +0.15\" to +0.40\" total play—never > 1.0\" unshimmed.",
    trap: "An OM/000 acoustic (15.0\") rattles dangerously inside a 16.0\" Dreadnought case.",
  },
  {
    id: "upper",
    badge: "Point 3",
    title: "Upper Bout & Horn Asymmetry",
    rule: "Measure across the widest upper curve or cutaway horn tips. Molded ABS cases pinch offset horns, left-handed cutaways, and SG double horns even when length matches.",
    trap: "Right-handed Stratocaster molded shells reject left-handed Strat bodies.",
  },
  {
    id: "depth",
    badge: "Point 4",
    title: "Total Body Depth (Including Bridge, Arch & Bigsby)",
    rule: "Lay the guitar flat on a table and measure from table surface to the tallest point: acoustic bridge saddle, carved Les Paul maple arch, toggle switch, or folded Bigsby arm.",
    trap: "Rim-only measurements miss 0.5\"–1.2\" of bridge/vibrato crown and crush tops under closed lids.",
  },
  {
    id: "headstock",
    badge: "Point 5",
    title: "Headstock Pitch & Neck-Cradle Suspension",
    rule: "Check whether your headstock is flat (0° Fender) or back-angled (14°–17° Gibson, Martin, Classical). Perform the 'paper slide test' beneath the headstock tip inside any case.",
    trap: "If the headstock touches the bottom lining before the neck seats on the cradle, minor drops snap the neck.",
  },
];

export default function GuitarMeasureDiagram() {
  const [active, setActive] = useState(POINTS[0]);

  return (
    <div className="grid items-center gap-8 rounded-3xl border border-[#dcd8cf] bg-white p-6 shadow-sm lg:grid-cols-[1.05fr_1fr] sm:p-8">
      {/* Interactive SVG Blueprint */}
      <div className="relative rounded-2xl bg-[#0b1118] p-5 text-white">
        <div className="mb-3 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>BLUEPRINT · 5-POINT CASE FIT CHECK</span>
          <span className="text-[#34d399]">TOLERANCE: +0.25&quot; – +0.60&quot;</span>
        </div>

        <svg
          viewBox="0 0 460 220"
          className="h-auto w-full"
          role="img"
          aria-label="5-point guitar measurement diagram for hardshell and gig bag fit"
        >
          {/* Blueprint Grid */}
          <defs>
            <pattern id="gcfg-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="460" height="220" rx="12" fill="url(#gcfg-grid)" />

          {/* Guitar Silhouette (Horizontal) */}
          <path
            d="M 75 62 C 110 42, 165 44, 185 74 C 198 92, 224 90, 236 78 C 254 62, 286 68, 294 96 L 392 98 L 424 88 L 434 108 L 424 128 L 392 118 L 294 120 C 286 148, 254 154, 236 138 C 224 126, 198 124, 185 142 C 165 172, 110 174, 75 154 C 42 136, 42 80, 75 62 Z"
            fill="#162230"
            stroke="#f59e0b"
            strokeWidth="2.5"
          />
          <circle cx="192" cy="108" r="18" fill="#0b1118" stroke="#fbbf24" strokeWidth="1.5" />
          <rect x="108" y="92" width="12" height="32" rx="3" fill="#f59e0b" opacity="0.85" />

          {/* Measurement Callout Lines */}
          {/* 1. Overall Length */}
          <g className={active.id === "overall" ? "opacity-100" : "opacity-45"}>
            <line x1="48" y1="24" x2="434" y2="24" stroke="#38bdf8" strokeWidth="2" strokeDasharray="5 4" />
            <line x1="48" y1="16" x2="48" y2="108" stroke="#38bdf8" strokeWidth="1.2" />
            <line x1="434" y1="16" x2="434" y2="108" stroke="#38bdf8" strokeWidth="1.2" />
            <text x="240" y="18" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontFamily="monospace" fontWeight="bold">
              1. OVERALL LENGTH (31.5&quot; – 48.5&quot;)
            </text>
          </g>

          {/* 2. Lower Bout */}
          <g className={active.id === "lower" ? "opacity-100" : "opacity-45"}>
            <line x1="120" y1="44" x2="120" y2="172" stroke="#10b981" strokeWidth="2.5" />
            <circle cx="120" cy="44" r="3.5" fill="#10b981" />
            <circle cx="120" cy="172" r="3.5" fill="#10b981" />
            <text x="120" y="192" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontFamily="monospace" fontWeight="bold">
              2. LOWER BOUT
            </text>
          </g>

          {/* 3. Upper Bout */}
          <g className={active.id === "upper" ? "opacity-100" : "opacity-45"}>
            <line x1="264" y1="66" x2="264" y2="150" stroke="#fbbf24" strokeWidth="2.5" />
            <circle cx="264" cy="66" r="3.5" fill="#fbbf24" />
            <circle cx="264" cy="150" r="3.5" fill="#fbbf24" />
            <text x="264" y="170" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily="monospace" fontWeight="bold">
              3. UPPER BOUT
            </text>
          </g>

          {/* 4. Body Depth / Bridge */}
          <g className={active.id === "depth" ? "opacity-100" : "opacity-45"}>
            <circle cx="114" cy="108" r="14" fill="none" stroke="#f97316" strokeWidth="2" strokeDasharray="3 3" />
            <text x="114" y="210" textAnchor="middle" fill="#fdba74" fontSize="10" fontFamily="monospace" fontWeight="bold">
              4. DEPTH + BRIDGE CROWN
            </text>
          </g>

          {/* 5. Headstock Pitch */}
          <g className={active.id === "headstock" ? "opacity-100" : "opacity-45"}>
            <circle cx="406" cy="108" r="24" fill="none" stroke="#f43f5e" strokeWidth="2" strokeDasharray="4 3" />
            <text x="392" y="152" textAnchor="middle" fill="#fda4af" fontSize="10" fontFamily="monospace" fontWeight="bold">
              5. HEADSTOCK PITCH
            </text>
          </g>
        </svg>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {POINTS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActive(p)}
              className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all cursor-pointer ${
                active.id === p.id
                  ? "bg-[#f59e0b] text-[#0b1118]"
                  : "bg-white/10 text-slate-300 hover:bg-white/20"
              }`}
            >
              {p.badge}
            </button>
          ))}
        </div>
      </div>

      {/* Right Details Card */}
      <div>
        <span className="eyebrow">How to Measure Before Buying</span>
        <h3 className="mt-2 font-display text-2xl font-extrabold text-[#111c26]">
          {active.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#2f4152]">{active.rule}</p>

        <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-xs leading-relaxed text-rose-900">
          <strong className="font-bold uppercase tracking-wider text-rose-700">
            Common Fit Trap:
          </strong>{" "}
          {active.trap}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl border border-[#dcd8cf] bg-[#f8f7f4] p-3">
            <p className="font-display font-bold text-[#111c26]">When a Padded Gig Bag Wins</p>
            <p className="mt-1 text-[#4b5c6b]">
              Subway/city transit, studio sessions, overhead airline bins, and lightweight back carry
              when using 20–30 mm EVA foam + neck lock.
            </p>
          </div>
          <div className="rounded-xl border border-[#dcd8cf] bg-[#f8f7f4] p-3">
            <p className="font-display font-bold text-[#111c26]">When a Hardshell Is Mandatory</p>
            <p className="mt-1 text-[#4b5c6b]">
              Checked flights (ATA 300/TSA), stacked van gear, winter humidity control (45–55% RH),
              and 17° angled-headstock Gibsons.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
