"use client";

import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/content";
import { useLeadModal } from "./LeadModalContext";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { openLead, openDemo } = useLeadModal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-black/[0.06] bg-[rgba(245,245,247,0.8)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 md:px-6">
        <a href="#top" className="flex items-center gap-2">
          <span
            className={`grid h-8 w-8 place-items-center rounded-full text-[13px] font-semibold ${
              scrolled
                ? "bg-gradient-to-br from-[#2f8fff] to-[#0071e3] text-white"
                : "bg-white/20 text-white"
            }`}
          >
            轻
          </span>
          <div
            className={`text-[15px] font-semibold tracking-tight ${
              scrolled ? "text-[#1d1d1f]" : "text-white"
            }`}
          >
            {SITE.name}
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`rounded-full px-3.5 py-1.5 text-[13px] font-normal transition ${
                scrolled
                  ? "text-[#1d1d1f]/80 hover:text-[#1d1d1f]"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openDemo()}
            className={`hidden rounded-full px-3 py-1.5 text-[13px] font-normal sm:inline-flex ${
              scrolled ? "text-[#1d1d1f]/80" : "text-white/85"
            }`}
          >
            在线体验
          </button>
          <button
            type="button"
            onClick={() => openLead()}
            className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition ${
              scrolled
                ? "bg-[#0071e3] text-white hover:bg-[#0077ed]"
                : "bg-white text-[#0071e3] hover:bg-white/95"
            }`}
          >
            获取方案
          </button>
          <button
            type="button"
            aria-label="菜单"
            className={`grid h-9 w-9 place-items-center rounded-full lg:hidden ${
              scrolled ? "text-[#1d1d1f]" : "text-white"
            }`}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="text-sm">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#0066cc]/98 px-5 py-3 backdrop-blur-xl lg:hidden">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-3 py-3 text-sm font-medium text-white/90"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              openLead();
            }}
            className="mt-2 w-full rounded-full bg-white py-3 text-sm font-medium text-[#0071e3]"
          >
            获取方案
          </button>
        </div>
      )}
    </header>
  );
}
