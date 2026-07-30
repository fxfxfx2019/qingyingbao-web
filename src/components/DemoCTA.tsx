"use client";

import { SITE } from "@/lib/content";
import { useLeadModal } from "./LeadModalContext";

export function DemoCTA() {
  const { openDemo, openLead } = useLeadModal();

  return (
    <section id="demo" className="section-pad px-5 md:px-6">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-[28px] bg-[#0071e3] px-8 py-14 text-center text-white md:px-12 md:py-16">
        <p className="text-[13px] font-medium text-white/70">立即体验</p>
        <h2 className="mx-auto mt-3 max-w-xl text-[2rem] font-semibold tracking-tight md:text-[2.5rem]">
          打开系统，亲眼看房态与渠道
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-[16px] leading-7 text-white/75">
          进入轻赢宝 PMS。没有账号可先留资，顾问会尽快开通。
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={() => openDemo()} className="btn-primary">
            打开系统
          </button>
          <button
            type="button"
            onClick={() => openLead({ fromDemo: true })}
            className="btn-ghost"
          >
            先留资拿账号
          </button>
        </div>
        <p className="mt-6 text-[13px] text-white/50">
          {SITE.demoUrl.replace("https://", "")}
        </p>
      </div>
    </section>
  );
}
