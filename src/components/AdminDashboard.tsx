"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Lead, LeadStatus } from "@/lib/leads";
import {
  BIZ_TYPES,
  HARDWARE_OPTIONS,
  PRODUCTS,
  SCALE_OPTIONS,
  VERSION_OPTIONS,
} from "@/lib/content";

const STATUS_LABEL: Record<LeadStatus, string> = {
  new: "新线索",
  contacted: "已联系",
  closed: "已关闭",
};

function labelOf(
  list: readonly { id: string; label: string }[],
  id: string
) {
  return list.find((x) => x.id === id)?.label || id;
}

export function AdminDashboard({ initialLeads }: { initialLeads: Lead[] }) {
  const router = useRouter();
  const [leads, setLeads] = useState(initialLeads);
  const [filter, setFilter] = useState<"all" | LeadStatus>("all");
  const [busyId, setBusyId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (filter === "all") return leads;
    return leads.filter((l) => l.status === filter);
  }, [leads, filter]);

  async function setStatus(id: string, status: LeadStatus) {
    setBusyId(id);
    try {
      const res = await fetch(`/api/leads/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) return;
      const data = await res.json();
      setLeads((prev) => prev.map((l) => (l.id === id ? data.lead : l)));
    } finally {
      setBusyId(null);
    }
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
          <div>
            <div className="text-sm font-semibold text-blue-600">轻赢宝</div>
            <h1 className="text-xl font-extrabold text-slate-900">线索后台</h1>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/"
              className="rounded-full border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600"
            >
              官网
            </a>
            <button
              type="button"
              onClick={logout}
              className="rounded-full bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
            >
              退出
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 md:px-6">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          {(
            [
              ["all", `全部 (${leads.length})`],
              ["new", `新线索 (${leads.filter((l) => l.status === "new").length})`],
              [
                "contacted",
                `已联系 (${leads.filter((l) => l.status === "contacted").length})`,
              ],
              [
                "closed",
                `已关闭 (${leads.filter((l) => l.status === "closed").length})`,
              ],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`rounded-full px-3 py-1.5 text-sm font-semibold ${
                filter === key
                  ? "bg-blue-600 text-white"
                  : "bg-white text-slate-600 border border-slate-200"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center text-slate-500">
            暂无线索。去官网提交一条测试数据吧。
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((lead) => (
              <article
                key={lead.id}
                className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-lg font-extrabold text-slate-900">
                        {lead.hotelName}
                      </h2>
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                          lead.status === "new"
                            ? "bg-amber-100 text-amber-800"
                            : lead.status === "contacted"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {STATUS_LABEL[lead.status]}
                      </span>
                    </div>
                    <div className="mt-1 text-sm text-slate-500">
                      {lead.id} · {new Date(lead.createdAt).toLocaleString("zh-CN")}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(["new", "contacted", "closed"] as LeadStatus[]).map(
                      (s) => (
                        <button
                          key={s}
                          type="button"
                          disabled={busyId === lead.id || lead.status === s}
                          onClick={() => setStatus(lead.id, s)}
                          className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 disabled:opacity-40"
                        >
                          标为{STATUS_LABEL[s]}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <Info k="联系人" v={lead.contactName} />
                  <Info
                    k="手机"
                    v={
                      <a
                        className="font-semibold text-blue-700"
                        href={`tel:${lead.phone}`}
                      >
                        {lead.phone}
                      </a>
                    }
                  />
                  <Info k="地址" v={lead.address} />
                  <Info
                    k="版本"
                    v={labelOf(VERSION_OPTIONS, lead.version)}
                  />
                  <Info k="业态" v={labelOf(BIZ_TYPES, lead.bizType)} />
                  <Info k="规模" v={labelOf(SCALE_OPTIONS, lead.scale)} />
                  <Info k="代运营" v={lead.needOps ? "需要" : "暂不需要"} />
                  <Info
                    k="硬件"
                    v={
                      lead.hardware
                        .map((h) => labelOf(HARDWARE_OPTIONS, h))
                        .join("、") || "—"
                    }
                  />
                </div>

                <div className="mt-3 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-700">
                  <div className="font-semibold text-slate-900">产品意向</div>
                  <div className="mt-1">
                    {lead.interestProducts
                      .map(
                        (id) => PRODUCTS.find((p) => p.id === id)?.name || id
                      )
                      .join("、") || "—"}
                  </div>
                  {lead.message && (
                    <>
                      <div className="mt-3 font-semibold text-slate-900">
                        补充说明
                      </div>
                      <div className="mt-1 whitespace-pre-wrap">{lead.message}</div>
                    </>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

function Info({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-slate-50 px-3 py-2.5">
      <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
        {k}
      </div>
      <div className="mt-1 text-sm font-semibold text-slate-800">{v}</div>
    </div>
  );
}
