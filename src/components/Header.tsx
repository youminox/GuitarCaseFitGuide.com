"use client";

import Link from "next/link";
import { useState } from "react";
import { CLUSTERS, SITE_NAME } from "@/lib/site";
import { openChat } from "@/lib/chat-constants";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b1118]/95 text-white backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight text-white">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-[#f59e0b] to-[#d97706] text-xs font-black text-[#0b1118] shadow-sm">
            GF
          </span>
          <span>
            {SITE_NAME}
            <span className="text-[#f59e0b]">.com</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-xs font-semibold text-slate-200 lg:flex" aria-label="Primary">
          <Link href="/#finder" className="hover:text-[#fbbf24] transition-colors">
            Fit Finder
          </Link>
          <Link href="/#featured-reviews" className="hover:text-[#fbbf24] transition-colors">
            Photo Comparisons
          </Link>
          <Link href="/guides/" className="hover:text-[#fbbf24] transition-colors">
            All 1,000 Case Reviews
          </Link>
          <Link
            href="/category/guitar-measurement-fit-modification-storage-guides/"
            className="hover:text-[#fbbf24] transition-colors"
          >
            How to Measure
          </Link>
          <Link href="/about/" className="hover:text-[#fbbf24] transition-colors">
            Methodology
          </Link>
          <button
            type="button"
            onClick={() => openChat()}
            className="rounded-full border border-[#10b981]/50 bg-[#10b981]/15 px-3.5 py-1.5 text-xs font-bold text-[#6ee7b7] hover:bg-[#10b981]/25 transition-colors cursor-pointer"
          >
            Ask Case Fit AI
          </button>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-bold text-white lg:hidden"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#0b1118] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2 text-sm font-semibold text-slate-200">
            <Link href="/#finder" onClick={() => setMenuOpen(false)} className="py-1.5 hover:text-[#fbbf24]">
              Guitar Case Fit Finder
            </Link>
            <Link href="/#featured-reviews" onClick={() => setMenuOpen(false)} className="py-1.5 hover:text-[#fbbf24]">
              Featured Photo Reviews
            </Link>
            <Link href="/guides/" onClick={() => setMenuOpen(false)} className="py-1.5 hover:text-[#fbbf24]">
              All 1,000 Case Reviews
            </Link>
            <div className="mt-2 border-t border-white/10 pt-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Case Silos</p>
              <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                {CLUSTERS.map((c) => (
                  <Link
                    key={c.id}
                    href={`/category/${c.id}/`}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-lg bg-white/5 px-2.5 py-1.5 text-xs text-slate-200 hover:bg-white/10"
                  >
                    {c.shortName}
                  </Link>
                ))}
              </div>
            </div>
            <Link href="/about/" onClick={() => setMenuOpen(false)} className="pt-2 text-xs text-slate-300">
              About &amp; Fit Methodology
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
