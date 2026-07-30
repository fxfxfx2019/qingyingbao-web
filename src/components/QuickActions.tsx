"use client";

import { useLeadModal } from "./LeadModalContext";

const ACTIONS = [
  {
    id: "lead",
    title: "获取专属方案",
    desc: "顾问一对一，按门店规模定制。",
    action: "lead" as const,
  },
  {
    id: "demo",
    title: "在线体验系统",
    desc: "进入真实 PMS，看房态与渠道。",
    action: "demo" as const,
  },
  {
    id: "config",
    title: "30 秒配方案",
    desc: "勾选版本、硬件与门店规模。",
    action: "config" as const,
  },
];

export function QuickActions() {
  const { openLead, openDemo, openConfig } = useLeadModal();

  function run(action: "lead" | "demo" | "config") {
    if (action === "lead") openLead();
    if (action === "demo") openDemo();
    if (action === "config") openConfig();
  }

  return (
    <section className="-mt-8 relative z-10 mx-auto max-w-5xl px-5 md:px-6">
      <div className="grid gap-3 sm:grid-cols-3">
        {ACTIONS.map((a) => (
          <button
            key={a.id}
            type="button"
            onClick={() => run(a.action)}
            className="group rounded-[20px] border border-transparent bg-white p-6 text-left shadow-[0_4px_24px_rgba(0,0,0,0.06)] transition duration-300 hover:-translate-y-1 hover:border-[#0071e3]/20 hover:shadow-[0_16px_40px_rgba(0,113,227,0.12)] active:scale-[0.99]"
          >
            <div className="text-[19px] font-semibold tracking-tight text-[#1d1d1f] transition group-hover:text-[#0071e3]">
              {a.title}
            </div>
            <div className="mt-2 text-[14px] leading-6 text-[#6e6e73]">{a.desc}</div>
            <div className="mt-5 inline-flex items-center gap-1 text-[13px] font-medium text-[#0071e3] transition group-hover:gap-2">
              了解更多
              <span aria-hidden>→</span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
