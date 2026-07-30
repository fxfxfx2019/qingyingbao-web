"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PRODUCTS } from "@/lib/content";
import { useLeadModal } from "./LeadModalContext";

const HIGHLIGHT_TIPS: Record<string, string> = {
  "实时房态与远期房态": "色块房态一眼看懂空净/在住/预抵，远期排房提前锁库存。",
  "房价日历与库存": "按日期调价、控库存，避免超售与乱价。",
  "快捷 / 团队预订": "散客秒开单，团队批量排房一键完成。",
  "订单与智慧支付": "多渠道订单聚合，微信/支付宝/挂账统一收口。",
  "经营报表与分析": "出租率、RevPAR、渠道贡献一屏看清。",
  "主流 OTA 直连": "美团/携程/飞猪/抖音等订单直连，减少漏单。",
  "价库实时同步": "房价库存双向同步，渠道展示与门店一致。",
  "订单聚合管理": "全渠道订单进一个列表，前台不用切系统。",
  "渠道动销诊断": "看哪个渠道在卖、哪个在亏，调价有依据。",
  "微信订房小程序": "客人直连下单，沉淀私域客源。",
  "会员等级与储值": "等级折扣 + 储值复购，提高回头率。",
  "分销码与分润": "员工/达人带客，分润自动核算。",
  "会员商城": "房券与周边商品，提升客单价。",
  "手机扫码入住": "到店扫码办入住，少排队。",
  "Pad 刷脸入住": "前台刷脸核验，身份信息自动回填。",
  "自助机发卡": "无人前台场景发卡取电一站完成。",
  "公安 PSB 上传": "入住信息合规上报，流程不断档。",
  "门锁 / 取电联动": "入住成功自动授权，退房自动失效。",
  "电脑硬件实时监测": "电竞房 PC 状态实时看板。",
  "硬件变动即时预警": "显卡/硬盘异常变动立刻推送。",
  "通知老板 / 管家 / PMS": "多端同步告警，责任到人。",
  "降低设备丢失与纠纷": "留痕可查，减少扯皮。",
  "渠道运营": "顾问代运营渠道活动与评价。",
  "促销动销": "节点促销与预售券组合打法。",
  "收益诊断": "收益健康度定期复盘。",
  "一对一方案": "按门店体量定制落地路径。",
};

function PreviewImage({ src, alt }: { src?: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <div className="flex h-full min-h-[220px] flex-col items-center justify-center bg-[#eef4fb] px-4 text-center">
        <div className="text-sm font-bold text-[#1a2744]">配图待补充</div>
        <div className="mt-1 text-xs text-[#4a5d7a]">{alt}</div>
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className="h-full max-h-[280px] w-full object-cover object-top lg:absolute lg:inset-0 lg:max-h-none"
      onError={() => setFailed(true)}
    />
  );
}

