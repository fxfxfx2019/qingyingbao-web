"use client";

import { useState } from "react";
import type { ConfigState } from "./Configurator";
import {
  BIZ_TYPES,
  HARDWARE_OPTIONS,
  PRODUCTS,
  SCALE_OPTIONS,
  SITE,
  VERSION_OPTIONS,
} from "@/lib/content";

export function LeadForm({ config }: { config: ConfigState }) {
  const [form, setForm] = useState({
    contactName: "",
    phone: "",
    hotelName: "",
    address: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ id: string } | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          version: config.version,
          needOps: config.needOps,
          hardware: config.hardware,
          bizType: config.bizType,
          scale: config.scale,
          interestProducts: config.interestProducts,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "提交失败");
        return;
      }
      setDone({ id: data.id });
    } catch {
      setError("网络异常，请稍后再试");
    } finally {
      setLoading(false);
    }
  }

  const versionLabel =
    VERSION_OPTIONS.find((v) => v.id === config.version)?.label || config.version;
  const bizLabel =
    BIZ_TYPES.find((b) => b.id === config.bizType)?.label || config.bizType;
  const scaleLabel =
    SCALE_OPTIONS.find((s) => s.id === config.scale)?.label || config.scale;
  const productLabels = PRODUCTS.filter((p) =>
    config.interestProducts.includes(p.id)
  ).map((p) => p.name);
  const hardwareLabels = HARDWARE_OPTIONS.filter((h) =>
    config.hardware.includes(h.id)
  ).map((h) => h.label);

  return (
    <section id="lead" className="mx-auto max-w-6xl px-4 py-20 md:px-6">
      <div className="grid gap-8 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl shadow-blue-900/5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="mesh-hero relative p-7 text-white md:p-10">
          <div className="grid-dots absolute inset-0 opacity-30" />
          <div className="relative">
            <div className="chip bg-white/10 text-cyan-100">获取方案</div>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight">
              留下信息，顾问尽快联系您
            </h2>
            <p className="mt-3 text-sm leading-7 text-blue-50/85">
              我们不会在页面展示报价。提交后顾问将联系您，体验账号单独开通。
            </p>
            <ul className="mt-6 space-y-3 text-sm text-blue-50/90">
              <li>· 必填：联系人、手机号、酒店名称、地址</li>
              <li>· 同步带上您在配置器中的意向摘要</li>
              <li>· 客服电话：{SITE.phone}</li>
            </ul>
            <div className="mt-8 rounded-2xl border border-white/15 bg-white/8 p-4 text-sm">
              <div className="font-semibold text-cyan-200">当前意向</div>
              <div className="mt-2 space-y-1.5 text-white/85">
                <div>版本：{versionLabel}</div>
                <div>业态 / 规模：{bizLabel} · {scaleLabel}</div>
                <div>代运营：{config.needOps ? "需要" : "暂不需要"}</div>
                <div>
                  产品：
                  {productLabels.length ? productLabels.join("、") : "未选"}
                </div>
                <div>
                  硬件：
                  {hardwareLabels.length ? hardwareLabels.join("、") : "未选"}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-7 md:p-10">
          {done ? (
            <div className="flex h-full flex-col justify-center">
              <div className="text-4xl">✓</div>
              <h3 className="mt-3 text-2xl font-extrabold text-slate-900">
                提交成功
              </h3>
              <p className="mt-2 text-slate-600">
                线索编号 <span className="font-mono font-semibold">{done.id}</span>
                。顾问将尽快与您联系。
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={SITE.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  前往系统
                </a>
                <button
                  type="button"
                  className="rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700"
                  onClick={() => {
                    setDone(null);
                    setForm({
                      contactName: "",
                      phone: "",
                      hotelName: "",
                      address: "",
                      message: "",
                    });
                  }}
                >
                  再提交一条
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="联系人 *">
                  <input
                    className="input"
                    value={form.contactName}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, contactName: e.target.value }))
                    }
                    placeholder="怎么称呼您"
                    required
                  />
                </Field>
                <Field label="手机号 *">
                  <input
                    className="input"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, phone: e.target.value }))
                    }
                    placeholder="11 位手机号"
                    inputMode="numeric"
                    required
                  />
                </Field>
              </div>
              <Field label="酒店 / 门店名称 *">
                <input
                  className="input"
                  value={form.hotelName}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, hotelName: e.target.value }))
                  }
                  placeholder="例如：某某酒店"
                  required
                />
              </Field>
              <Field label="地址 *">
                <input
                  className="input"
                  value={form.address}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, address: e.target.value }))
                  }
                  placeholder="省市区 + 详细地址"
                  required
                />
              </Field>
              <Field label="补充需求（选填）">
                <textarea
                  className="input min-h-28 resize-y"
                  value={form.message}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, message: e.target.value }))
                  }
                  placeholder="例如：需要对接现有门锁、关心自助入住流程等"
                />
              </Field>

              {error && (
                <div className="rounded-xl bg-red-50 px-3 py-2 text-sm font-medium text-red-600">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? "提交中…" : "提交需求，等待顾问联系"}
              </button>
              <p className="text-center text-xs text-slate-400">
                提交即表示您同意我们为方案沟通目的联系您。账号密码不会出现在本网站。
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-slate-700">
        {label}
      </span>
      {children}
    </label>
  );
}
