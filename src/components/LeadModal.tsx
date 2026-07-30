"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLeadModal } from "./LeadModalContext";
import {
  BIZ_TYPES,
  HARDWARE_OPTIONS,
  PRODUCTS,
  SCALE_OPTIONS,
  SITE,
  VERSION_OPTIONS,
} from "@/lib/content";

export function LeadModal() {
  const { mode, close, config, setConfig, openLead, openConfig, fromDemo } =
    useLeadModal();
  const open = mode !== null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label="关闭"
            className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
            onClick={close}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
          >
            {mode === "demo" && (
              <DemoPanel
                onClose={close}
                onNeedAccount={() => openLead({ fromDemo: true })}
              />
            )}
            {mode === "config" && (
              <ConfigWizard
                config={config}
                setConfig={setConfig}
                onClose={close}
                onDone={() => openLead()}
              />
            )}
            {mode === "lead" && (
              <LeadPanel
                config={config}
                setConfig={setConfig}
                fromDemo={fromDemo}
                onClose={close}
                onEditConfig={() => openConfig()}
              />
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ModalHeader({
  title,
  subtitle,
  onClose,
}: {
  title: string;
  subtitle?: string;
  onClose: () => void;
}) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
      <div>
        <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">{title}</h2>
        {subtitle && (
          <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
        )}
      </div>
      <button
        type="button"
        onClick={onClose}
        className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
      >
        ✕
      </button>
    </div>
  );
}

function DemoPanel({
  onClose,
  onNeedAccount,
}: {
  onClose: () => void;
  onNeedAccount: () => void;
}) {
  return (
    <>
      <ModalHeader
        title="在线体验系统"
        subtitle="进入轻赢宝 PMS，查看房态、订单与渠道同步"
        onClose={onClose}
      />
      <div className="space-y-4 overflow-y-auto px-5 py-5 sm:px-6">
        <div className="rounded-2xl bg-gradient-to-br from-[#0b3d91] via-[#1a56c4] to-[#2563eb] p-5 text-white shadow-lg">
          <div className="text-sm text-white/50">系统地址</div>
          <div className="mt-1 break-all font-mono text-lg font-bold text-[#7dd3fc]">
            {SITE.demoUrl.replace("https://", "")}
          </div>
          <p className="mt-3 text-sm leading-6 text-white/60">
            可查看房态、订单、渠道同步等经营界面。没有账号可先留资，顾问会尽快开通。
          </p>
        </div>
        <ul className="space-y-2 text-sm text-slate-600">
          <li className="rounded-xl bg-slate-50 px-3 py-2">· 建议电脑端查看完整房态图</li>
          <li className="rounded-xl bg-slate-50 px-3 py-2">· 手机端可使用微 PMS 管店</li>
          <li className="rounded-xl bg-slate-50 px-3 py-2">· 账号由顾问单独提供</li>
        </ul>
      </div>
      <div className="flex flex-col gap-2 border-t border-slate-100 p-4 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onNeedAccount}
          className="rounded-full border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
        >
          先留资拿账号
        </button>
        <a
          href={SITE.demoUrl}
          target="_blank"
          rel="noreferrer"
          className="btn-primary !py-3 text-center"
        >
          直接打开系统 ↗
        </a>
      </div>
    </>
  );
}

function ConfigWizard({
  config,
  setConfig,
  onClose,
  onDone,
}: {
  config: import("./Configurator").ConfigState;
  setConfig: (
    c:
      | import("./Configurator").ConfigState
      | ((
          prev: import("./Configurator").ConfigState
        ) => import("./Configurator").ConfigState)
  ) => void;
  onClose: () => void;
  onDone: () => void;
}) {
  const [step, setStep] = useState(0);
  const steps = ["版本", "产品", "服务与硬件", "门店信息"];

  function toggleProduct(id: string) {
    setConfig((c) => {
      const has = c.interestProducts.includes(id);
      return {
        ...c,
        interestProducts: has
          ? c.interestProducts.filter((x) => x !== id)
          : [...c.interestProducts, id],
      };
    });
  }

  function toggleHardware(id: string) {
    setConfig((c) => {
      if (id === "none") return { ...c, hardware: ["none"] };
      const withoutNone = c.hardware.filter((x) => x !== "none");
      const has = withoutNone.includes(id);
      return {
        ...c,
        hardware: has
          ? withoutNone.filter((x) => x !== id)
          : [...withoutNone, id],
      };
    });
  }

  return (
    <>
      <ModalHeader
        title="配置意向方案"
        subtitle="分步勾选，约 30 秒完成。不展示任何价格。"
        onClose={onClose}
      />
      <div className="border-b border-slate-100 px-5 py-3 sm:px-6">
        <div className="flex gap-2">
          {steps.map((s, i) => (
            <button
              key={s}
              type="button"
              onClick={() => setStep(i)}
              className={`flex-1 rounded-full px-2 py-1.5 text-[11px] font-bold sm:text-xs ${
                i === step
                  ? "bg-blue-600 text-white"
                  : i < step
                    ? "bg-blue-50 text-blue-700"
                    : "bg-slate-100 text-slate-500"
              }`}
            >
              {i + 1}. {s}
            </button>
          ))}
        </div>
      </div>

      <div className="min-h-[280px] overflow-y-auto px-5 py-5 sm:px-6">
        {step === 0 && (
          <div className="grid gap-3 sm:grid-cols-3">
            {VERSION_OPTIONS.map((v) => (
              <button
                key={v.id}
                type="button"
                className={`option-card ${config.version === v.id ? "active" : ""}`}
                onClick={() => setConfig((c) => ({ ...c, version: v.id }))}
              >
                <div className="font-bold">{v.label}</div>
                <div className="mt-1 text-xs text-slate-500">{v.desc}</div>
              </button>
            ))}
          </div>
        )}
        {step === 1 && (
          <div className="flex flex-wrap gap-2">
            {PRODUCTS.map((p) => {
              const on = config.interestProducts.includes(p.id);
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => toggleProduct(p.id)}
                  className={`rounded-full border px-3 py-2 text-sm font-semibold ${
                    on
                      ? "border-blue-600 bg-blue-600 text-white"
                      : "border-slate-200 text-slate-700"
                  }`}
                >
                  {p.name}
                </button>
              );
            })}
          </div>
        )}
        {step === 2 && (
          <div className="space-y-5">
            <div>
              <div className="mb-2 text-sm font-bold text-slate-800">代运营</div>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { v: true, label: "需要代运营" },
                  { v: false, label: "暂不需要" },
                ].map((item) => (
                  <button
                    key={String(item.v)}
                    type="button"
                    className={`option-card ${config.needOps === item.v ? "active" : ""}`}
                    onClick={() => setConfig((c) => ({ ...c, needOps: item.v }))}
                  >
                    <div className="font-bold">{item.label}</div>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="mb-2 text-sm font-bold text-slate-800">硬件需求</div>
              <div className="flex flex-wrap gap-2">
                {HARDWARE_OPTIONS.map((h) => {
                  const on = config.hardware.includes(h.id);
                  return (
                    <button
                      key={h.id}
                      type="button"
                      onClick={() => toggleHardware(h.id)}
                      className={`rounded-full border px-3 py-2 text-sm font-semibold ${
                        on
                          ? "border-emerald-600 bg-emerald-600 text-white"
                          : "border-slate-200 text-slate-700"
                      }`}
                    >
                      {h.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
        {step === 3 && (
          <div className="space-y-5">
            <div>
              <div className="mb-2 text-sm font-bold">业态类型</div>
              <div className="flex flex-wrap gap-2">
                {BIZ_TYPES.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setConfig((c) => ({ ...c, bizType: b.id }))}
                    className={`rounded-full border px-3 py-1.5 text-sm font-semibold ${
                      config.bizType === b.id
                        ? "border-blue-600 bg-blue-50 text-blue-700"
                        : "border-slate-200 text-slate-600"
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="mb-2 text-sm font-bold">房间规模</div>
              <div className="flex flex-wrap gap-2">
                {SCALE_OPTIONS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setConfig((c) => ({ ...c, scale: s.id }))}
                    className={`rounded-full border px-3 py-1.5 text-sm font-semibold ${
                      config.scale === s.id
                        ? "border-blue-600 bg-blue-50 text-blue-700"
                        : "border-slate-200 text-slate-600"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-slate-100 p-4">
        <button
          type="button"
          disabled={step === 0}
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          className="rounded-full border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-600 disabled:opacity-40"
        >
          上一步
        </button>
        {step < steps.length - 1 ? (
          <button
            type="button"
            onClick={() => setStep((s) => s + 1)}
            className="btn-primary !py-2.5"
          >
            下一步
          </button>
        ) : (
          <button type="button" onClick={onDone} className="btn-primary !py-2.5">
            完成并留资
          </button>
        )}
      </div>
    </>
  );
}

function LeadPanel({
  config,
  setConfig,
  fromDemo,
  onClose,
  onEditConfig,
}: {
  config: import("./Configurator").ConfigState;
  setConfig: (
    c:
      | import("./Configurator").ConfigState
      | ((prev: import("./Configurator").ConfigState) => import("./Configurator").ConfigState)
  ) => void;
  fromDemo: boolean;
  onClose: () => void;
  onEditConfig?: () => void;
}) {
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

  function toggleProduct(id: string) {
    setConfig((c) => {
      const has = c.interestProducts.includes(id);
      return {
        ...c,
        interestProducts: has
          ? c.interestProducts.filter((x) => x !== id)
          : [...c.interestProducts, id],
      };
    });
  }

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

  const chip = (on: boolean) =>
    `rounded-full px-3 py-1.5 text-xs font-semibold transition active:scale-[0.98] ${
      on
        ? "bg-[#0071e3] text-white"
        : "border border-slate-200 bg-white text-slate-600 hover:border-[#0071e3]/40"
    }`;

  return (
    <>
      <ModalHeader
        title={fromDemo ? "登记后获取体验账号" : "获取专属方案"}
        subtitle="填写联系方式与意向，顾问一对一沟通"
        onClose={onClose}
      />
      <div className="overflow-y-auto px-5 py-4 sm:px-6">
        {done ? (
          <div className="py-6 text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-100 text-2xl text-emerald-700">
              ✓
            </div>
            <h3 className="mt-4 text-xl font-semibold">提交成功</h3>
            <p className="mt-2 text-sm text-slate-600">
              线索编号 <span className="font-mono font-semibold">{done.id}</span>
              ，顾问将尽快联系您。
            </p>
            <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
              <a
                href={SITE.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary-solid"
              >
                打开系统
              </a>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-slate-200 px-5 py-3 text-sm font-bold"
              >
                关闭
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-3">
            {/* 意向可编辑 */}
            <div className="rounded-2xl border border-slate-100 bg-[#f8fafc] p-3">
              <div className="mb-2 flex items-center justify-between">
                <div className="text-sm font-bold text-slate-800">您的意向</div>
                {onEditConfig && (
                  <button
                    type="button"
                    onClick={onEditConfig}
                    className="text-xs font-semibold text-[#0071e3] hover:underline"
                  >
                    完整配置 →
                  </button>
                )}
              </div>

              <div className="mb-2 text-[11px] font-semibold text-slate-500">版本</div>
              <div className="mb-3 flex flex-wrap gap-1.5">
                {VERSION_OPTIONS.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setConfig((c) => ({ ...c, version: v.id }))}
                    className={chip(config.version === v.id)}
                  >
                    {v.label}
                  </button>
                ))}
              </div>

              <div className="mb-2 text-[11px] font-semibold text-slate-500">业态</div>
              <div className="mb-3 flex flex-wrap gap-1.5">
                {BIZ_TYPES.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setConfig((c) => ({ ...c, bizType: b.id }))}
                    className={chip(config.bizType === b.id)}
                  >
                    {b.label}
                  </button>
                ))}
              </div>

              <div className="mb-2 text-[11px] font-semibold text-slate-500">房间规模</div>
              <div className="mb-3 flex flex-wrap gap-1.5">
                {SCALE_OPTIONS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setConfig((c) => ({ ...c, scale: s.id }))}
                    className={chip(config.scale === s.id)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              <div className="mb-2 text-[11px] font-semibold text-slate-500">代运营</div>
              <div className="mb-3 flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setConfig((c) => ({ ...c, needOps: true }))}
                  className={chip(config.needOps)}
                >
                  需要
                </button>
                <button
                  type="button"
                  onClick={() => setConfig((c) => ({ ...c, needOps: false }))}
                  className={chip(!config.needOps)}
                >
                  暂不需要
                </button>
              </div>

              <div className="mb-2 text-[11px] font-semibold text-slate-500">
                关注产品（可多选）
              </div>
              <div className="flex flex-wrap gap-1.5">
                {PRODUCTS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => toggleProduct(p.id)}
                    className={chip(config.interestProducts.includes(p.id))}
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                className="input"
                placeholder="联系人 *"
                required
                value={form.contactName}
                onChange={(e) =>
                  setForm((f) => ({ ...f, contactName: e.target.value }))
                }
              />
              <input
                className="input"
                placeholder="手机号 *"
                required
                inputMode="numeric"
                value={form.phone}
                onChange={(e) =>
                  setForm((f) => ({ ...f, phone: e.target.value }))
                }
              />
            </div>
            <input
              className="input"
              placeholder="酒店 / 门店名称 *"
              required
              value={form.hotelName}
              onChange={(e) =>
                setForm((f) => ({ ...f, hotelName: e.target.value }))
              }
            />
            <input
              className="input"
              placeholder="地址 *"
              required
              value={form.address}
              onChange={(e) =>
                setForm((f) => ({ ...f, address: e.target.value }))
              }
            />
            <textarea
              className="input min-h-20 resize-y"
              placeholder="补充需求（选填）"
              value={form.message}
              onChange={(e) =>
                setForm((f) => ({ ...f, message: e.target.value }))
              }
            />
            {error && (
              <div className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-600">
                {error}
              </div>
            )}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary-solid w-full disabled:opacity-70"
            >
              {loading ? "提交中…" : "提交，等待顾问联系"}
            </button>
          </form>
        )}
      </div>
    </>
  );
}

/** 预留：外部需要时可监听 hash */
export function useHashLeadOpen() {
  const { openLead, openDemo, openConfig } = useLeadModal();
  useEffect(() => {
    const run = () => {
      const h = window.location.hash.replace("#", "");
      if (h === "lead") openLead();
      if (h === "demo") openDemo();
      if (h === "configurator") openConfig();
    };
    run();
    window.addEventListener("hashchange", run);
    return () => window.removeEventListener("hashchange", run);
  }, [openLead, openDemo, openConfig]);
}
