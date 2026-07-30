"use client";

import { useState } from "react";
import { COMPARE_ROWS } from "@/lib/content";
import { useLeadModal } from "./LeadModalContext";

function Cell({ value }: { value: "yes" | "no" | "optional" }) {
  if (value === "yes") {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#e8f6ef] text-xs font-bold text-[#1f9d63]">
        ✓
      </span>
    );
  }
  if (value === "optional") {
    return (
      <span className="rounded-full bg-[#eff6ff] px-1.5 py-0.5 text-[10px] font-bold text-[#0071e3]">
        可选
      </span>
    );
  }
  return (
    <span className="inline-flex h-6 w-6 items-center justify-center text-sm font-medium text-[#c9c5bc]">
      —
    </span>
  );
}

const GROUPS = [
  "云 PMS",
  "微 PMS",
  "渠道直连",
  "房务管理",
  "单店营销",
  "自助入住",
  "外部对接",
  "扩展能力",
] as const;

export function VersionCompare() {
  const { openLead, openConfig } = useLeadModal();
  const [filter, setFilter] = useState<"all" | "diff">("all");
  const [group, setGroup] = useState<string>("all");

  const rows = COMPARE_ROWS.filter((r) => {
    if (group !== "all" && r.category !== group) return false;
    if (filter === "diff") {
      return r.standard !== r.pro || r.standard === "optional";
    }
    return true;
  });

  return (
    <section id="compare" className="section-pad mx-auto max-w-5xl px-5 md:px-6">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="section-label">版本对比</p>
          <h2 className="section-title">标准版 vs 专业版</h2>
          <p className="section-sub mt-3">
            按类别筛选、只看差异。不展示价格。
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => openConfig()}
            className="rounded-full border border-black/[0.08] bg-white px-3.5 py-2 text-xs font-medium text-[#1d1d1f] transition hover:bg-[#f5f5f7]"
          >
            选版本
          </button>
          <button
            type="button"
            onClick={() => openLead()}
            className="btn-primary-solid !px-3.5 !py-2 !text-xs"
          >
            获取方案
          </button>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {(
          [
            ["all", "全部能力", filter === "all"],
            ["diff", "只看差异", filter === "diff"],
          ] as const
        ).map(([id, label, on]) => (
          <button
            key={id}
            type="button"
            onClick={() => setFilter(id)}
            className={`rounded-full px-3 py-1.5 text-xs font-bold transition active:scale-[0.98] ${
              on
                ? "bg-[#0071e3] text-white"
                : "border border-black/[0.08] bg-white text-[#4a5d7a] hover:border-[#0071e3]/40"
            }`}
          >
            {label}
          </button>
        ))}
        <span className="mx-1 h-6 w-px self-center bg-black/10" />
        <button
          type="button"
          onClick={() => setGroup("all")}
          className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
            group === "all"
              ? "bg-[#0071e3] text-[#ffffff]"
              : "bg-[#eff6ff] text-[#0071e3] hover:brightness-95"
          }`}
        >
          全部分类
        </button>
        {GROUPS.map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => setGroup(g)}
            className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
              group === g
                ? "bg-[#0071e3] text-[#ffffff]"
                : "bg-[#eff6ff] text-[#0071e3] hover:brightness-95"
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-[0_12px_40px_rgba(17,19,24,0.06)]">
        <div className="grid grid-cols-[1.4fr_0.8fr_0.8fr] border-b border-black/[0.05] bg-[#f5f8fc] px-4 py-3 text-xs font-bold text-[#7a8ba3]">
          <div>能力项</div>
          <div className="text-center">标准版</div>
          <div className="text-center">专业版</div>
        </div>
        <div className="max-h-[420px] overflow-y-auto">
          {rows.map((r) => (
            <div
              key={r.category + r.module}
              className="grid grid-cols-[1.4fr_0.8fr_0.8fr] items-center border-b border-black/[0.04] px-4 py-3 transition hover:bg-[#eff6ff]"
            >
              <div>
                <div className="text-[10px] font-bold text-[#0071e3]">{r.category}</div>
                <div className="text-sm font-semibold text-[#1a2744]">{r.module}</div>
              </div>
              <div className="flex justify-center">
                <Cell value={r.standard} />
              </div>
              <div className="flex justify-center">
                <Cell value={r.pro} />
              </div>
            </div>
          ))}
          {rows.length === 0 && (
            <div className="px-4 py-10 text-center text-sm text-[#7a8ba3]">
              当前筛选下无差异项
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
