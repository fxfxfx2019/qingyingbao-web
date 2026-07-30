"use client";

import { useEffect, useState } from "react";
import { useLeadModal } from "./LeadModalContext";

export function StickyCta() {
  const { openLead, openDemo } = useLeadModal();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] border-t border-blue-200/40 bg-[#0b3d91]/92 p-3 backdrop-blur-xl sm:hidden">
      <div className="mx-auto flex max-w-lg gap-2">
        <button
          type="button"
          onClick={() => openDemo()}
          className="flex-1 rounded-full border border-white/20 py-3 text-sm font-bold text-white"
        >
          在线体验
        </button>
        <button
          type="button"
          onClick={() => openLead()}
          className="flex-[1.3] rounded-full bg-[#0071e3] py-3 text-sm font-bold text-[#ffffff] shadow-lg"
        >
          获取方案
        </button>
      </div>
    </div>
  );
}
