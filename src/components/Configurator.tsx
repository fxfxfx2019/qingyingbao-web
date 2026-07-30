"use client";

import { useMemo, useState } from "react";
import {
  BIZ_TYPES,
  HARDWARE_OPTIONS,
  PRODUCTS,
  SCALE_OPTIONS,
  VERSION_OPTIONS,
} from "@/lib/content";

export type ConfigState = {
  version: string;
  needOps: boolean;
  hardware: string[];
  bizType: string;
  scale: string;
  interestProducts: string[];
};

const defaultConfig: ConfigState = {
  version: "pro",
  needOps: false,
  hardware: [],
  bizType: "hotel",
  scale: "21-50",
  interestProducts: ["pms"],
};

export function Configurator({
  onApply,
}: {
  onApply: (config: ConfigState) => void;
}) {
  const [config, setConfig] = useState<ConfigState>(defaultConfig);

  const summary = useMemo(() => {
    const version =
      VERSION_OPTIONS.find((v) => v.id === config.version)?.label || config.version;
    const biz =
      BIZ_TYPES.find((b) => b.id === config.bizType)?.label || config.bizType;
    const scale =
      SCALE_OPTIONS.find((s) => s.id === config.scale)?.label || config.scale;
    const products = PRODUCTS.filter((p) =>
      config.interestProducts.includes(p.id)
    ).map((p) => p.name);
    const hardware = HARDWARE_OPTIONS.filter((h) =>
      config.hardware.includes(h.id)
    ).map((h) => h.label);

    return {
      version,
      biz,
      scale,
      products,
      hardware,
      needOps: config.needOps,
    };
  }, [config]);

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
      if (id === "none") {
        return { ...c, hardware: ["none"] };
      }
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
    <section id="configurator" className="bg-gradient-to-b from-slate-50 to-white py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-10 max-w-2xl">
          <div className="chip mb-3 bg-cyan-50 text-cyan-800">方案配置器</div>
          <h2 className="section-title">勾选意向，生成你的方案摘要</h2>
          <p className="section-sub mt-3">
            这里不是购物车结账，而是告诉顾问你的门店需要什么。
            <strong className="font-semibold text-slate-800"> 全站不展示价格</strong>
            ，商务条件一对一沟通。
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6 rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/40 md:p-7">
            <Block title="1. 系统版本">
              <div className="grid gap-3 sm:grid-cols-3">
                {VERSION_OPTIONS.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    className={`option-card ${config.version === v.id ? "active" : ""}`}
                    onClick={() => setConfig((c) => ({ ...c, version: v.id }))}
                  >
                    <div className="font-bold text-slate-900">{v.label}</div>
                    <div className="mt-1 text-xs leading-5 text-slate-500">
                      {v.desc}
                    </div>
                  </button>
                ))}
              </div>
            </Block>

            <Block title="2. 感兴趣的产品线（可多选）">
              <div className="flex flex-wrap gap-2">
                {PRODUCTS.map((p) => {
                  const on = config.interestProducts.includes(p.id);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => toggleProduct(p.id)}
                      className={`rounded-full border px-3 py-2 text-sm font-semibold transition ${
                        on
                          ? "border-blue-600 bg-blue-600 text-white"
                          : "border-slate-200 bg-white text-slate-700 hover:border-blue-200"
                      }`}
                    >
                      {p.name}
                    </button>
                  );
                })}
              </div>
            </Block>

            <Block title="3. 是否需要代运营">
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { v: true, label: "需要代运营", desc: "希望专业团队协助渠道与增长" },
                  { v: false, label: "暂不需要", desc: "先以系统自用为主" },
                ].map((item) => (
                  <button
                    key={String(item.v)}
                    type="button"
                    className={`option-card ${config.needOps === item.v ? "active" : ""}`}
                    onClick={() => setConfig((c) => ({ ...c, needOps: item.v }))}
                  >
                    <div className="font-bold text-slate-900">{item.label}</div>
                    <div className="mt-1 text-xs text-slate-500">{item.desc}</div>
                  </button>
                ))}
              </div>
            </Block>

            <Block title="4. 硬件需求（可多选）">
              <div className="flex flex-wrap gap-2">
                {HARDWARE_OPTIONS.map((h) => {
                  const on = config.hardware.includes(h.id);
                  return (
                    <button
                      key={h.id}
                      type="button"
                      onClick={() => toggleHardware(h.id)}
                      className={`rounded-full border px-3 py-2 text-sm font-semibold transition ${
                        on
                          ? "border-emerald-600 bg-emerald-600 text-white"
                          : "border-slate-200 bg-white text-slate-700 hover:border-emerald-200"
                      }`}
                    >
                      {h.label}
                    </button>
                  );
                })}
              </div>
            </Block>

            <Block title="5. 门店类型与规模">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <div className="mb-2 text-xs font-semibold text-slate-500">
                    业态类型
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {BIZ_TYPES.map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() =>
                          setConfig((c) => ({ ...c, bizType: b.id }))
                        }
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
                  <div className="mb-2 text-xs font-semibold text-slate-500">
                    房间规模
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {SCALE_OPTIONS.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() =>
                          setConfig((c) => ({ ...c, scale: s.id }))
                        }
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
            </Block>
          </div>

          <aside className="h-fit rounded-[1.75rem] border border-slate-200 bg-slate-950 p-6 text-white shadow-2xl shadow-blue-900/20 lg:sticky lg:top-24">
            <div className="text-sm font-semibold text-cyan-300">我的意向摘要</div>
            <h3 className="mt-2 text-xl font-extrabold">准备提交给顾问</h3>
            <dl className="mt-5 space-y-3 text-sm">
              <Row k="系统版本" v={summary.version} />
              <Row
                k="产品意向"
                v={
                  summary.products.length
                    ? summary.products.join("、")
                    : "尚未选择"
                }
              />
              <Row k="代运营" v={summary.needOps ? "需要" : "暂不需要"} />
              <Row
                k="硬件"
                v={
                  summary.hardware.length
                    ? summary.hardware.join("、")
                    : "未选择"
                }
              />
              <Row k="业态" v={summary.biz} />
              <Row k="规模" v={summary.scale} />
            </dl>
            <p className="mt-5 rounded-2xl bg-white/5 px-3 py-3 text-xs leading-5 text-slate-300">
              点击下方按钮，意向会带入留资表单。提交后顾问将联系您，账号单独开通。
            </p>
            <button
              type="button"
              className="btn-primary mt-5 w-full"
              onClick={() => {
                onApply(config);
                document.getElementById("lead")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
            >
              带入留资表单
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="mb-3 text-sm font-bold text-slate-900">{title}</h3>
      {children}
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2.5">
      <dt className="text-[11px] uppercase tracking-wide text-slate-400">{k}</dt>
      <dd className="mt-1 font-semibold text-white">{v}</dd>
    </div>
  );
}
