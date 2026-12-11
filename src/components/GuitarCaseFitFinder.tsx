"use client";

import { useMemo, useState } from "react";
import {
  GUITAR_MODELS,
  UNIVERSAL_CASE_PROFILES,
  type InstrumentCategory,
} from "@/lib/guitar-models";
import AmazonButton from "@/components/AmazonButton";
import { openChat } from "@/lib/chat-constants";

function fmtDim(inches: number, unit: "in" | "mm"): string {
  if (unit === "mm") return `${Math.round(inches * 25.4)} mm`;
  return `${inches.toFixed(2)}"`;
}

export default function GuitarCaseFitFinder() {
  const [mode, setMode] = useState<"model" | "dimensions">("model");
  const [unit, setUnit] = useState<"in" | "mm">("in");

  // Mode 1: By Guitar Model
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>(GUITAR_MODELS[0].id);

  // Mode 2: By Exact Dimensions (stored internally in inches)
  const [category, setCategory] = useState<InstrumentCategory>("electric");
  const [lengthIn, setLengthIn] = useState<number>(39.6);
  const [lowerBoutIn, setLowerBoutIn] = useState<number>(13.0);
  const [upperBoutIn, setUpperBoutIn] = useState<number>(9.5);
  const [depthIn, setDepthIn] = useState<number>(2.4);
  const [angledHeadstock, setAngledHeadstock] = useState<boolean>(true);

  const filteredModels = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GUITAR_MODELS;
    return GUITAR_MODELS.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.brand.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q)
    );
  }, [query]);

  const activeModel =
    GUITAR_MODELS.find((m) => m.id === selectedId) || filteredModels[0] || GUITAR_MODELS[0];

  const dimensionResults = useMemo(() => {
    return UNIVERSAL_CASE_PROFILES.filter((c) => c.categories.includes(category)).map((c) => {
      const lenClear = c.maxLengthIn - lengthIn;
      const lowerClear = c.maxLowerBoutIn - lowerBoutIn;
      const upperClear = c.maxUpperBoutIn - upperBoutIn;
      const depthClear = c.maxDepthIn - depthIn;

      const fitsAll = lenClear >= 0.25 && lowerClear >= 0.15 && upperClear >= 0.15 && depthClear >= 0.15;
      const tooLoose = lenClear > 3.5 || lowerClear > 1.8;

      let status: "good" | "loose" | "no-fit" = "no-fit";
      if (fitsAll && !tooLoose) status = "good";
      else if (fitsAll && tooLoose) status = "loose";

      return {
        ...c,
        status,
        lenClear,
        lowerClear,
        depthClear,
      };
    });
  }, [category, lengthIn, lowerBoutIn, upperBoutIn, depthIn]);

  return (
    <div
      id="finder"
      className="mx-auto max-w-5xl rounded-3xl border border-white/15 bg-[#0f1722]/90 p-5 text-left text-white shadow-2xl backdrop-blur-xl sm:p-7"
    >
      {/* Top Bar: Mode Switcher + Unit Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setMode("model")}
            className={`rounded-full px-4 py-2 font-display text-xs font-bold transition-all cursor-pointer ${
              mode === "model"
                ? "bg-[#f59e0b] text-[#111c26] shadow-md"
                : "bg-white/10 text-slate-200 hover:bg-white/15"
            }`}
          >
            1. Search by Guitar Model
          </button>
          <button
            type="button"
            onClick={() => setMode("dimensions")}
            className={`rounded-full px-4 py-2 font-display text-xs font-bold transition-all cursor-pointer ${
              mode === "dimensions"
                ? "bg-[#10b981] text-[#032116] shadow-md"
                : "bg-white/10 text-slate-200 hover:bg-white/15"
            }`}
          >
            2. Match by Exact Dimensions
          </button>
        </div>

        <div className="flex items-center gap-1 rounded-full border border-white/15 bg-white/5 p-1 text-[11px] font-bold">
          <button
            type="button"
            onClick={() => setUnit("in")}
            className={`rounded-full px-3 py-1 cursor-pointer ${
              unit === "in" ? "bg-white text-[#0b1118]" : "text-slate-300"
            }`}
          >
            Inches (&quot;)
          </button>
          <button
            type="button"
            onClick={() => setUnit("mm")}
            className={`rounded-full px-3 py-1 cursor-pointer ${
              unit === "mm" ? "bg-white text-[#0b1118]" : "text-slate-300"
            }`}
          >
            Millimeters (mm)
          </button>
        </div>
      </div>

      {mode === "model" ? (
        <div className="mt-5 grid gap-6 lg:grid-cols-[0.95fr_1.35fr]">
          {/* Left: Model Search & Quick Picks */}
          <div>
            <label htmlFor="guitar-model-search" className="block text-xs font-bold uppercase tracking-wider text-slate-300">
              Type your guitar or bass model
            </label>
            <input
              id="guitar-model-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. Stratocaster, Les Paul, Jazzmaster, Taylor 214ce, P-Bass..."
              className="mt-2 w-full rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 outline-none focus:border-[#f59e0b]"
            />

            <div className="mt-3 max-h-[300px] space-y-1.5 overflow-y-auto pr-1" data-lenis-prevent>
              {filteredModels.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedId(m.id)}
                  className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                    activeModel.id === m.id
                      ? "border-[#f59e0b] bg-[#f59e0b]/15 text-white"
                      : "border-white/10 bg-white/5 text-slate-200 hover:border-white/25 hover:bg-white/10"
                  }`}
                >
                  <div>
                    <div className="font-display text-sm font-bold">{m.name}</div>
                    <div className="font-mono text-[11px] text-slate-400">
                      {fmtDim(m.overallLengthIn, unit)} L · {fmtDim(m.lowerBoutIn, unit)} Lower Bout · {fmtDim(m.bodyDepthIn, unit)} Depth
                    </div>
                  </div>
                  <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-300">
                    {m.category}
                  </span>
                </button>
              ))}
              {filteredModels.length === 0 && (
                <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-xs text-slate-300">
                  Model not listed? Switch to{" "}
                  <button
                    type="button"
                    onClick={() => setMode("dimensions")}
                    className="font-bold text-[#34d399] underline"
                  >
                    Match by Exact Dimensions
                  </button>{" "}
                  or{" "}
                  <button
                    type="button"
                    onClick={() => openChat(`Will my ${query} fit a standard case?`)}
                    className="font-bold text-[#fbbf24] underline"
                  >
                    ask Case Fit AI
                  </button>
                  .
                </div>
              )}
            </div>
          </div>

          {/* Right: Fit Verdict Panel */}
          <div className="rounded-2xl border border-white/12 bg-white/5 p-4 sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#fbbf24]">
                  Verified Instrument Footprint · Scale {activeModel.scaleLength}
                </span>
                <h2 className="mt-0.5 font-display text-xl font-extrabold text-white">
                  Does a {activeModel.name} Fit?
                </h2>
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-slate-200">
                {activeModel.headstockType}
              </span>
            </div>

            {/* Measured Dimensions Strip */}
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
              {[
                ["Overall L", fmtDim(activeModel.overallLengthIn, unit)],
                ["Body L", fmtDim(activeModel.bodyLengthIn, unit)],
                ["Lower Bout", fmtDim(activeModel.lowerBoutIn, unit)],
                ["Upper Bout", fmtDim(activeModel.upperBoutIn, unit)],
                ["Max Depth", fmtDim(activeModel.bodyDepthIn, unit)],
              ].map(([label, val]) => (
                <div key={label} className="rounded-xl border border-white/10 bg-[#0b1118]/70 px-2.5 py-2 text-center">
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">{label}</div>
                  <div className="mt-0.5 font-mono text-xs font-bold text-white">{val}</div>
                </div>
              ))}
            </div>

            {/* Molded Fit Trap Alert */}
            <div className="mt-3 rounded-xl border border-amber-400/35 bg-amber-500/10 px-3.5 py-2.5 text-xs leading-relaxed text-amber-100">
              <strong className="text-[#fbbf24]">Molded Cavity Check:</strong> {activeModel.criticalFitWarning}
            </div>

            {/* Matched Cases: Manufacturer-Confirmed vs Dimensional Match */}
            <div className="mt-4 space-y-2.5">
              {activeModel.recommendedCases.map((rc) => {
                const isConfirmed = rc.fitVerdict === "Manufacturer-Confirmed Fit";
                return (
                  <div
                    key={rc.caseName}
                    className="rounded-xl border border-white/12 bg-[#0b1118]/80 p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
                          isConfirmed
                            ? "bg-[#10b981]/20 text-[#6ee7b7] border border-[#10b981]/40"
                            : "bg-[#0284c7]/20 text-[#7dd3fc] border border-[#0284c7]/40"
                        }`}
                      >
                        <span>{isConfirmed ? "✓" : "≈"}</span>
                        {rc.fitVerdict}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-300">
                        {rc.caseType} · {rc.priceRange}
                      </span>
                    </div>

                    <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="font-display text-sm font-bold text-white">{rc.caseName}</p>
                        <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                          Cavity: {fmtDim(rc.interiorLengthIn, unit)} L × {fmtDim(rc.interiorLowerBoutIn, unit)} LB × {fmtDim(rc.interiorDepthIn, unit)} D
                        </p>
                        <p className="mt-1 text-xs text-slate-300">{rc.clearanceNote}</p>
                      </div>
                      <div className="shrink-0">
                        <AmazonButton
                          queryUS={rc.queryUS}
                          queryES={rc.queryES}
                          label="Check Fit & Price"
                          className="btn btn-amber shine !px-3.5 !py-2 text-xs"
                          showRegionHint={false}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {activeModel.mismatchesToAvoid.length > 0 && (
              <div className="mt-3 rounded-xl border border-rose-500/30 bg-rose-950/35 px-3.5 py-2 text-[11px] text-rose-200">
                <strong className="text-rose-300">✕ Do NOT Buy:</strong>{" "}
                {activeModel.mismatchesToAvoid.join(" · ")}
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Mode 2: Search by Instrument Dimensions */
        <div className="mt-5 grid gap-6 lg:grid-cols-[0.95fr_1.35fr]">
          <div className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-4">
            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                Instrument Family
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {(["electric", "acoustic", "classical", "bass"] as InstrumentCategory[]).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setCategory(cat);
                      if (cat === "electric") {
                        setLengthIn(39.6);
                        setLowerBoutIn(13.0);
                        setUpperBoutIn(10.5);
                        setDepthIn(2.2);
                      } else if (cat === "acoustic") {
                        setLengthIn(40.8);
                        setLowerBoutIn(15.6);
                        setUpperBoutIn(11.5);
                        setDepthIn(4.8);
                      } else if (cat === "classical") {
                        setLengthIn(39.2);
                        setLowerBoutIn(14.6);
                        setUpperBoutIn(11.4);
                        setDepthIn(3.9);
                      } else {
                        setLengthIn(46.2);
                        setLowerBoutIn(13.7);
                        setUpperBoutIn(11.5);
                        setDepthIn(1.8);
                      }
                    }}
                    className={`rounded-xl py-2 text-xs font-bold capitalize cursor-pointer ${
                      category === cat
                        ? "bg-[#10b981] text-[#032116]"
                        : "bg-white/10 text-slate-200 hover:bg-white/15"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {[
              { label: "Overall Length", val: lengthIn, set: setLengthIn, min: 30, max: 50, step: 0.25 },
              { label: "Lower Bout Width", val: lowerBoutIn, set: setLowerBoutIn, min: 11, max: 18, step: 0.1 },
              { label: "Upper Bout Width", val: upperBoutIn, set: setUpperBoutIn, min: 8.5, max: 15, step: 0.1 },
              { label: "Max Body Depth (incl. bridge)", val: depthIn, set: setDepthIn, min: 1.4, max: 5.5, step: 0.1 },
            ].map((ctrl) => (
              <div key={ctrl.label}>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-200">{ctrl.label}</span>
                  <span className="font-mono font-bold text-[#fbbf24]">
                    {fmtDim(ctrl.val, unit)}
                  </span>
                </div>
                <input
                  type="range"
                  min={ctrl.min}
                  max={ctrl.max}
                  step={ctrl.step}
                  value={ctrl.val}
                  onChange={(e) => ctrl.set(Number(e.target.value))}
                  className="mt-1.5 w-full accent-[#f59e0b]"
                />
              </div>
            ))}

            <label className="flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={angledHeadstock}
                onChange={(e) => setAngledHeadstock(e.target.checked)}
                className="accent-[#10b981]"
              />
              My guitar has an angled headstock (14°–17°, e.g., Gibson / Acoustic / Classical)
            </label>
          </div>

          <div className="space-y-3">
            <div className="rounded-xl border border-sky-400/30 bg-sky-500/10 px-4 py-2.5 text-xs text-sky-100">
              <strong className="text-sky-300">Dimensional Match Rule:</strong> Dimension checks
              confirm raw cavity clearance (+0.25&quot; to +1.5&quot; margin). On{" "}
              <strong>molded hardshell interiors</strong>, always verify horn contour and neck-cradle
              height before closing latches.
            </div>

            {dimensionResults.map((r) => (
              <div
                key={r.name}
                className="rounded-2xl border border-white/12 bg-white/5 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
                      r.status === "good"
                        ? "bg-[#10b981]/20 text-[#6ee7b7] border border-[#10b981]/40"
                        : r.status === "loose"
                        ? "bg-amber-500/20 text-amber-200 border border-amber-400/40"
                        : "bg-rose-500/20 text-rose-200 border border-rose-400/40"
                    }`}
                  >
                    {r.status === "good"
                      ? "≈ Dimensional Match (Safe Clearance)"
                      : r.status === "loose"
                      ? "⚠ Fits Loosely — Needs Foam Shims"
                      : "✕ Too Small — Does Not Fit"}
                  </span>
                  <span className="font-mono text-[11px] text-slate-300">
                    Clearance: {r.lenClear >= 0 ? "+" : ""}
                    {fmtDim(r.lenClear, unit)} L · {r.lowerClear >= 0 ? "+" : ""}
                    {fmtDim(r.lowerClear, unit)} LB · {r.depthClear >= 0 ? "+" : ""}
                    {fmtDim(r.depthClear, unit)} D
                  </span>
                </div>

                <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-display text-sm font-bold text-white">{r.name}</p>
                    <p className="mt-1 text-xs text-slate-300">{r.moldedWarning}</p>
                    {angledHeadstock && r.caseType === "Molded Hardshell" && r.status !== "no-fit" && (
                      <p className="mt-1 text-[11px] text-amber-300">
                        Angled-headstock note: Verify the headstock tip clears the case floor with a slip of paper.
                      </p>
                    )}
                  </div>
                  {r.status !== "no-fit" && (
                    <div className="shrink-0">
                      <AmazonButton
                        queryUS={r.queryUS}
                        queryES={r.queryES}
                        label="View Case"
                        className="btn btn-amber shine !px-3.5 !py-2 text-xs"
                        showRegionHint={false}
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