export function ProductMatrix() {
  const [active, setActive] = useState(PRODUCTS[0].id);
  const [hoverPoint, setHoverPoint] = useState(0);
  const current = PRODUCTS.find((p) => p.id === active) || PRODUCTS[0];
  const { openLead, openConfig, setConfig } = useLeadModal();
  const point = current.highlights[hoverPoint] || current.highlights[0];
  const tip = HIGHLIGHT_TIPS[point] || "该能力已在正式系统中落地，顾问可演示完整流程。";

  return (
    <section id="products" className="section-pad bg-white">
      <div className="mx-auto max-w-5xl px-5 md:px-6">
        <div className="mb-10 max-w-2xl">
          <p className="section-label">全产品矩阵</p>
          <h2 className="section-title">点左侧产品，右侧看效果</h2>
          <p className="section-sub mt-3">
            切换产品线，点选能力点，查看说明与实景。
          </p>
        </div>

        <div className="grid overflow-hidden rounded-[1.5rem] border border-black/[0.06] bg-white shadow-[0_20px_50px_rgba(17,19,24,0.1)] lg:grid-cols-[19rem_1fr]">
          <div className="border-b border-black/[0.05] bg-[#f5f8fc] lg:border-b-0 lg:border-r">
            <div className="border-b border-black/[0.05] px-4 py-3 text-xs font-bold tracking-wide text-[#7a8ba3]">
              选择产品线
            </div>
            <div className="max-h-[560px] space-y-1 overflow-y-auto p-2">
              {PRODUCTS.map((p) => {
                const on = p.id === active;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setActive(p.id);
                      setHoverPoint(0);
                    }}
                    className={`relative flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition ${
                      on
                        ? "bg-[#0071e3] text-white shadow-lg"
                        : "bg-white text-[#3d4148] hover:bg-[#eff6ff] active:scale-[0.99]"
                    }`}
                  >
                    {on && (
                      <motion.span
                        layoutId="matrix-active-bar"
                        className="absolute left-0 top-2 bottom-2 w-1 rounded-full bg-[#0071e3]"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className="min-w-0 flex-1 pl-1">
                      <span className="flex items-center gap-2">
                        <span className="truncate text-sm font-semibold">{p.name}</span>
                        {p.badge && (
                          <span
                            className={`shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                              on
                                ? "bg-[#0071e3]/25 text-[#e8f4ff]"
                                : "bg-[#eff6ff] text-[#0071e3]"
                            }`}
                          >
                            {p.badge}
                          </span>
                        )}
                      </span>
                      <span
                        className={`mt-0.5 block truncate text-[11px] ${
                          on ? "text-white/55" : "text-[#7a8ba3]"
                        }`}
                      >
                        {p.subtitle}
                      </span>
                    </span>
                    <span className={on ? "text-[#e8f4ff]" : "text-[#c9c5bc]"}>›</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex min-h-[480px] flex-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.22 }}
                className="flex flex-1 flex-col"
              >
                <div className="border-b border-black/[0.05] px-5 py-4">
                  <div className="text-xs font-bold tracking-[0.12em] text-[#0071e3]">
                    {current.subtitle}
                  </div>
                  <h3 className="mt-1 text-2xl font-semibold tracking-tight text-[#1a2744]">
                    {current.name}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-[#4a5d7a]">
                    {current.summary}
                  </p>
                </div>

                <div className="relative min-h-[240px] flex-1 overflow-hidden bg-[#eef4fb]">
                  <motion.div
                    key={current.image + point}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35 }}
                    className="absolute inset-0"
                  >
                    <PreviewImage src={current.image} alt={current.name} />
                  </motion.div>
                  <div className="absolute left-3 top-3 rounded-full bg-[#0071e3]/85 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur">
                    {current.name}
                  </div>
                  {current.id === "self-checkin" && (
                    <div className="absolute bottom-3 left-3 right-3 grid grid-cols-3 gap-2">
                      {["手机扫码", "Pad 刷脸", "自助机发卡"].map((t) => (
                        <div
                          key={t}
                          className="rounded-lg bg-black/65 px-2 py-1.5 text-center text-[11px] font-bold text-white backdrop-blur"
                        >
                          {t}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="border-t border-black/[0.05] bg-white p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <div className="text-xs font-bold text-[#7a8ba3]">
                      能力点 · 点选查看说明
                    </div>
                    <div className="text-[11px] font-semibold text-[#0071e3]">
                      {hoverPoint + 1}/{current.highlights.length}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {current.highlights.map((h, i) => {
                      const on = hoverPoint === i;
                      return (
                        <button
                          key={h}
                          type="button"
                          onClick={() => setHoverPoint(i)}
                          className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition active:scale-[0.98] ${
                            on
                              ? "border-[#0071e3] bg-[#0071e3] text-white shadow-sm"
                              : "border-black/[0.08] bg-white text-[#4a5d7a] hover:border-[#0071e3]/50 hover:text-[#1a2744]"
                          }`}
                        >
                          {h}
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={point}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-3 rounded-xl border border-[#0071e3]/25 bg-[#eff6ff] px-3.5 py-3"
                    >
                      <div className="text-[11px] font-bold text-[#0071e3]">当前能力</div>
                      <div className="mt-0.5 text-sm font-semibold text-[#1a2744]">{point}</div>
                      <p className="mt-1 text-xs leading-5 text-[#4a5d7a]">{tip}</p>
                    </motion.div>
                  </AnimatePresence>

                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setConfig((c) => ({
                          ...c,
                          interestProducts: c.interestProducts.includes(current.id)
                            ? c.interestProducts
                            : [...c.interestProducts, current.id],
                        }));
                        openConfig();
                      }}
                      className="btn-primary-solid !py-2.5 !text-sm"
                    >
                      加入意向
                    </button>
                    <button
                      type="button"
                      onClick={() => openLead()}
                      className="rounded-full bg-[#0071e3] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#2a3348] active:scale-[0.98]"
                    >
                      获取方案
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
